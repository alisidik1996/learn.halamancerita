// Kelas 3 (Python), Modul 11: Unit Testing (3 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m11-b1': MATERI_ART({
    tujuan: 'Kamu memahami mengapa kode perlu diuji, bisa memakai assert, dan menyusun kasus uji yang mencakup kasus normal, kasus tepi, dan kasus error.',
    isi: `
<h3>"Sepertinya sudah jalan" tidak cukup</h3>
<p>Kamu menulis fungsi, mencobanya dengan satu dua masukan, hasilnya benar, lalu menganggapnya selesai. Sebulan kemudian seseorang mengubah fungsi itu dan sesuatu yang lain diam-diam rusak, tanpa ada yang tahu. <b>Pengujian otomatis</b> mencegah hal itu: kumpulan pemeriksaan yang bisa dijalankan kapan saja, dalam hitungan detik, untuk memastikan kode masih berperilaku seperti seharusnya.</p>
<p><b>Unit test</b> adalah pengujian untuk bagian terkecil kode (satu fungsi atau satu method) secara terpisah. Manfaatnya:</p>
<ul>
<li><b>Menangkap bug lebih awal</b>, sebelum sampai ke pengguna.</li>
<li><b>Berani mengubah kode</b> (refactor) karena ada jaring pengaman.</li>
<li><b>Dokumentasi hidup</b>: tes menunjukkan cara fungsi dipakai dan hasil yang diharapkan.</li>
<li><b>Mendorong desain yang rapi</b>: fungsi kecil dan fokus lebih mudah diuji.</li>
</ul>
<h3>assert: pernyataan bahwa sesuatu pasti benar</h3>
<p>Alat paling dasar adalah <code>assert</code>. Bila kondisinya benar, tidak terjadi apa-apa. Bila salah, Python memunculkan <code>AssertionError</code> (dengan pesan yang kamu tulis).</p>
<pre class="run"><code>def kuadrat(x):
    return x * x

assert kuadrat(3) == 9
assert kuadrat(-4) == 16, "kuadrat bilangan negatif harus positif"
assert kuadrat(0) == 0
print("Semua pemeriksaan lolos")

try:
    assert kuadrat(2) == 5, "ini sengaja salah"
except AssertionError as e:
    print("Gagal:", e)</code></pre>
<h3>Apa yang perlu diuji?</h3>
<p>Satu kasus saja hampir tidak pernah cukup. Biasakan menyusun kasus dalam tiga kelompok:</p>
<ol>
<li><b>Kasus normal</b>: masukan biasa dengan hasil yang jelas.</li>
<li><b>Kasus tepi (edge case)</b>: nilai batas dan keadaan ekstrem: nol, satu elemen, list kosong, teks kosong, angka tepat di batas, angka negatif.</li>
<li><b>Kasus error</b>: masukan tidak valid yang seharusnya memunculkan error tertentu.</li>
</ol>
<p>Bug paling sering bersembunyi di kasus tepi, tempat yang jarang dicoba secara manual.</p>
<pre class="run"><code>def rata_rata(angka):
    if not angka:
        raise ValueError("daftar tidak boleh kosong")
    return sum(angka) / len(angka)

# kasus normal
assert rata_rata([2, 4, 6]) == 4
# kasus tepi
assert rata_rata([5]) == 5
assert rata_rata([-1, 1]) == 0
# kasus error
try:
    rata_rata([])
    assert False, "seharusnya ValueError"
except ValueError:
    pass
print("Semua kasus uji lolos")</code></pre>
<h3>Menyusun pengujian sebagai data</h3>
<p>Daripada menulis banyak <code>assert</code> berderet, simpan kasus sebagai daftar pasangan (masukan, hasil yang diharapkan) lalu jalankan dengan satu perulangan. Menambah kasus baru tinggal menambah satu baris.</p>
<pre class="run"><code>def ke_biner_jumlah_satu(n):
    return bin(n).count("1")

kasus = [(0, 0), (1, 1), (7, 3), (8, 1), (255, 8)]
gagal = []
for masukan, harapan in kasus:
    hasil = ke_biner_jumlah_satu(masukan)
    if hasil != harapan:
        gagal.append((masukan, harapan, hasil))
print("Gagal:", gagal)</code></pre>
<h3>Tes harus deterministik dan independen</h3>
<ul>
<li>Hasilnya sama setiap kali dijalankan, jadi hindari ketergantungan pada waktu sekarang atau angka acak (atau kunci dengan <code>seed</code>).</li>
<li>Satu tes tidak boleh bergantung pada hasil tes lain.</li>
<li>Tes yang baik cepat, sehingga dijalankan sesering mungkin.</li>
</ul>
<h3>Studi kasus kecil: bug yang lolos tanpa tes</h3>
<p>Fungsi <code>kategori_umur(umur)</code> memakai <code>umur &lt; 18</code> untuk anak. Di akhir pekan seorang pengguna berumur tepat 18 tahun ternyata dianggap anak oleh versi yang salah ketik (<code>&lt;=</code>). Tes kasus tepi dengan nilai 17, 18, dan 19 langsung menangkapnya. Tanpa tes, bug itu baru ketahuan dari keluhan pengguna.</p>`,
    ringkasan: [
      'Unit test memeriksa bagian terkecil kode secara otomatis, menangkap bug lebih awal, dan menjadi jaring pengaman saat kode diubah.',
      'assert memunculkan AssertionError bila kondisi salah, dan kasus uji mencakup kasus normal, kasus tepi, dan kasus error.',
      'Menyimpan kasus sebagai data (masukan, hasil yang diharapkan) membuat tes mudah ditambah, dan tes harus deterministik serta independen.',
    ],
    tugas: `<p>Tulis fungsi <code>jalankan_kasus(fungsi, kasus)</code> yang menerima sebuah fungsi dan list pasangan <code>(masukan, harapan)</code>, memanggil <code>fungsi(masukan)</code> untuk tiap pasangan, dan mengembalikan list <b>indeks</b> kasus yang hasilnya berbeda dari harapan (list kosong bila semua lolos).</p>`,
    starter: `def jalankan_kasus(fungsi, kasus):
    return []

print(jalankan_kasus(abs, [(-3, 3), (2, 3), (0, 0)]))
`,
    solution: `def jalankan_kasus(fungsi, kasus):
    gagal = []
    for i, (masukan, harapan) in enumerate(kasus):
        if fungsi(masukan) != harapan:
            gagal.append(i)
    return gagal

print(jalankan_kasus(abs, [(-3, 3), (2, 3), (0, 0)]))
`,
    test: `assert jalankan_kasus(abs, [(-3, 3), (2, 3), (0, 0)]) == [1]
assert jalankan_kasus(abs, [(-1, 1), (5, 5)]) == []
assert jalankan_kasus(abs, []) == []
assert jalankan_kasus(str.upper, [("a", "A"), ("b", "x"), ("c", "y")]) == [1, 2]`,
  }),

  'k3-m11-b2': MATERI_ART({
    tujuan: 'Kamu bisa menulis dan menjalankan unit test dengan modul unittest: TestCase, berbagai assert, pengujian error, dan persiapan data dengan setUp.',
    isi: `
<h3>unittest: kerangka uji bawaan Python</h3>
<p>Modul <code>unittest</code> sudah ada di pustaka standar. Konsepnya: kamu membuat <b>class</b> turunan dari <code>unittest.TestCase</code>, dan setiap method yang namanya diawali <code>test_</code> adalah satu tes. Kerangka ini menjalankan semuanya, menghitung yang lolos dan gagal, dan melaporkan penyebabnya.</p>
<pre class="run"><code>import sys
import unittest

def diskon(harga, persen):
    if harga &lt; 0 or not 0 &lt;= persen &lt;= 100:
        raise ValueError("masukan tidak valid")
    return harga * (1 - persen / 100)

class UjiDiskon(unittest.TestCase):
    def test_diskon_normal(self):
        self.assertEqual(diskon(100000, 20), 80000)

    def test_tanpa_diskon(self):
        self.assertEqual(diskon(50000, 0), 50000)

    def test_diskon_penuh(self):
        self.assertEqual(diskon(50000, 100), 0)

    def test_persen_tidak_valid(self):
        with self.assertRaises(ValueError):
            diskon(100000, 150)

    def test_harga_negatif(self):
        with self.assertRaises(ValueError):
            diskon(-1, 10)

suite = unittest.TestLoader().loadTestsFromTestCase(UjiDiskon)
hasil = unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)
print("Semua lolos?", hasil.wasSuccessful())</code></pre>
<p>Pada berkas biasa di terminal kamu cukup menutup berkas dengan <code>if __name__ == "__main__": unittest.main()</code> atau menjalankan <code>python -m unittest</code>. Pada editor web ini kita memanggil runner secara langsung agar hasilnya tercetak di Output.</p>
<h3>Metode assert yang sering dipakai</h3>
<table>
<tr><th>Method</th><th>Memeriksa</th></tr>
<tr><td><code>assertEqual(a, b)</code></td><td>a == b</td></tr>
<tr><td><code>assertNotEqual(a, b)</code></td><td>a != b</td></tr>
<tr><td><code>assertTrue(x)</code> / <code>assertFalse(x)</code></td><td>x benar / salah</td></tr>
<tr><td><code>assertIn(a, b)</code></td><td>a ada di dalam b</td></tr>
<tr><td><code>assertIsNone(x)</code></td><td>x adalah None</td></tr>
<tr><td><code>assertAlmostEqual(a, b, places=2)</code></td><td>a dan b hampir sama (untuk float)</td></tr>
<tr><td><code>assertRaises(Error)</code></td><td>kode di dalamnya memunculkan error tersebut</td></tr>
</table>
<p>Memakai method spesifik lebih baik daripada <code>assertTrue(a == b)</code> karena pesan kegagalannya jauh lebih informatif: ia menampilkan nilai yang dibandingkan.</p>
<h3>Perhatikan float</h3>
<pre class="run"><code>import unittest, sys

class UjiFloat(unittest.TestCase):
    def test_float(self):
        self.assertAlmostEqual(0.1 + 0.2, 0.3, places=7)     # lolos
        # self.assertEqual(0.1 + 0.2, 0.3)                    # akan gagal!

suite = unittest.TestLoader().loadTestsFromTestCase(UjiFloat)
print(unittest.TextTestRunner(stream=sys.stdout).run(suite).wasSuccessful())</code></pre>
<h3>setUp: menyiapkan data untuk setiap tes</h3>
<p>Bila beberapa tes membutuhkan objek yang sama, siapkan di <code>setUp</code>. Method ini dijalankan <b>sebelum tiap tes</b>, sehingga setiap tes mulai dari keadaan bersih dan tidak saling memengaruhi.</p>
<pre class="run"><code>import sys
import unittest

class Keranjang:
    def __init__(self):
        self.item = []
    def tambah(self, nama, harga):
        self.item.append((nama, harga))
    def total(self):
        return sum(h for _, h in self.item)

class UjiKeranjang(unittest.TestCase):
    def setUp(self):
        self.k = Keranjang()                  # baru untuk setiap tes

    def test_kosong(self):
        self.assertEqual(self.k.total(), 0)

    def test_tambah_item(self):
        self.k.tambah("kopi", 18000)
        self.k.tambah("roti", 20000)
        self.assertEqual(self.k.total(), 38000)

    def test_tidak_terbawa(self):
        self.assertEqual(len(self.k.item), 0)   # tes lain tidak mengotori

suite = unittest.TestLoader().loadTestsFromTestCase(UjiKeranjang)
unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)</code></pre>
<h3>Membaca laporan kegagalan</h3>
<p>Ketika sebuah tes gagal, unittest menampilkan nama tes, baris yang gagal, serta nilai yang diharapkan dan nilai sebenarnya. Mulailah dari sana: apakah kodenya yang salah, atau harapan di tesnya yang keliru?</p>
<h3>Mengorganisasi tes di proyek</h3>
<ul>
<li>Simpan tes di folder <code>tests/</code>, dengan nama berkas diawali <code>test_</code>, misalnya <code>test_keranjang.py</code>.</li>
<li>Satu class uji per class atau modul yang diuji.</li>
<li>Nama tes menjelaskan skenario: <code>test_tarik_saldo_tidak_cukup</code> lebih jelas daripada <code>test1</code>.</li>
</ul>
<h3>Studi kasus kecil: melindungi rumus tarif</h3>
<p>Fungsi tarif ongkos kirim dipakai di tiga bagian aplikasi. Seorang pengembang mengubah pembulatan berat dan tes <code>test_berat_pecahan_dibulatkan_ke_atas</code> langsung gagal di pemeriksaan otomatis sebelum perubahan itu digabung, sehingga kesalahan tidak sampai ke pelanggan.</p>`,
    ringkasan: [
      'unittest.TestCase memuat method test_* yang masing-masing berupa satu tes, dan dijalankan oleh TextTestRunner.',
      'Pakai assert yang spesifik (assertEqual, assertAlmostEqual, assertRaises) agar laporan kegagalan informatif.',
      'setUp menyiapkan keadaan bersih sebelum tiap tes, dan nama tes sebaiknya menjelaskan skenarionya.',
    ],
    tugas: `<p>Tulis fungsi <code>hitung_diskon(harga, persen)</code> sehingga lolos kasus-kasus ini: hasilnya <code>harga * (1 - persen / 100)</code>; bila <code>harga</code> negatif atau <code>persen</code> di luar 0 sampai 100, munculkan <code>ValueError</code>.</p>`,
    starter: `def hitung_diskon(harga, persen):
    return None

print(hitung_diskon(100000, 20))
`,
    solution: `def hitung_diskon(harga, persen):
    if harga < 0 or not 0 <= persen <= 100:
        raise ValueError("masukan tidak valid")
    return harga * (1 - persen / 100)

print(hitung_diskon(100000, 20))
`,
    test: `import sys, unittest

class Uji(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(hitung_diskon(100000, 20), 80000)
    def test_nol(self):
        self.assertEqual(hitung_diskon(50000, 0), 50000)
    def test_penuh(self):
        self.assertEqual(hitung_diskon(50000, 100), 0)
    def test_pecahan(self):
        self.assertAlmostEqual(hitung_diskon(99999, 15), 84999.15, places=2)
    def test_persen_salah(self):
        with self.assertRaises(ValueError):
            hitung_diskon(1000, 101)
        with self.assertRaises(ValueError):
            hitung_diskon(1000, -1)
    def test_harga_negatif(self):
        with self.assertRaises(ValueError):
            hitung_diskon(-5, 10)

hasil = unittest.TextTestRunner(stream=sys.stdout, verbosity=0).run(unittest.TestLoader().loadTestsFromTestCase(Uji))
assert hasil.wasSuccessful(), "ada tes yang gagal, lihat laporan di atas"`,
  }),

  'k3-m11-b3': MATERI_ART({
    tujuan: 'Kamu mengenal pytest yang lebih ringkas, memahami alur Test-Driven Development (merah, hijau, refaktor), dan bisa menulis fungsi dari spesifikasi berupa tes.',
    isi: `
<h3>pytest: pengujian yang lebih ringkas</h3>
<p><b>pytest</b> adalah pustaka pihak ketiga yang sangat populer untuk menulis tes. Dibanding unittest, tesnya cukup berupa fungsi biasa dengan <code>assert</code> polos, tanpa class. Ia pun menampilkan laporan kegagalan yang lengkap, termasuk nilai tiap bagian ekspresi.</p>
<pre><code># berkas test_diskon.py
import pytest
from toko import hitung_diskon

def test_diskon_normal():
    assert hitung_diskon(100000, 20) == 80000

def test_persen_tidak_valid():
    with pytest.raises(ValueError):
        hitung_diskon(1000, 150)

@pytest.mark.parametrize("harga, persen, harapan", [
    (100000, 20, 80000),
    (50000, 0, 50000),
    (50000, 100, 0),
])
def test_banyak_kasus(harga, persen, harapan):
    assert hitung_diskon(harga, persen) == harapan</code></pre>
<p>Dijalankan dengan perintah <code>pytest</code> di terminal. Dekorator <code>parametrize</code> menjalankan fungsi tes yang sama untuk banyak kombinasi data, menggantikan perulangan dan <code>assert</code> berderet. pytest juga menyediakan <b>fixture</b> (penyiapan data bersama yang bisa dipakai banyak tes) sebagai pengganti <code>setUp</code>. Pustaka ini tidak tersedia di editor web ini, jadi contoh di atas hanya untuk dibaca. Prinsip yang kamu pelajari lewat unittest berlaku sama.</p>
<h3>Test-Driven Development (TDD)</h3>
<p>TDD membalik urutan kerja biasa: <b>tulis tes dulu, baru kodenya</b>. Siklusnya pendek dan berulang:</p>
<ol>
<li><b>Merah</b>: tulis satu tes untuk perilaku yang belum ada. Jalankan, tes gagal (merah).</li>
<li><b>Hijau</b>: tulis kode paling sederhana agar tes itu lolos (hijau).</li>
<li><b>Refaktor</b>: rapikan kode tanpa mengubah perilaku, sambil menjaga semua tes tetap hijau.</li>
</ol>
<p>Manfaatnya: kamu dipaksa memikirkan perilaku yang diharapkan sebelum menulis kode, cakupan tes tinggi sejak awal, dan kode lahir dalam langkah kecil yang aman.</p>
<h3>Contoh TDD: fungsi palindrom</h3>
<p>Spesifikasi: sebuah teks adalah palindrom bila terbaca sama dari depan dan belakang, tanpa memedulikan huruf besar-kecil, spasi, dan tanda baca. Kita mulai dari tes yang menggambarkan spesifikasi itu.</p>
<pre class="run"><code>kasus = [
    ("katak", True),
    ("Kasur ini rusak", True),          # spasi dan huruf besar diabaikan
    ("A man, a plan, a canal: Panama", True),
    ("python", False),
    ("", True),                          # teks kosong dianggap palindrom
    ("a", True),
]

def palindrom(teks):
    bersih = [h.lower() for h in teks if h.isalnum()]
    return bersih == bersih[::-1]

gagal = [(t, h) for t, h in kasus if palindrom(t) != h]
print("Kasus gagal:", gagal)</code></pre>
<p>Perhatikan bahwa kasus tepi (teks kosong dan satu huruf) sudah ikut ditulis sebelum kode final. Itulah kekuatan memikirkan tes lebih dulu.</p>
<h3>Mock: menggantikan bagian yang sulit diuji</h3>
<p>Kadang fungsi bergantung pada hal di luar kendali: waktu sekarang, internet, basis data. Pada tes, bagian itu diganti objek palsu (mock) yang hasilnya bisa diatur. Modul <code>unittest.mock</code> menyediakannya.</p>
<pre class="run"><code>from unittest.mock import Mock

def salam(ambil_jam):
    jam = ambil_jam()
    return "pagi" if jam &lt; 12 else "siang/malam"

palsu = Mock(return_value=8)          # selalu mengembalikan 8
print(salam(palsu))
palsu.return_value = 15
print(salam(palsu))</code></pre>
<h3>Seberapa banyak tes cukup?</h3>
<p><b>Cakupan (coverage)</b> mengukur berapa persen baris kode yang dijalankan oleh tes (alatnya <code>coverage.py</code> atau plugin pytest-cov). Cakupan tinggi tidak menjamin kebenaran, tetapi cakupan rendah pasti berarti ada bagian yang tak terjaga. Fokus pada logika penting dan kasus tepi, bukan mengejar angka 100 persen.</p>
<h3>Menguji kode analisis data</h3>
<p>Pengujian tidak hanya untuk aplikasi web. Fungsi pembersih data, perhitungan metrik, dan transformasi sangat layak diuji dengan data kecil yang jawabannya bisa kamu hitung manual. Satu bug kecil pada langkah pembersihan bisa mengubah seluruh kesimpulan analisis.</p>
<h3>Studi kasus kecil: tes sebagai spesifikasi</h3>
<p>Seorang analis menerima permintaan: "fungsi yang mengubah teks harga seperti 'Rp 1.500.000' menjadi angka". Ia menulis dulu daftar kasus: 'Rp 1.500.000' menjadi 1500000, 'Rp 0' menjadi 0, teks kosong menjadi None. Dari kasus-kasus itu, spesifikasinya jelas dan kodenya tinggal mengikuti, tanpa salah paham dengan pemberi permintaan.</p>`,
    ringkasan: [
      'pytest memakai fungsi biasa dan assert polos, dengan parametrize dan fixture untuk banyak kasus dan penyiapan data.',
      'TDD mengikuti siklus merah (tes gagal), hijau (kode minimal lolos), lalu refaktor (rapikan dengan tes tetap hijau).',
      'Mock mengganti bagian di luar kendali (waktu, jaringan), dan cakupan tes membantu menemukan bagian yang belum terjaga.',
    ],
    tugas: `<p>Tulis fungsi <code>palindrom(teks)</code> yang bernilai <code>True</code> bila <code>teks</code> terbaca sama dari depan dan belakang, dengan mengabaikan huruf besar-kecil dan semua karakter selain huruf dan angka. Teks kosong dianggap palindrom.</p>`,
    starter: `def palindrom(teks):
    return False

print(palindrom("Kasur ini rusak"))
`,
    solution: `def palindrom(teks):
    bersih = [h.lower() for h in teks if h.isalnum()]
    return bersih == bersih[::-1]

print(palindrom("Kasur ini rusak"))
`,
    test: `assert palindrom("katak") is True
assert palindrom("Kasur ini rusak") is True
assert palindrom("A man, a plan, a canal: Panama") is True
assert palindrom("python") is False
assert palindrom("") is True
assert palindrom("a") is True
assert palindrom("12321") is True
assert palindrom("ab") is False`,
  }),

  'k3-m11-b4': MATERI_UJIAN([
    { q: 'Tujuan utama unit test adalah...',
      options: ['Membuat program lebih panjang', 'Memeriksa bagian terkecil kode secara otomatis agar bug tertangkap lebih awal', 'Mengganti dokumentasi sepenuhnya', 'Mempercepat internet'], answer: 1,
      why: 'Unit test memeriksa satu fungsi atau method secara terpisah dan otomatis, sehingga kesalahan cepat ketahuan.' },
    { q: 'Pernyataan assert x > 0 bila x bernilai -1 akan...',
      options: ['Tidak melakukan apa-apa', 'Memunculkan AssertionError', 'Mengubah x menjadi 0', 'Menghentikan komputer'], answer: 1,
      why: 'assert memunculkan AssertionError bila kondisinya salah.' },
    { q: 'Kasus tepi (edge case) untuk fungsi rata-rata sebuah list adalah...',
      options: ['List berisi 1000 angka acak', 'List kosong atau list berisi satu elemen', 'List berisi teks panjang', 'Tidak ada kasus tepi'], answer: 1,
      why: 'Kasus tepi adalah keadaan ekstrem atau batas seperti kosong, satu elemen, nol, atau nilai di ambang. Di situlah bug sering bersembunyi.' },
    { q: 'Method di dalam class unittest.TestCase dikenali sebagai tes jika namanya...',
      options: ['Diawali test_', 'Diakhiri _test', 'Berisi kata unit', 'Huruf kapital semua'], answer: 0,
      why: 'unittest hanya menjalankan method yang namanya diawali test.' },
    { q: 'Cara yang tepat memeriksa bahwa sebuah fungsi memunculkan ValueError pada unittest adalah...',
      options: ['self.assertTrue(ValueError)', 'with self.assertRaises(ValueError): ...', 'try tanpa except', 'self.assertEqual(f(), ValueError)'], answer: 1,
      why: 'assertRaises sebagai konteks with memastikan kode di dalamnya memunculkan error yang diharapkan.' },
    { q: 'Mengapa 0.1 + 0.2 sebaiknya diuji dengan assertAlmostEqual dan bukan assertEqual?',
      options: ['Karena assertEqual hanya untuk teks', 'Karena float bersifat perkiraan sehingga hasilnya tidak persis 0.3', 'Karena assertAlmostEqual lebih cepat', 'Tidak ada alasan'], answer: 1,
      why: 'Bilangan desimal biner tidak tepat, jadi perbandingan float memerlukan toleransi.' },
    { q: 'Method setUp pada TestCase dijalankan...',
      options: ['Sekali di akhir semua tes', 'Sebelum setiap method tes', 'Hanya bila tes gagal', 'Tidak pernah otomatis'], answer: 1,
      why: 'setUp berjalan sebelum tiap tes sehingga setiap tes mulai dari keadaan yang bersih.' },
    { q: 'Urutan siklus TDD yang benar adalah...',
      options: ['Hijau, merah, refaktor', 'Merah, hijau, refaktor', 'Refaktor, merah, hijau', 'Hijau, refaktor, merah'], answer: 1,
      why: 'Tulis tes yang gagal (merah), buat kode minimal agar lolos (hijau), lalu rapikan (refaktor) sambil menjaga tes tetap hijau.' },
    { q: 'Tes yang baik sebaiknya...',
      options: ['Bergantung pada hasil tes lain', 'Deterministik, independen, dan cepat', 'Memakai angka acak tanpa seed', 'Hanya dijalankan setahun sekali'], answer: 1,
      why: 'Tes harus memberi hasil sama setiap kali, tidak saling bergantung, dan cepat agar sering dijalankan.' },
  ], 'Unit Testing'),
});
