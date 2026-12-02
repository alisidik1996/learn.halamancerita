"""Menampilkan model yang boleh dipakai key-mu (GET /models), lalu menandai yang dipilih tutor.

Jalankan dari folder app:   python list_models.py

Daftar model bergantung pada key (paket atau saldo) sehingga hanya bisa dilihat dengan key milikmu.
Key dibaca dari file .env dan tidak pernah dicetak.
"""
import sys

import chat_server as cs


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    cfg = cs.config()
    if not cfg["key"]:
        print("Key belum diatur. Salin .env.example menjadi .env lalu isi VERBOO_API_KEY (atau OPENAI_API_KEY).")
        return 1
    print(f"Penyedia : {cfg['provider']}  ({cfg['base']})")
    try:
        models = cs.list_models(cfg, use_cache=False)
    except cs.LLMError as e:
        print("Gagal mengambil daftar model:", e.message)
        return 1
    if not models:
        print("Penyedia tidak mengembalikan model apa pun untuk key ini.")
        return 1

    if cfg["model"]:
        used, how = cfg["model"], "diatur di .env"
    else:
        picked = cs.pick_model(models)
        used, how = (picked["id"] if picked else "(tidak ada yang cocok)"), "dipilih otomatis"
    print(f"Dipakai  : {used}  ({how})\n")

    print(f"{'ID model':38s} {'konteks':>9s}  {'vision':6s}  reasoning")
    print("-" * 78)
    for m in models:
        r = m.get("reasoning")
        rs = ",".join(r.get("effort_levels", [])) if isinstance(r, dict) else "-"
        ctx = str(m.get("context_window") or "?")
        mark = "*" if m["id"] == used else " "
        print(f"{mark}{m['id']:37s} {ctx:>9s}  {'ya' if m.get('vision') else '-':6s}  {rs}")
    print("\n* = model yang dipakai tutor. Untuk memilih sendiri, isi VERBOO_MODEL=<ID model> di file .env.")
    print("Tips: model tanpa reasoning lebih cepat dan hemat untuk tanya-jawab materi.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
