"""Penyimpanan progres belajar di SQLite (modul sqlite3 bawaan Python, tanpa dependensi baru).

Lokasi file: .data/belajar.db di folder aplikasi (folder berawalan titik tidak pernah disajikan ke browser).
Ganti dengan variabel lingkungan DS_DB_PATH.

Skema:
  state(ns, k, v, updated_at)   satu baris per entri.   PRIMARY KEY (ns, k)
      ns = 'done' | 'progress' | 'code' | 'notes' | 'quiz' | 'chat'   (k = id pelajaran/butir)
      ns = 'kv'                                                       (k = nama pengaturan: current, last, days, pomo, ...)
      v  = nilai dalam JSON
  meta(key, value)              schema_version, last_import

Semua perubahan dalam satu permintaan ditulis dalam SATU transaksi: semua berhasil atau tidak ada yang berubah.
Semua SQL memakai parameter (tidak ada penyambungan string dari input pengguna).
"""
from __future__ import annotations

import json
import os
import sqlite3
import threading
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCHEMA_VERSION = 1
NAMESPACES = frozenset({"done", "progress", "code", "notes", "quiz", "chat", "kv"})
MAX_KEY = 200
MAX_VALUE_BYTES = 256 * 1024
MAX_OPS = 500
MAX_IMPORT_ENTRIES = 5000


class StateError(ValueError):
    """Input tidak valid (ditolak sebelum ada yang ditulis)."""


def db_path() -> Path:
    p = os.environ.get("DS_DB_PATH", "").strip()
    return Path(p) if p else ROOT / ".data" / "belajar.db"


_init_lock = threading.Lock()
_ready: set[str] = set()


def _ensure(path: Path) -> None:
    key = str(path)
    if key in _ready and path.exists():
        return
    with _init_lock:
        path.parent.mkdir(parents=True, exist_ok=True)
        conn = sqlite3.connect(key, timeout=5.0)
        try:
            conn.execute("PRAGMA journal_mode=WAL")
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS state (
                    ns TEXT NOT NULL,
                    k TEXT NOT NULL,
                    v TEXT NOT NULL,
                    updated_at TEXT NOT NULL,
                    PRIMARY KEY (ns, k)
                ) WITHOUT ROWID;
                CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
                """
            )
            conn.execute("INSERT OR IGNORE INTO meta(key, value) VALUES('schema_version', ?)", (str(SCHEMA_VERSION),))
            conn.commit()
        finally:
            conn.close()
        _ready.add(key)


def connect() -> sqlite3.Connection:
    """Satu koneksi per permintaan (sqlite3 tidak boleh dibagi antar thread); murah dan aman."""
    path = db_path()
    _ensure(path)
    conn = sqlite3.connect(str(path), timeout=5.0)
    conn.execute("PRAGMA busy_timeout=5000")
    conn.execute("PRAGMA synchronous=NORMAL")
    return conn


def _now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _check_target(ns, k) -> None:
    if ns not in NAMESPACES:
        raise StateError("Namespace tidak dikenal.")
    if not isinstance(k, str) or not k or len(k) > MAX_KEY:
        raise StateError(f"Kunci harus berupa teks 1-{MAX_KEY} karakter.")


def _encode(v) -> str:
    try:
        s = json.dumps(v, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
    except (TypeError, ValueError):
        raise StateError("Nilai bukan JSON yang valid.")
    if len(s.encode("utf-8")) > MAX_VALUE_BYTES:
        raise StateError("Nilai terlalu besar.")
    return s


def load_all() -> dict:
    """{ns: {k: nilai}}. Baris yang rusak (bukan JSON) dilewati, bukan membuat seluruh pemuatan gagal."""
    conn = connect()
    try:
        rows = conn.execute("SELECT ns, k, v FROM state").fetchall()
    finally:
        conn.close()
    out: dict = {}
    for ns, k, v in rows:
        try:
            out.setdefault(ns, {})[k] = json.loads(v)
        except ValueError:
            continue
    return out


def apply_ops(ops) -> int:
    """ops: [{ns, k, v}] untuk simpan, atau [{ns, k, del: true}] untuk hapus. Atomik per permintaan."""
    if not isinstance(ops, list):
        raise StateError("ops harus berupa daftar.")
    if len(ops) > MAX_OPS:
        raise StateError(f"Terlalu banyak operasi (maksimal {MAX_OPS}).")
    prepared = []
    for op in ops:
        if not isinstance(op, dict):
            raise StateError("Setiap operasi harus berupa objek.")
        ns, k = op.get("ns"), op.get("k")
        _check_target(ns, k)
        if op.get("del") is True:
            prepared.append(("del", ns, k, None))
        elif "v" in op:
            prepared.append(("put", ns, k, _encode(op["v"])))
        else:
            raise StateError("Operasi harus punya 'v' atau 'del'.")
    if not prepared:
        return 0
    now = _now()
    conn = connect()
    try:
        with conn:                                   # satu transaksi: commit bila semua lolos, rollback bila ada yang gagal
            for kind, ns, k, v in prepared:
                if kind == "put":
                    conn.execute(
                        "INSERT INTO state(ns, k, v, updated_at) VALUES(?,?,?,?) "
                        "ON CONFLICT(ns, k) DO UPDATE SET v=excluded.v, updated_at=excluded.updated_at",
                        (ns, k, v, now),
                    )
                else:
                    conn.execute("DELETE FROM state WHERE ns=? AND k=?", (ns, k))
    finally:
        conn.close()
    return len(prepared)


def import_legacy(data) -> dict:
    """Impor data lama dari localStorage browser: {ns: {k: nilai}}.

    INSERT OR IGNORE: entri yang SUDAH ada di database tidak pernah ditimpa, jadi aman dijalankan dari beberapa browser
    atau diulang. Mengembalikan jumlah yang diimpor dan yang dilewati."""
    if not isinstance(data, dict):
        raise StateError("data harus berupa objek {namespace: {kunci: nilai}}.")
    flat = []
    for ns, entries in data.items():
        if not isinstance(entries, dict):
            raise StateError("Isi namespace harus berupa objek.")
        for k, v in entries.items():
            _check_target(ns, k)
            flat.append((ns, k, _encode(v)))
    if len(flat) > MAX_IMPORT_ENTRIES:
        raise StateError("Terlalu banyak entri untuk diimpor.")
    now = _now()
    imported = 0
    conn = connect()
    try:
        with conn:
            for ns, k, v in flat:
                cur = conn.execute("INSERT OR IGNORE INTO state(ns, k, v, updated_at) VALUES(?,?,?,?)", (ns, k, v, now))
                imported += cur.rowcount
            conn.execute("INSERT INTO meta(key, value) VALUES('last_import', ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", (now,))
    finally:
        conn.close()
    return {"imported": imported, "skipped": len(flat) - imported}
