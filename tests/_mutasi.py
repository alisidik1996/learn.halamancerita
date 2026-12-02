"""Uji mutasi: matikan satu guardrail, tes yang relevan HARUS gagal. Bukan bagian suite normal (awalan _)."""
import io
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import chat_server as cs
import test_chat_server as T


def jalankan(nama_kelas, nama_tes):
    suite = unittest.TestSuite([getattr(T, nama_kelas)(nama_tes)])
    r = unittest.TextTestRunner(stream=io.StringIO()).run(suite)
    return r.wasSuccessful()


MUTASI = [
    ("gerbang in_scope dimatikan", "parse_model_json", lambda t: (True, json.loads(t)["answer"]), ("TestGuardrails", "test_luar_cakupan_ditolak_dengan_teks_baku")),
    ("fail-closed dimatikan", "parse_model_json", lambda t: (True, t), ("TestGuardrails", "test_balasan_bukan_json_fail_closed")),
    ("filter injeksi dimatikan", "INJECTION_RE", __import__("re").compile(r"^\b$"), ("TestGuardrails", "test_injeksi_jelas_diblok_tanpa_memanggil_llm")),
    ("deteksi bocor solusi dimatikan", "leaks_solution", lambda *a: False, ("TestGuardrails", "test_solusi_lengkap_dibuang_dari_jawaban")),
    ("batas laju dimatikan", "check_rate", lambda cfg: None, ("TestBatasDanError", "test_batas_per_menit")),
    ("netralisasi tag dimatikan", "_neutralize", lambda s: s, ("TestGuardrails", "test_tag_pembatas_dinetralkan")),
    ("penyaringan riwayat dimatikan", "_clean_history", lambda raw: [m for m in raw if isinstance(m, dict)], ("TestGuardrails", "test_riwayat_disaring")),
    ("fallback structured output dimatikan", "_adapt", lambda *a: False, ("TestVerboo", "test_structured_output_tidak_ada_di_paket_langganan")),
    ("pemilihan model otomatis dirusak", "pick_model", lambda m: m[0], ("TestVerboo", "test_model_dipilih_otomatis_dari_models_dan_di_cache")),
    ("Retry-After diabaikan", "_retry_after", lambda h: None, ("TestVerboo", "test_429_retry_after_pendek_ditunggu_lalu_diulang")),
    ("link syarat penggunaan tak difilter", "_map_http_error", lambda code, info, ra, cfg: cs.LLMError(502, "Buka: " + info.get("accept_url", "")), ("TestVerboo", "test_428_syarat_penggunaan_hanya_tautan_verboo_yang_ditampilkan")),
]

T.Base.setUpClass()
try:
    gagal = 0
    for label, attr, pengganti, (kls, tes) in MUTASI:
        asli = getattr(cs, attr)
        setattr(cs, attr, pengganti)
        try:
            lolos = jalankan(kls, tes)
        finally:
            setattr(cs, attr, asli)
        status = "TERDETEKSI (tes gagal, bagus)" if not lolos else "LOLOS DIAM-DIAM (tes lemah!)"
        gagal += lolos
        print(f"{label:38s} -> {status}")
    print("kondisi normal kembali:", jalankan("TestGuardrails", "test_luar_cakupan_ditolak_dengan_teks_baku"))
    sys.exit(1 if gagal else 0)
finally:
    T.Base.tearDownClass()
