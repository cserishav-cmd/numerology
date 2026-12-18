import os
import re
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
env_file = BASE_DIR / ".env"
load_dotenv(env_file)

# Supplementary fallback parser for loose VPS key-value formatting (e.g. "samtp pass = ...")
_env_fallbacks = {}
if env_file.exists():
    try:
        with open(env_file, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#"):
                    continue
                match = re.match(r"^([a-zA-Z0-9_\s]+?)\s*=\s*(.*)$", line)
                if match:
                    raw_k = match.group(1).strip().lower()
                    raw_v = match.group(2).strip()
                    # Clean optional quotes
                    if (raw_v.startswith('"') and raw_v.endswith('"')) or (raw_v.startswith("'") and raw_v.endswith("'")):
                        raw_v = raw_v[1:-1]
                    _env_fallbacks[raw_k] = raw_v
    except Exception:
        pass

def get_env_val(*keys, default=""):
    """
    Looks up standard os.environ first, then checks normalized key aliases.
    """
    for k in keys:
        val = os.getenv(k)
        if val is not None and val != "":
            return val
        norm_k = k.strip().lower()
        if norm_k in _env_fallbacks:
            return _env_fallbacks[norm_k]
    return default

class Settings:
    APP_ENV: str = get_env_val("APP_ENV", default="development")

    # Gemini AI Engine Configuration (Dynamically configured via .env)
    GEMINI_API_KEY: str = get_env_val("GEMINI_API_KEY", default="")
    GEMINI_BASE_URL: str = get_env_val("GEMINI_BASE_URL", default="https://generativelanguage.googleapis.com/v1beta")
    GEMINI_MODEL: str = get_env_val("GEMINI_MODEL")

    PORT: int = int(get_env_val("PORT", default="3000"))
    HOST: str = get_env_val("HOST", default="0.0.0.0")

    # Razorpay Payment Gateway Configuration (Dynamically configured via .env)
    RAZORPAY_KEY_ID: str = get_env_val("RAZORPAY_KEY_ID")
    RAZORPAY_KEY_SECRET: str = get_env_val("RAZORPAY_KEY_SECRET")

    # Dynamic Package Pricing (INR and Paise, configured via .env)
    # Tier 1: Check Your Name (Full Master Package)
    CHECK_NAME_PRICE_INR: int = int(get_env_val("CHECK_NAME_PRICE_INR", "HARMONIZATION_PRICE_INR", default="1499"))
    CHECK_NAME_PRICE_PAISE: int = int(
        get_env_val(
            "CHECK_NAME_PRICE_PAISE",
            "HARMONIZATION_PRICE_PAISE",
            default=str(int(get_env_val("CHECK_NAME_PRICE_INR", "HARMONIZATION_PRICE_INR", default="1499")) * 100)
        )
    )

    # Tier 2: 9x9 Driver-Conductor Matrix Table
    DC_MATRIX_PRICE_INR: int = int(get_env_val("DC_MATRIX_PRICE_INR", default="19"))
    DC_MATRIX_PRICE_PAISE: int = int(
        get_env_val(
            "DC_MATRIX_PRICE_PAISE",
            default=str(int(get_env_val("DC_MATRIX_PRICE_INR", default="19")) * 100)
        )
    )

    # Tier 3: Chaldean Alphabet Chart & Vibration Archive
    CHALDEAN_CHART_PRICE_INR: int = int(get_env_val("CHALDEAN_CHART_PRICE_INR", default="19"))
    CHALDEAN_CHART_PRICE_PAISE: int = int(
        get_env_val(
            "CHALDEAN_CHART_PRICE_PAISE",
            default=str(int(get_env_val("CHALDEAN_CHART_PRICE_INR", default="19")) * 100)
        )
    )

    # Backward compatibility aliases
    HARMONIZATION_PRICE_INR: int = CHECK_NAME_PRICE_INR
    HARMONIZATION_PRICE_PAISE: int = CHECK_NAME_PRICE_PAISE
    MATRIX_CHART_PRICE_INR: int = DC_MATRIX_PRICE_INR
    MATRIX_CHART_PRICE_PAISE: int = DC_MATRIX_PRICE_PAISE

    # Tier 4: Sacred Gemstone Bracelet Store Pricing
    GEMSTONE_PRICE_INR: int = int(get_env_val("GEMSTONE_PRICE_INR", default="1499"))
    GEMSTONE_PRICE_PAISE: int = int(
        get_env_val(
            "GEMSTONE_PRICE_PAISE",
            default=str(int(get_env_val("GEMSTONE_PRICE_INR", default="1499")) * 100),
        )
    )

    # Support Contact Info
    SUPPORT_WHATSAPP: str = get_env_val("SUPPORT_WHATSAPP", default="919836394217").strip()
    SUPPORT_EMAIL: str = get_env_val("SUPPORT_EMAIL", default="support@numerologyofortune.com").strip()


    # SMTP Configuration (Configured via .env; never hardcode credentials)
    SMTP_HOST: str = get_env_val("SMTP_HOST", default="smtp.gmail.com")
    SMTP_PORT: int = int(get_env_val("SMTP_PORT", default="587"))
    SMTP_USER: str = get_env_val("SMTP_USER", "mail from", default="")
    SMTP_PASSWORD: str = get_env_val(
        "SMTP_PASSWORD", "samtp pass", "smtp_pass", "samtp_pass", default=""
    ).replace(" ", "")
    MAIL_FROM: str = get_env_val(
        "MAIL_FROM", "mail from", "mail_from", default=""
    ).strip()

    CORS_ORIGINS: list[str] = [
        origin.strip()
        for origin in get_env_val(
            "CORS_ORIGINS",
            default=(
                "https://numerologyofortune.com,https://www.numerologyofortune.com"
                if get_env_val("APP_ENV", default="development").lower() == "production"
                else "https://numerologyofortune.com,https://www.numerologyofortune.com,http://localhost:3000,http://127.0.0.1:3000"
            ),
        ).split(",")
        if origin.strip()
    ]

    DATA_DIR: Path = BASE_DIR / "app" / "data"

settings = Settings()
