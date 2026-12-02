// Kelas 3 (Python), Modul 13: Penutup (1 artikel mendalam + 1 ujian akhir).
Object.assign(window.MATERI, {
  'k3-m13-b1': MATERI_ART({
    tujuan: 'Kamu bisa merangkai semua yang dipelajari di kelas ini (data, fungsi, class, pengujian, gaya kode, dan pustaka) menjadi satu proyek kecil yang utuh, lalu merencanakan langkah belajar berikutnya.',
    isi: `
<h3>Perjalanan yang sudah kamu tempuh</h3>
<p>Mari melihat ke belakang. Dari satu baris <code>print</code>, kamu kini bisa:</p>
<ul>
<li>Menyimpan dan mengolah data dengan variabel, string, list, tuple, set, dan dictionary.</li>
<li>Membaca dan menulis berkas teks, CSV, dan JSON.</li>
<li>Mengambil keputusan dan mengulang pekerjaan dengan <code>if</code>, <code>for</code>, dan <code>while</code>.</li>
<li>Memecah masalah menjadi fungsi, memakai rekursi, lambda, dan closure.</li>
<li>Memodelkan benda dengan class, pewarisan, dan property.</li>
<li>Menulis kode yang rapi (PEP 8, docstring, type hints) dan teruji (unittest).</li>
<li>Memakai pustaka: math, random, datetime, collections, re, NumPy, pandas, dan matplotlib.</li>
</ul>
<p>Sekarang waktunya menyatukan semuanya. Pelajaran terbaik dalam pemrograman datang dari mengerjakan proyek utuh, karena di situ kamu menghadapi masalah yang tidak ada di latihan terpisah: data kotor, fungsi yang saling bergantung, dan keputusan desain.</p>
<h3>Proyek: laporan penjualan Kedai</h3>
<p>Pemilik kedai punya catatan penjualan dalam format CSV. Beberapa baris bermasalah: ada yang jumlahnya kosong, dan nama produk ditulis tidak konsisten. Ia ingin laporan berisi total omzet, jumlah transaksi, produk terlaris, dan hari dengan omzet tertinggi.</p>
<p>Langkah berpikirnya seperti alur proyek data yang kamu kenal: pahami data, bersihkan, analisis, lalu sajikan. Kita bangun bertahap.</p>
<h3>Langkah 1: membaca dan membersihkan data</h3>
<p>Fungsi pertama bertugas satu hal: mengubah teks CSV mentah menjadi daftar transaksi yang bersih. Baris tidak lengkap dilewati, nama produk diseragamkan, dan angka diubah dari teks.</p>
<pre class="run"><code>import csv
import io

DATA = """tanggal,produk,jumlah,harga
2024-05-01,Kopi,2,18000
2024-05-01,Teh,1,15000
2024-05-02,Kopi,3,18000
2024-05-02,Roti,,20000
2024-05-03,Roti,2,20000
2024-05-03,kopi ,1,18000
"""

def baca_transaksi(teks_csv):
    """Membaca CSV dan mengembalikan list transaksi bersih (dictionary)."""
    hasil = []
    for baris in csv.DictReader(io.StringIO(teks_csv)):
        if not baris["jumlah"] or not baris["harga"]:
            continue                                  # lewati baris tak lengkap
        hasil.append({
            "tanggal": baris["tanggal"],
            "produk": baris["produk"].strip().title(),
            "jumlah": int(baris["jumlah"]),
            "harga": int(baris["harga"]),
        })
    return hasil

transaksi = baca_transaksi(DATA)
print(len(transaksi), "transaksi valid dari 6 baris")
print(transaksi[-1])</code></pre>
<p>Perhatikan keputusan di sini: baris yang jumlahnya kosong <b>dibuang</b>. Itu asumsi yang harus dicatat dalam laporan, karena bisa memengaruhi angka akhir. Satu fungsi, satu tugas, dengan docstring yang menjelaskannya.</p>
<h3>Langkah 2: fungsi analisis</h3>
<p>Fungsi kedua hingga keempat menjawab pertanyaan pemilik kedai. Tiap pertanyaan satu fungsi kecil, mudah diuji sendiri-sendiri.</p>
<pre class="run"><code>from collections import defaultdict

transaksi = [
    {"tanggal": "2024-05-01", "produk": "Kopi", "jumlah": 2, "harga": 18000},
    {"tanggal": "2024-05-01", "produk": "Teh", "jumlah": 1, "harga": 15000},
    {"tanggal": "2024-05-02", "produk": "Kopi", "jumlah": 3, "harga": 18000},
    {"tanggal": "2024-05-03", "produk": "Roti", "jumlah": 2, "harga": 20000},
    {"tanggal": "2024-05-03", "produk": "Kopi", "jumlah": 1, "harga": 18000},
]

def total_omzet(transaksi):
    return sum(t["jumlah"] * t["harga"] for t in transaksi)

def produk_terlaris(transaksi):
    terjual = defaultdict(int)
    for t in transaksi:
        terjual[t["produk"]] += t["jumlah"]
    return max(terjual, key=terjual.get)

def omzet_per_hari(transaksi):
    per_hari = defaultdict(int)
    for t in transaksi:
        per_hari[t["tanggal"]] += t["jumlah"] * t["harga"]
    return dict(per_hari)

print(total_omzet(transaksi))
print(produk_terlaris(transaksi))
harian = omzet_per_hari(transaksi)
print(harian)
print(max(harian, key=harian.get))</code></pre>
<p>Pola yang kamu kenal bertemu di sini: akumulator, <code>defaultdict</code>, <code>max(..., key=...)</code>, dan generator expression.</p>
<h3>Langkah 3: membungkus dalam class</h3>
<p>Karena data transaksi dan fungsi analisisnya saling terkait, kita satukan dalam class <code>LaporanPenjualan</code>. Data disimpan sekali di dalam objek, dan pengguna cukup memanggil method.</p>
<pre class="run"><code>from collections import defaultdict
from dataclasses import dataclass

@dataclass
class Transaksi:
    tanggal: str
    produk: str
    jumlah: int
    harga: int

    @property
    def omzet(self) -&gt; int:
        return self.jumlah * self.harga

class LaporanPenjualan:
    """Meringkas daftar transaksi menjadi angka-angka laporan."""

    def __init__(self, transaksi: list[Transaksi]):
        self.transaksi = transaksi

    def total_omzet(self) -&gt; int:
        return sum(t.omzet for t in self.transaksi)

    def produk_terlaris(self) -&gt; str | None:
        terjual = defaultdict(int)
        for t in self.transaksi:
            terjual[t.produk] += t.jumlah
        return max(terjual, key=terjual.get) if terjual else None

    def __str__(self) -&gt; str:
        return f"{len(self.transaksi)} transaksi, omzet Rp {self.total_omzet():,}, terlaris: {self.produk_terlaris()}"

data = [Transaksi("2024-05-01", "Kopi", 2, 18000), Transaksi("2024-05-01", "Teh", 1, 15000), Transaksi("2024-05-03", "Kopi", 1, 18000)]
print(LaporanPenjualan(data))
print(LaporanPenjualan([]))</code></pre>
<p>Dataclass menghemat kode untuk <code>Transaksi</code>, property <code>omzet</code> menghitung nilai turunan, dan type hints menjelaskan antarmuka. Ada pula penanganan kasus tepi: laporan untuk daftar kosong tidak error, melainkan menampilkan <code>None</code> sebagai produk terlaris.</p>
<h3>Langkah 4: mengujinya</h3>
<p>Sebelum percaya hasilnya, kita uji dengan data kecil yang jawabannya bisa dihitung manual. Pengujian juga menjadi jaring pengaman saat kelak kode diubah.</p>
<pre class="run"><code>import sys
import unittest
from collections import defaultdict

def total_omzet(transaksi):
    return sum(t["jumlah"] * t["harga"] for t in transaksi)

def produk_terlaris(transaksi):
    terjual = defaultdict(int)
    for t in transaksi:
        terjual[t["produk"]] += t["jumlah"]
    return max(terjual, key=terjual.get) if terjual else None

class UjiLaporan(unittest.TestCase):
    def setUp(self):
        self.data = [
            {"produk": "Kopi", "jumlah": 2, "harga": 18000},
            {"produk": "Teh", "jumlah": 1, "harga": 15000},
            {"produk": "Kopi", "jumlah": 1, "harga": 18000},
        ]

    def test_total_omzet(self):
        self.assertEqual(total_omzet(self.data), 69000)

    def test_produk_terlaris(self):
        self.assertEqual(produk_terlaris(self.data), "Kopi")

    def test_data_kosong(self):
        self.assertEqual(total_omzet([]), 0)
        self.assertIsNone(produk_terlaris([]))

suite = unittest.TestLoader().loadTestsFromTestCase(UjiLaporan)
hasil = unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)
print("Semua lolos:", hasil.wasSuccessful())</code></pre>
<h3>Langkah 5: rapikan dan dokumentasikan</h3>
<p>Terakhir, jalankan formatter dan linter (black dan flake8), pastikan semua fungsi publik punya docstring, tambahkan README yang menjelaskan cara memakai, dan simpan di Git. Proyek kecil seperti ini sudah layak masuk portofolio.</p>
<h3>Refleksi: apa yang membuat proyek ini baik?</h3>
<ul>
<li><b>Fungsi kecil dengan satu tugas</b>, sehingga mudah diuji dan diubah.</li>
<li><b>Nama yang jelas</b> dan docstring, sehingga bisa dibaca orang lain.</li>
<li><b>Kasus tepi ditangani</b>: baris kosong, daftar kosong, nama tidak konsisten.</li>
<li><b>Asumsi dicatat</b>: apa yang dilakukan pada data bermasalah.</li>
<li><b>Ada pengujian</b> untuk bagian yang penting.</li>
</ul>
<h3>Peta langkah berikutnya</h3>
<p>Python dasar sudah di tanganmu. Kelas-kelas lanjutan akan membangun di atasnya:</p>
<ul>
<li><b>Analisis data</b>: pandas dan visualisasi secara mendalam, dari membersihkan sampai bercerita dengan data.</li>
<li><b>Machine learning untuk pemula</b>: scikit-learn, dari regresi dan klasifikasi sampai evaluasi model.</li>
<li><b>Matematika untuk data science</b>: aljabar linear, kalkulus, dan probabilitas yang melandasi model.</li>
<li><b>SQL</b> bila belum: pasangan wajib Python dalam pekerjaan data.</li>
</ul>
<p>Saran: kerjakan proyek kecil di antara kelas. Ambil dataset yang kamu minati, ajukan satu pertanyaan, dan jawab dengan kode. Simpan hasilnya di GitHub. Dua atau tiga proyek seperti itu lebih berharga daripada banyak latihan terpisah.</p>
<h3>Tips agar terus berkembang</h3>
<ol>
<li><b>Baca kode orang lain</b>: lihat bagaimana pustaka populer menulis kodenya.</li>
<li><b>Tulis ulang yang pernah kamu kerjakan</b> dengan cara yang lebih baik.</li>
<li><b>Jelaskan ke orang lain</b>: menjelaskan adalah cara tercepat menemukan bagian yang belum kamu pahami.</li>
<li><b>Jangan takut error</b>: setiap pesan error adalah petunjuk.</li>
</ol>`,
    ringkasan: [
      'Kelas ini membawamu dari variabel dasar sampai class, pengujian, gaya kode, dan pustaka data seperti NumPy, pandas, dan matplotlib.',
      'Proyek utuh merangkai pembacaan dan pembersihan data, fungsi analisis, class, pengujian, dan perapian kode.',
      'Langkah berikutnya: analisis data, machine learning, matematika untuk data science, dan proyek portofolio kecil.',
    ],
    tugas: `<p>Selesaikan fungsi <code>laporan(teks_csv)</code> untuk data penjualan berkolom <code>tanggal,produk,jumlah,harga</code>. Lewati baris yang <code>jumlah</code> atau <code>harga</code>-nya kosong, seragamkan nama produk dengan <code>strip().title()</code>, lalu kembalikan dictionary: <code>"transaksi"</code> (banyak baris valid), <code>"omzet"</code> (total jumlah x harga), <code>"terlaris"</code> (produk dengan total jumlah terbanyak, <code>None</code> bila tak ada data), dan <code>"hari_terbaik"</code> (tanggal dengan omzet harian terbesar, <code>None</code> bila tak ada data).</p>`,
    starter: `import csv
import io

def laporan(teks_csv):
    return {"transaksi": 0, "omzet": 0, "terlaris": None, "hari_terbaik": None}

DATA = """tanggal,produk,jumlah,harga
2024-05-01,Kopi,2,18000
2024-05-01,Teh,1,15000
2024-05-02,Kopi,3,18000
2024-05-02,Roti,,20000
2024-05-03,Roti,2,20000
2024-05-03,kopi ,1,18000
"""
print(laporan(DATA))
`,
    solution: `import csv
import io
from collections import defaultdict

def laporan(teks_csv):
    transaksi, omzet = 0, 0
    terjual = defaultdict(int)
    per_hari = defaultdict(int)
    for baris in csv.DictReader(io.StringIO(teks_csv)):
        if not baris["jumlah"] or not baris["harga"]:
            continue
        produk = baris["produk"].strip().title()
        jumlah, harga = int(baris["jumlah"]), int(baris["harga"])
        transaksi += 1
        omzet += jumlah * harga
        terjual[produk] += jumlah
        per_hari[baris["tanggal"]] += jumlah * harga
    return {
        "transaksi": transaksi,
        "omzet": omzet,
        "terlaris": max(terjual, key=terjual.get) if terjual else None,
        "hari_terbaik": max(per_hari, key=per_hari.get) if per_hari else None,
    }

DATA = """tanggal,produk,jumlah,harga
2024-05-01,Kopi,2,18000
2024-05-01,Teh,1,15000
2024-05-02,Kopi,3,18000
2024-05-02,Roti,,20000
2024-05-03,Roti,2,20000
2024-05-03,kopi ,1,18000
"""
print(laporan(DATA))
`,
    test: `data = "tanggal,produk,jumlah,harga\\n2024-05-01,Kopi,2,18000\\n2024-05-01,Teh,1,15000\\n2024-05-02,Kopi,3,18000\\n2024-05-02,Roti,,20000\\n2024-05-03,Roti,2,20000\\n2024-05-03,kopi ,1,18000\\n"
assert laporan(data) == {"transaksi": 5, "omzet": 163000, "terlaris": "Kopi", "hari_terbaik": "2024-05-03"}
kosong = laporan("tanggal,produk,jumlah,harga\\n")
assert kosong == {"transaksi": 0, "omzet": 0, "terlaris": None, "hari_terbaik": None}
semua_rusak = laporan("tanggal,produk,jumlah,harga\\n2024-05-01,Kopi,,18000\\n2024-05-01,Teh,2,\\n")
assert semua_rusak["transaksi"] == 0 and semua_rusak["terlaris"] is None`,
  }),

  'k3-m13-b2': MATERI_UJIAN([
    { q: 'Struktur data yang paling cocok untuk menyimpan pasangan nama produk dan harganya sehingga bisa dicari lewat nama adalah...',
      options: ['list', 'tuple', 'dictionary', 'string'], answer: 2,
      why: 'Dictionary menyimpan pasangan kunci dan nilai, sehingga harga bisa diambil langsung lewat nama produk.' },
    { q: 'Apa hasil dari [n * n for n in range(1, 6) if n % 2 == 1]?',
      options: ['[1, 9, 25]', '[1, 4, 9, 16, 25]', '[1, 3, 5]', '[4, 16]'], answer: 0,
      why: 'n ganjil dari 1 sampai 5 adalah 1, 3, 5 dan kuadratnya 1, 9, 25.' },
    { q: 'Perbedaan utama for dan while adalah...',
      options: ['for hanya untuk angka', 'for mengulang untuk setiap elemen koleksi, while mengulang selama kondisi benar', 'while lebih cepat', 'Tidak ada beda'], answer: 1,
      why: 'for cocok bila koleksinya jelas, sedangkan while untuk berhenti berdasarkan kondisi yang berubah.' },
    { q: 'Mengapa fungsi sebaiknya melakukan satu tugas?',
      options: ['Agar kode lebih panjang', 'Agar mudah dibaca, diuji, dan dipakai ulang', 'Karena Python melarang lebih dari satu tugas', 'Agar tidak perlu nama'], answer: 1,
      why: 'Fungsi kecil dan fokus lebih mudah dipahami, diuji sendiri-sendiri, dan dirangkai.' },
    { q: 'Bagian wajib dari fungsi rekursif agar tidak berjalan tanpa henti adalah...',
      options: ['Parameter default', 'Kasus dasar yang menghentikan rekursi', 'Kata kunci global', 'Decorator'], answer: 1,
      why: 'Kasus dasar adalah kondisi paling sederhana yang dijawab langsung tanpa memanggil diri sendiri.' },
    { q: 'Method __init__ pada class berfungsi untuk...',
      options: ['Menghapus objek', 'Menyiapkan atribut awal saat objek dibuat', 'Mencetak objek', 'Membuat class baru'], answer: 1,
      why: '__init__ adalah konstruktor yang dijalankan otomatis ketika objek dibuat.' },
    { q: 'Dalam unittest, method pada TestCase dikenali sebagai tes bila namanya...',
      options: ['Berakhir _test', 'Diawali test_', 'Huruf kapital', 'Berisi angka'], answer: 1,
      why: 'unittest menjalankan method yang namanya diawali test.' },
    { q: 'Gaya penamaan PEP 8 untuk class dan fungsi berturut-turut adalah...',
      options: ['snake_case dan PascalCase', 'PascalCase dan snake_case', 'UPPER_CASE dan camelCase', 'Keduanya snake_case'], answer: 1,
      why: 'Class memakai PascalCase (RekeningBank) dan fungsi memakai snake_case (hitung_total).' },
    { q: 'Untuk mengelompokkan data penjualan per kategori lalu menghitung totalnya di pandas, yang dipakai adalah...',
      options: ['df.sort()', 'df.groupby("kategori")[...].sum()', 'df.drop()', 'df.shape'], answer: 1,
      why: 'groupby membagi baris per kategori dan sum menghitung total tiap kelompok, seperti GROUP BY di SQL.' },
    { q: 'Setelah menyelesaikan kelas ini, langkah yang paling bermanfaat untuk memperdalam kemampuan adalah...',
      options: ['Berhenti belajar', 'Mengerjakan proyek kecil dengan dataset yang kamu minati dan menyimpannya di portofolio', 'Menghafal semua sintaks', 'Menghindari error'], answer: 1,
      why: 'Proyek nyata melatih menyatukan semua keterampilan dan menghasilkan bukti kemampuan yang bisa ditunjukkan.' },
  ], 'akhir Memulai Pemrograman dengan Python'),
});
