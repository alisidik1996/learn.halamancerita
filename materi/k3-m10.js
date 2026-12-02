// Kelas 3 (Python), Modul 10: Style Guide pada Python (5 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m10-b1': MATERI_ART({
    tujuan: 'Kamu memahami mengapa gaya penulisan kode itu penting, mengenal PEP 8, dan menerapkan aturan penamaan untuk variabel, fungsi, class, dan konstanta.',
    isi: `
<h3>Kode dibaca lebih sering daripada ditulis</h3>
<p>Sebuah program ditulis sekali, tetapi dibaca berkali-kali: oleh rekan kerja, oleh pengujimu, dan oleh dirimu sendiri enam bulan kemudian. Karena itu komunitas Python menyepakati panduan gaya penulisan agar semua kode terlihat konsisten dan mudah dibaca. Panduan resminya bernama <b>PEP 8</b> (Python Enhancement Proposal nomor 8).</p>
<p>Kode yang melanggar PEP 8 tetap berjalan, tetapi tim yang baik menjadikannya standar. Dengan gaya yang seragam, perhatian pembaca tertuju pada <i>apa yang dilakukan kode</i>, bukan pada perbedaan tampilannya.</p>
<h3>Aturan penamaan</h3>
<table>
<tr><th>Jenis</th><th>Gaya</th><th>Contoh</th></tr>
<tr><td>Variabel, fungsi, method, modul</td><td>snake_case</td><td><code>total_belanja</code>, <code>hitung_pajak()</code></td></tr>
<tr><td>Class</td><td>PascalCase (CapWords)</td><td><code>RekeningBank</code></td></tr>
<tr><td>Konstanta</td><td>UPPER_SNAKE_CASE</td><td><code>PPN_PERSEN</code></td></tr>
<tr><td>Atribut atau fungsi internal</td><td>awalan satu garis bawah</td><td><code>_cache</code></td></tr>
</table>
<pre class="run"><code># Gaya yang dianjurkan
PPN_PERSEN = 11

class RekeningBank:
    def __init__(self, pemilik):
        self.pemilik = pemilik
        self._saldo = 0

def hitung_total_belanja(harga, jumlah):
    subtotal_barang = harga * jumlah
    return subtotal_barang * (1 + PPN_PERSEN / 100)

print(hitung_total_belanja(18000, 3))</code></pre>
<h3>Nama yang baik</h3>
<ul>
<li><b>Deskriptif</b>: <code>harga_satuan</code> lebih jelas daripada <code>h</code> atau <code>x</code>.</li>
<li><b>Hindari singkatan membingungkan</b>: <code>jml_brg</code> sulit dibaca, sedangkan <code>jumlah_barang</code> jelas.</li>
<li><b>Fungsi memakai kata kerja</b>: <code>hitung_diskon</code>, <code>ambil_data</code>, <code>validasi_email</code>.</li>
<li><b>Boolean memakai pertanyaan</b>: <code>sudah_lunas</code>, <code>punya_kartu</code>, <code>is_valid</code>.</li>
<li><b>Jangan menimpa nama bawaan</b>: jangan memakai <code>list</code>, <code>sum</code>, <code>str</code>, <code>max</code>, atau <code>id</code> sebagai nama variabel, karena fungsi bawaan itu jadi tidak bisa dipakai.</li>
<li><b>Hindari nama yang mudah tertukar</b>: huruf l (el kecil), O (o besar), dan I (i besar) mirip angka 1 dan 0.</li>
</ul>
<pre class="run"><code>list = [3, 1, 2]              # SALAH: menimpa fungsi bawaan list
try:
    print(list("abc"))
except TypeError as e:
    print("Error:", e)</code></pre>
<h3>Mengonversi gaya penamaan dengan kode</h3>
<p>Kadang data atau pustaka luar memakai gaya lain (misalnya camelCase dari JSON dan JavaScript) dan kamu perlu mengonversinya. Berikut mengubah <code>CamelCase</code> menjadi <code>snake_case</code>.</p>
<pre class="run"><code>import re

def ke_snake(teks):
    return re.sub(r"(?&lt;!^)(?=[A-Z])", "_", teks).lower()

print(ke_snake("hargaSatuan"), ke_snake("RekeningBank"), ke_snake("totalBelanjaBulanIni"))</code></pre>
<h3>Di luar PEP 8: pikirkan pembaca</h3>
<p>Aturan gaya bukan tujuan akhir. Tujuannya keterbacaan. PEP 8 sendiri mengatakan bahwa konsistensi di dalam sebuah proyek lebih penting daripada mengikuti panduan secara kaku. Bila proyekmu sudah punya gaya tertentu, ikuti gaya itu.</p>
<h3>Studi kasus kecil: nama yang menyelamatkan</h3>
<p>Bandingkan dua potongan kode berikut. Keduanya melakukan hal sama, tetapi yang kedua bisa langsung dipahami tanpa penjelasan.</p>
<pre class="run"><code># sulit dibaca
def f(a, b):
    return a * b * 1.11

# mudah dibaca
PPN = 1.11
def hitung_total_dengan_ppn(harga_satuan, jumlah):
    return harga_satuan * jumlah * PPN

print(f(18000, 3), hitung_total_dengan_ppn(18000, 3))</code></pre>`,
    ringkasan: [
      'PEP 8 adalah panduan gaya resmi Python yang membuat kode konsisten dan mudah dibaca.',
      'Variabel dan fungsi memakai snake_case, class memakai PascalCase, konstanta memakai UPPER_SNAKE_CASE.',
      'Pilih nama yang deskriptif, fungsi berupa kata kerja, dan jangan menimpa nama bawaan seperti list atau sum.',
    ],
    tugas: `<p>Tulis fungsi <code>ke_snake_case(teks)</code> yang mengubah teks bergaya <code>camelCase</code> atau <code>PascalCase</code> menjadi <code>snake_case</code>: sisipkan garis bawah sebelum setiap huruf kapital (kecuali di awal teks), lalu ubah semuanya menjadi huruf kecil. Contoh: <code>"hargaSatuan"</code> menjadi <code>"harga_satuan"</code>.</p>`,
    starter: `def ke_snake_case(teks):
    return teks

print(ke_snake_case("hargaSatuan"))
`,
    solution: `def ke_snake_case(teks):
    hasil = ""
    for i, huruf in enumerate(teks):
        if huruf.isupper() and i > 0:
            hasil += "_"
        hasil += huruf.lower()
    return hasil

print(ke_snake_case("hargaSatuan"))
`,
    test: `assert ke_snake_case("hargaSatuan") == "harga_satuan"
assert ke_snake_case("RekeningBank") == "rekening_bank"
assert ke_snake_case("totalBelanjaBulanIni") == "total_belanja_bulan_ini"
assert ke_snake_case("nama") == "nama"
assert ke_snake_case("") == ""`,
  }),

  'k3-m10-b2': MATERI_ART({
    tujuan: 'Kamu bisa menerapkan aturan tata letak PEP 8: indentasi, panjang baris, spasi, baris kosong, dan urutan impor, serta memeriksa panjang baris dengan kode.',
    isi: `
<h3>Indentasi dan panjang baris</h3>
<ul>
<li><b>4 spasi</b> per tingkat indentasi. Jangan mencampur tab dengan spasi.</li>
<li><b>Maksimal 79 karakter</b> per baris kode (72 untuk komentar dan docstring). Batas ini membuat dua berkas bisa dibuka berdampingan dan mencegah baris yang menjulur panjang. Banyak tim modern melonggarkannya menjadi 88 atau 100, tetapi tetap ada batasnya.</li>
</ul>
<p>Baris panjang dipecah di dalam tanda kurung, tanpa garis miring terbalik. Kurung (, [, atau { memungkinkan Python melanjutkan ke baris berikutnya dengan wajar.</p>
<pre class="run"><code>harga_barang = 125000
ongkos_kirim = 18000
diskon_voucher = 20000
biaya_layanan = 2500

total_bayar = (harga_barang
               + ongkos_kirim
               - diskon_voucher
               + biaya_layanan)
print(total_bayar)

pesanan = {
    "pelanggan": "Rina",
    "item": ["kopi", "roti"],
    "lunas": True,
}
print(pesanan)</code></pre>
<h3>Spasi di sekitar operator dan tanda baca</h3>
<table>
<tr><th>Benar</th><th>Kurang tepat</th></tr>
<tr><td><code>total = harga * jumlah</code></td><td><code>total=harga*jumlah</code></td></tr>
<tr><td><code>f(a, b)</code></td><td><code>f( a,b )</code></td></tr>
<tr><td><code>daftar[1:3]</code></td><td><code>daftar [1 : 3]</code></td></tr>
<tr><td><code>def f(x=0):</code></td><td><code>def f(x = 0):</code></td></tr>
<tr><td><code>nilai = {"a": 1}</code></td><td><code>nilai = {"a" : 1}</code></td></tr>
</table>
<p>Aturan intinya: satu spasi di sekitar operator penugasan dan perbandingan, tanpa spasi tepat di dalam kurung, tanpa spasi sebelum koma dan titik dua, dan tanpa spasi pada nilai bawaan parameter.</p>
<h3>Baris kosong</h3>
<ul>
<li><b>Dua baris kosong</b> di antara fungsi dan class tingkat atas.</li>
<li><b>Satu baris kosong</b> di antara method di dalam class.</li>
<li>Gunakan baris kosong di dalam fungsi untuk memisahkan bagian logis, sewajarnya.</li>
</ul>
<h3>Urutan impor</h3>
<p>Letakkan semua <code>import</code> di bagian atas berkas, satu per baris, dan kelompokkan dalam tiga blok yang dipisah satu baris kosong:</p>
<ol>
<li>Pustaka standar (<code>os</code>, <code>json</code>, <code>datetime</code>).</li>
<li>Pustaka pihak ketiga (<code>numpy</code>, <code>pandas</code>).</li>
<li>Modul milikmu sendiri.</li>
</ol>
<pre><code>import json
import os
from datetime import date

import numpy as np
import pandas as pd

from alat_saya import bersihkan_data</code></pre>
<p>Hindari <code>from modul import *</code> karena tidak jelas dari mana nama berasal.</p>
<h3>Kondisi dan perbandingan</h3>
<pre class="run"><code>daftar = []
nilai = None

# kurang baik
if len(daftar) == 0:
    print("kosong 1")
if nilai == None:
    print("belum ada 1")
if (nilai is None) == True:
    print("berbelit")

# lebih baik
if not daftar:
    print("kosong 2")
if nilai is None:
    print("belum ada 2")</code></pre>
<p>Prinsipnya: gunakan kebenaran (truthiness) untuk koleksi kosong, <code>is None</code> untuk None, dan jangan membandingkan boolean dengan <code>== True</code>.</p>
<h3>Memeriksa panjang baris dengan kode</h3>
<p>Beginilah alat pemeriksa gaya bekerja di dalamnya: membaca kode baris demi baris dan memeriksa aturan.</p>
<pre class="run"><code>kode = """x = 1
nama_variabel_yang_sangat_panjang = "ini adalah sebuah teks yang jauh lebih panjang dari batas tujuh puluh sembilan karakter"
y = 2"""

for no, baris in enumerate(kode.splitlines(), start=1):
    if len(baris) &gt; 79:
        print(f"baris {no}: {len(baris)} karakter (maks 79)")</code></pre>
<h3>Studi kasus kecil: merapikan baris tagihan</h3>
<p>Satu baris panjang yang menggabungkan tiga langkah (hitung subtotal, terapkan diskon, tambah pajak) sulit dibaca. Memecahnya menjadi tiga baris dengan nama variabel sementara membuat tiap langkah terlihat, mudah diuji, dan memenuhi batas panjang baris.</p>`,
    ringkasan: [
      'Gunakan 4 spasi per indentasi, batasi baris sekitar 79 karakter, dan pecah baris panjang di dalam kurung.',
      'Spasi di sekitar operator, tanpa spasi di dalam kurung, dan dua baris kosong antar fungsi atau class tingkat atas.',
      'Letakkan impor di atas dalam tiga blok (standar, pihak ketiga, milik sendiri) dan gunakan is None serta truthiness pada kondisi.',
    ],
    tugas: `<p>Tulis fungsi <code>baris_terlalu_panjang(kode, batas=79)</code> yang mengembalikan list nomor baris (dimulai dari 1) yang panjangnya melebihi <code>batas</code> karakter.</p>`,
    starter: `def baris_terlalu_panjang(kode, batas=79):
    return []

print(baris_terlalu_panjang("a = 1\\n" + "x" * 90))
`,
    solution: `def baris_terlalu_panjang(kode, batas=79):
    return [no for no, baris in enumerate(kode.splitlines(), start=1) if len(baris) > batas]

print(baris_terlalu_panjang("a = 1\\n" + "x" * 90))
`,
    test: `assert baris_terlalu_panjang("a = 1\\n" + "x" * 90) == [2]
assert baris_terlalu_panjang("x" * 79) == [], "tepat 79 masih boleh"
assert baris_terlalu_panjang("x" * 80) == [1]
assert baris_terlalu_panjang("abc\\nabcdef\\nab", batas=3) == [2]
assert baris_terlalu_panjang("") == []`,
  }),

  'k3-m10-b3': MATERI_ART({
    tujuan: 'Kamu bisa menulis komentar dan docstring yang bermanfaat, mengetahui kapan komentar tidak diperlukan, dan memeriksa docstring dengan modul ast.',
    isi: `
<h3>Komentar: jelaskan alasan, bukan yang sudah jelas</h3>
<p>Komentar yang baik menjawab <b>mengapa</b>, bukan <b>apa</b>. Kode yang ditulis dengan nama jelas sudah menunjukkan "apa". Komentar berguna untuk keputusan yang tidak tampak dari kode: alasan bisnis, jebakan, atau batasan.</p>
<pre class="run"><code># Buruk: mengulang isi kode
harga = 18000   # harga diisi 18000
jumlah = 3      # jumlah diisi 3

# Baik: menjelaskan alasan
PPN = 0.11      # tarif PPN berlaku sejak April 2022
batas_gratis_ongkir = 100_000   # kebijakan promo kuartal ini, tinjau tiap Juli

total = 18000 * 3 * (1 + PPN)
print(total)</code></pre>
<p>Beberapa aturan komentar:</p>
<ul>
<li>Perbarui komentar saat mengubah kode. Komentar yang usang lebih buruk daripada tanpa komentar.</li>
<li>Awali dengan <code>#</code> dan satu spasi. Komentar sebaris dipisah minimal dua spasi dari kode.</li>
<li>Jangan jadikan komentar sebagai pengganti nama yang jelas. Bila perlu komentar untuk menjelaskan nama variabel, ganti nama variabelnya.</li>
<li>Penanda umum: <code># TODO:</code> untuk pekerjaan tertunda, <code># FIXME:</code> untuk bug yang diketahui.</li>
</ul>
<h3>Docstring (PEP 257)</h3>
<p><b>Docstring</b> adalah teks dalam tiga tanda kutip ganda di baris pertama modul, class, atau fungsi. Berbeda dari komentar, docstring menjadi bagian dari objeknya dan bisa dibaca lewat <code>help()</code> atau atribut <code>__doc__</code>, dan dipakai alat dokumentasi dan editor.</p>
<pre class="run"><code>def hitung_total(harga, jumlah, diskon=0.0):
    """Menghitung total belanja setelah diskon.

    Parameter:
        harga: harga satuan dalam rupiah.
        jumlah: banyaknya barang.
        diskon: potongan dalam pecahan 0 sampai 1 (bawaan 0).

    Mengembalikan:
        total bayar dalam rupiah (float).

    Memunculkan:
        ValueError: bila diskon di luar rentang 0 sampai 1.
    """
    if not 0 &lt;= diskon &lt;= 1:
        raise ValueError("diskon harus antara 0 dan 1")
    return harga * jumlah * (1 - diskon)

print(hitung_total.__doc__.splitlines()[0])
help(hitung_total)</code></pre>
<p>Konvensi: baris pertama berupa ringkasan satu kalimat, diikuti baris kosong, lalu penjelasan lebih rinci bila perlu. Gaya rincian (Google, NumPy, reStructuredText) beragam, pilih satu dan konsisten.</p>
<h3>Docstring untuk class dan modul</h3>
<pre class="run"><code>"""Modul utilitas untuk menghitung tagihan toko."""

class Keranjang:
    """Menyimpan item belanja dan menghitung totalnya."""

    def __init__(self):
        """Membuat keranjang kosong."""
        self.item = []

print(Keranjang.__doc__)
print(Keranjang.__init__.__doc__)</code></pre>
<h3>Memeriksa docstring otomatis dengan ast</h3>
<p>Modul <code>ast</code> membaca kode Python sebagai pohon struktur tanpa menjalankannya. Dari sana kita bisa menemukan fungsi yang belum punya docstring, persis seperti yang dilakukan alat pemeriksa gaya.</p>
<pre class="run"><code>import ast

kode = '''
def a():
    """Punya docstring."""
    return 1

def b():
    return 2

def c(x):
    return x
'''

pohon = ast.parse(kode)
tanpa_docstring = [
    node.name
    for node in ast.walk(pohon)
    if isinstance(node, ast.FunctionDef) and ast.get_docstring(node) is None
]
print(tanpa_docstring)</code></pre>
<h3>Kapan docstring tidak perlu panjang?</h3>
<p>Fungsi kecil dan jelas seperti <code>def kuadrat(x): return x * x</code> cukup dengan satu baris: <code>"""Mengembalikan kuadrat x."""</code>. Docstring panjang disediakan untuk fungsi publik yang kompleks, yang dipakai orang lain.</p>
<h3>Studi kasus kecil: dokumentasi yang membantu tim baru</h3>
<p>Anggota tim baru membuka fungsi <code>hitung_komisi</code> tanpa docstring dan tidak tahu apakah tarifnya persen atau pecahan, apakah termasuk pajak, dan apa yang terjadi bila penjualan negatif. Docstring tiga baris menjawab semua itu dan menghemat satu jam bertanya. Dokumentasi yang baik adalah investasi kecil dengan manfaat besar.</p>`,
    ringkasan: [
      'Komentar menjelaskan alasan (mengapa), bukan mengulang isi kode, dan harus diperbarui bersama kodenya.',
      'Docstring (PEP 257) berada di baris pertama modul, class, atau fungsi, dan dapat dibaca lewat help() atau __doc__.',
      'Modul ast dapat memeriksa kode secara otomatis, misalnya mencari fungsi tanpa docstring.',
    ],
    tugas: `<p>Tulis fungsi <code>tanpa_docstring(kode)</code> yang menerima teks kode Python dan mengembalikan list nama fungsi (<code>def</code>) yang belum punya docstring, terurut abjad. Gunakan modul <code>ast</code>.</p>`,
    starter: `import ast

def tanpa_docstring(kode):
    return []

print(tanpa_docstring("def a():\\n    return 1\\n"))
`,
    solution: `import ast

def tanpa_docstring(kode):
    pohon = ast.parse(kode)
    nama = [
        node.name
        for node in ast.walk(pohon)
        if isinstance(node, ast.FunctionDef) and ast.get_docstring(node) is None
    ]
    return sorted(nama)

print(tanpa_docstring("def a():\\n    return 1\\n"))
`,
    test: `kode = '''
def b():
    return 2

def a():
    """Punya docstring."""
    return 1

def c(x):
    return x
'''
assert tanpa_docstring(kode) == ["b", "c"]
assert tanpa_docstring("x = 1") == []
assert tanpa_docstring('def f():\\n    """ok"""\\n') == []`,
  }),

  'k3-m10-b4': MATERI_ART({
    tujuan: 'Kamu bisa menulis type hints (PEP 484) pada fungsi, variabel, dan struktur data, memahami manfaatnya, dan memeriksa kelengkapannya dengan modul inspect.',
    isi: `
<h3>Menyebutkan tipe yang diharapkan</h3>
<p>Python bersifat dynamic typing: kamu tidak diwajibkan menyebut tipe. Namun menuliskannya (<b>type hints</b>) sangat bermanfaat. Pembaca langsung tahu apa yang diharapkan, editor memberi saran yang lebih akurat, dan alat pemeriksa seperti <code>mypy</code> dapat menemukan kesalahan sebelum kode berjalan. Python sendiri <b>tidak</b> memaksakan tipe saat dijalankan.</p>
<pre class="run"><code>def hitung_total(harga: float, jumlah: int = 1) -&gt; float:
    return harga * jumlah

nama: str = "Rina"
umur: int = 28
aktif: bool = True

print(hitung_total(18000, 3))
print(hitung_total.__annotations__)</code></pre>
<p>Bentuknya: <code>parameter: tipe</code> dan <code>-&gt; tipe_kembalian</code>. Fungsi yang tidak mengembalikan apa pun diberi <code>-&gt; None</code>.</p>
<h3>Tipe untuk koleksi</h3>
<p>Sejak Python 3.9 kamu bisa memakai tipe bawaan langsung dengan kurung siku untuk menyebut isi koleksi.</p>
<pre class="run"><code>def rata_rata(nilai: list[float]) -&gt; float:
    return sum(nilai) / len(nilai)

def stok_per_produk(data: dict[str, int]) -&gt; int:
    return sum(data.values())

def koordinat() -&gt; tuple[float, float]:
    return (-6.2, 106.8)

print(rata_rata([80.0, 90.0]), stok_per_produk({"kopi": 5, "teh": 3}), koordinat())</code></pre>
<h3>Nilai yang boleh kosong atau beberapa tipe</h3>
<p>Gunakan <code>X | None</code> (Python 3.10 ke atas) atau <code>Optional[X]</code> untuk nilai yang bisa <code>None</code>. Tanda <code>|</code> juga menyatakan "salah satu dari".</p>
<pre class="run"><code>def cari_harga(produk: str, katalog: dict[str, int]) -&gt; int | None:
    return katalog.get(produk)

def ke_angka(nilai: int | str) -&gt; int:
    return int(nilai)

katalog = {"kopi": 18000}
print(cari_harga("kopi", katalog), cari_harga("sirup", katalog), ke_angka("42"))</code></pre>
<h3>Alias tipe dan class</h3>
<pre class="run"><code>from dataclasses import dataclass

Rupiah = int                           # alias agar maksud lebih jelas

@dataclass
class Produk:
    nama: str
    harga: Rupiah

def termahal(daftar: list[Produk]) -&gt; Produk:
    return max(daftar, key=lambda p: p.harga)

print(termahal([Produk("Kopi", 18000), Produk("Roti", 20000)]))</code></pre>
<h3>Membaca anotasi lewat kode</h3>
<p>Modul <code>inspect</code> membuka informasi tentang fungsi, termasuk anotasinya. Alat pemeriksa dan pustaka seperti Pydantic memanfaatkannya.</p>
<pre class="run"><code>import inspect

def contoh(a: int, b, c: str = "x") -&gt; bool:
    return True

tanda = inspect.signature(contoh)
for nama, param in tanda.parameters.items():
    print(nama, "->", param.annotation if param.annotation is not inspect.Parameter.empty else "tanpa tipe")
print("kembalian:", tanda.return_annotation)</code></pre>
<h3>Hal yang perlu diingat</h3>
<ul>
<li>Type hints adalah <b>dokumentasi yang bisa diperiksa mesin</b>, bukan penjaga saat runtime. Memanggil <code>hitung_total("a", "b")</code> tetap dijalankan.</li>
<li>Mulailah dari fungsi publik dan antarmuka antar modul. Tidak perlu menandai semuanya sejak hari pertama.</li>
<li>Gunakan tipe yang tidak terlalu sempit. Bila fungsi menerima urutan apa saja, pertimbangkan <code>Sequence</code> atau <code>Iterable</code> dari modul <code>typing</code>.</li>
</ul>
<h3>Studi kasus kecil: antarmuka yang jelas</h3>
<p>Tim data memakai fungsi <code>muat_pesanan(path: str) -&gt; list[dict[str, str]]</code>. Hanya dari tanda tangan itu, anggota baru tahu bahwa fungsi menerima teks lokasi dan mengembalikan list dictionary berisi teks. Editor menampilkan petunjuk itu setiap kali fungsi dipanggil, sehingga kesalahan seperti mengirim angka sebagai path langsung terlihat.</p>`,
    ringkasan: [
      'Type hints menulis tipe parameter dan nilai kembalian (nama: tipe, -> tipe) tanpa dipaksakan saat runtime.',
      'Gunakan list[int], dict[str, int], tuple[float, float], dan X | None untuk koleksi dan nilai opsional.',
      'Alat seperti mypy dan editor memakai anotasi untuk menangkap kesalahan lebih dini, dan inspect dapat membacanya.',
    ],
    tugas: `<p>Tulis fungsi <code>anotasi_lengkap(fungsi)</code> yang bernilai <code>True</code> bila <b>semua parameter</b> dan <b>tipe kembalian</b> pada <code>fungsi</code> sudah diberi anotasi, selain itu <code>False</code>. Gunakan <code>inspect.signature</code>.</p>`,
    starter: `import inspect

def anotasi_lengkap(fungsi):
    return False

def contoh(a: int, b: str) -> bool:
    return True

print(anotasi_lengkap(contoh))
`,
    solution: `import inspect

def anotasi_lengkap(fungsi):
    tanda = inspect.signature(fungsi)
    semua_param = all(p.annotation is not inspect.Parameter.empty for p in tanda.parameters.values())
    ada_kembalian = tanda.return_annotation is not inspect.Signature.empty
    return semua_param and ada_kembalian

def contoh(a: int, b: str) -> bool:
    return True

print(anotasi_lengkap(contoh))
`,
    test: `def lengkap(a: int, b: str = "x") -> bool:
    return True
def tanpa_kembalian(a: int):
    return a
def tanpa_param(a, b: int) -> int:
    return b
def kosong() -> None:
    return None
def tanpa_apa_apa(a, b):
    return a
assert anotasi_lengkap(lengkap) is True
assert anotasi_lengkap(tanpa_kembalian) is False
assert anotasi_lengkap(tanpa_param) is False
assert anotasi_lengkap(kosong) is True, "tanpa parameter tetapi kembalian ada"
assert anotasi_lengkap(tanpa_apa_apa) is False`,
  }),

  'k3-m10-b5': MATERI_ART({
    tujuan: 'Kamu mengenal linter dan formatter (flake8, pylint, black, ruff) yang memeriksa dan merapikan kode otomatis, serta kebiasaan kerja yang menjaga gaya kode tim.',
    isi: `
<h3>Biarkan alat yang menjaga gaya</h3>
<p>Mengingat semua aturan gaya sambil menulis kode itu melelahkan, dan berdebat soal gaya dalam code review membuang waktu. Solusinya: serahkan pada alat otomatis. Ada dua jenis:</p>
<ul>
<li><b>Linter</b>: <i>memeriksa</i> kode dan melaporkan masalah (gaya dan kemungkinan bug). Contoh: <b>flake8</b>, <b>pylint</b>, dan <b>ruff</b>.</li>
<li><b>Formatter</b>: <i>menulis ulang</i> kode agar sesuai gaya baku, tanpa mengubah perilakunya. Contoh: <b>black</b>, <b>ruff format</b>, dan <b>autopep8</b>.</li>
</ul>
<h3>Cara memakai</h3>
<pre><code>pip install flake8 black

flake8 program.py        # laporkan pelanggaran
black program.py         # rapikan berkas secara otomatis</code></pre>
<p>Hasil flake8 berupa daftar seperti <code>program.py:3:1: E302 expected 2 blank lines, found 1</code> yang menyebut baris, kolom, kode aturan, dan penjelasannya. Kode diawali E (error gaya), W (peringatan), F (kesalahan logika seperti variabel tak terpakai), dan C (kompleksitas).</p>
<h3>Contoh masalah yang ditangkap linter</h3>
<pre class="run"><code>import os                     # F401: diimpor tetapi tidak dipakai

def hitung(a,b):              # E231: tidak ada spasi setelah koma
    hasil=a+b                 # E225: spasi di sekitar operator
    tidak_dipakai = 5         # F841: variabel tidak pernah dipakai
    return hasil

print(hitung(1,2))</code></pre>
<p>Program di atas berjalan normal, tetapi linter menemukan empat hal yang layak dirapikan. Beberapa di antaranya (variabel tak terpakai, impor tak terpakai) sering menandakan kesalahan logika yang terlewat.</p>
<h3>Hasil setelah dirapikan formatter</h3>
<pre class="run"><code>def hitung(a, b):
    hasil = a + b
    return hasil


print(hitung(1, 2))</code></pre>
<h3>Mengatur alat lewat berkas konfigurasi</h3>
<p>Tim biasanya menyimpan pengaturan di <code>pyproject.toml</code> (atau <code>setup.cfg</code>) agar semua anggota memakai aturan yang sama, misalnya panjang baris maksimum 88 untuk black.</p>
<pre><code>[tool.black]
line-length = 88

[tool.ruff]
line-length = 88
select = ["E", "F", "I"]</code></pre>
<h3>Mengotomatisasi: editor, pre-commit, dan CI</h3>
<ul>
<li><b>Di editor</b>: VS Code dapat memformat saat menyimpan dan menggarisbawahi masalah saat mengetik.</li>
<li><b>Pre-commit</b>: menjalankan linter dan formatter otomatis sebelum setiap commit Git, sehingga kode berantakan tidak pernah masuk riwayat.</li>
<li><b>CI (continuous integration)</b>: layanan seperti GitHub Actions menjalankan pemeriksaan di setiap pull request dan menolak yang gagal.</li>
</ul>
<h3>Merapikan dengan kode: contoh sederhana</h3>
<p>Formatter sungguhan sangat canggih, tetapi gagasan dasarnya bisa kamu tiru: baca kode dan terapkan aturan. Berikut pembersih sederhana yang menghapus spasi di ujung baris dan memastikan berkas diakhiri tepat satu baris baru.</p>
<pre class="run"><code>def rapikan(kode):
    baris = [b.rstrip() for b in kode.splitlines()]
    while baris and baris[-1] == "":
        baris.pop()
    return "\\n".join(baris) + "\\n"

mentah = "x = 1   \\ny = 2\\t\\n\\n\\n"
print(repr(rapikan(mentah)))</code></pre>
<h3>Kebiasaan yang membangun budaya kode bersih</h3>
<ol>
<li>Pasang linter dan formatter sejak awal proyek, bukan di akhir.</li>
<li>Jangan matikan peringatan tanpa alasan. Bila harus, beri komentar mengapa.</li>
<li>Lakukan code review yang fokus pada logika, biarkan alat mengurus gaya.</li>
<li>Terapkan satu standar yang sama untuk seluruh tim.</li>
</ol>
<h3>Studi kasus kecil: perdebatan yang berakhir</h3>
<p>Tim kecil sering berdebat soal tanda kutip tunggal atau ganda dan panjang baris. Setelah mereka memakai black dan menyetujui pengaturannya, perdebatan itu hilang: kode apa pun yang ditulis anggota mana pun otomatis menjadi seragam saat disimpan. Energi tim beralih ke hal yang benar-benar penting.</p>`,
    ringkasan: [
      'Linter (flake8, pylint, ruff) memeriksa dan melaporkan masalah, sedangkan formatter (black, ruff format) menulis ulang kode sesuai gaya baku.',
      'Pengaturan disimpan di pyproject.toml dan dijalankan otomatis lewat editor, pre-commit, dan CI.',
      'Pasang alat sejak awal proyek dan biarkan alat mengurus gaya agar code review fokus pada logika.',
    ],
    tugas: `<p>Tulis fungsi <code>rapikan(kode)</code> yang menghapus spasi dan tab di ujung setiap baris, membuang baris kosong di akhir teks, lalu memastikan hasil diakhiri tepat satu karakter baris baru (<code>"\\n"</code>).</p>`,
    starter: `def rapikan(kode):
    return kode

print(repr(rapikan("x = 1   \\ny = 2\\t\\n\\n\\n")))
`,
    solution: `def rapikan(kode):
    baris = [b.rstrip() for b in kode.splitlines()]
    while baris and baris[-1] == "":
        baris.pop()
    return "\\n".join(baris) + "\\n"

print(repr(rapikan("x = 1   \\ny = 2\\t\\n\\n\\n")))
`,
    test: `assert rapikan("x = 1   \\ny = 2\\t\\n\\n\\n") == "x = 1\\ny = 2\\n"
assert rapikan("a\\n\\nb   ") == "a\\n\\nb\\n", "baris kosong di tengah dipertahankan"
assert rapikan("selesai") == "selesai\\n"
assert rapikan("") == "\\n"`,
  }),

  'k3-m10-b6': MATERI_UJIAN([
    { q: 'Panduan gaya penulisan resmi untuk kode Python bernama...',
      options: ['PEP 1', 'PEP 8', 'PEP 20', 'PEP 100'], answer: 1,
      why: 'PEP 8 adalah panduan gaya kode Python. PEP 20 adalah The Zen of Python.' },
    { q: 'Gaya penamaan yang benar untuk nama fungsi di Python adalah...',
      options: ['HitungTotal', 'hitung_total', 'HITUNG_TOTAL', 'hitungTotal'], answer: 1,
      why: 'Fungsi dan variabel memakai snake_case. PascalCase untuk class dan UPPER_SNAKE_CASE untuk konstanta.' },
    { q: 'Nama class yang sesuai PEP 8 adalah...',
      options: ['rekening_bank', 'RekeningBank', 'REKENING_BANK', 'rekeningBank'], answer: 1,
      why: 'Class memakai PascalCase (CapWords) seperti RekeningBank.' },
    { q: 'Mengapa variabel tidak sebaiknya dinamai list atau sum?',
      options: ['Karena terlalu panjang', 'Karena menimpa fungsi bawaan sehingga fungsi aslinya tidak bisa dipakai', 'Karena huruf kecil dilarang', 'Karena menyebabkan error sintaks'], answer: 1,
      why: 'Memberi nama variabel yang sama dengan fungsi bawaan menyembunyikan fungsi aslinya dalam cakupan itu.' },
    { q: 'Batas panjang baris yang dianjurkan PEP 8 adalah...',
      options: ['40 karakter', '79 karakter', '200 karakter', 'Tidak ada batas'], answer: 1,
      why: 'PEP 8 menganjurkan maksimal 79 karakter per baris kode (banyak tim memakai 88 atau 100).' },
    { q: 'Penulisan yang sesuai PEP 8 adalah...',
      options: ['total=harga*jumlah', 'total = harga * jumlah', 'total =harga* jumlah', 'total  =  harga*jumlah'], answer: 1,
      why: 'Beri satu spasi di sekitar operator penugasan dan operator aritmetika agar mudah dibaca.' },
    { q: 'Komentar yang baik sebaiknya menjelaskan...',
      options: ['Apa yang sudah jelas dari nama variabel', 'Alasan di balik sebuah keputusan', 'Nama pembuat kode saja', 'Setiap baris tanpa kecuali'], answer: 1,
      why: 'Komentar bernilai bila menjawab mengapa, karena apa yang dilakukan kode seharusnya sudah jelas dari penamaan dan strukturnya.' },
    { q: 'Docstring berbeda dari komentar karena docstring...',
      options: ['Diabaikan Python seluruhnya', 'Menjadi bagian dari objek dan bisa dibaca lewat help() atau __doc__', 'Hanya untuk variabel', 'Harus diawali tanda #'], answer: 1,
      why: 'Docstring disimpan sebagai atribut __doc__ sehingga bisa dibaca program, editor, dan alat dokumentasi.' },
    { q: 'Penulisan type hint yang benar untuk fungsi yang menerima list berisi angka desimal dan mengembalikan satu angka desimal adalah...',
      options: ['def f(x: float) -> list', 'def f(x: list[float]) -> float', 'def f(x: [float]) -> float', 'def f(x list float) float'], answer: 1,
      why: 'Sintaksnya parameter: tipe dan -> tipe_kembalian, dengan list[float] untuk list berisi float.' },
    { q: 'Perbedaan linter dan formatter adalah...',
      options: ['Linter menjalankan program, formatter menghapusnya', 'Linter memeriksa dan melaporkan masalah, formatter menulis ulang kode agar sesuai gaya', 'Keduanya sama', 'Formatter hanya untuk gambar'], answer: 1,
      why: 'Linter (misalnya flake8) melaporkan pelanggaran, sedangkan formatter (misalnya black) memperbaiki tampilan kode secara otomatis.' },
  ], 'Style Guide pada Python'),
});
