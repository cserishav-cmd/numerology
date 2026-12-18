import hashlib
import hmac
import logging
import os
import secrets
import shutil
import smtplib
import subprocess
import time
from email.mime.text import MIMEText
from pathlib import Path
from typing import Dict, List, Optional

from dotenv import dotenv_values
from fastapi import Cookie, Depends, FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel

logger = logging.getLogger(__name__)

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_FILE = BASE_DIR / ".env"
ENV_BACKUP = BASE_DIR / ".env.bak"
ADMIN_HTML = BASE_DIR / "static" / "admin.html"

# Complete allowlisted .env keys with metadata for the detailed admin UI
ALLOWED_ENV_KEYS: List[Dict[str, object]] = [
    # Pricing & Packages
    {"key": "CHECK_NAME_PRICE_INR", "label": "Name Correction Master Package (INR ₹)", "secret": False, "group": "Pricing", "type": "number", "hint": "Primary Tier 1 package price in INR. Auto-syncs paise & legacy harmonization price."},
    {"key": "CHECK_NAME_PRICE_PAISE", "label": "Name Correction Price (Paise)", "secret": False, "group": "Pricing", "type": "number", "hint": "1 INR = 100 paise (auto-calculated from INR)."},
    {"key": "DC_MATRIX_PRICE_INR", "label": "9×9 Driver-Conductor Matrix (INR ₹)", "secret": False, "group": "Pricing", "type": "number", "hint": "Tier 2 matrix package price in INR."},
    {"key": "DC_MATRIX_PRICE_PAISE", "label": "9×9 Matrix Price (Paise)", "secret": False, "group": "Pricing", "type": "number", "hint": "1 INR = 100 paise."},
    {"key": "CHALDEAN_CHART_PRICE_INR", "label": "Chaldean Sound Chart (INR ₹)", "secret": False, "group": "Pricing", "type": "number", "hint": "Tier 3 chart package price in INR."},
    {"key": "CHALDEAN_CHART_PRICE_PAISE", "label": "Chaldean Chart Price (Paise)", "secret": False, "group": "Pricing", "type": "number", "hint": "1 INR = 100 paise."},
    {"key": "GEMSTONE_PRICE_INR", "label": "Sacred Gemstone Bracelet (INR ₹)", "secret": False, "group": "Pricing", "type": "number", "hint": "Shop bracelet price per unit in INR (auto-syncs paise)."},
    {"key": "GEMSTONE_PRICE_PAISE", "label": "Gemstone Bracelet Price (Paise)", "secret": False, "group": "Pricing", "type": "number", "hint": "1 INR = 100 paise (auto-calculated from INR)."},
    {"key": "HARMONIZATION_PRICE_INR", "label": "Legacy Harmonization Alias (INR ₹)", "secret": False, "group": "Pricing", "type": "number", "hint": "Backward-compatibility alias for CHECK_NAME_PRICE_INR."},
    {"key": "HARMONIZATION_PRICE_PAISE", "label": "Legacy Harmonization Alias (Paise)", "secret": False, "group": "Pricing", "type": "number", "hint": "Backward-compatibility alias for CHECK_NAME_PRICE_PAISE."},
    {"key": "MATRIX_CHART_PRICE_INR", "label": "Legacy Matrix Combo Alias (INR ₹)", "secret": False, "group": "Pricing", "type": "number", "hint": "Backward-compatibility alias for DC_MATRIX_PRICE_INR."},
    {"key": "MATRIX_CHART_PRICE_PAISE", "label": "Legacy Matrix Combo Alias (Paise)", "secret": False, "group": "Pricing", "type": "number", "hint": "Backward-compatibility alias for DC_MATRIX_PRICE_PAISE."},

    # Email / SMTP
    {"key": "SMTP_HOST", "label": "SMTP Server Host", "secret": False, "group": "Email / SMTP", "type": "text", "hint": "e.g. smtp.gmail.com"},
    {"key": "SMTP_PORT", "label": "SMTP Port", "secret": False, "group": "Email / SMTP", "type": "number", "hint": "587 for STARTTLS, 465 for SSL"},
    {"key": "SMTP_USER", "label": "SMTP Login Email / Username", "secret": False, "group": "Email / SMTP", "type": "text", "hint": "Gmail or workspace email used for SMTP auth"},
    {"key": "SMTP_PASSWORD", "label": "SMTP App Password", "secret": True, "group": "Email / SMTP", "type": "password", "hint": "16-character Gmail App Password (leave blank to keep current)"},
    {"key": "MAIL_FROM", "label": "Sender Display Email (MAIL_FROM)", "secret": False, "group": "Email / SMTP", "type": "text", "hint": "From address shown on customer dossiers & receipts"},
    {"key": "SUPPORT_EMAIL", "label": "Customer Support Email", "secret": False, "group": "Email / SMTP", "type": "text", "hint": "Support email shown on website & shop"},
    {"key": "SUPPORT_WHATSAPP", "label": "Support WhatsApp Number (with country code)", "secret": False, "group": "Email / SMTP", "type": "text", "hint": "e.g. 919836394217"},

    # Payments (Razorpay)
    {"key": "RAZORPAY_KEY_ID", "label": "Razorpay Key ID", "secret": False, "group": "Payments", "type": "text", "hint": "Starts with rzp_live_ (production) or rzp_test_ (sandbox)"},
    {"key": "RAZORPAY_KEY_SECRET", "label": "Razorpay Key Secret", "secret": True, "group": "Payments", "type": "password", "hint": "Secret key for HMAC signature verification (leave blank to keep current)"},

    # AI Engine (Gemini)
    {"key": "GEMINI_MODEL", "label": "Gemini Model ID", "secret": False, "group": "AI Engine", "type": "text", "hint": "e.g. gemini-3.1-flash-lite"},
    {"key": "GEMINI_API_KEY", "label": "Gemini API Key", "secret": True, "group": "AI Engine", "type": "password", "hint": "Google AI Studio / Gemini API key (leave blank to keep current)"},
    {"key": "GEMINI_BASE_URL", "label": "Gemini API Base URL", "secret": False, "group": "AI Engine", "type": "text", "hint": "Default: https://generativelanguage.googleapis.com/v1beta"},

    # Server & Security
    {"key": "APP_ENV", "label": "Application Environment", "secret": False, "group": "Server & Security", "type": "text", "hint": "Use 'production' on live VPS, 'development' locally"},
    {"key": "HOST", "label": "Bind Host", "secret": False, "group": "Server & Security", "type": "text", "hint": "Default: 0.0.0.0"},
    {"key": "PORT", "label": "Main App Port", "secret": False, "group": "Server & Security", "type": "number", "hint": "Default: 3000 (proxied by Nginx)"},
    {"key": "PYTHONPATH", "label": "Python Path", "secret": False, "group": "Server & Security", "type": "text", "hint": "Default: ."},
    {"key": "CORS_ORIGINS", "label": "Allowed CORS Origins", "secret": False, "group": "Server & Security", "type": "text", "hint": "Comma-separated allowed origins"},
    {"key": "ADMIN_USERNAME", "label": "Admin Panel Username", "secret": False, "group": "Admin Access", "type": "text", "hint": "Username for admin.numerologyofortune.com"},
    {"key": "ADMIN_PASSWORD", "label": "Admin Panel Password", "secret": True, "group": "Admin Access", "type": "password", "hint": "Change admin login password (leave blank to keep current)"},
]

