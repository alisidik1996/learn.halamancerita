"""Tes lapisan SQLite (store_db). Jalankan dari folder app:  python -m unittest discover -s tests -v"""
import json
import os
import sqlite3
import sys
import tempfile
import threading
import unittest
from pathlib import Path

APP = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(APP))
import store_db as db  # noqa: E402


class DbCase(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self._old = os.environ.get("DS_DB_PATH")
        self.path = Path(self.tmp.name) / "folder-baru" / "t.db"          # foldernya belum ada: harus dibuat otomatis
        os.environ["DS_DB_PATH"] = str(self.path)
        db._ready.clear()

    def tearDown(self):
        if self._old is None:
            os.environ.pop("DS_DB_PATH", None)
        else:
            os.environ["DS_DB_PATH"] = self._old
        db._ready.clear()
        self.tmp.cleanup()

    def raw(self, sql, *args):
        c = sqlite3.connect(str(self.path))
        try:
            return c.execute(sql, args).fetchall()
        finally:
            c.close()


class TestSkemaDanDasar(DbCase):
    def test_membuat_folder_file_skema_dan_wal(self):
        self.assertEqual(db.load_all(), {})
        self.assertTrue(self.path.exists())
        tabel = {r[0] for r in self.raw("SELECT name FROM sqlite_master WHERE type='table'")}
        self.assertTrue({"state", "meta"} <= tabel)
        self.assertEqual(self.raw("PRAGMA journal_mode")[0][0].lower(), "wal")
        self.assertEqual(self.raw("SELECT value FROM meta WHERE key='schema_version'")[0][0], str(db.SCHEMA_VERSION))

    def test_init_berulang_tidak_merusak_data(self):
        db.apply_ops([{"ns": "done", "k": "py-1", "v": True}])
        db._ready.clear()
        db.load_all(); db.load_all()
        self.assertEqual(db.load_all(), {"done": {"py-1": True}})

    def test_simpan_dan_baca_berbagai_tipe(self):
        nilai = {"b": True, "s": "halo \u00e9 \u4e2d\u6587 \U0001F600", "n": 3.5, "l": [1, "dua", None, {"x": 1}], "o": {"a": {"b": []}}, "z": 0}
        db.apply_ops([{"ns": "kv", "k": k, "v": v} for k, v in nilai.items()])
        self.assertEqual(db.load_all(), {"kv": nilai})

    def test_timpa_dan_hapus(self):
        db.apply_ops([{"ns": "notes", "k": "py-1", "v": "satu"}])
        db.apply_ops([{"ns": "notes", "k": "py-1", "v": "dua"}])
        self.assertEqual(db.load_all()["notes"]["py-1"], "dua")
        self.assertEqual(len(self.raw("SELECT * FROM state")), 1)
        db.apply_ops([{"ns": "notes", "k": "py-1", "del": True}])
        self.assertEqual(db.load_all(), {})
        db.apply_ops([{"ns": "notes", "k": "tidak-ada", "del": True}])          # menghapus yang tak ada: tidak error

    def test_updated_at_iso_utc(self):
        db.apply_ops([{"ns": "done", "k": "a", "v": True}])
        ts = self.raw("SELECT updated_at FROM state")[0][0]
        self.assertRegex(ts, r"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+00:00$")

    def test_baris_rusak_dilewati(self):
        db.apply_ops([{"ns": "done", "k": "ok", "v": True}])
        c = sqlite3.connect(str(self.path)); c.execute("INSERT INTO state VALUES('done','rusak','{bukan json','x')"); c.commit(); c.close()
        self.assertEqual(db.load_all(), {"done": {"ok": True}})

    def test_data_bertahan_setelah_koneksi_dan_cache_hilang(self):
        db.apply_ops([{"ns": "quiz", "k": "py-ujian", "v": 86}])
        db._ready.clear()
        self.assertEqual(db.load_all(), {"quiz": {"py-ujian": 86}})

    def test_file_dihapus_saat_berjalan_dibuat_ulang(self):
        db.apply_ops([{"ns": "done", "k": "a", "v": True}])
        for suffix in ("", "-wal", "-shm"):
            p = Path(str(self.path) + suffix)
            if p.exists():
                p.unlink()
        db.apply_ops([{"ns": "done", "k": "b", "v": True}])
        self.assertEqual(db.load_all(), {"done": {"b": True}})


class TestValidasi(DbCase):
    def bad(self, ops):
        with self.assertRaises(db.StateError):
            db.apply_ops(ops)

    def test_input_tidak_valid_ditolak(self):
        self.bad("bukan list")
        self.bad([1])
        self.bad([{"ns": "asing", "k": "x", "v": 1}])
        self.bad([{"ns": "done", "k": "", "v": 1}])
        self.bad([{"ns": "done", "k": "x" * (db.MAX_KEY + 1), "v": 1}])
        self.bad([{"ns": "done", "k": 5, "v": 1}])
        self.bad([{"ns": "done", "k": "x"}])                                   # tanpa v dan del
        self.bad([{"ns": "done", "k": "x", "v": float("nan")}])
        self.bad([{"ns": "done", "k": "x", "v": "a" * (db.MAX_VALUE_BYTES + 1)}])
        self.bad([{"ns": "done", "k": "x", "v": 1}] * (db.MAX_OPS + 1))
        self.assertEqual(db.load_all(), {})

    def test_satu_operasi_buruk_membatalkan_seluruh_batch(self):
        with self.assertRaises(db.StateError):
            db.apply_ops([{"ns": "done", "k": "bagus", "v": True}, {"ns": "asing", "k": "x", "v": 1}])
        self.assertEqual(db.load_all(), {})

    def test_rollback_bila_basis_data_gagal_di_tengah_transaksi(self):
        db.apply_ops([{"ns": "done", "k": "awal", "v": True}])

        class Bungkus:
            """Meneruskan ke koneksi asli tetapi gagal pada INSERT kedua (meniru disk penuh / terkunci)."""
            def __init__(self, real): self.real, self.n = real, 0
            def __enter__(self): return self.real.__enter__()
            def __exit__(self, *a): return self.real.__exit__(*a)
            def close(self): self.real.close()
            def execute(self, sql, *a):
                if sql.lstrip().startswith("INSERT INTO state"):
                    self.n += 1
                    if self.n == 2:
                        raise sqlite3.OperationalError("disk I/O error (simulasi)")
                return self.real.execute(sql, *a)

        asli = db.connect
        db.connect = lambda: Bungkus(asli())
        try:
            with self.assertRaises(sqlite3.OperationalError):
                db.apply_ops([{"ns": "done", "k": "satu", "v": 1}, {"ns": "done", "k": "dua", "v": 2}, {"ns": "done", "k": "awal", "del": True}])
        finally:
            db.connect = asli
        self.assertEqual(db.load_all(), {"done": {"awal": True}})              # tidak ada yang separuh tertulis, yang lama utuh

    def test_sql_injection_tersimpan_sebagai_teks_biasa(self):
        k = "x'); DROP TABLE state;--"
        v = "'; DELETE FROM state; --"
        db.apply_ops([{"ns": "notes", "k": k, "v": v}, {"ns": "kv", "k": "aman", "v": 1}])
        self.assertEqual(db.load_all(), {"notes": {k: v}, "kv": {"aman": 1}})
        self.assertEqual(len(self.raw("SELECT * FROM state")), 2)


class TestImporLama(DbCase):
    def test_impor_mengisi_basis_data_kosong(self):
        r = db.import_legacy({"done": {"py-1": True, "py-3": True}, "kv": {"current": "py-3", "days": ["2025-01-01"]}})
        self.assertEqual(r, {"imported": 4, "skipped": 0})
        self.assertEqual(db.load_all()["kv"]["days"], ["2025-01-01"])
        self.assertTrue(self.raw("SELECT value FROM meta WHERE key='last_import'"))

    def test_impor_tidak_pernah_menimpa_data_yang_sudah_ada(self):
        db.apply_ops([{"ns": "done", "k": "py-1", "v": "BARU"}, {"ns": "kv", "k": "current", "v": "np-1"}])
        r = db.import_legacy({"done": {"py-1": True, "py-2": True}, "kv": {"current": "py-3"}})
        self.assertEqual(r, {"imported": 1, "skipped": 2})
        s = db.load_all()
        self.assertEqual((s["done"]["py-1"], s["kv"]["current"], s["done"]["py-2"]), ("BARU", "np-1", True))

    def test_impor_ulang_tidak_mengubah_apa_pun(self):
        data = {"notes": {"py-1": "catatan"}}
        db.import_legacy(data)
        self.assertEqual(db.import_legacy(data), {"imported": 0, "skipped": 1})

    def test_impor_tidak_valid_ditolak_seluruhnya(self):
        for bad in ("teks", [], {"done": "bukan objek"}, {"asing": {"a": 1}}, {"done": {"": 1}}):
            with self.assertRaises(db.StateError):
                db.import_legacy(bad)
        with self.assertRaises(db.StateError):
            db.import_legacy({"done": {"ok": 1}, "asing": {"a": 1}})
        self.assertEqual(db.load_all(), {})

    def test_impor_batas_jumlah_entri(self):
        with self.assertRaises(db.StateError):
            db.import_legacy({"code": {f"k{i}": 1 for i in range(db.MAX_IMPORT_ENTRIES + 1)}})


class TestKonkurensi(DbCase):
    def test_banyak_thread_menulis_bersamaan(self):
        db.load_all()
        galat = []

        def kerja(n):
            try:
                for i in range(40):
                    db.apply_ops([{"ns": "code", "k": f"t{n}-{i}", "v": f"kode {n} {i}"}, {"ns": "kv", "k": "dipakai-bersama", "v": n}])
            except Exception as e:                                             # noqa: BLE001
                galat.append(repr(e))

        ts = [threading.Thread(target=kerja, args=(n,)) for n in range(8)]
        [t.start() for t in ts]; [t.join() for t in ts]
        self.assertEqual(galat, [])
        s = db.load_all()
        self.assertEqual(len(s["code"]), 8 * 40)
        self.assertIn(s["kv"]["dipakai-bersama"], range(8))                    # salah satu penulis menang; tidak rusak
        self.assertEqual(self.raw("PRAGMA integrity_check")[0][0], "ok")


if __name__ == "__main__":
    unittest.main()
