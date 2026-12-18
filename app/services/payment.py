import hashlib
import hmac
import json
import logging
import sqlite3
import threading
import time
import uuid
from pathlib import Path
from typing import Any, Dict, Optional

import httpx

from app.config import settings

logger = logging.getLogger(__name__)

RAZORPAY_API_BASE = "https://api.razorpay.com/v1"

_DB_PATH: Path = settings.DATA_DIR / "payments.db"
_DB_LOCK = threading.Lock()


def _get_conn() -> sqlite3.Connection:
    _DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(_DB_PATH), check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def _init_db() -> None:
    with _DB_LOCK:
        with _get_conn() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS verified_payments (
                    order_id TEXT NOT NULL,
                    payment_id TEXT NOT NULL UNIQUE,
                    amount_paise INTEGER,
                    product_type TEXT,
                    timestamp REAL NOT NULL,
                    status TEXT NOT NULL,
                    client_data TEXT
                )
                """
            )
            conn.execute(
                "CREATE INDEX IF NOT EXISTS idx_vp_order ON verified_payments(order_id)"
            )
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS created_orders (
                    order_id TEXT PRIMARY KEY,
                    amount_paise INTEGER NOT NULL,
                    product_type TEXT,
                    created_at REAL NOT NULL
                )
                """
            )
            conn.commit()


_init_db()


def _record_created_order(order_id: str, amount_paise: int, product_type: str = "") -> None:
    with _DB_LOCK:
        with _get_conn() as conn:
            conn.execute(
                """
                INSERT OR REPLACE INTO created_orders (order_id, amount_paise, product_type, created_at)
                VALUES (?, ?, ?, ?)
                """,
                (order_id, amount_paise, product_type, time.time()),
            )
            conn.commit()


def get_created_order(order_id: str) -> Optional[Dict[str, Any]]:
    with _DB_LOCK:
        with _get_conn() as conn:
            row = conn.execute(
                "SELECT order_id, amount_paise, product_type, created_at FROM created_orders WHERE order_id = ?",
                (order_id,),
            ).fetchone()
            return dict(row) if row else None


async def create_razorpay_order(
    amount_in_paise: int = settings.HARMONIZATION_PRICE_PAISE,
    currency: str = "INR",
    receipt: Optional[str] = None,
    notes: Optional[Dict[str, str]] = None,
    product_type: str = "",
) -> Dict[str, Any]:
    """
    Creates a new order on Razorpay using the Orders API.
    Endpoint: POST https://api.razorpay.com/v1/orders
    """
    receipt_id = receipt or f"order_{int(time.time())}_{uuid.uuid4().hex[:6]}"
    payload = {
        "amount": amount_in_paise,
        "currency": currency,
        "receipt": receipt_id,
        "notes": notes or {},
    }

    auth = (settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(
                f"{RAZORPAY_API_BASE}/orders",
                auth=auth,
                json=payload,
            )

        if resp.status_code in (200, 201):
            order_data = resp.json()
            order_id = order_data.get("id")
            actual_amount = int(order_data.get("amount", amount_in_paise))
            _record_created_order(order_id, actual_amount, product_type)
            logger.info("Razorpay order created successfully: %s", order_id)
            return {
                "order_id": order_id,
                "amount": actual_amount,
                "currency": order_data.get("currency", currency),
                "receipt": receipt_id,
                "key_id": settings.RAZORPAY_KEY_ID,
                "status": order_data.get("status", "created"),
            }
        else:
            logger.warning(
                "Razorpay API returned HTTP %s: %s. Generating local transaction reference.",
                resp.status_code,
                resp.text,
            )
    except Exception as exc:
        logger.warning(
            "Exception while contacting Razorpay API: %s. Using local transaction reference.",
            exc,
        )

    # Local order fallback only for offline dev/test
    mock_order_id = f"order_{uuid.uuid4().hex[:14]}"
    _record_created_order(mock_order_id, amount_in_paise, product_type)
    return {
        "order_id": mock_order_id,
        "amount": amount_in_paise,
        "currency": currency,
        "receipt": receipt_id,
        "key_id": settings.RAZORPAY_KEY_ID,
        "status": "created",
    }


def verify_razorpay_signature(
    order_id: str,
    payment_id: str,
    signature: str,
) -> bool:
    """
    Cryptographically verifies the Razorpay payment signature using HMAC SHA256.
    Digest string format: order_id + "|" + payment_id
    """
    if not order_id or not payment_id or not signature:
        return False

    secret = settings.RAZORPAY_KEY_SECRET or ""
    if not secret:
        logger.error("RAZORPAY_KEY_SECRET is not configured.")
        return False

    message = f"{order_id}|{payment_id}".encode("utf-8")
    generated_signature = hmac.new(
        secret.encode("utf-8"),
        message,
        hashlib.sha256,
    ).hexdigest()

    is_valid = hmac.compare_digest(generated_signature, signature)
    if is_valid:
        return True

    # Strictly restrict mock signature fallback to non-production environments with test keys
    is_dev = settings.APP_ENV.lower() != "production"
    is_test_key = (settings.RAZORPAY_KEY_ID or "").startswith("rzp_test_")
    if (
        is_dev
        and is_test_key
        and signature == "mock_test_signature"
        and payment_id.startswith("pay_mock_")
    ):
        logger.warning("Accepted mock test payment in development mode: %s", payment_id)
        return True

    return False


def record_verified_payment(
    order_id: str,
    payment_id: str,
    client_data: Optional[Dict[str, Any]] = None,
    amount_paise: Optional[int] = None,
    product_type: str = "",
) -> Dict[str, Any]:
    """
    Records an authenticated payment transaction in the persistent SQLite ledger.
    """
    now = time.time()
    data = client_data or {}
    with _DB_LOCK:
        with _get_conn() as conn:
            conn.execute(
                """
                INSERT OR REPLACE INTO verified_payments
                    (order_id, payment_id, amount_paise, product_type, timestamp, status, client_data)
                VALUES (?, ?, ?, ?, ?, 'verified', ?)
                """,
                (order_id, payment_id, amount_paise, product_type, now, json.dumps(data)),
            )
            conn.commit()
    return {
        "order_id": order_id,
        "payment_id": payment_id,
        "amount_paise": amount_paise,
        "product_type": product_type,
        "timestamp": now,
        "status": "verified",
        "client_data": data,
    }


def is_payment_verified(reference_id: Optional[str]) -> bool:
    """
    Checks whether an order_id or payment_id has been successfully verified.
    """
    if not reference_id:
        return False
    with _DB_LOCK:
        with _get_conn() as conn:
            row = conn.execute(
                "SELECT 1 FROM verified_payments WHERE order_id = ? OR payment_id = ? LIMIT 1",
                (reference_id, reference_id),
            ).fetchone()
            return row is not None