ALLOWED_KEY_SET = {item["key"]: item for item in ALLOWED_ENV_KEYS}

_SESSION_SECRET = os.getenv("ADMIN_SESSION_SECRET") or secrets.token_hex(32)
_COOKIE_NAME = "nf_admin_session"
_SESSION_TTL = 60 * 60 * 8

_FAILED_LOGINS: Dict[str, List[float]] = {}
_MAX_FAILS = 5
_LOCK_WINDOW = 300.0


def _get_admin_credentials() -> tuple[str, str]:
    env_vals = dotenv_values(ENV_FILE) if ENV_FILE.exists() else {}
    username = (os.getenv("ADMIN_USERNAME") or env_vals.get("ADMIN_USERNAME") or "admin").strip()
    password = (os.getenv("ADMIN_PASSWORD") or env_vals.get("ADMIN_PASSWORD") or "").strip()
    return username, password


def _sign_token(username: str, expires_at: int) -> str:
    payload = f"{username}:{expires_at}"
    sig = hmac.new(_SESSION_SECRET.encode("utf-8"), payload.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{payload}:{sig}"


def _verify_token(token: Optional[str]) -> Optional[str]:
    if not token:
        return None
    parts = token.split(":")
    if len(parts) != 3:
        return None
    username, exp_str, sig = parts
    try:
        expires_at = int(exp_str)
    except ValueError:
        return None
    if time.time() > expires_at:
        return None
    expected = _sign_token(username, expires_at)
    if hmac.compare_digest(expected, token):
        return username
    return None


def require_admin(nf_admin_session: Optional[str] = Cookie(default=None)) -> str:
    user = _verify_token(nf_admin_session)
    if not user:
        raise HTTPException(status_code=401, detail="Authentication required.")
    return user


def _mask_secret(val: str) -> str:
    if not val:
        return ""
    if len(val) <= 4:
        return "••••"
    return "••••••••" + val[-4:]


def _update_env_file(updates: Dict[str, str]) -> None:
    if ENV_FILE.exists():
        shutil.copy2(ENV_FILE, ENV_BACKUP)
        lines = ENV_FILE.read_text(encoding="utf-8").splitlines()
    else:
        lines = []

    remaining = dict(updates)
    new_lines: List[str] = []

    for line in lines:
        stripped = line.strip()
        if not stripped or stripped.startswith("#") or "=" not in line:
            new_lines.append(line)
            continue
        k, _ = line.split("=", 1)
        k_clean = k.strip()
        if k_clean in remaining:
            val = remaining.pop(k_clean)
            if any(ch in val for ch in (" ", "#", "'", '"')) and not (val.startswith('"') and val.endswith('"')):
                new_lines.append(f'{k_clean}="{val}"')
            else:
                new_lines.append(f"{k_clean}={val}")
        else:
            new_lines.append(line)

    for k_clean, val in remaining.items():
        if any(ch in val for ch in (" ", "#", "'", '"')) and not (val.startswith('"') and val.endswith('"')):
            new_lines.append(f'{k_clean}="{val}"')
        else:
            new_lines.append(f"{k_clean}={val}")

    ENV_FILE.write_text("\n".join(new_lines) + "\n", encoding="utf-8")


def _restart_main_service() -> tuple[bool, str]:
    try:
        proc = subprocess.run(
            ["systemctl", "restart", "numerology"],
            capture_output=True,
            text=True,
            timeout=15,
        )
        if proc.returncode == 0:
            return True, "numerology.service restarted successfully."
        return False, f"systemctl returned {proc.returncode}: {proc.stderr.strip()}"
    except FileNotFoundError:
        return False, "systemctl not available on this OS."
    except Exception as exc:
        return False, f"Restart error: {exc}"


admin_app = FastAPI(title="Numerology O Fortune — Admin Control Panel", docs_url=None, redoc_url=None)


class LoginRequest(BaseModel):
    username: str
    password: str


class EnvUpdateRequest(BaseModel):
    values: Dict[str, str]
    restart_service: bool = True


class TestEmailRequest(BaseModel):
    to_email: str


@admin_app.get("/")
async def serve_admin_ui():
    if ADMIN_HTML.exists():
        return FileResponse(ADMIN_HTML)
    return JSONResponse({"error": "Admin UI not found"}, status_code=404)


@admin_app.get("/api/admin/me")
async def admin_me(user: str = Depends(require_admin)):
    return {"authenticated": True, "username": user}


@admin_app.post("/api/admin/login")
async def admin_login(req: LoginRequest, request: Request, response: Response):
    client_ip = request.client.host if request.client else "unknown"
    now = time.time()
    recent_fails = [t for t in _FAILED_LOGINS.get(client_ip, []) if now - t < _LOCK_WINDOW]
    _FAILED_LOGINS[client_ip] = recent_fails
    if len(recent_fails) >= _MAX_FAILS:
        raise HTTPException(status_code=429, detail="Too many failed attempts. Please wait 5 minutes.")

    expected_user, expected_pass = _get_admin_credentials()
    if not expected_pass:
        raise HTTPException(status_code=503, detail="ADMIN_PASSWORD is not configured on the server.")

    user_ok = hmac.compare_digest(req.username.strip(), expected_user)
    pass_ok = hmac.compare_digest(req.password, expected_pass)
    if not (user_ok and pass_ok):
        _FAILED_LOGINS.setdefault(client_ip, []).append(now)
        raise HTTPException(status_code=401, detail="Invalid username or password.")

    _FAILED_LOGINS.pop(client_ip, None)
    expires_at = int(now + _SESSION_TTL)
    token = _sign_token(expected_user, expires_at)
    is_https = request.headers.get("x-forwarded-proto", request.url.scheme) == "https"
    response.set_cookie(
        key=_COOKIE_NAME,
        value=token,
        httponly=True,
        samesite="lax",
        secure=is_https,
        max_age=_SESSION_TTL,
        path="/",
    )
    return {"success": True, "username": expected_user}


@admin_app.post("/api/admin/logout")
async def admin_logout(response: Response):
    response.delete_cookie(_COOKIE_NAME, path="/")
    return {"success": True}


@admin_app.get("/api/admin/status")
async def admin_status(user: str = Depends(require_admin)):
    service_status = "unknown"
    try:
        proc = subprocess.run(["systemctl", "is-active", "numerology"], capture_output=True, text=True, timeout=5)
        service_status = proc.stdout.strip() or "unknown"
    except Exception:
        service_status = "local-dev"

    return {
        "success": True,
        "service_status": service_status,
        "has_backup": ENV_BACKUP.exists(),
        "env_exists": ENV_FILE.exists(),
    }


@admin_app.get("/api/admin/env")
async def get_env_settings(user: str = Depends(require_admin)):
    env_vals = dotenv_values(ENV_FILE) if ENV_FILE.exists() else {}
    items = []
    for meta in ALLOWED_ENV_KEYS:
        key = str(meta["key"])
        raw = env_vals.get(key) or ""
        is_secret = bool(meta["secret"])
        items.append({
            "key": key,
            "label": meta["label"],
            "group": meta["group"],
            "type": meta.get("type", "text"),
            "hint": meta.get("hint", ""),
            "secret": is_secret,
            "is_set": bool(raw),
            "value": _mask_secret(raw) if is_secret else raw,
        })
    return {"success": True, "items": items}


@admin_app.post("/api/admin/env")
async def update_env_settings(req: EnvUpdateRequest, user: str = Depends(require_admin)):
    clean_updates: Dict[str, str] = {}
    for k, v in req.values.items():
        if k not in ALLOWED_KEY_SET:
            raise HTTPException(status_code=400, detail=f"Key '{k}' is not editable via admin panel.")
        val_str = (v or "").replace("\r", "").replace("\n", "").strip()
        if ALLOWED_KEY_SET[k]["secret"] and (not val_str or val_str.startswith("••••")):
            continue
        clean_updates[k] = val_str

    if clean_updates:
        _update_env_file(clean_updates)

    restarted = False
    restart_note = "Saved to .env."
    if req.restart_service:
        restarted, msg = _restart_main_service()
        restart_note = f"Saved to .env. {msg}"

    return {
        "success": True,
        "updated_keys": list(clean_updates.keys()),
        "restarted": restarted,
        "message": restart_note,
    }


@admin_app.post("/api/admin/restart")
async def admin_restart(user: str = Depends(require_admin)):
    ok, msg = _restart_main_service()
    return {"success": ok, "message": msg}


@admin_app.post("/api/admin/restore-backup")
async def admin_restore_backup(user: str = Depends(require_admin)):
    if not ENV_BACKUP.exists():
        raise HTTPException(status_code=404, detail="No .env.bak backup found.")
    shutil.copy2(ENV_BACKUP, ENV_FILE)
    ok, msg = _restart_main_service()
    return {"success": True, "restarted": ok, "message": f"Restored .env from backup. {msg}"}


@admin_app.post("/api/admin/test-email")
async def admin_test_email(req: TestEmailRequest, user: str = Depends(require_admin)):
    env_vals = dotenv_values(ENV_FILE) if ENV_FILE.exists() else {}
    host = (env_vals.get("SMTP_HOST") or "smtp.gmail.com").strip()
    port = int(env_vals.get("SMTP_PORT") or 587)
    smtp_user = (env_vals.get("SMTP_USER") or "").strip()
    smtp_pass = (env_vals.get("SMTP_PASSWORD") or "").replace(" ", "").strip()
    mail_from = (env_vals.get("MAIL_FROM") or smtp_user).strip()

    if not smtp_user or not smtp_pass:
        raise HTTPException(status_code=400, detail="SMTP_USER or SMTP_PASSWORD is not configured in .env.")

    msg = MIMEText("This is a test email from Numerology O Fortune Admin Panel confirming your SMTP settings work.", "plain", "utf-8")
    msg["Subject"] = "Numerology O Fortune — SMTP Test"
    msg["From"] = mail_from
    msg["To"] = req.to_email.strip()

    try:
        with smtplib.SMTP(host, port, timeout=12) as server:
            server.starttls()
            server.login(smtp_user, smtp_pass)
            server.sendmail(mail_from, [req.to_email.strip()], msg.as_string())
        return {"success": True, "message": f"Test email sent to {req.to_email.strip()}!"}
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"SMTP failed: {exc}")
