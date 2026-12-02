"""Menjalankan aplikasi belajar di http://localhost:8787

Selain menyajikan file statis, server ini:
  * menyimpan progres, kode, catatan, dan pengaturan belajar di SQLite (lihat store_db.py),
    sehingga data tidak lagi bergantung pada browser atau port yang dipakai;
  * menjadi proxy aman untuk fitur Tutor AI (lihat chat_server.py). API key hanya dibaca dari .env atau environment.
"""
import http.server
import json
import os
import socket
import sys
import webbrowser
from urllib.parse import unquote, urlsplit

import chat_server
import sqlite3
import store_db

PORT = int(os.environ.get("DS_PORT", "8787"))
ROOT = os.path.dirname(os.path.abspath(__file__))
MAX_BODY = 32 * 1024                 # /api/chat
STATE_MAX_BODY = 1024 * 1024         # /api/state (kode dan catatan bisa panjang)


def port_free(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        return s.connect_ex(("127.0.0.1", port)) != 0


class Handler(http.server.SimpleHTTPRequestHandler):
    """File statis + /api/chat. File rahasia dan kode server tidak pernah disajikan."""

    port = PORT   # diganti saat server dibuat

    # Jangan bergantung pada registri Windows: di beberapa komputer .js terbaca "text/plain",
    # dan dengan header nosniff browser akan menolak menjalankan skripnya.
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css",
        ".html": "text/html; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    # ---- keamanan file statis
    def _blocked(self) -> bool:
        parts = [p for p in unquote(urlsplit(self.path).path).split("/") if p]
        for p in parts:
            low = p.lower()
            if low.startswith(".") or low.endswith((".py", ".pyc", ".bat", ".env", ".example", ".db", ".sqlite", ".sqlite3", "-wal", "-shm", "-journal")) or low in ("__pycache__", "tests"):
                return True
        return False

    def list_directory(self, path):   # jangan bocorkan daftar file
        self.send_error(404, "Not found")
        return None

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-cache")   # selalu ambil versi terbaru saat belajar/ubah materi
        super().end_headers()

    # ---- API
    def _origin_ok(self) -> bool:
        """Tolak halaman web lain yang mencoba memakai proxy ini (CSRF / DNS rebinding)."""
        allowed_hosts = {f"localhost:{self.port}", f"127.0.0.1:{self.port}"}
        if (self.headers.get("Host") or "").lower() not in allowed_hosts:
            return False
        origin = self.headers.get("Origin")
        return origin is None or origin.lower() in {f"http://{h}" for h in allowed_hosts}

    def _json(self, status: int, obj: dict) -> None:
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/chat/status":
            if not self._origin_ok():
                return self._json(403, {"ok": False, "error": "Asal permintaan tidak diizinkan."})
            return self._json(200, chat_server.status_info())
        if path == "/api/state":
            if not self._origin_ok():
                return self._json(403, {"ok": False, "error": "Asal permintaan tidak diizinkan."})
            try:
                return self._json(200, {"ok": True, "state": store_db.load_all(), "schema": store_db.SCHEMA_VERSION})
            except sqlite3.Error as e:
                sys.stderr.write(f"[db] gagal membaca: {type(e).__name__}\n")
                return self._json(500, {"ok": False, "error": "Database belajar tidak bisa dibaca."})
        if path.startswith("/api/") or self._blocked():
            return self.send_error(404, "Not found")
        return super().do_GET()

    def do_HEAD(self):
        if urlsplit(self.path).path.startswith("/api/") or self._blocked():
            return self.send_error(404, "Not found")
        return super().do_HEAD()

    POST_LIMITS = {"/api/chat": MAX_BODY, "/api/state": STATE_MAX_BODY, "/api/state/import": STATE_MAX_BODY}

    def _state_post(self, path: str, raw: bytes):
        try:
            body = json.loads(raw.decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            return 400, {"ok": False, "error": "Permintaan tidak valid."}
        if not isinstance(body, dict):
            return 400, {"ok": False, "error": "Permintaan tidak valid."}
        try:
            if path == "/api/state":
                return 200, {"ok": True, "applied": store_db.apply_ops(body.get("ops"))}
            result = store_db.import_legacy(body.get("data"))
            return 200, {"ok": True, **result, "state": store_db.load_all()}
        except store_db.StateError as e:
            return 400, {"ok": False, "error": str(e)}
        except sqlite3.OperationalError as e:      # terkunci / disk bermasalah: bisa dicoba lagi
            sys.stderr.write(f"[db] sibuk: {type(e).__name__}\n")
            return 503, {"ok": False, "error": "Database sedang sibuk. Coba lagi."}
        except sqlite3.Error as e:
            sys.stderr.write(f"[db] gagal menulis: {type(e).__name__}\n")
            return 500, {"ok": False, "error": "Database belajar bermasalah."}

    def do_POST(self):
        path = urlsplit(self.path).path
        limit = self.POST_LIMITS.get(path)
        if limit is None:
            return self.send_error(404, "Not found")
        if not self._origin_ok():
            return self._json(403, {"ok": False, "error": "Asal permintaan tidak diizinkan."})
        if "application/json" not in (self.headers.get("Content-Type") or "").lower():
            return self._json(415, {"ok": False, "error": "Content-Type harus application/json."})
        try:
            n = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            n = -1
        if n <= 0 or n > limit:
            return self._json(413 if n > limit else 400, {"ok": False, "error": "Ukuran permintaan tidak valid."})
        raw = self.rfile.read(n)
        status, obj = chat_server.handle_chat(raw) if path == "/api/chat" else self._state_post(path, raw)
        return self._json(status, obj)

    def log_message(self, fmt, *args):   # log ringkas; jangan pernah mencetak isi permintaan
        first = str(args[0]) if args else ""
        if "/api/" in first and "/api/state" not in first:
            sys.stderr.write("[api] %s\n" % (first,))


def make_server(port: int) -> http.server.ThreadingHTTPServer:
    Handler.port = port
    return http.server.ThreadingHTTPServer(("127.0.0.1", port), Handler)


def main() -> None:
    if not port_free(PORT):
        sys.exit(
            f"Port {PORT} sedang dipakai program lain.\n"
            f"Jalankan dengan port lain, contoh (PowerShell): $env:DS_PORT=8790; python start.py"
        )
    store_db.load_all()                                   # buat file dan skema bila belum ada; gagal lebih awal jika tak bisa ditulis
    print(f"Penyimpanan: SQLite di {store_db.db_path()}")
    st = chat_server.status_info()
    if st["configured"]:
        print(f"Tutor AI aktif (penyedia: {st['provider_name']} - {st['provider']}, model: {st['model']}).")
        if st["model"] == "otomatis":
            print("  Model dipilih otomatis dari /models. Lihat pilihan dengan: python list_models.py")
    else:
        print("Tutor AI belum aktif: salin .env.example menjadi .env lalu isi VERBOO_API_KEY.")
    with make_server(PORT) as httpd:
        url = f"http://localhost:{PORT}"
        print(f"Aplikasi berjalan di {url}  (Ctrl+C untuk berhenti)")
        if not os.environ.get("DS_NO_BROWSER"):
            webbrowser.open(url)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer dihentikan.")


if __name__ == "__main__":
    main()
