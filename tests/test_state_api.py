"""Tes API penyimpanan (/api/state) lewat server HTTP sungguhan + SQLite sungguhan (file sementara)."""
import http.client
import http.server
import json
import os
import sqlite3
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

APP = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(APP))
import start      # noqa: E402
import store_db   # noqa: E402


def serve():
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), start.Handler)
    start.Handler.port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv


class Api(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self._old = os.environ.get("DS_DB_PATH")
        self.dbfile = Path(self.tmp.name) / "belajar.db"
        os.environ["DS_DB_PATH"] = str(self.dbfile)
        store_db._ready.clear()
        self.srv = serve()
        self.port = self.srv.server_address[1]
        self.base = f"http://127.0.0.1:{self.port}"

    def tearDown(self):
        self.srv.shutdown(); self.srv.server_close()
        if self._old is None:
            os.environ.pop("DS_DB_PATH", None)
        else:
            os.environ["DS_DB_PATH"] = self._old
        store_db._ready.clear()
        self.tmp.cleanup()

    def req(self, method, path, body=None, headers=None, raw=None):
        data = raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
        h = {"Content-Type": "application/json"} if method == "POST" else {}
        h.update(headers or {})
        r = urllib.request.Request(self.base + path, data=data, headers=h, method=method)
        try:
            with urllib.request.urlopen(r, timeout=10) as resp:
                txt = resp.read().decode()
                return resp.status, (json.loads(txt) if txt.startswith("{") else txt), resp.headers
        except urllib.error.HTTPError as e:
            txt = e.read().decode()
            try:
                return e.code, json.loads(txt), e.headers
            except ValueError:
                return e.code, txt, e.headers

    def put(self, *ops):
        return self.req("POST", "/api/state", {"ops": list(ops)})


class TestBacaTulis(Api):
    def test_awal_kosong_lalu_simpan_dan_baca(self):
        s, d, _ = self.req("GET", "/api/state")
        self.assertEqual((s, d["ok"], d["state"], d["schema"]), (200, True, {}, store_db.SCHEMA_VERSION))
        s, d, _ = self.put({"ns": "done", "k": "py-1", "v": True}, {"ns": "kv", "k": "current", "v": "py-3"})
        self.assertEqual((s, d), (200, {"ok": True, "applied": 2}))
        self.assertEqual(self.req("GET", "/api/state")[1]["state"], {"done": {"py-1": True}, "kv": {"current": "py-3"}})
        self.put({"ns": "done", "k": "py-1", "del": True})
        self.assertEqual(self.req("GET", "/api/state")[1]["state"], {"kv": {"current": "py-3"}})

    def test_unicode_dan_nilai_besar_yang_masih_diizinkan(self):
        teks = "Catatan \u00e9\u4e2d\U0001F600\n" * 20
        besar = "x" * 40_000
        self.put({"ns": "notes", "k": "py-1", "v": teks}, *[{"ns": "code", "k": f"l{i}", "v": besar} for i in range(15)])
        st = self.req("GET", "/api/state")[1]["state"]
        self.assertEqual(st["notes"]["py-1"], teks)
        self.assertEqual(len(st["code"]), 15)

    def test_data_bertahan_setelah_server_dimulai_ulang(self):
        self.put({"ns": "progress", "k": "k3-m0-b1", "v": True}, {"ns": "quiz", "k": "py-ujian", "v": 86})
        self.srv.shutdown(); self.srv.server_close()
        store_db._ready.clear()                                                # seperti proses baru
        self.srv = serve(); self.port = self.srv.server_address[1]; self.base = f"http://127.0.0.1:{self.port}"
        self.assertEqual(self.req("GET", "/api/state")[1]["state"], {"progress": {"k3-m0-b1": True}, "quiz": {"py-ujian": 86}})
        c = sqlite3.connect(str(self.dbfile))                                  # dan benar-benar ada di file SQLite
        try:
            self.assertEqual(c.execute("SELECT COUNT(*) FROM state").fetchone()[0], 2)
        finally:
            c.close()

    def test_batch_tidak_valid_tidak_menulis_apa_pun(self):
        s, d, _ = self.put({"ns": "done", "k": "bagus", "v": True}, {"ns": "asing", "k": "x", "v": 1})
        self.assertEqual(s, 400); self.assertFalse(d["ok"])
        self.assertEqual(self.req("GET", "/api/state")[1]["state"], {})


class TestImpor(Api):
    def test_impor_dan_tidak_menimpa(self):
        self.put({"ns": "done", "k": "py-1", "v": "BARU"})
        s, d, _ = self.req("POST", "/api/state/import", {"data": {"done": {"py-1": True, "py-2": True}, "kv": {"days": ["2025-01-01"]}}})
        self.assertEqual((s, d["ok"], d["imported"], d["skipped"]), (200, True, 2, 1))
        self.assertEqual(d["state"]["done"], {"py-1": "BARU", "py-2": True})
        self.assertEqual(d["state"]["kv"]["days"], ["2025-01-01"])

    def test_impor_tidak_valid(self):
        for body in ({"data": "x"}, {"data": {"asing": {"a": 1}}}, {}, {"data": {"done": {"": 1}}}):
            s, d, _ = self.req("POST", "/api/state/import", body)
            self.assertEqual(s, 400, body)
        self.assertEqual(self.req("GET", "/api/state")[1]["state"], {})


class TestKeamanan(Api):
    def test_origin_dan_host_asing_ditolak(self):
        for method, path, body in [("GET", "/api/state", None), ("POST", "/api/state", {"ops": []}), ("POST", "/api/state/import", {"data": {}})]:
            s, d, _ = self.req(method, path, body, headers={"Origin": "http://evil.example"})
            self.assertEqual(s, 403, (method, path))
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=10)
        c.request("GET", "/api/state", headers={"Host": "evil.example"})
        self.assertEqual(c.getresponse().status, 403)                          # DNS rebinding
        self.assertEqual(self.req("GET", "/api/state", headers={"Origin": f"http://localhost:{self.port}"})[0], 200)

    def test_content_type_ukuran_dan_json(self):
        self.assertEqual(self.req("POST", "/api/state", raw=b'{"ops":[]}', headers={"Content-Type": "text/plain"})[0], 415)
        self.assertEqual(self.req("POST", "/api/state", raw=b"bukan json")[0], 400)
        self.assertEqual(self.req("POST", "/api/state", raw=b"[1,2]")[0], 400)
        self.assertEqual(self.req("POST", "/api/state", raw=b"x" * (start.STATE_MAX_BODY + 10))[0], 413)
        self.assertEqual(self.req("POST", "/api/state", body={"ops": "bukan list"})[0], 400)
        self.assertEqual(self.req("POST", "/api/state", body={"ops": [{"ns": "done", "k": "k", "v": 1}] * (store_db.MAX_OPS + 1)})[0], 400)

    def test_metode_dan_rute_lain(self):
        self.assertEqual(self.req("POST", "/api/state/lain", {})[0], 404)
        self.assertEqual(self.req("GET", "/api/state/import")[0], 404)         # impor hanya lewat POST
        self.assertEqual(self.req("HEAD", "/api/state")[0], 404)

    def test_file_database_tidak_pernah_disajikan(self):
        self.put({"ns": "notes", "k": "rahasia", "v": "isi pribadi"})
        probes = [APP / "zz-probe.db", APP / "zz-probe.sqlite", APP / "zz-probe.db-wal", APP / "zz-probe.db-shm"]
        for p in probes:
            p.write_bytes(b"SQLite format 3\x00 jangan-bocor")
        try:
            for path in ["/zz-probe.db", "/zz-probe.sqlite", "/zz-probe.db-wal", "/zz-probe.db-shm", "/.data/belajar.db",
                         "/%2edata/belajar.db", "/belajar.db", "/store_db.py"]:
                r = self.req("GET", path)
                self.assertEqual(r[0], 404, path)
                self.assertNotIn("jangan-bocor", str(r[1]))
        finally:
            for p in probes:
                p.unlink()

    def test_kegagalan_database_dipetakan_tanpa_membocorkan_detail(self):
        asli = store_db.apply_ops
        try:
            store_db.apply_ops = lambda ops: (_ for _ in ()).throw(sqlite3.OperationalError("database is locked: C:\\rahasia\\belajar.db"))
            s, d, _ = self.put({"ns": "done", "k": "a", "v": 1})
            self.assertEqual(s, 503); self.assertNotIn("rahasia", json.dumps(d))
            store_db.apply_ops = lambda ops: (_ for _ in ()).throw(sqlite3.DatabaseError("file is not a database: C:\\rahasia\\belajar.db"))
            s, d, _ = self.put({"ns": "done", "k": "a", "v": 1})
            self.assertEqual(s, 500); self.assertNotIn("rahasia", json.dumps(d))
        finally:
            store_db.apply_ops = asli
        asli_load = store_db.load_all
        try:
            store_db.load_all = lambda: (_ for _ in ()).throw(sqlite3.DatabaseError("rusak C:\\rahasia"))
            s, d, _ = self.req("GET", "/api/state")
            self.assertEqual(s, 500); self.assertNotIn("rahasia", json.dumps(d))
        finally:
            store_db.load_all = asli_load

    def test_cache_dan_header_keamanan(self):
        _, _, h = self.req("GET", "/api/state")
        self.assertEqual(h["X-Content-Type-Options"], "nosniff")
        self.assertIn("no-cache", h.get("Cache-Control", ""))                  # data pribadi tidak boleh di-cache


if __name__ == "__main__":
    unittest.main()
