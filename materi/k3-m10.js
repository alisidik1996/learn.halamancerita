// Kelas 3 Python, Modul 10: Style Guide pada Python.
// Urutan: PEP 8 & keterbacaan -> penamaan -> tata letak (indentasi, panjang baris, import) -> komentar & docstring -> type hint & alat otomatis -> ujian.
Object.assign(window.MATERI, {
  'k3-m10-b1': A({
    judul: 'PEP 8 dan Pentingnya Kode yang Mudah Dibaca',
    tujuan: 'Kamu memahami apa itu PEP 8, kenapa gaya penulisan penting, dan prinsip Zen of Python.',
    isi: `<h3>Kode lebih sering dibaca daripada ditulis</h3>
<p>Kode ditulis sekali tetapi dibaca berkali-kali oleh rekan, penguji, dan dirimu sendiri di masa depan. <b>PEP 8</b> adalah panduan gaya resmi Python: aturan penamaan, indentasi, spasi, panjang baris, dan urutan import. Gaya yang seragam membuat tim bisa fokus pada logika, bukan format.</p>
<h3>Zen of Python</h3>
<p>Ketik <code>import this</code> untuk melihat prinsip desain Python, antara lain: <i>Beautiful is better than ugly</i>, <i>Explicit is better than implicit</i>, <i>Simple is better than complex</i>, <i>Readability counts</i>.</p>
<pre class="run"><code># sebelum
def f(a,b):return [x*b for x in a if x>0]
# sesudah
def kalikan_positif(angka, pengali):
    return [x * pengali for x in angka if x > 0]
print(f([1, -2, 3], 2) == kalikan_positif([1, -2, 3], 2))</code></pre>`,
    ringkasan: ['PEP 8 adalah panduan gaya resmi Python.', 'Gaya seragam memudahkan tim membaca dan meninjau kode.', 'Zen of Python: eksplisit, sederhana, dan mudah dibaca.'],
    tugas: '<p>Tulis ulang fungsi <code>f</code> di editor menjadi fungsi bernama <code>hitung_diskon(harga, persen)</code> yang mengembalikan harga setelah diskon, dengan nama dan spasi sesuai PEP 8.</p>',
    starter: 'def f(h,p):return h-h*p/100\n',
    solution: 'def hitung_diskon(harga, persen):\n    return harga - harga * persen / 100\n\nprint(hitung_diskon(20000, 10))\n',
    test: 'assert hitung_diskon(20000, 10) == 18000\nassert hitung_diskon(100, 0) == 100',
  }),

  'k3-m10-b2': A({
    judul: 'Konvensi Penamaan: snake_case, PascalCase, dan Konstanta',
    tujuan: 'Kamu bisa menamai variabel, fungsi, class, dan konstanta sesuai PEP 8 dengan nama yang bermakna.',
    isi: `<h3>Aturan PEP 8</h3>
<table><thead><tr><th>Jenis</th><th>Gaya</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Variabel, fungsi, method, modul</td><td>snake_case</td><td><code>total_belanja</code>, <code>hitung_pajak()</code></td></tr>
<tr><td>Class</td><td>PascalCase</td><td><code>RekeningTabungan</code></td></tr>
<tr><td>Konstanta</td><td>HURUF_BESAR</td><td><code>PAJAK_PPN = 0.11</code></td></tr>
<tr><td>Internal</td><td>diawali garis bawah</td><td><code>_cache</code></td></tr></tbody></table>
<h3>Nama yang bermakna</h3>
<ul><li>Nama menjelaskan isi: <code>harga_per_kg</code> lebih baik dari <code>h</code> atau <code>data2</code>.</li>
<li>Fungsi memakai kata kerja: <code>hitung_total</code>, <code>muat_data</code>.</li>
<li>Boolean berbentuk pertanyaan: <code>sudah_bayar</code>, <code>is_aktif</code>.</li>
<li>Hindari nama yang menimpa fungsi bawaan: <code>list</code>, <code>sum</code>, <code>str</code>, <code>id</code>.</li></ul>
<pre class="run"><code>import re
def gaya(nama):
    if re.fullmatch(r"[A-Z][A-Z0-9_]*", nama):
        return "konstanta"
    if re.fullmatch(r"[A-Z][a-zA-Z0-9]*", nama):
        return "PascalCase"
    if re.fullmatch(r"[a-z_][a-z0-9_]*", nama):
        return "snake_case"
    return "tidak standar"
for n in ["total_belanja", "RekeningTabungan", "PAJAK_PPN", "totalBelanja"]:
    print(n, "->", gaya(n))</code></pre>`,
    ringkasan: ['snake_case untuk variabel dan fungsi, PascalCase untuk class, HURUF_BESAR untuk konstanta.', 'Nama harus menjelaskan isi; fungsi memakai kata kerja.', 'Jangan menimpa nama fungsi bawaan seperti list atau sum.'],
    tugas: '<p>Tulis fungsi <code>ke_snake_case(nama)</code> yang mengubah camelCase atau PascalCase menjadi snake_case, misalnya <code>"totalBelanjaBulanan"</code> menjadi <code>"total_belanja_bulanan"</code>.</p>',
    starter: 'def ke_snake_case(nama):\n    return nama\n\nprint(ke_snake_case("totalBelanjaBulanan"))\n',
    solution: 'import re\n\ndef ke_snake_case(nama):\n    return re.sub(r"(?<!^)(?=[A-Z])", "_", nama).lower()\n\nprint(ke_snake_case("totalBelanjaBulanan"))\n',
    test: 'assert ke_snake_case("totalBelanjaBulanan") == "total_belanja_bulanan"\nassert ke_snake_case("HargaAkhir") == "harga_akhir"\nassert ke_snake_case("sudah") == "sudah"',
  }),

  'k3-m10-b3': A({
    judul: 'Tata Letak Kode: Indentasi, Panjang Baris, Spasi, dan Import',
    tujuan: 'Kamu bisa merapikan tata letak kode sesuai PEP 8: indentasi 4 spasi, panjang baris, spasi di sekitar operator, dan urutan import.',
    isi: `<h3>Aturan tata letak</h3>
<ul><li>Indentasi <b>4 spasi</b>, jangan campur tab dan spasi.</li>
<li>Panjang baris maksimal 79 karakter (banyak tim memakai 88 atau 100). Pecah baris panjang di dalam kurung.</li>
<li>Spasi di sekitar operator penugasan dan perbandingan: <code>x = a + b</code>; tanpa spasi pada argumen keyword: <code>f(x, sep=",")</code>.</li>
<li>Dua baris kosong antar fungsi/class tingkat atas, satu baris kosong antar method.</li>
<li>Import di awal berkas, satu per baris, berurutan: pustaka standar, pihak ketiga, lalu modul lokal.</li></ul>
<pre><code>import csv
import os

import pandas as pd

from utilitas import bersihkan


def total_omzet(baris_data, kolom_harga="harga", kolom_jumlah="jumlah"):
    return sum(
        int(b[kolom_harga]) * int(b[kolom_jumlah])
        for b in baris_data
    )</code></pre>
<pre class="run"><code>kode = "def f():\\n\\treturn 1\\n"
print("pakai tab:", "\\t" in kode)
baris = "x = " + "a + " * 30 + "b"
print("panjang baris:", len(baris), "melebihi 79?", len(baris) > 79)</code></pre>`,
    ringkasan: ['Indentasi 4 spasi dan baris tidak terlalu panjang.', 'Spasi di sekitar operator, tanpa spasi pada argumen keyword.', 'Import di awal: standar, pihak ketiga, lalu lokal.'],
    tugas: '<p>Tulis fungsi <code>baris_terlalu_panjang(kode, batas=79)</code> yang mengembalikan list nomor baris (mulai 1) yang panjangnya melebihi batas.</p>',
    starter: 'def baris_terlalu_panjang(kode, batas=79):\n    return []\n\nprint(baris_terlalu_panjang("a\\n" + "b" * 100))\n',
    solution: 'def baris_terlalu_panjang(kode, batas=79):\n    return [i for i, b in enumerate(kode.splitlines(), start=1) if len(b) > batas]\n\nprint(baris_terlalu_panjang("a\\n" + "b" * 100))\n',
    test: 'assert baris_terlalu_panjang("a\\n" + "b" * 100) == [2]\nassert baris_terlalu_panjang("x" * 79) == []\nassert baris_terlalu_panjang("xxxxx\\nyy", batas=3) == [1]',
  }),

  'k3-m10-b4': A({
    judul: 'Komentar dan Docstring yang Berguna',
    tujuan: 'Kamu bisa menulis komentar yang menjelaskan alasan dan docstring yang menjelaskan cara memakai fungsi.',
    isi: `<h3>Komentar</h3>
<p>Komentar menjelaskan <b>mengapa</b>, bukan <b>apa</b>. Kode yang jelas sudah menunjukkan apa yang dilakukan.</p>
<pre><code>i = i + 1          # tambah i dengan 1          (tidak berguna)
batas = 0.8 * kapasitas  # sisakan 20% untuk pesanan mendadak (berguna)</code></pre>
<h3>Docstring</h3>
<p>Docstring adalah string di baris pertama fungsi, class, atau modul. Isinya: ringkasan satu baris, parameter, nilai kembali, dan bila perlu error yang mungkin dilempar. Gaya populer: Google atau NumPy.</p>
<pre class="run"><code>def ongkir(berat_kg, kota):
    """Menghitung ongkos kirim.

    Args:
        berat_kg: berat paket dalam kilogram (lebih dari 0).
        kota: kota tujuan.

    Returns:
        Ongkos kirim dalam rupiah.

    Raises:
        ValueError: bila berat tidak positif.
    """
    if berat_kg <= 0:
        raise ValueError("berat harus positif")
    tarif = 9000 if kota == "Jakarta" else 12000
    return round(tarif * berat_kg)

print(ongkir(2, "Bandung"))
print(ongkir.__doc__.splitlines()[0])</code></pre>`,
    ringkasan: ['Komentar menjelaskan alasan, bukan mengulang kode.', 'Docstring menjelaskan fungsi, parameter, nilai kembali, dan error.', 'Docstring bisa dibaca lewat help() atau __doc__.'],
    tugas: '<p>Tulis fungsi <code>ringkasan_doc(fungsi)</code> yang mengembalikan baris pertama docstring sebuah fungsi (tanpa spasi di kiri-kanan), atau <code>""</code> bila fungsi tidak punya docstring.</p>',
    starter: 'def ringkasan_doc(fungsi):\n    return fungsi.__doc__\n',
    solution: 'def ringkasan_doc(fungsi):\n    if not fungsi.__doc__:\n        return ""\n    return fungsi.__doc__.strip().splitlines()[0].strip()\n',
    test: 'def a():\n    """Menghitung total.\n\n    Detail.\n    """\ndef b():\n    pass\nassert ringkasan_doc(a) == "Menghitung total."\nassert ringkasan_doc(b) == ""',
  }),

  'k3-m10-b5': A({
    judul: 'Type Hint dan Alat Pemeriksa Otomatis',
    tujuan: 'Kamu bisa menambahkan type hint dan mengenal alat seperti flake8, black, ruff, dan mypy.',
    isi: `<h3>Type hint</h3>
<p>Type hint memberi tahu tipe yang diharapkan: <code>def total(harga: list[int], pajak: float = 0.11) -&gt; float:</code>. Python tidak memaksanya saat program jalan, tetapi editor dan pemeriksa seperti <b>mypy</b> bisa mendeteksi kesalahan sebelum dijalankan. Tipe opsional ditulis <code>str | None</code>.</p>
<h3>Biarkan alat yang menjaga gaya</h3>
<table><thead><tr><th>Alat</th><th>Fungsi</th></tr></thead><tbody>
<tr><td><b>black</b></td><td>memformat kode otomatis</td></tr>
<tr><td><b>flake8</b> / <b>ruff</b></td><td>linter: mendeteksi pelanggaran PEP 8 dan bug umum</td></tr>
<tr><td><b>isort</b></td><td>mengurutkan import</td></tr>
<tr><td><b>mypy</b></td><td>memeriksa type hint</td></tr>
<tr><td><b>pre-commit</b></td><td>menjalankan semuanya sebelum commit</td></tr></tbody></table>
<pre class="run"><code>def total(harga: list[int], pajak: float = 0.11) -> float:
    return sum(harga) * (1 + pajak)

def cari(nama: str, data: dict[str, int]) -> int | None:
    return data.get(nama)

print(total([10000, 20000]))
print(cari("Kopi", {"Kopi": 18000}), cari("Susu", {}))
print(total.__annotations__)</code></pre>`,
    ringkasan: ['Type hint menjelaskan tipe parameter dan nilai kembali.', 'mypy memeriksa type hint sebelum program jalan.', 'black, ruff/flake8, isort, dan pre-commit menjaga gaya secara otomatis.'],
    tugas: '<p>Tulis fungsi <code>rata_rata(nilai: list[float]) -&gt; float | None</code> lengkap dengan type hint, yang mengembalikan rata-rata atau <code>None</code> bila list kosong.</p>',
    starter: 'def rata_rata(nilai):\n    return sum(nilai) / len(nilai)\n',
    solution: 'def rata_rata(nilai: list[float]) -> float | None:\n    if not nilai:\n        return None\n    return sum(nilai) / len(nilai)\n\nprint(rata_rata([1.0, 2.0]))\n',
    test: 'assert rata_rata([1.0, 2.0]) == 1.5 and rata_rata([]) is None\nassert "return" in rata_rata.__annotations__ and "nilai" in rata_rata.__annotations__',
  }),

  'k3-m10-b6': UJI('Style Guide pada Python', [
    ['PEP 8 adalah...', ['Library data', 'Panduan gaya penulisan kode Python', 'Versi Python', 'Alat debugging'], 1, 'PEP 8 mengatur penamaan, indentasi, spasi, dan lainnya.'],
    ['Nama class yang sesuai PEP 8 adalah...', ['rekening_tabungan', 'RekeningTabungan', 'REKENING', 'rekeningTabungan'], 1, 'Class memakai PascalCase.'],
    ['Indentasi standar PEP 8 adalah...', ['2 spasi', '4 spasi', '1 tab', '8 spasi'], 1, 'Gunakan 4 spasi dan jangan campur dengan tab.'],
    ['Urutan import yang dianjurkan adalah...', ['Lokal, pihak ketiga, standar', 'Standar, pihak ketiga, lokal', 'Acak', 'Pihak ketiga, standar, lokal'], 1, 'Pustaka standar dulu, lalu pihak ketiga, lalu modul lokal.'],
    ['Komentar yang baik menjelaskan...', ['Apa yang dilakukan setiap baris', 'Alasan di balik keputusan kode', 'Nama penulis', 'Tanggal hari ini'], 1, 'Kode jelas sudah menunjukkan apa; komentar menjelaskan mengapa.'],
    ['Alat yang memformat kode Python secara otomatis adalah...', ['black', 'pandas', 'pytest', 'pip'], 0, 'black menulis ulang kode dengan gaya seragam.'],
    ['Type hint di Python...', ['Wajib dan dipaksa saat runtime', 'Opsional, dipakai editor dan pemeriksa seperti mypy', 'Membuat kode lebih cepat', 'Hanya untuk class'], 1, 'Python tidak memaksa tipe saat jalan.'],
  ]),
});
