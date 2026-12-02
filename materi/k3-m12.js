// Kelas 3 (Python), Modul 12: Library Populer pada Python (10 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m12-b1': MATERI_ART({
    tujuan: 'Kamu memahami ekosistem pustaka Python, cara mencari dan memasang pustaka dengan pip dari PyPI, dan cara menilai apakah sebuah pustaka layak dipakai.',
    isi: `
<h3>Berdiri di atas bahu raksasa</h3>
<p>Salah satu alasan Python begitu populer adalah ekosistemnya. Hampir apa pun yang ingin kamu lakukan, kemungkinan besar seseorang sudah membuat pustaka (library) untuknya. Daripada menulis rumus statistik atau pembaca berkas Excel dari nol, kamu cukup memasang pustaka dan memanggilnya.</p>
<h3>Tiga lapisan pustaka</h3>
<ul>
<li><b>Pustaka standar</b>: sudah ikut terpasang bersama Python, misalnya <code>math</code>, <code>json</code>, <code>datetime</code>, <code>collections</code>, <code>re</code>, <code>sqlite3</code>.</li>
<li><b>Pustaka pihak ketiga</b>: dibuat komunitas dan dipasang lewat pip, misalnya <code>numpy</code>, <code>pandas</code>, <code>matplotlib</code>, <code>requests</code>, <code>scikit-learn</code>.</li>
<li><b>Pustaka milikmu sendiri</b>: berkas <code>.py</code> yang kamu buat dan impor.</li>
</ul>
<p>Pustaka standar bisa kamu lihat daftarnya langsung:</p>
<pre class="run"><code>import sys
daftar = sorted(sys.stdlib_module_names)
print(len(daftar), "modul standar, misalnya:")
print([m for m in daftar if not m.startswith("_")][:15])</code></pre>
<h3>PyPI dan pip</h3>
<p><b>PyPI</b> (Python Package Index, pypi.org) adalah gudang pustaka pihak ketiga. <b>pip</b> memasangnya.</p>
<pre><code>pip install pandas                 # pasang
pip install "numpy&gt;=1.26"          # dengan batas versi
pip install --upgrade pandas       # perbarui
pip uninstall pandas               # hapus
pip list                           # lihat yang terpasang
pip freeze &gt; requirements.txt      # catat versi yang dipakai
pip install -r requirements.txt    # pasang ulang dari catatan</code></pre>
<p>Selalu gunakan <b>virtual environment</b> per proyek agar versi pustaka antar proyek tidak bentrok.</p>
<h3>Memeriksa apakah sebuah pustaka tersedia</h3>
<pre class="run"><code>import importlib.util

for nama in ["math", "numpy", "pandas", "pustaka_khayalan"]:
    ada = importlib.util.find_spec(nama) is not None
    print(f"{nama:18} {'tersedia' if ada else 'tidak ada'}")</code></pre>
<h3>Menilai kelayakan pustaka</h3>
<p>Sebelum memakai pustaka dari internet, ajukan pertanyaan berikut:</p>
<ol>
<li><b>Apakah masih dirawat?</b> Lihat tanggal rilis terakhir dan aktivitas di repositori.</li>
<li><b>Seberapa populer?</b> Jumlah unduhan dan bintang menunjukkan banyaknya pengguna yang menguji.</li>
<li><b>Dokumentasinya jelas?</b> Pustaka tanpa dokumentasi cepat menyulitkan.</li>
<li><b>Lisensinya apa?</b> Pastikan sesuai untuk penggunaanmu (MIT, BSD, Apache umumnya longgar).</li>
<li><b>Apakah aman?</b> Hati-hati dengan nama yang mirip pustaka populer (typosquatting), dan periksa sumbernya.</li>
</ol>
<h3>Cara belajar pustaka baru</h3>
<p>Bacalah bagian "quickstart" di dokumentasi, coba contoh di notebook, lalu gunakan <code>help()</code> dan <code>dir()</code> di Python untuk menjelajahi fungsi yang tersedia.</p>
<pre class="run"><code>import math
print([n for n in dir(math) if not n.startswith("_")][:12])
help(math.hypot)</code></pre>
<h3>Studi kasus kecil: memilih pustaka</h3>
<p>Seorang analis perlu membaca berkas Excel. Pencarian cepat menunjukkan pustaka <code>openpyxl</code> dan <code>pandas</code> (yang memakainya di belakang layar). Untuk analisis tabel, <code>pandas.read_excel</code> satu baris sudah cukup, dan itu lebih efisien daripada membuat pembaca Excel sendiri. Kebiasaan "cari dulu, baru tulis" menghemat banyak waktu.</p>`,
    ringkasan: [
      'Ekosistem Python terdiri dari pustaka standar, pustaka pihak ketiga dari PyPI, dan modul buatan sendiri.',
      'pip memasang pustaka (pip install, pip freeze, requirements.txt), idealnya di dalam virtual environment per proyek.',
      'Nilai pustaka dari perawatan, popularitas, dokumentasi, lisensi, dan keamanannya sebelum dipakai.',
    ],
    tugas: `<p>Tulis fungsi <code>pustaka_tersedia(daftar_nama)</code> yang mengembalikan list nama pustaka dari <code>daftar_nama</code> yang bisa diimpor (gunakan <code>importlib.util.find_spec</code>), dengan urutan sama seperti masukan.</p>`,
    starter: `import importlib.util

def pustaka_tersedia(daftar_nama):
    return []

print(pustaka_tersedia(["math", "pustaka_khayalan_xyz", "json"]))
`,
    solution: `import importlib.util

def pustaka_tersedia(daftar_nama):
    return [n for n in daftar_nama if importlib.util.find_spec(n) is not None]

print(pustaka_tersedia(["math", "pustaka_khayalan_xyz", "json"]))
`,
    test: `assert pustaka_tersedia(["math", "pustaka_khayalan_xyz", "json"]) == ["math", "json"]
assert pustaka_tersedia(["tidak_ada_1", "tidak_ada_2"]) == []
assert pustaka_tersedia([]) == []
assert pustaka_tersedia(["json", "math"]) == ["json", "math"], "urutan mengikuti masukan"`,
  }),

  'k3-m12-b2': MATERI_ART({
    tujuan: 'Kamu bisa memakai modul math untuk fungsi matematika umum dan membedakannya dari operator bawaan, serta memakai fractions dan decimal ketika ketepatan penting.',
    isi: `
<h3>math: fungsi matematika</h3>
<p>Modul <code>math</code> berisi konstanta dan fungsi untuk bilangan riil. Ia bekerja pada angka tunggal. Untuk array, NumPy menyediakan padanannya yang bekerja pada banyak angka sekaligus.</p>
<pre class="run"><code>import math

print(math.pi, math.e)
print(math.sqrt(144), math.pow(2, 10))
print(math.ceil(4.1), math.floor(4.9), math.trunc(-4.9))
print(math.log(100, 10), math.log2(1024), math.log(math.e))
print(math.sin(math.pi / 2), math.degrees(math.pi))
print(math.factorial(6), math.gcd(12, 18), math.comb(5, 2))
print(math.isclose(0.1 + 0.2, 0.3))</code></pre>
<p>Fungsi <code>math.isclose</code> adalah cara benar membandingkan float: ia memberi toleransi, tidak seperti <code>==</code>.</p>
<h3>Menghitung jarak</h3>
<p><code>math.dist</code> menghitung jarak Euclid antara dua titik, dan <code>math.hypot</code> menghitung panjang sisi miring. Dasar dari banyak algoritma, termasuk pengelompokan data.</p>
<pre class="run"><code>import math

a = (0, 0)
b = (3, 4)
print(math.dist(a, b))             # 5.0
print(math.hypot(3, 4))            # 5.0

jakarta = (-6.2, 106.8)
bandung = (-6.9, 107.6)
print(round(math.dist(jakarta, bandung), 3))</code></pre>
<h3>fractions: pecahan tepat</h3>
<p>Bila kamu butuh pecahan sebagai pecahan, bukan perkiraan desimal, gunakan <code>fractions.Fraction</code>.</p>
<pre class="run"><code>from fractions import Fraction

a = Fraction(1, 3)
b = Fraction(1, 6)
print(a + b)                       # 1/2 persis
print(float(a + b))
print(0.1 + 0.2 == 0.3, Fraction(1, 10) + Fraction(2, 10) == Fraction(3, 10))</code></pre>
<h3>decimal: uang dan ketelitian desimal</h3>
<p>Float biner tidak cocok untuk perhitungan uang karena kesalahan kecil menumpuk. Modul <code>decimal</code> menghitung dalam basis sepuluh dengan ketelitian yang kamu atur.</p>
<pre class="run"><code>from decimal import Decimal, ROUND_HALF_UP

harga = Decimal("19.99")
jumlah = 3
total = harga * jumlah
print(total)                                   # 59.97 persis

pajak = (total * Decimal("0.11")).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
print(pajak, total + pajak)

print(sum([0.1] * 10) == 1.0, sum([Decimal("0.1")] * 10) == Decimal("1.0"))</code></pre>
<p>Ingat membuat <code>Decimal</code> dari <b>teks</b> (<code>Decimal("0.1")</code>), bukan dari float (<code>Decimal(0.1)</code>), agar nilainya tepat.</p>
<h3>Kapan memakai yang mana?</h3>
<table>
<tr><th>Kebutuhan</th><th>Pilih</th></tr>
<tr><td>Hitungan ilmiah dan statistik umum</td><td><code>float</code> dan <code>math</code> (atau NumPy)</td></tr>
<tr><td>Uang dan akuntansi</td><td><code>decimal</code> (atau rupiah bulat)</td></tr>
<tr><td>Pecahan eksak</td><td><code>fractions</code></td></tr>
<tr><td>Membandingkan float</td><td><code>math.isclose</code></td></tr>
</table>
<h3>Studi kasus kecil: jarak antar toko</h3>
<p>Dari koordinat beberapa toko, kita ingin tahu toko mana yang paling dekat dengan lokasi pelanggan. Dengan <code>math.dist</code> dan <code>min(..., key=...)</code> kodenya hanya beberapa baris.</p>
<pre class="run"><code>import math

toko = {"A": (0, 0), "B": (5, 1), "C": (2, 6)}
pelanggan = (4, 2)
terdekat = min(toko, key=lambda nama: math.dist(toko[nama], pelanggan))
print(terdekat)</code></pre>`,
    ringkasan: [
      'math menyediakan konstanta dan fungsi (sqrt, ceil, floor, log, factorial, gcd), dan math.isclose membandingkan float dengan toleransi.',
      'math.dist dan math.hypot menghitung jarak, dasar banyak algoritma data.',
      'fractions memberi pecahan eksak, dan decimal memberi ketelitian desimal untuk uang (buat Decimal dari teks).',
    ],
    tugas: `<p>Tulis fungsi <code>toko_terdekat(toko, lokasi)</code> yang menerima dictionary nama ke koordinat <code>(x, y)</code> dan sebuah <code>lokasi</code> <code>(x, y)</code>, lalu mengembalikan nama toko dengan jarak Euclid terdekat memakai <code>math.dist</code>.</p>`,
    starter: `import math

def toko_terdekat(toko, lokasi):
    return None

print(toko_terdekat({"A": (0, 0), "B": (5, 1)}, (4, 2)))
`,
    solution: `import math

def toko_terdekat(toko, lokasi):
    return min(toko, key=lambda nama: math.dist(toko[nama], lokasi))

print(toko_terdekat({"A": (0, 0), "B": (5, 1)}, (4, 2)))
`,
    test: `toko = {"A": (0, 0), "B": (5, 1), "C": (2, 6)}
assert toko_terdekat(toko, (4, 2)) == "B"
assert toko_terdekat(toko, (0, 1)) == "A"
assert toko_terdekat(toko, (2, 5)) == "C"
assert toko_terdekat({"X": (1, 1)}, (100, 100)) == "X"`,
  }),

  'k3-m12-b3': MATERI_ART({
    tujuan: 'Kamu bisa memakai modul statistics dan random untuk meringkas data, menghasilkan bilangan acak yang bisa diulang, serta membuat simulasi sederhana.',
    isi: `
<h3>statistics: ringkasan data</h3>
<p>Modul <code>statistics</code> menyediakan fungsi statistik dasar yang siap pakai.</p>
<pre class="run"><code>import statistics as st

gaji = [5.0, 5.5, 6.0, 6.0, 7.0, 40.0]       # juta rupiah
print("mean   :", round(st.mean(gaji), 2))
print("median :", st.median(gaji))
print("modus  :", st.mode(gaji))
print("stdev  :", round(st.stdev(gaji), 2))
print("kuartil:", st.quantiles(gaji, n=4))
print("korelasi:", round(st.correlation([1, 2, 3, 4], [2, 4, 5, 9]), 3))</code></pre>
<p>Perhatikan rata-rata yang terseret oleh pencilan 40, sedangkan median tetap mewakili kelompok. Untuk data besar atau analisis serius, NumPy dan pandas lebih cepat dan lebih lengkap.</p>
<h3>random: bilangan acak</h3>
<pre class="run"><code>import random

random.seed(2024)                              # kunci agar hasil bisa diulang
print(random.random())                         # pecahan 0 sampai 1
print(random.randint(1, 6))                    # bulat 1 sampai 6, ujung ikut
print(random.uniform(10, 20))
print(random.choice(["merah", "biru", "hijau"]))
print(random.sample(range(1, 50), 6))          # 6 angka berbeda
data = [1, 2, 3, 4, 5]
random.shuffle(data)
print(data)
print(random.choices(["A", "B"], weights=[9, 1], k=10))   # dengan bobot, boleh berulang</code></pre>
<h3>Reproduksibilitas: seed dan generator terpisah</h3>
<p>Dalam analisis, hasil harus bisa diulang. Dengan <code>random.seed(n)</code> urutan angka acaknya tetap. Bila kamu butuh beberapa aliran acak yang saling independen, buat objek <code>random.Random(seed)</code> terpisah, sehingga bagian lain program tidak mengganggunya.</p>
<pre class="run"><code>import random

a = random.Random(1)
b = random.Random(1)
print([a.randint(1, 6) for _ in range(5)])
print([b.randint(1, 6) for _ in range(5)])     # persis sama</code></pre>
<h3>Simulasi: belajar lewat percobaan</h3>
<p>Bilangan acak memungkinkan simulasi. Contoh: melempar dua dadu sepuluh ribu kali dan melihat seberapa sering jumlahnya 7 (peluang teoritisnya 6/36, sekitar 16,7 persen).</p>
<pre class="run"><code>import random
from collections import Counter

rng = random.Random(7)
lemparan = [rng.randint(1, 6) + rng.randint(1, 6) for _ in range(10000)]
hitung = Counter(lemparan)
print("Jumlah 7 muncul:", hitung[7], "kali")
print("Proporsi:", round(hitung[7] / 10000, 3), "(teori: 0.167)")</code></pre>
<p>Semakin banyak percobaan, proporsi semakin mendekati nilai teoritis. Inilah gagasan di balik simulasi Monte Carlo.</p>
<h3>Sampel acak dari data</h3>
<pre class="run"><code>import random

pelanggan = [f"P{i:03d}" for i in range(1, 101)]
rng = random.Random(10)
survei = rng.sample(pelanggan, 5)
print(survei)</code></pre>
<h3>Peringatan penting</h3>
<p>Modul <code>random</code> <b>tidak aman</b> untuk keamanan (kata sandi, token). Untuk itu gunakan modul <code>secrets</code>. Pemakaian <code>random</code> hanya untuk simulasi, pengambilan sampel, dan permainan.</p>
<h3>Studi kasus kecil: pengundian hadiah yang adil</h3>
<p>Panitia mengundi 3 pemenang dari 200 peserta. Dengan <code>random.sample</code> pemenang dipastikan berbeda satu sama lain, dan dengan seed yang dicatat di laporan, hasil undian bisa dibuktikan ulang bila ada yang meragukan.</p>`,
    ringkasan: [
      'statistics menyediakan mean, median, mode, stdev, quantiles, dan correlation untuk ringkasan data.',
      'random menghasilkan angka acak, dan seed atau random.Random(seed) membuat hasil bisa diulang.',
      'Simulasi lewat bilangan acak mendekati nilai teoritis bila percobaan banyak, dan jangan memakai random untuk keamanan.',
    ],
    tugas: `<p>Tulis fungsi <code>simulasi_dadu(n, seed)</code> yang melempar satu dadu <code>n</code> kali memakai <code>random.Random(seed)</code> dan <code>randint(1, 6)</code>, lalu mengembalikan dictionary jumlah kemunculan tiap sisi dengan kunci 1 sampai 6 (sisi yang tidak muncul bernilai 0). Hasil harus sama untuk seed yang sama.</p>`,
    starter: `import random

def simulasi_dadu(n, seed):
    return {}

print(simulasi_dadu(60, 1))
`,
    solution: `import random

def simulasi_dadu(n, seed):
    rng = random.Random(seed)
    hitung = {sisi: 0 for sisi in range(1, 7)}
    for _ in range(n):
        hitung[rng.randint(1, 6)] += 1
    return hitung

print(simulasi_dadu(60, 1))
`,
    test: `a = simulasi_dadu(600, 42)
assert sorted(a) == [1, 2, 3, 4, 5, 6]
assert sum(a.values()) == 600
assert a == simulasi_dadu(600, 42), "seed sama: hasil sama"
assert simulasi_dadu(0, 1) == {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0}
assert all(60 < v < 140 for v in a.values()), "sebaran wajar untuk 600 lemparan"`,
  }),

  'k3-m12-b4': MATERI_ART({
    tujuan: 'Kamu bisa mengolah tanggal dan waktu dengan datetime: membuat, memformat, menghitung selisih, dan menggunakannya untuk analisis berbasis waktu.',
    isi: `
<h3>Tanggal dan waktu itu rumit, untungnya ada datetime</h3>
<p>Bulan punya panjang berbeda, ada tahun kabisat, ada zona waktu. Jangan hitung manual; gunakan modul <code>datetime</code>. Tiga kelas utamanya:</p>
<ul>
<li><code>date</code>: hanya tanggal (tahun, bulan, hari).</li>
<li><code>datetime</code>: tanggal dan jam.</li>
<li><code>timedelta</code>: selisih atau durasi waktu.</li>
</ul>
<pre class="run"><code>from datetime import date, datetime, timedelta

hari = date(2024, 5, 17)
print(hari, hari.year, hari.month, hari.day)
print(hari.weekday(), hari.isoweekday())        # 0 = Senin ; 1 = Senin

sekarang = datetime(2024, 5, 17, 14, 30, 0)
print(sekarang, sekarang.hour, sekarang.minute)

print(hari + timedelta(days=45))
print(hari - timedelta(weeks=2))</code></pre>
<h3>Selisih dua tanggal</h3>
<pre class="run"><code>from datetime import date

mulai = date(2024, 1, 1)
selesai = date(2024, 12, 31)
selisih = selesai - mulai
print(selisih.days, "hari")
print(round(selisih.days / 7, 1), "minggu")

jatuh_tempo = date(2024, 6, 1)
hari_ini = date(2024, 5, 17)
print("Terlambat" if hari_ini &gt; jatuh_tempo else f"Sisa {(jatuh_tempo - hari_ini).days} hari")</code></pre>
<h3>Format: tanggal menjadi teks dan sebaliknya</h3>
<table>
<tr><th>Kode</th><th>Arti</th><th>Contoh</th></tr>
<tr><td><code>%Y</code></td><td>tahun 4 digit</td><td>2024</td></tr>
<tr><td><code>%m</code></td><td>bulan 2 digit</td><td>05</td></tr>
<tr><td><code>%d</code></td><td>hari 2 digit</td><td>17</td></tr>
<tr><td><code>%H:%M</code></td><td>jam dan menit</td><td>14:30</td></tr>
<tr><td><code>%A</code>, <code>%B</code></td><td>nama hari dan bulan (Inggris)</td><td>Friday, May</td></tr>
</table>
<pre class="run"><code>from datetime import datetime

dt = datetime(2024, 5, 17, 14, 30)
print(dt.strftime("%d/%m/%Y"))                  # objek -&gt; teks
print(dt.strftime("%Y-%m-%d %H:%M"))
print(dt.isoformat())

baca = datetime.strptime("17-05-2024 08:15", "%d-%m-%Y %H:%M")    # teks -&gt; objek
print(baca, baca.year)</code></pre>
<p>Untuk tanggal berformat ISO (<code>2024-05-17</code>), cukup <code>date.fromisoformat("2024-05-17")</code>.</p>
<h3>Menghitung umur dan usia akun</h3>
<p>Umur dalam tahun bukan sekadar selisih hari dibagi 365. Kurangkan tahun, lalu kurangi satu bila ulang tahun tahun ini belum lewat.</p>
<pre class="run"><code>from datetime import date

def umur(lahir, hari_ini):
    belum_ulang_tahun = (hari_ini.month, hari_ini.day) &lt; (lahir.month, lahir.day)
    return hari_ini.year - lahir.year - belum_ulang_tahun

print(umur(date(1995, 8, 20), date(2024, 5, 17)))
print(umur(date(1995, 5, 17), date(2024, 5, 17)))</code></pre>
<p>Perbandingan tuple <code>(bulan, hari)</code> memanfaatkan sifat tuple dibandingkan elemen demi elemen. Hasil <code>True</code> dikurangkan sebagai angka 1.</p>
<h3>Zona waktu</h3>
<p>Waktu tanpa zona disebut <b>naif</b>. Untuk aplikasi yang melibatkan beberapa wilayah, simpan waktu dalam UTC dan ubah ke waktu lokal saat ditampilkan. Pustaka standar <code>zoneinfo</code> menyediakan zona seperti <code>Asia/Jakarta</code> (WIB, UTC+7).</p>
<pre class="run"><code>from datetime import datetime, timezone, timedelta

utc = datetime(2024, 5, 17, 7, 0, tzinfo=timezone.utc)
wib = utc.astimezone(timezone(timedelta(hours=7)))
print(utc.isoformat(), "->", wib.isoformat())</code></pre>
<h3>Data deret waktu: mengelompokkan per bulan</h3>
<pre class="run"><code>from collections import defaultdict
from datetime import date

transaksi = [(date(2024, 1, 15), 100), (date(2024, 1, 20), 150), (date(2024, 2, 3), 80), (date(2024, 2, 28), 120)]
per_bulan = defaultdict(int)
for tanggal, nilai in transaksi:
    per_bulan[tanggal.strftime("%Y-%m")] += nilai
print(dict(per_bulan))</code></pre>
<h3>Studi kasus kecil: jadwal pembayaran cicilan</h3>
<p>Cicilan dibayar tiap tanggal 5. Dengan <code>timedelta</code> dan perulangan, daftar jatuh tempo beserta hari dalam seminggu dapat dibuat. Aturan tambahan seperti "bila jatuh di akhir pekan, geser ke Senin" mudah ditambahkan karena <code>weekday()</code> menyediakan nomor hari.</p>`,
    ringkasan: [
      'datetime menyediakan date, datetime, dan timedelta, dan selisih dua tanggal menghasilkan timedelta.',
      'strftime mengubah tanggal menjadi teks berformat dan strptime kebalikannya, dengan kode seperti %Y, %m, dan %d.',
      'Hitung umur dengan membandingkan (bulan, hari), dan simpan waktu dalam UTC bila melibatkan beberapa zona.',
    ],
    tugas: `<p>Tulis fungsi <code>umur(lahir, hari_ini)</code> yang menerima dua objek <code>date</code> dan mengembalikan umur dalam tahun penuh (bilangan bulat), memperhitungkan apakah ulang tahun tahun itu sudah lewat.</p>`,
    starter: `from datetime import date

def umur(lahir, hari_ini):
    return 0

print(umur(date(1995, 8, 20), date(2024, 5, 17)))
`,
    solution: `from datetime import date

def umur(lahir, hari_ini):
    belum = (hari_ini.month, hari_ini.day) < (lahir.month, lahir.day)
    return hari_ini.year - lahir.year - belum

print(umur(date(1995, 8, 20), date(2024, 5, 17)))
`,
    test: `from datetime import date
assert umur(date(1995, 8, 20), date(2024, 5, 17)) == 28
assert umur(date(1995, 5, 17), date(2024, 5, 17)) == 29, "tepat ulang tahun"
assert umur(date(1995, 5, 18), date(2024, 5, 17)) == 28, "besok ulang tahun"
assert umur(date(2024, 5, 17), date(2024, 5, 17)) == 0
assert umur(date(2000, 2, 29), date(2024, 2, 28)) == 23`,
  }),

  'k3-m12-b5': MATERI_ART({
    tujuan: 'Kamu bisa memakai collections (Counter, defaultdict, deque, namedtuple) untuk menghitung, mengelompokkan, dan menyimpan data dengan lebih ringkas.',
    isi: `
<h3>Struktur data tambahan yang sangat berguna</h3>
<p>Modul <code>collections</code> menyediakan struktur data khusus yang menyelesaikan pola umum dengan lebih elegan daripada list dan dictionary biasa.</p>
<h3>Counter: menghitung frekuensi</h3>
<p>Dulu kita menghitung frekuensi dengan <code>d[x] = d.get(x, 0) + 1</code>. <code>Counter</code> melakukannya otomatis dan menyediakan fungsi untuk yang terbanyak.</p>
<pre class="run"><code>from collections import Counter

jawaban = ["A", "B", "A", "C", "A", "B", "D", "A"]
hitung = Counter(jawaban)
print(hitung)
print(hitung["A"], hitung["Z"])             # yang tidak ada bernilai 0
print(hitung.most_common(2))

kata = Counter("kopi susu kopi hitam kopi".split())
print(kata.most_common(1))
print(Counter("mississippi"))

a = Counter(["x", "y", "y"])
b = Counter(["y", "z"])
print(a + b)                                # penggabungan hitungan</code></pre>
<h3>defaultdict: dictionary dengan nilai awal otomatis</h3>
<p>Pada dictionary biasa, mengakses kunci yang belum ada menimbulkan error. <code>defaultdict</code> membuat nilai awal otomatis lewat fungsi pabrik. Sangat berguna untuk mengelompokkan data.</p>
<pre class="run"><code>from collections import defaultdict

penjualan = [("kopi", 18000), ("teh", 15000), ("kopi", 20000), ("jus", 22000), ("teh", 14000)]

per_produk = defaultdict(list)             # nilai awal: list kosong
for nama, harga in penjualan:
    per_produk[nama].append(harga)
print(dict(per_produk))

total = defaultdict(int)                   # nilai awal: 0
for nama, harga in penjualan:
    total[nama] += harga
print(dict(total))</code></pre>
<h3>deque: antrean dua arah</h3>
<p>Menghapus elemen pertama dari list (<code>pop(0)</code>) lambat untuk list besar karena semua elemen digeser. <code>deque</code> menambah dan mengambil dari kedua ujung dengan cepat. Cocok untuk antrean dan jendela bergerak.</p>
<pre class="run"><code>from collections import deque

antrean = deque(["Ani", "Budi", "Citra"])
antrean.append("Dodi")              # masuk di belakang
print(antrean.popleft())            # keluar dari depan: Ani
print(antrean)

terakhir = deque(maxlen=3)          # hanya mengingat 3 terakhir
for n in [1, 2, 3, 4, 5]:
    terakhir.append(n)
print(terakhir)</code></pre>
<h3>namedtuple: tuple dengan nama</h3>
<p><code>namedtuple</code> membuat tuple yang elemennya bisa diakses lewat nama, ringan dan tidak bisa diubah. Pilihan sederhana bila kamu butuh "record" kecil tanpa menulis class.</p>
<pre class="run"><code>from collections import namedtuple

Produk = namedtuple("Produk", ["nama", "harga", "stok"])
p = Produk("Kopi", 18000, 50)
print(p.nama, p.harga, p[2])
print(p)
nama, harga, stok = p                # tetap bisa dibongkar
print(p._asdict())
print(p._replace(stok=45))           # salinan dengan satu nilai berbeda</code></pre>
<h3>Memilih yang tepat</h3>
<table>
<tr><th>Masalah</th><th>Pakai</th></tr>
<tr><td>Menghitung kemunculan</td><td><code>Counter</code></td></tr>
<tr><td>Mengelompokkan item ke kunci</td><td><code>defaultdict(list)</code></td></tr>
<tr><td>Antrean, jendela bergerak</td><td><code>deque</code></td></tr>
<tr><td>Record kecil yang tidak berubah</td><td><code>namedtuple</code> (atau <code>dataclass</code>)</td></tr>
</table>
<h3>Studi kasus kecil: analisis ulasan</h3>
<p>Dari daftar ulasan produk, kita ingin kata yang paling sering muncul (tanpa kata umum) dan pengelompokan ulasan berdasarkan jumlah bintang.</p>
<pre class="run"><code>from collections import Counter, defaultdict

ulasan = [(5, "kopi enak sekali"), (4, "kopi enak harga murah"), (2, "kopi pahit"), (5, "enak dan murah")]
umum = {"dan", "sekali"}
kata = Counter(k for _, teks in ulasan for k in teks.split() if k not in umum)
print(kata.most_common(3))

per_bintang = defaultdict(list)
for bintang, teks in ulasan:
    per_bintang[bintang].append(teks)
print(dict(per_bintang))</code></pre>`,
    ringkasan: [
      'Counter menghitung frekuensi dan most_common memberi yang terbanyak, defaultdict membuat nilai awal otomatis untuk pengelompokan.',
      'deque menambah dan mengambil dari kedua ujung dengan cepat, dan maxlen membatasi jumlah yang diingat.',
      'namedtuple membuat record ringan yang elemennya bisa diakses lewat nama.',
    ],
    tugas: `<p>Tulis fungsi <code>kata_terbanyak(teks, n)</code> yang mengembalikan list <code>n</code> kata paling sering muncul sebagai pasangan <code>(kata, jumlah)</code> memakai <code>Counter</code>. Kata dipisah spasi dan huruf besar-kecil diabaikan. Bila jumlah sama, urutan mengikuti kemunculan pertama (perilaku bawaan <code>most_common</code>).</p>`,
    starter: `from collections import Counter

def kata_terbanyak(teks, n):
    return []

print(kata_terbanyak("Kopi teh kopi jus KOPI teh", 2))
`,
    solution: `from collections import Counter

def kata_terbanyak(teks, n):
    return Counter(teks.lower().split()).most_common(n)

print(kata_terbanyak("Kopi teh kopi jus KOPI teh", 2))
`,
    test: `assert kata_terbanyak("Kopi teh kopi jus KOPI teh", 2) == [("kopi", 3), ("teh", 2)]
assert kata_terbanyak("a b a", 1) == [("a", 2)]
assert kata_terbanyak("", 3) == []
assert kata_terbanyak("x y z", 10) == [("x", 1), ("y", 1), ("z", 1)]`,
  }),

  'k3-m12-b6': MATERI_ART({
    tujuan: 'Kamu bisa memakai ekspresi reguler (modul re) untuk mencari, mengekstrak, memvalidasi, dan mengganti pola teks.',
    isi: `
<h3>Mencari pola, bukan teks persis</h3>
<p>Metode string seperti <code>find</code> dan <code>replace</code> mencari teks yang <i>persis</i>. Bagaimana bila kamu ingin menemukan <i>semua nomor telepon</i>, <i>semua alamat email</i>, atau <i>semua tanggal</i> di sebuah dokumen? Itu pekerjaan <b>ekspresi reguler (regex)</b>: bahasa kecil untuk menggambarkan pola teks. Pythonnya ada di modul <code>re</code>.</p>
<h3>Bahan dasar pola</h3>
<table>
<tr><th>Pola</th><th>Artinya</th></tr>
<tr><td><code>\\d</code></td><td>satu angka</td></tr>
<tr><td><code>\\w</code></td><td>huruf, angka, atau garis bawah</td></tr>
<tr><td><code>\\s</code></td><td>spasi atau tab</td></tr>
<tr><td><code>.</code></td><td>karakter apa pun</td></tr>
<tr><td><code>+</code></td><td>satu atau lebih dari sebelumnya</td></tr>
<tr><td><code>*</code></td><td>nol atau lebih</td></tr>
<tr><td><code>?</code></td><td>nol atau satu</td></tr>
<tr><td><code>{3}</code></td><td>tepat 3 kali</td></tr>
<tr><td><code>[abc]</code></td><td>salah satu dari a, b, atau c</td></tr>
<tr><td><code>^</code> dan <code>$</code></td><td>awal dan akhir teks</td></tr>
<tr><td><code>( )</code></td><td>kelompok untuk diambil</td></tr>
</table>
<p>Tulis pola sebagai <b>raw string</b> (<code>r"..."</code>) agar garis miring terbalik tidak diartikan sebagai karakter escape Python.</p>
<h3>Fungsi utama</h3>
<pre class="run"><code>import re

teks = "Hubungi Ani 0812-3456-7890 atau Budi 0813-1111-2222 sebelum 17/05/2024."

print(re.findall(r"\\d{4}-\\d{4}-\\d{4}", teks))        # semua yang cocok
print(re.search(r"\\d{2}/\\d{2}/\\d{4}", teks).group())   # yang pertama
print(re.sub(r"\\d", "#", "Kode 12345"))                # ganti pola
print(re.split(r"[,;]\\s*", "a, b;c,  d"))              # pecah dengan pola</code></pre>
<p><code>findall</code> mengembalikan semua kecocokan, <code>search</code> mencari yang pertama (hasilnya <code>None</code> bila tidak ada), <code>match</code> hanya mencocokkan di awal teks, <code>fullmatch</code> mensyaratkan seluruh teks cocok, <code>sub</code> mengganti, dan <code>split</code> memecah.</p>
<h3>Mengambil bagian dengan kelompok</h3>
<pre class="run"><code>import re

baris = "2024-05-17 ERROR Koneksi gagal (kode 503)"
pola = r"(\\d{4})-(\\d{2})-(\\d{2}) (\\w+) (.+) \\(kode (\\d+)\\)"
m = re.search(pola, baris)
if m:
    tahun, bulan, hari, tingkat, pesan, kode = m.groups()
    print(tingkat, "|", pesan, "|", int(kode))

# kelompok bernama
m = re.search(r"(?P&lt;nama&gt;\\w+)@(?P&lt;domain&gt;[\\w.]+)", "hubungi ani@mail.com")
print(m.group("nama"), m.group("domain"))</code></pre>
<h3>Validasi</h3>
<pre class="run"><code>import re

def email_valid(teks):
    return re.fullmatch(r"[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+", teks) is not None

def telepon_valid(teks):
    return re.fullmatch(r"(\\+62|0)8\\d{8,11}", teks) is not None

print(email_valid("ani@mail.com"), email_valid("ani@mail"), email_valid("@mail.com"))
print(telepon_valid("081234567890"), telepon_valid("+6281234567890"), telepon_valid("0212345"))</code></pre>
<h3>Greedy dan non-greedy</h3>
<p>Secara bawaan, <code>+</code> dan <code>*</code> mengambil sebanyak mungkin (<i>greedy</i>). Tambahkan <code>?</code> untuk mengambil sesedikit mungkin.</p>
<pre class="run"><code>import re
html = "&lt;b&gt;tebal&lt;/b&gt; dan &lt;i&gt;miring&lt;/i&gt;"
print(re.findall(r"&lt;.+&gt;", html))        # serakah: satu hasil besar
print(re.findall(r"&lt;.+?&gt;", html))       # hemat: tiap tag</code></pre>
<h3>Hati-hati</h3>
<ul>
<li>Regex sangat kuat tetapi cepat menjadi tidak terbaca. Pola panjang sebaiknya diberi komentar (flag <code>re.VERBOSE</code>) atau dipecah.</li>
<li>Jangan memakai regex untuk mengurai HTML atau JSON. Untuk itu ada pustaka khusus (<code>BeautifulSoup</code>, <code>json</code>).</li>
<li>Uji pola dengan banyak contoh, termasuk yang seharusnya <b>tidak</b> cocok.</li>
</ul>
<h3>Studi kasus kecil: membersihkan data kontak</h3>
<p>Kolom telepon pada data pelanggan penuh format: "0812-3456-7890", "+62 812 3456 7890", "(0812) 34567890". Satu <code>re.sub(r"\\D", "", teks)</code> menghapus semua yang bukan angka, lalu satu aturan lagi menyeragamkan awalan +62 menjadi 0. Dari data kacau, kita dapat format seragam.</p>`,
    ringkasan: [
      'Regex mendeskripsikan pola teks, ditulis sebagai raw string (r"...") dan dipakai lewat modul re.',
      'findall, search, fullmatch, sub, dan split adalah fungsi utama, dan kelompok ( ) mengambil bagian dari kecocokan.',
      'Gunakan regex untuk pola teks sederhana dan validasi, bukan untuk mengurai HTML atau JSON.',
    ],
    tugas: `<p>Tulis fungsi <code>ambil_email(teks)</code> yang mengembalikan list semua alamat email dalam <code>teks</code> (pola <code>nama@domain.tld</code> dengan huruf, angka, titik, plus, atau minus sebelum @ dan setelahnya), sesuai urutan kemunculan.</p>`,
    starter: `import re

def ambil_email(teks):
    return []

print(ambil_email("Kontak: ani@mail.com, budi.s@kantor.co.id."))
`,
    solution: `import re

def ambil_email(teks):
    return re.findall(r"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+", teks)

print(ambil_email("Kontak: ani@mail.com, budi.s@kantor.co.id."))
`,
    test: `assert ambil_email("Kontak: ani@mail.com, budi.s@kantor.co.id.") == ["ani@mail.com", "budi.s@kantor.co.id"]
assert ambil_email("tidak ada email di sini") == []
assert ambil_email("a@b.com;c@d.org") == ["a@b.com", "c@d.org"]
assert ambil_email("") == []`,
  }),

  'k3-m12-b7': MATERI_ART({
    tujuan: 'Kamu bisa memakai NumPy untuk perhitungan numerik yang lebih lanjut: statistik, korelasi, bilangan acak, pengurutan, dan operasi logika pada array.',
    isi: `
<h3>NumPy sebagai mesin hitung data</h3>
<p>Di Modul 6 kamu sudah berkenalan dengan array NumPy. Sekarang kita lihat fitur-fitur yang membuatnya jadi tulang punggung data science: ringkasan statistik, operasi logika, dan fungsi numerik cepat.</p>
<pre class="run"><code>import numpy as np

nilai = np.array([78, 92, 65, 88, 71, 95, 60])
print("rata-rata:", nilai.mean().round(2))
print("median   :", np.median(nilai))
print("simpangan:", nilai.std().round(2))
print("persentil 90:", np.percentile(nilai, 90))
print("min, maks:", nilai.min(), nilai.max())
print("posisi terbesar:", nilai.argmax())</code></pre>
<h3>Operasi logika dan penghitungan</h3>
<pre class="run"><code>import numpy as np

nilai = np.array([78, 92, 65, 88, 71, 95, 60])
lulus = nilai &gt;= 75
print(lulus)
print("jumlah lulus:", lulus.sum())             # True dihitung 1
print("persen lulus:", lulus.mean() * 100)
print(nilai[lulus])
print(np.where(nilai &gt;= 90, "A", np.where(nilai &gt;= 75, "B", "C")))</code></pre>
<h3>Pengurutan dan peringkat</h3>
<pre class="run"><code>import numpy as np

nama = np.array(["Ani", "Budi", "Citra", "Dodi"])
skor = np.array([85, 92, 78, 92])

urutan = np.argsort(-skor)                      # indeks dari skor terbesar
print(nama[urutan])
print(np.sort(skor)[::-1])
print(np.unique(skor, return_counts=True))</code></pre>
<h3>Korelasi dan hubungan antar variabel</h3>
<p>Korelasi menunjukkan seberapa kuat dua variabel bergerak bersama (antara -1 dan 1). <code>np.corrcoef</code> menghitung matriks korelasi.</p>
<pre class="run"><code>import numpy as np

jam_belajar = np.array([1, 2, 3, 4, 5, 6])
nilai_ujian = np.array([55, 60, 68, 72, 80, 88])
r = np.corrcoef(jam_belajar, nilai_ujian)[0, 1]
print("korelasi:", round(r, 3))

# garis tren sederhana (regresi linear derajat 1)
kemiringan, titik_potong = np.polyfit(jam_belajar, nilai_ujian, 1)
print(round(kemiringan, 2), round(titik_potong, 2))
print("prediksi 7 jam:", round(kemiringan * 7 + titik_potong, 1))</code></pre>
<h3>Bilangan acak dan simulasi</h3>
<p>Generator modern NumPy dibuat dengan <code>np.random.default_rng(seed)</code>.</p>
<pre class="run"><code>import numpy as np

rng = np.random.default_rng(42)
lemparan = rng.integers(1, 7, size=10000)       # 10 ribu lemparan dadu
print(np.bincount(lemparan)[1:])                # jumlah tiap sisi
print(round(lemparan.mean(), 3))                # mendekati 3.5

data = rng.normal(loc=170, scale=7, size=1000)  # tinggi badan berdistribusi normal
print(round(data.mean(), 1), round(data.std(), 1))</code></pre>
<h3>Nilai yang hilang: NaN</h3>
<p>Data nyata punya nilai hilang. NumPy memakai <code>np.nan</code>. Fungsi biasa menghasilkan <code>nan</code> bila ada nilai hilang, sedangkan versi <code>nan*</code> mengabaikannya.</p>
<pre class="run"><code>import numpy as np

suhu = np.array([30.5, np.nan, 29.0, 31.5, np.nan])
print(suhu.mean(), np.nanmean(suhu))
print(np.isnan(suhu).sum(), "nilai hilang")
print(np.nan_to_num(suhu, nan=0.0))</code></pre>
<h3>Broadcasting untuk standarisasi kolom</h3>
<pre class="run"><code>import numpy as np

data = np.array([[170, 65], [160, 50], [180, 80], [175, 72]], dtype=float)
z = (data - data.mean(axis=0)) / data.std(axis=0)
print(z.round(2))</code></pre>
<h3>Studi kasus kecil: mendeteksi pencilan</h3>
<p>Dari data transaksi harian, kita menandai hari yang nilainya melebihi dua simpangan baku dari rata-rata. Cukup tiga baris NumPy dengan komparasi vektor, tanpa perulangan.</p>
<pre class="run"><code>import numpy as np

harian = np.array([102, 98, 110, 95, 105, 99, 310, 101])
batas = harian.mean() + 2 * harian.std()
print(np.where(harian &gt; batas)[0], harian[harian &gt; batas])</code></pre>`,
    ringkasan: [
      'NumPy menyediakan ringkasan statistik (mean, median, std, percentile) dan operasi logika per elemen (mask, where).',
      'argsort, sort, unique, corrcoef, dan polyfit membantu pengurutan, korelasi, dan garis tren.',
      'default_rng(seed) menghasilkan data acak yang bisa diulang, dan fungsi nan* mengabaikan nilai hilang.',
    ],
    tugas: `<p>Tulis fungsi <code>korelasi(x, y)</code> yang mengembalikan koefisien korelasi Pearson antara dua list angka, dibulatkan 3 desimal (bilangan <code>float</code> Python). Gunakan <code>np.corrcoef</code>.</p>`,
    starter: `import numpy as np

def korelasi(x, y):
    return 0.0

print(korelasi([1, 2, 3, 4, 5, 6], [55, 60, 68, 72, 80, 88]))
`,
    solution: `import numpy as np

def korelasi(x, y):
    return round(float(np.corrcoef(x, y)[0, 1]), 3)

print(korelasi([1, 2, 3, 4, 5, 6], [55, 60, 68, 72, 80, 88]))
`,
    test: `import numpy as np
r = korelasi([1, 2, 3, 4, 5, 6], [55, 60, 68, 72, 80, 88])
assert type(r) is float and r == round(float(np.corrcoef([1, 2, 3, 4, 5, 6], [55, 60, 68, 72, 80, 88])[0, 1]), 3)
assert korelasi([1, 2, 3], [2, 4, 6]) == 1.0
assert korelasi([1, 2, 3], [6, 4, 2]) == -1.0
assert abs(korelasi([1, 2, 3, 4], [2, 1, 4, 3])) < 1`,
  }),

  'k3-m12-b8': MATERI_ART({
    tujuan: 'Kamu bisa memakai pandas untuk membuat dan membaca tabel data (DataFrame), menyaring, mengelompokkan, dan meringkasnya.',
    isi: `
<h3>pandas: spreadsheet di dalam Python</h3>
<p><b>pandas</b> adalah pustaka paling penting untuk analisis data tabular. Objek utamanya <b>DataFrame</b>: tabel dengan baris dan kolom bernama, seperti lembar spreadsheet yang bisa diolah lewat kode. Satu kolomnya disebut <b>Series</b>. Di balik layar pandas memakai array NumPy, sehingga cepat.</p>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "produk": ["Kopi", "Teh", "Roti", "Jus", "Kopi"],
    "kategori": ["Minuman", "Minuman", "Makanan", "Minuman", "Minuman"],
    "jumlah": [2, 1, 3, 2, 4],
    "harga": [18000, 15000, 20000, 22000, 18000],
})
print(df)
print(df.shape)
print(df.dtypes)
print(df.head(3))</code></pre>
<h3>Memilih kolom dan baris</h3>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({"produk": ["Kopi", "Teh", "Roti"], "jumlah": [2, 1, 3], "harga": [18000, 15000, 20000]})

print(df["produk"])                  # satu kolom (Series)
print(df[["produk", "harga"]])       # beberapa kolom
print(df.iloc[0])                    # baris berdasarkan posisi
print(df.loc[1, "harga"])            # baris dan kolom berdasarkan label</code></pre>
<h3>Kolom baru dan penyaringan</h3>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({"produk": ["Kopi", "Teh", "Roti", "Jus"], "jumlah": [2, 1, 3, 2], "harga": [18000, 15000, 20000, 22000]})

df["omzet"] = df["jumlah"] * df["harga"]               # kolom hasil hitung, tanpa perulangan
print(df)
print(df[df["omzet"] &gt;= 40000])                        # saring baris
print(df[(df["jumlah"] &gt;= 2) &amp; (df["harga"] &lt; 22000)])  # gabung syarat dengan &amp; dan |
print(df.sort_values("omzet", ascending=False).head(2))</code></pre>
<p>Saat menggabungkan syarat, gunakan <code>&amp;</code> untuk "dan" dan <code>|</code> untuk "atau", dan bungkus tiap syarat dengan kurung. Operator <code>and</code> dan <code>or</code> biasa tidak bekerja pada kolom.</p>
<h3>Meringkas dan mengelompokkan</h3>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "kategori": ["Minuman", "Minuman", "Makanan", "Minuman", "Makanan"],
    "produk": ["Kopi", "Teh", "Roti", "Jus", "Nasi"],
    "omzet": [36000, 15000, 60000, 44000, 50000],
})

print(df["omzet"].sum(), df["omzet"].mean())
print(df.describe())
print(df.groupby("kategori")["omzet"].sum())
print(df.groupby("kategori").agg(total=("omzet", "sum"), banyak=("produk", "count")))</code></pre>
<p><code>groupby</code> bekerja seperti <code>GROUP BY</code> di SQL: kelompokkan baris menurut kolom, lalu hitung ringkasan tiap kelompok.</p>
<h3>Membaca dan menulis berkas</h3>
<pre class="run"><code>import pandas as pd
import io

csv = """tanggal,produk,jumlah
2024-05-01,Kopi,3
2024-05-01,Teh,2
2024-05-02,Kopi,5
"""
df = pd.read_csv(io.StringIO(csv), parse_dates=["tanggal"])
print(df.dtypes)
print(df.groupby("produk")["jumlah"].sum())
# df.to_csv("hasil.csv", index=False)       # menyimpan ke berkas</code></pre>
<p>Pandas membaca banyak format dengan satu perintah: <code>read_csv</code>, <code>read_excel</code>, <code>read_json</code>, <code>read_sql</code>.</p>
<h3>Menangani data kotor</h3>
<pre class="run"><code>import pandas as pd
import numpy as np

df = pd.DataFrame({"nama": ["Ani", "Budi", "Ani", None], "nilai": [80, np.nan, 80, 70]})
print(df.isna().sum())                         # hitung nilai hilang per kolom
print(df.drop_duplicates())                    # buang baris kembar
print(df.dropna())                             # buang baris yang ada nilai hilang
print(df.fillna({"nilai": df["nilai"].mean()}))   # isi nilai hilang</code></pre>
<h3>Studi kasus kecil: laporan penjualan</h3>
<p>Dari satu tabel transaksi, laporan mingguan butuh omzet total, produk terlaris, dan omzet per hari. Tanpa pandas butuh banyak perulangan dan dictionary. Dengan pandas, tiap pertanyaan menjadi satu atau dua baris, dan hasilnya langsung berbentuk tabel yang bisa disimpan ke CSV atau digambar menjadi grafik.</p>
<p>Pandas luas sekali. Kelas Analisis Data akan membahasnya mendalam. Di sini cukup kenali konsep intinya: DataFrame, memilih kolom, menyaring baris, kolom hasil hitung, dan groupby.</p>`,
    ringkasan: [
      'DataFrame adalah tabel berkolom bernama, dan satu kolom disebut Series.',
      'Saring baris dengan syarat boolean (gabungkan dengan & dan |), buat kolom baru dengan operasi antar kolom.',
      'groupby meringkas data per kelompok seperti GROUP BY di SQL, dan read_csv membaca berkas ke DataFrame.',
    ],
    tugas: `<p>Tulis fungsi <code>total_per_kategori(df)</code> yang menerima DataFrame berkolom <code>kategori</code>, <code>jumlah</code>, dan <code>harga</code>, lalu mengembalikan <b>dictionary</b> Python dari kategori ke total omzet (<code>jumlah * harga</code>, bilangan bulat Python) menurut kategori.</p>`,
    starter: `import pandas as pd

def total_per_kategori(df):
    return {}

df = pd.DataFrame({"kategori": ["Minuman", "Makanan", "Minuman"], "jumlah": [2, 1, 3], "harga": [18000, 20000, 15000]})
print(total_per_kategori(df))
`,
    solution: `import pandas as pd

def total_per_kategori(df):
    omzet = df["jumlah"] * df["harga"]
    hasil = omzet.groupby(df["kategori"]).sum()
    return {k: int(v) for k, v in hasil.items()}

df = pd.DataFrame({"kategori": ["Minuman", "Makanan", "Minuman"], "jumlah": [2, 1, 3], "harga": [18000, 20000, 15000]})
print(total_per_kategori(df))
`,
    test: `import pandas as pd
df = pd.DataFrame({"kategori": ["Minuman", "Makanan", "Minuman"], "jumlah": [2, 1, 3], "harga": [18000, 20000, 15000]})
hasil = total_per_kategori(df)
assert hasil == {"Minuman": 81000, "Makanan": 20000}
assert all(type(v) is int for v in hasil.values()), "nilai harus int Python"
assert total_per_kategori(df.iloc[:0]) == {}`,
  }),

  'k3-m12-b9': MATERI_ART({
    tujuan: 'Kamu bisa membuat grafik dasar dengan matplotlib (garis, batang, histogram, scatter), menambahkan judul dan label, dan menyimpannya ke berkas.',
    isi: `
<h3>matplotlib: menggambar data</h3>
<p><b>matplotlib</b> adalah pustaka grafik paling dasar di Python, dan banyak pustaka lain (seaborn, pandas) dibangun di atasnya. Konsep intinya dua objek: <b>Figure</b> (kanvas) dan <b>Axes</b> (area gambar di dalam kanvas). Pola yang disarankan: buat keduanya dengan <code>plt.subplots()</code>, lalu gambar lewat objek <code>ax</code>.</p>
<p>Di editor web ini grafik tidak ditampilkan langsung ke layar, jadi contoh-contohnya menyimpan gambar ke berkas dan memeriksa hasilnya. Di komputermu atau notebook, tambahkan <code>plt.show()</code> untuk melihat grafiknya.</p>
<h3>Grafik garis: perubahan dari waktu ke waktu</h3>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")                      # mode tanpa layar
import matplotlib.pyplot as plt

bulan = ["Jan", "Feb", "Mar", "Apr", "Mei"]
omzet = [120, 135, 110, 160, 175]

fig, ax = plt.subplots(figsize=(6, 3))
ax.plot(bulan, omzet, marker="o", color="tab:green")
ax.set_title("Omzet Bulanan")
ax.set_xlabel("Bulan")
ax.set_ylabel("Omzet (juta rupiah)")
ax.grid(True, alpha=0.3)
fig.savefig("omzet.png", dpi=100)

import os
print("tersimpan:", os.path.getsize("omzet.png") &gt; 0)
print(ax.get_title(), "|", ax.get_xlabel(), "|", ax.get_ylabel())</code></pre>
<h3>Grafik batang: membandingkan kategori</h3>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

produk = ["Kopi", "Teh", "Roti", "Jus"]
terjual = [50, 30, 42, 25]

fig, ax = plt.subplots()
batang = ax.bar(produk, terjual, color="tab:blue")
ax.set_title("Penjualan per Produk")
ax.bar_label(batang)                       # tulis angka di atas batang
print([b.get_height() for b in batang])</code></pre>
<h3>Histogram: sebaran satu variabel</h3>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(1)
tinggi = rng.normal(170, 7, 500)

fig, ax = plt.subplots()
jumlah, batas, _ = ax.hist(tinggi, bins=10, edgecolor="white")
ax.set_title("Sebaran Tinggi Badan")
print(int(jumlah.sum()), "data dibagi dalam", len(jumlah), "kelompok")</code></pre>
<h3>Scatter plot: hubungan dua variabel</h3>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

jam = [1, 2, 3, 4, 5, 6, 7]
nilai = [52, 58, 65, 70, 78, 84, 90]

fig, ax = plt.subplots()
ax.scatter(jam, nilai)
ax.set_xlabel("Jam belajar")
ax.set_ylabel("Nilai")
ax.set_title("Jam Belajar vs Nilai")
print(len(ax.collections), "kumpulan titik digambar")</code></pre>
<h3>Beberapa grafik dalam satu gambar</h3>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

fig, (kiri, kanan) = plt.subplots(1, 2, figsize=(8, 3))
kiri.plot([1, 2, 3], [2, 4, 3])
kiri.set_title("Garis")
kanan.bar(["A", "B"], [5, 7])
kanan.set_title("Batang")
fig.tight_layout()
print(len(fig.axes), "area gambar")</code></pre>
<h3>Prinsip grafik yang baik</h3>
<ul>
<li>Selalu beri <b>judul</b> dan <b>label sumbu</b> beserta satuannya.</li>
<li>Pilih jenis grafik sesuai pertanyaan: garis untuk tren, batang untuk membandingkan kategori, histogram untuk sebaran, scatter untuk hubungan.</li>
<li>Sumbu batang sebaiknya mulai dari nol, agar tidak menyesatkan.</li>
<li>Jangan terlalu banyak warna atau garis. Jika pesan tidak terbaca dalam lima detik, sederhanakan.</li>
<li>Simpan dengan <code>fig.savefig("nama.png", dpi=150)</code> untuk laporan.</li>
</ul>
<h3>Studi kasus kecil: dashboard mini</h3>
<p>Analis membuat satu gambar berisi dua panel: garis omzet bulanan di kiri dan batang penjualan per produk di kanan. Gambar itu dimasukkan ke laporan mingguan. Karena seluruhnya dibuat lewat kode, gambar bisa dibuat ulang otomatis setiap kali data diperbarui.</p>`,
    ringkasan: [
      'matplotlib bekerja dengan Figure dan Axes, dibuat lewat plt.subplots() lalu digambar dengan ax.plot, ax.bar, ax.hist, ax.scatter.',
      'Selalu tambahkan judul dan label sumbu, dan pilih jenis grafik sesuai pertanyaan.',
      'savefig menyimpan gambar ke berkas, dan plt.show() menampilkannya di notebook atau komputer sendiri.',
    ],
    tugas: `<p>Tulis fungsi <code>tinggi_batang(nama, nilai)</code> yang membuat grafik batang dengan matplotlib (mode <code>Agg</code>, objek <code>fig, ax = plt.subplots()</code>) berjudul <code>"Penjualan"</code>, lalu mengembalikan list tinggi tiap batang (sama dengan <code>nilai</code>). Tutup figure dengan <code>plt.close(fig)</code>.</p>`,
    starter: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

def tinggi_batang(nama, nilai):
    return []

print(tinggi_batang(["A", "B", "C"], [5, 8, 3]))
`,
    solution: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

def tinggi_batang(nama, nilai):
    fig, ax = plt.subplots()
    batang = ax.bar(nama, nilai)
    ax.set_title("Penjualan")
    tinggi = [b.get_height() for b in batang]
    plt.close(fig)
    return tinggi

print(tinggi_batang(["A", "B", "C"], [5, 8, 3]))
`,
    test: `assert tinggi_batang(["A", "B", "C"], [5, 8, 3]) == [5, 8, 3]
assert tinggi_batang(["X"], [10]) == [10]
assert tinggi_batang([], []) == []`,
  }),

  'k3-m12-b10': MATERI_ART({
    tujuan: 'Kamu memahami cara kerja API web dan pustaka requests, bisa menyusun URL dengan parameter, membaca respons JSON, dan menangani error dengan benar.',
    isi: `
<h3>API: pintu data milik layanan lain</h3>
<p>Banyak layanan menyediakan data lewat <b>API</b> (Application Programming Interface) berbasis web: cuaca, kurs, peta, media sosial, data pemerintah, dan lainnya. Programmu mengirim <b>permintaan (request)</b> ke sebuah URL dan menerima <b>respons</b> yang biasanya berformat JSON.</p>
<p>Bagian-bagian permintaan HTTP:</p>
<ul>
<li><b>URL</b>: alamat sumber daya, misalnya <code>https://api.contoh.id/produk</code>.</li>
<li><b>Metode</b>: <code>GET</code> (mengambil data), <code>POST</code> (mengirim data baru), <code>PUT</code> dan <code>PATCH</code> (mengubah), <code>DELETE</code> (menghapus).</li>
<li><b>Parameter</b>: tambahan pada URL setelah tanda tanya, misalnya <code>?kota=Bandung&amp;satuan=metric</code>.</li>
<li><b>Header</b>: informasi tambahan, seperti kunci API atau jenis konten.</li>
</ul>
<p>Kode status respons memberi tahu hasilnya: <b>200</b> berhasil, <b>400</b> permintaan salah, <b>401/403</b> tidak berhak, <b>404</b> tidak ditemukan, <b>429</b> terlalu banyak permintaan, <b>500</b> kesalahan di server.</p>
<h3>requests: pustaka standar de facto</h3>
<p>Pustaka pihak ketiga <code>requests</code> membuat pemanggilan API sangat ringkas. Contoh berikut untuk dibaca (kode ini butuh internet dan <code>requests</code> terpasang, sehingga tidak dijalankan di editor web ini):</p>
<pre><code>import requests

url = "https://api.contoh.id/cuaca"
respons = requests.get(url, params={"kota": "Bandung"}, timeout=10)

respons.raise_for_status()          # error bila statusnya 4xx atau 5xx
data = respons.json()               # JSON menjadi dictionary
print(data["suhu"])</code></pre>
<p>Tiga kebiasaan penting: selalu beri <code>timeout</code> (agar program tidak menggantung selamanya), panggil <code>raise_for_status()</code> atau periksa <code>status_code</code>, dan tangani <code>requests.exceptions.RequestException</code>.</p>
<h3>Menyusun URL dengan aman</h3>
<p>Jangan menyambung URL dengan teks mentah, karena karakter spesial (spasi, &amp;, huruf non-ASCII) harus dikodekan. Modul standar <code>urllib.parse</code> melakukannya dengan benar.</p>
<pre class="run"><code>from urllib.parse import urlencode, urlparse, parse_qs

dasar = "https://api.contoh.id/cuaca"
parameter = {"kota": "Yogyakarta Kota", "satuan": "metric", "q": "a&amp;b"}
url = dasar + "?" + urlencode(parameter)
print(url)

bagian = urlparse(url)
print(bagian.netloc, bagian.path)
print(parse_qs(bagian.query))</code></pre>
<h3>Membaca respons JSON</h3>
<p>Respons API umumnya berupa JSON bersarang. Kamu telah belajar mengolahnya dengan modul <code>json</code> dan dictionary. Berikut contoh respons tiruan.</p>
<pre class="run"><code>import json

respons_teks = '''
{
  "status": "ok",
  "kota": "Bandung",
  "prakiraan": [
    {"hari": "Senin", "suhu": 24.5, "hujan": true},
    {"hari": "Selasa", "suhu": 27.0, "hujan": false},
    {"hari": "Rabu", "suhu": 25.5, "hujan": true}
  ]
}
'''
data = json.loads(respons_teks)
hujan = [p["hari"] for p in data["prakiraan"] if p["hujan"]]
rata = sum(p["suhu"] for p in data["prakiraan"]) / len(data["prakiraan"])
print(data["kota"], hujan, round(rata, 2))</code></pre>
<h3>Menangani kegagalan dengan baik</h3>
<p>Jaringan bisa putus, server bisa lambat, dan data bisa tidak sesuai harapan. Program yang andal tidak berasumsi semuanya mulus. Berikut pola membaca nilai dengan aman dari respons.</p>
<pre class="run"><code>def ambil_suhu(data, hari):
    for p in data.get("prakiraan", []):
        if p.get("hari") == hari:
            return p.get("suhu")
    return None            # tidak ketemu: kembalikan None, jangan error

data = {"prakiraan": [{"hari": "Senin", "suhu": 24.5}]}
print(ambil_suhu(data, "Senin"), ambil_suhu(data, "Kamis"), ambil_suhu({}, "Senin"))</code></pre>
<h3>Etika dan keamanan memakai API</h3>
<ul>
<li><b>Simpan kunci API di tempat aman</b> (variabel lingkungan atau berkas <code>.env</code> yang tidak masuk Git), bukan di dalam kode.</li>
<li><b>Hormati batas penggunaan</b> (rate limit). Jangan membanjiri server dengan permintaan; beri jeda atau simpan hasil sementara (cache).</li>
<li><b>Baca syarat dan ketentuan</b> API tentang pemakaian dan penyimpanan data.</li>
<li><b>Jangan percaya data mentah</b>: validasi sebelum dipakai.</li>
</ul>
<h3>Studi kasus kecil: kurs harian</h3>
<p>Sebuah toko ingin menampilkan harga dalam dolar. Programnya memanggil API kurs sekali sehari, menyimpan hasilnya di berkas JSON (cache), dan memakai nilai itu sepanjang hari. Dengan begitu ia tidak melanggar batas penggunaan, tetap bekerja walau API sedang gangguan (memakai kurs terakhir), dan lebih cepat. Pola "ambil, simpan, pakai" ini sangat umum dalam pekerjaan data.</p>`,
    ringkasan: [
      'API web menerima permintaan HTTP (GET, POST, dan lainnya) dan mengembalikan respons berstatus, biasanya berformat JSON.',
      'requests.get dengan params dan timeout, lalu raise_for_status dan .json(), adalah pola dasar pemanggilan API.',
      'Susun URL dengan urlencode, simpan kunci API di tempat aman, hormati rate limit, dan tangani kegagalan dengan baik.',
    ],
    tugas: `<p>Tulis fungsi <code>bangun_url(dasar, parameter)</code> yang menggabungkan URL dasar dan dictionary parameter menjadi satu URL: <code>dasar + "?" + urlencode(parameter)</code>. Bila <code>parameter</code> kosong, kembalikan <code>dasar</code> saja tanpa tanda tanya.</p>`,
    starter: `from urllib.parse import urlencode

def bangun_url(dasar, parameter):
    return dasar

print(bangun_url("https://api.contoh.id/cuaca", {"kota": "Bandung", "satuan": "metric"}))
`,
    solution: `from urllib.parse import urlencode

def bangun_url(dasar, parameter):
    if not parameter:
        return dasar
    return dasar + "?" + urlencode(parameter)

print(bangun_url("https://api.contoh.id/cuaca", {"kota": "Bandung", "satuan": "metric"}))
`,
    test: `assert bangun_url("https://api.contoh.id/cuaca", {"kota": "Bandung", "satuan": "metric"}) == "https://api.contoh.id/cuaca?kota=Bandung&satuan=metric"
assert bangun_url("https://api.contoh.id/x", {}) == "https://api.contoh.id/x"
assert bangun_url("https://a.id", {"q": "a b&c"}) == "https://a.id?q=a+b%26c", "karakter spesial harus dikodekan"`,
  }),

  'k3-m12-b11': MATERI_UJIAN([
    { q: 'Perintah yang benar untuk memasang pustaka pandas dari PyPI adalah...',
      options: ['python install pandas', 'pip install pandas', 'import install pandas', 'get pandas'], answer: 1,
      why: 'pip adalah pemasang pustaka Python, dan PyPI adalah gudang pustaka yang dituju secara bawaan.' },
    { q: 'Tujuan virtual environment adalah...',
      options: ['Mempercepat komputer', 'Memisahkan pustaka antar proyek agar versinya tidak bentrok', 'Menghapus Python', 'Menggandakan kode'], answer: 1,
      why: 'Setiap proyek mendapat ruang pustaka sendiri sehingga versi yang berbeda tidak saling mengganggu.' },
    { q: 'Cara yang tepat membandingkan dua bilangan float adalah...',
      options: ['a == b', 'math.isclose(a, b)', 'a is b', 'str(a) == str(b)'], answer: 1,
      why: 'Float bersifat perkiraan, sehingga perbandingan sebaiknya memakai toleransi seperti math.isclose.' },
    { q: 'Untuk menghitung uang dengan ketelitian desimal sebaiknya memakai...',
      options: ['float', 'decimal.Decimal yang dibuat dari teks', 'complex', 'bool'], answer: 1,
      why: 'Decimal menghitung dalam basis sepuluh sehingga kesalahan pembulatan biner dihindari. Buat dari teks agar nilainya tepat.' },
    { q: 'Mengapa random.seed(42) berguna dalam analisis data?',
      options: ['Agar angka acak menjadi lebih acak', 'Agar urutan acak bisa diulang sehingga hasil reproduktif', 'Agar program lebih cepat', 'Agar angka selalu 42'], answer: 1,
      why: 'Seed yang sama menghasilkan urutan acak yang sama, sehingga orang lain dapat mengulang hasil analisismu.' },
    { q: 'Struktur dari collections yang cocok untuk menghitung kemunculan tiap elemen adalah...',
      options: ['deque', 'Counter', 'namedtuple', 'OrderedSet'], answer: 1,
      why: 'Counter menghitung frekuensi otomatis dan punya most_common untuk elemen terbanyak.' },
    { q: 'Format strftime untuk menghasilkan tanggal 17/05/2024 adalah...',
      options: ['%Y-%m-%d', '%d/%m/%Y', '%m/%d/%y', '%A %B'], answer: 1,
      why: '%d adalah hari, %m bulan, %Y tahun empat digit, sehingga %d/%m/%Y menghasilkan 17/05/2024.' },
    { q: 'Pola regex yang cocok untuk tepat satu angka diikuti tiga angka lain (4 digit) adalah...',
      options: ['\\d{4}', '\\w+', '.*', '[a-z]{4}'], answer: 0,
      why: '\\d adalah satu angka dan {4} berarti tepat empat kali, sehingga \\d{4} cocok untuk empat digit berturut-turut.' },
    { q: 'Pada pandas, df.groupby("kategori")["omzet"].sum() menghasilkan...',
      options: ['Seluruh baris tabel', 'Total omzet untuk tiap kategori', 'Satu angka total saja', 'Nama kolom'], answer: 1,
      why: 'groupby membagi baris per kategori dan sum menghitung total omzet tiap kelompok, mirip GROUP BY di SQL.' },
    { q: 'Praktik yang benar saat memanggil API dengan requests adalah...',
      options: ['Tanpa timeout agar menunggu selamanya', 'Memberi timeout dan memeriksa status respons', 'Menaruh kunci API langsung di kode yang dibagikan', 'Memanggil API sebanyak mungkin tanpa jeda'], answer: 1,
      why: 'Timeout mencegah program menggantung dan pemeriksaan status menangani kegagalan. Kunci API harus disimpan aman dan batas penggunaan dihormati.' },
  ], 'Library Populer pada Python'),
});
