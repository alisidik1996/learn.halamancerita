// Kelas 1, Modul 4: Teknologi dan Perangkat Pendukung Data Science (7 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k1-m4-b1': MATERI_ART({
    tujuan: 'Kamu bisa menggambarkan peta alat yang dipakai data scientist dan tahu fungsi tiap kelompoknya.',
    isi: `
<h3>Satu pekerjaan, banyak alat</h3>
<p>Seperti tukang kayu yang punya gergaji, palu, dan ketam, data scientist memakai alat berbeda untuk tahap berbeda. Mengenal petanya membuat kamu tidak bingung saat melihat lowongan kerja yang menyebut belasan nama teknologi.</p>
<ul>
<li><b>Bahasa pemrograman</b>: Python dan R untuk analisis, SQL untuk bertanya ke basis data.</li>
<li><b>Lingkungan kerja</b>: notebook seperti Jupyter dan Google Colab, serta editor kode.</li>
<li><b>Penyimpanan data</b>: spreadsheet, basis data (PostgreSQL, MySQL), dan gudang data (data warehouse).</li>
<li><b>Pustaka analisis</b>: NumPy, pandas, matplotlib, scikit-learn.</li>
<li><b>Visualisasi dan pelaporan</b>: Tableau, Power BI, Looker Studio.</li>
<li><b>Kolaborasi</b>: Git dan GitHub untuk mencatat perubahan dan bekerja bersama.</li>
<li><b>Infrastruktur</b>: layanan cloud untuk menyimpan dan memproses data berukuran besar.</li>
</ul>
<p>Kamu tidak perlu menguasai semuanya. Mulailah dari inti: Python, SQL, dan satu alat visualisasi. Sisanya bisa dipelajari saat dibutuhkan.</p>
<h3>Contoh: menyimpan peta alat</h3>
<pre class="run"><code>peta = {
    "bahasa": ["Python", "R", "SQL"],
    "lingkungan": ["Jupyter", "Colab"],
    "visualisasi": ["Tableau", "Power BI"],
}

for kelompok, alat in peta.items():
    print(kelompok, "->", ", ".join(alat))
print("Jumlah alat:", sum(len(a) for a in peta.values()))</code></pre>`,
    ringkasan: [
      'Alat data science dikelompokkan: bahasa, lingkungan kerja, penyimpanan, pustaka, visualisasi, kolaborasi, dan infrastruktur.',
      'Mulailah dari inti yaitu Python, SQL, dan satu alat visualisasi.',
      'Alat bisa berganti seiring waktu, sedangkan konsep dasarnya bertahan.',
    ],
    tugas: `<p>Tambahkan kelompok <code>"kolaborasi"</code> ke <code>peta</code> berisi list <code>["Git", "GitHub"]</code>, lalu hitung total alat di semua kelompok pada <code>jumlah_alat</code>.</p>`,
    starter: `peta = {
    "bahasa": ["Python", "R", "SQL"],
    "lingkungan": ["Jupyter", "Colab"],
}
# tambahkan kelompok kolaborasi

jumlah_alat = None
print(jumlah_alat)
`,
    solution: `peta = {
    "bahasa": ["Python", "R", "SQL"],
    "lingkungan": ["Jupyter", "Colab"],
}
peta["kolaborasi"] = ["Git", "GitHub"]

jumlah_alat = sum(len(a) for a in peta.values())
print(jumlah_alat)
`,
    test: `assert peta.get("kolaborasi") == ["Git", "GitHub"], "tambahkan kunci kolaborasi"
assert jumlah_alat == 7, "3 + 2 + 2 = 7 alat"`,
  }),

  'k1-m4-b2': MATERI_ART({
    tujuan: 'Kamu bisa membedakan kegunaan Python, R, SQL, dan spreadsheet, serta menentukan alat yang cocok untuk situasi tertentu.',
    isi: `
<h3>Tidak ada satu alat terbaik</h3>
<p>Pertanyaan "bahasa mana yang terbaik?" kurang tepat. Yang tepat: "alat mana yang cocok untuk pekerjaan ini?"</p>
<ul>
<li><b>Spreadsheet (Excel, Google Sheets)</b>: cepat untuk data kecil, mudah dilihat, cocok untuk eksplorasi awal dan laporan sederhana. Sulit diulang dan lambat untuk data besar.</li>
<li><b>SQL</b>: bahasa untuk mengambil dan meringkas data dari basis data. Hampir semua perusahaan memakainya.</li>
<li><b>Python</b>: serba guna. Membersihkan data, membuat grafik, membangun model, dan mengotomatisasi pekerjaan.</li>
<li><b>R</b>: dirancang untuk statistik. Populer di penelitian, akademik, dan analisis statistik mendalam.</li>
</ul>
<p>Dalam banyak pekerjaan, alat-alat ini dipakai berurutan: SQL mengambil data dari basis data, Python membersihkan dan membuat model, lalu hasilnya dilaporkan lewat dashboard.</p>
<h3>Contoh: aturan kasar memilih alat</h3>
<p>Berikut aturan sederhana sebagai pegangan awal, bukan hukum mutlak:</p>
<pre class="run"><code>def pilih_alat(jumlah_baris, butuh_model):
    if butuh_model:
        return "Python"             # membangun model butuh pemrograman
    if jumlah_baris &lt;= 100000:
        return "Spreadsheet"        # data kecil: cukup dilihat dan diolah manual
    return "SQL"                    # data besar: ringkas di basis data

print(pilih_alat(5000, False))
print(pilih_alat(2000000, False))
print(pilih_alat(50000, True))</code></pre>
<p>Fungsi di atas memakai percabangan <code>if</code> berurutan. Begitu salah satu syarat terpenuhi, fungsi langsung mengembalikan jawaban lewat <code>return</code> dan sisa kode tidak dijalankan.</p>`,
    ringkasan: [
      'Spreadsheet cocok untuk data kecil, SQL untuk bertanya ke basis data, Python untuk serba guna, R untuk statistik.',
      'Dalam praktik, beberapa alat dipakai berurutan dalam satu proyek.',
      'Pilih alat berdasarkan kebutuhan pekerjaan, bukan popularitas.',
    ],
    tugas: `<p>Tambahkan satu aturan baru ke <code>pilih_alat</code>: bila <code>butuh_statistik_lanjut</code> bernilai <code>True</code> (dan tidak butuh model), kembalikan <code>"R"</code>. Aturan ini diperiksa setelah aturan <code>butuh_model</code> dan sebelum aturan jumlah baris.</p>`,
    starter: `def pilih_alat(jumlah_baris, butuh_model, butuh_statistik_lanjut=False):
    if butuh_model:
        return "Python"
    # tambahkan aturan R di sini
    if jumlah_baris <= 100000:
        return "Spreadsheet"
    return "SQL"

print(pilih_alat(5000, False, True))
`,
    solution: `def pilih_alat(jumlah_baris, butuh_model, butuh_statistik_lanjut=False):
    if butuh_model:
        return "Python"
    if butuh_statistik_lanjut:
        return "R"
    if jumlah_baris <= 100000:
        return "Spreadsheet"
    return "SQL"

print(pilih_alat(5000, False, True))
`,
    test: `assert pilih_alat(5000, False, True) == "R"
assert pilih_alat(5000, True, True) == "Python", "butuh model tetap diutamakan"
assert pilih_alat(5000, False) == "Spreadsheet"
assert pilih_alat(2000000, False) == "SQL"`,
  }),

  'k1-m4-b3': MATERI_ART({
    tujuan: 'Kamu memahami cara kerja notebook (Jupyter dan Colab) dan bahaya urutan eksekusi sel yang acak.',
    isi: `
<h3>Notebook: kode, hasil, dan catatan di satu tempat</h3>
<p><b>Notebook</b> adalah dokumen interaktif yang tersusun dari <b>sel</b>. Sel kode berisi program yang bisa dijalankan satu per satu, dan hasilnya (angka, tabel, grafik) langsung muncul di bawahnya. Sel teks (Markdown) berisi penjelasan. Dua notebook yang paling umum:</p>
<ul>
<li><b>Jupyter Notebook / JupyterLab</b>: berjalan di komputermu sendiri.</li>
<li><b>Google Colab</b>: berjalan di browser tanpa pemasangan, dengan akses sumber daya cloud.</li>
</ul>
<p>Notebook sangat cocok untuk eksplorasi dan bercerita, karena kode, hasil, dan penjelasan berdampingan. Editor di aplikasi belajar ini bekerja dengan gagasan yang mirip.</p>
<h3>Jebakan: state tersembunyi</h3>
<p>Notebook mengingat variabel dari sel yang pernah dijalankan, bukan dari urutan sel di layar. Bila kamu menjalankan sel secara acak, hasilnya bisa berbeda dari saat dijalankan berurutan, dan orang lain tidak bisa mengulanginya. Kebiasaan baik: sebelum membagikan, pilih "Restart and Run All" supaya semuanya berjalan dari atas ke bawah.</p>
<h3>Contoh: meniru sel notebook</h3>
<p>Kita bisa menirunya dengan <code>exec</code>, yang menjalankan teks sebagai kode di dalam satu "ruang" variabel bersama.</p>
<pre class="run"><code>sel = [
    "harga = 20000",
    "jumlah = 3",
    "total = harga * jumlah",
]

ruang = {}
for kode in sel:
    exec(kode, ruang)        # tiap sel mengingat variabel sel sebelumnya

print(ruang["total"])</code></pre>
<p>Jika urutan sel dibalik, sel <code>total</code> akan error karena <code>harga</code> belum ada. Itulah sebabnya urutan eksekusi penting.</p>`,
    ringkasan: [
      'Notebook tersusun dari sel kode dan sel teks, dengan hasil tampil tepat di bawah sel kode.',
      'Jupyter berjalan di komputer sendiri, Colab berjalan di browser dan cloud.',
      'Selalu uji dengan Restart and Run All agar hasil bisa diulang dari atas ke bawah.',
    ],
    tugas: `<p>Jalankan semua sel di list <code>sel</code> secara berurutan dengan <code>exec</code> di dalam ruang bersama <code>ruang</code>. Setelah itu <code>ruang["luas"]</code> harus berisi luas persegi panjang.</p>`,
    starter: `sel = [
    "panjang = 12",
    "lebar = 5",
    "luas = panjang * lebar",
]

ruang = {}
# jalankan tiap sel di sini

print(ruang.get("luas"))
`,
    solution: `sel = [
    "panjang = 12",
    "lebar = 5",
    "luas = panjang * lebar",
]

ruang = {}
for kode in sel:
    exec(kode, ruang)

print(ruang.get("luas"))
`,
    test: `assert ruang.get("luas") == 60, "luas = 12 * 5 = 60"`,
  }),

  'k1-m4-b4': MATERI_ART({
    tujuan: 'Kamu mengenal pustaka utama Python untuk data dan bisa memakai modul untuk menghemat pekerjaan.',
    isi: `
<h3>Berdiri di atas bahu pustaka</h3>
<p>Python sendiri hanyalah bahasanya. Kekuatan untuk data berasal dari <b>pustaka (library)</b>: kumpulan kode siap pakai yang ditulis orang lain. Daripada menulis rumus statistik dari nol, kamu cukup memanggilnya.</p>
<ul>
<li><b>NumPy</b>: perhitungan angka cepat dengan array.</li>
<li><b>pandas</b>: tabel data (DataFrame) untuk membaca, membersihkan, dan meringkas data.</li>
<li><b>matplotlib</b> dan <b>seaborn</b>: grafik.</li>
<li><b>scikit-learn</b>: model machine learning.</li>
<li><b>statistics</b>, <b>math</b>, <b>random</b>, <b>json</b>: modul bawaan Python yang tidak perlu dipasang.</li>
</ul>
<p>Untuk memakainya cukup tulis <code>import</code>. Kamu akan mempraktikkan NumPy, pandas, dan matplotlib di kelas-kelas berikutnya.</p>
<h3>Contoh: memakai modul bawaan</h3>
<pre class="run"><code>import math
import statistics

print("Akar 144:", math.sqrt(144))
print("Pembulatan ke atas 7,2:", math.ceil(7.2))
print("Rata-rata:", statistics.mean([10, 20, 30]))</code></pre>
<p>Setelah <code>import math</code>, fungsi di dalamnya dipanggil dengan awalan nama modul, misalnya <code>math.sqrt</code>. Awalan itu menghindari tabrakan nama antar pustaka.</p>
<p>Cara lain adalah memberi nama pendek, kebiasaan umum di dunia data:</p>
<pre class="run"><code>import statistics as st

print(st.median([3, 9, 4, 7]))</code></pre>
<p>Kamu akan sering melihat <code>import numpy as np</code> dan <code>import pandas as pd</code>. Nama pendek itu sudah menjadi konvensi bersama.</p>`,
    ringkasan: [
      'Kekuatan Python untuk data ada di pustaka seperti NumPy, pandas, matplotlib, dan scikit-learn.',
      'Modul bawaan seperti math dan statistics bisa langsung dipakai tanpa pemasangan.',
      'import nama as singkatan memberi nama pendek, misalnya np untuk numpy.',
    ],
    tugas: `<p>Gunakan modul <code>math</code> untuk menghitung akar dari 81 di <code>akar</code>, dan modul <code>statistics</code> untuk menghitung median list <code>skor</code> di <code>tengah</code>.</p>`,
    starter: `import math
import statistics

skor = [70, 85, 60, 90, 75]
akar = None
tengah = None
print(akar, tengah)
`,
    solution: `import math
import statistics

skor = [70, 85, 60, 90, 75]
akar = math.sqrt(81)
tengah = statistics.median(skor)
print(akar, tengah)
`,
    test: `assert akar == 9, "akar dari 81 adalah 9"
assert tengah == 75, "median dari skor terurut adalah 75"`,
  }),

  'k1-m4-b5': MATERI_ART({
    tujuan: 'Kamu memahami fungsi basis data dan bisa menulis kueri SQL dasar untuk memilih dan menyaring data.',
    isi: `
<h3>Basis data dan SQL</h3>
<p>Di perusahaan, data jarang tersimpan di file Excel. Ia disimpan di <b>basis data relasional</b>, yaitu kumpulan tabel yang saling terhubung. Tiap tabel punya kolom (atribut) dan baris (catatan). Untuk berbicara dengan basis data, kita memakai <b>SQL</b> (Structured Query Language).</p>
<p>Tiga kata kunci dasar yang membentuk kueri pertamamu:</p>
<ul>
<li><code>SELECT</code>: kolom apa yang ingin diambil.</li>
<li><code>FROM</code>: dari tabel mana.</li>
<li><code>WHERE</code>: syarat penyaring baris.</li>
</ul>
<pre><code>SELECT produk, harga
FROM menu
WHERE harga &lt;= 20000
ORDER BY harga;</code></pre>
<p>Kueri di atas dibaca: ambil kolom <code>produk</code> dan <code>harga</code> dari tabel <code>menu</code>, hanya untuk yang harganya 20.000 atau kurang, urutkan dari harga termurah.</p>
<h3>Mencoba SQL langsung di Python</h3>
<p>Python punya modul bawaan <code>sqlite3</code> sehingga kita bisa membuat basis data kecil di memori dan mencoba kueri tanpa memasang apa pun.</p>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE menu (produk TEXT, harga INTEGER)")
db.executemany("INSERT INTO menu VALUES (?, ?)", [
    ("nasi goreng", 22000), ("mie ayam", 15000), ("es teh", 5000), ("sate", 25000),
])

hasil = db.execute("SELECT produk, harga FROM menu WHERE harga &lt;= 20000 ORDER BY harga").fetchall()
print(hasil)</code></pre>
<p>Tanda <code>?</code> pada <code>INSERT</code> adalah tempat nilai yang diisi dengan aman. Biasakan memakainya, jangan menyambung teks kueri dengan input pengguna, karena itu membuka celah keamanan (SQL injection).</p>
<h3>Meringkas dengan SQL</h3>
<p>SQL juga bisa langsung menghitung. <code>COUNT</code>, <code>SUM</code>, dan <code>AVG</code> adalah fungsi ringkasan yang sering dipakai.</p>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE menu (produk TEXT, harga INTEGER)")
db.executemany("INSERT INTO menu VALUES (?, ?)", [("nasi goreng", 22000), ("mie ayam", 15000), ("es teh", 5000)])
print(db.execute("SELECT COUNT(*), AVG(harga) FROM menu").fetchone())</code></pre>`,
    ringkasan: [
      'Basis data relasional menyimpan data dalam tabel berisi baris dan kolom.',
      'SELECT memilih kolom, FROM menentukan tabel, dan WHERE menyaring baris.',
      'Gunakan tanda ? untuk memasukkan nilai ke kueri agar aman dari SQL injection.',
    ],
    tugas: `<p>Tulis kueri SQL di variabel <code>query</code> yang mengambil kolom <code>produk</code> dari tabel <code>menu</code> untuk produk yang harganya lebih dari 10000, diurutkan dari <code>harga</code> terkecil. Bagian bawah kode sudah menjalankannya untukmu.</p>`,
    starter: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE menu (produk TEXT, harga INTEGER)")
db.executemany("INSERT INTO menu VALUES (?, ?)", [
    ("nasi goreng", 22000), ("mie ayam", 15000), ("es teh", 5000), ("sate", 25000),
])

query = ""    # tulis kueri SQL di dalam tanda kutip

hasil = db.execute(query).fetchall()
print(hasil)
`,
    solution: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE menu (produk TEXT, harga INTEGER)")
db.executemany("INSERT INTO menu VALUES (?, ?)", [
    ("nasi goreng", 22000), ("mie ayam", 15000), ("es teh", 5000), ("sate", 25000),
])

query = "SELECT produk FROM menu WHERE harga > 10000 ORDER BY harga"

hasil = db.execute(query).fetchall()
print(hasil)
`,
    test: `assert hasil == [("mie ayam",), ("nasi goreng",), ("sate",)], "harus: mie ayam, nasi goreng, sate (urut harga naik)"`,
  }),

  'k1-m4-b6': MATERI_ART({
    tujuan: 'Kamu memahami fungsi Git dan GitHub, perintah dasarnya, dan kebiasaan menulis pesan commit yang jelas.',
    isi: `
<h3>Mesin waktu untuk pekerjaanmu</h3>
<p>Pernah punya file bernama <code>laporan_final.docx</code>, <code>laporan_final_revisi.docx</code>, lalu <code>laporan_final_revisi_beneran.docx</code>? <b>Git</b> menyelesaikan kekacauan itu. Git adalah sistem kontrol versi: ia mencatat setiap perubahan pada proyekmu sehingga kamu bisa melihat riwayat, membandingkan, atau kembali ke versi sebelumnya.</p>
<p><b>GitHub</b> adalah layanan untuk menyimpan repositori Git di internet. Ia memudahkan kolaborasi dan menjadi etalase portofolio. Penyedia lain yang serupa antara lain GitLab dan Bitbucket.</p>
<h3>Perintah dasar</h3>
<ul>
<li><code>git init</code>: mulai melacak folder proyek.</li>
<li><code>git add .</code>: tandai perubahan yang akan dicatat.</li>
<li><code>git commit -m "pesan"</code>: simpan satu titik riwayat dengan pesan.</li>
<li><code>git push</code>: kirim riwayat ke GitHub.</li>
<li><code>git pull</code>: ambil perubahan terbaru dari GitHub.</li>
</ul>
<pre><code>git init
git add .
git commit -m "feat: tambah analisis penjualan bulanan"
git push origin main</code></pre>
<h3>Pesan commit yang baik</h3>
<p>Pesan commit adalah catatan untuk dirimu di masa depan. Pesan "update" tidak membantu, sedangkan "fix: perbaiki hitungan rata-rata saat data kosong" langsung jelas. Banyak tim memakai awalan seperti <code>feat</code> (fitur baru), <code>fix</code> (perbaikan), dan <code>docs</code> (dokumentasi).</p>
<pre class="run"><code>def pesan_commit(jenis, ringkas):
    return f"{jenis}: {ringkas.strip().lower()}"

print(pesan_commit("fix", "  Perbaiki Hitungan Rata-Rata "))
print(pesan_commit("docs", "Tambah README"))</code></pre>
<h3>Yang sebaiknya tidak masuk ke Git</h3>
<p>Jangan simpan kata sandi, kunci API, atau data pribadi di repositori, terlebih repositori publik. Simpan di file seperti <code>.env</code> dan daftarkan di <code>.gitignore</code> agar tidak ikut terunggah. File data yang sangat besar juga lebih baik disimpan terpisah.</p>`,
    ringkasan: [
      'Git mencatat riwayat perubahan, GitHub menyimpannya online untuk kolaborasi dan portofolio.',
      'Alur dasar: init, add, commit, push.',
      'Jangan unggah rahasia seperti kunci API; daftarkan di .gitignore.',
    ],
    tugas: `<p>Lengkapi <code>pesan_commit(jenis, ringkas)</code> agar mengembalikan teks berbentuk <code>"jenis: ringkas"</code> dengan <code>ringkas</code> sudah dihapus spasi di tepinya dan diubah ke huruf kecil. Contoh: <code>pesan_commit("feat", " Tambah Grafik ")</code> menghasilkan <code>"feat: tambah grafik"</code>.</p>`,
    starter: `def pesan_commit(jenis, ringkas):
    return None

print(pesan_commit("feat", " Tambah Grafik "))
`,
    solution: `def pesan_commit(jenis, ringkas):
    return f"{jenis}: {ringkas.strip().lower()}"

print(pesan_commit("feat", " Tambah Grafik "))
`,
    test: `assert pesan_commit("feat", " Tambah Grafik ") == "feat: tambah grafik"
assert pesan_commit("fix", "Perbaiki Bug") == "fix: perbaiki bug"`,
  }),

  'k1-m4-b7': MATERI_ART({
    tujuan: 'Kamu memahami peran cloud, big data, dan dashboard BI, serta kapan data memerlukan alat yang lebih besar dari laptop.',
    isi: `
<h3>Ketika laptop tidak cukup</h3>
<p>Laptop biasa mampu mengolah data hingga beberapa gigabyte. Tetapi data transaksi sebuah marketplace atau log aplikasi dapat mencapai ratusan gigabyte hingga terabyte. Untuk skala itu dipakai:</p>
<ul>
<li><b>Layanan cloud</b> (AWS, Google Cloud, Microsoft Azure): menyewa komputer dan penyimpanan sesuai kebutuhan, tanpa membeli perangkat sendiri.</li>
<li><b>Gudang data (data warehouse)</b> seperti BigQuery atau Snowflake: basis data yang dirancang untuk analisis data sangat besar.</li>
<li><b>Pemrosesan terdistribusi</b> seperti Apache Spark: membagi pekerjaan ke banyak komputer yang bekerja bersamaan.</li>
</ul>
<p>Istilah <b>big data</b> sering dijelaskan lewat tiga ciri: volume yang besar, kecepatan data datang yang tinggi, dan ragam bentuk yang banyak. Bila data masih muat di memori laptop, kamu biasanya belum perlu alat big data.</p>
<h3>Dashboard dan alat BI</h3>
<p>Hasil analisis perlu sampai ke orang yang memutuskan. <b>Dashboard</b> adalah halaman yang menampilkan angka dan grafik kunci, diperbarui otomatis. Tableau, Power BI, dan Looker Studio adalah alat yang umum dipakai. Dashboard yang baik menjawab pertanyaan penting dengan sekali pandang dan tidak dipenuhi grafik yang tidak diperlukan.</p>
<h3>Contoh: aturan kasar kebutuhan alat besar</h3>
<pre class="run"><code>def butuh_alat_besar(ukuran_data_gb, ram_gb):
    # aturan kasar: data lebih dari separuh RAM sudah berat diolah langsung
    return ukuran_data_gb &gt; ram_gb * 0.5

print(butuh_alat_besar(2, 16))      # False: muat dengan nyaman
print(butuh_alat_besar(40, 16))     # True: perlu cloud atau Spark</code></pre>
<p>Hasilnya <code>True</code> atau <code>False</code> karena perbandingan <code>&gt;</code> sendiri menghasilkan nilai bool, jadi kita bisa langsung mengembalikannya tanpa <code>if</code>.</p>`,
    ringkasan: [
      'Cloud, data warehouse, dan Spark dipakai ketika data terlalu besar untuk satu laptop.',
      'Big data dicirikan volume besar, kecepatan tinggi, dan ragam bentuk.',
      'Dashboard BI menyampaikan angka kunci kepada pengambil keputusan.',
    ],
    tugas: `<p>Lengkapi <code>butuh_alat_besar(ukuran_data_gb, ram_gb)</code> sehingga bernilai <code>True</code> bila ukuran data lebih dari separuh RAM, selain itu <code>False</code>.</p>`,
    starter: `def butuh_alat_besar(ukuran_data_gb, ram_gb):
    return None

print(butuh_alat_besar(2, 16), butuh_alat_besar(40, 16))
`,
    solution: `def butuh_alat_besar(ukuran_data_gb, ram_gb):
    return ukuran_data_gb > ram_gb * 0.5

print(butuh_alat_besar(2, 16), butuh_alat_besar(40, 16))
`,
    test: `assert butuh_alat_besar(2, 16) is False
assert butuh_alat_besar(40, 16) is True
assert butuh_alat_besar(8, 16) is False, "tepat separuh RAM belum dianggap berat"
assert butuh_alat_besar(9, 16) is True`,
  }),

  'k1-m4-b8': MATERI_UJIAN([
    { q: 'Alat yang paling cocok untuk mengambil dan meringkas data langsung dari basis data adalah...',
      options: ['Matplotlib', 'SQL', 'Git', 'Colab'], answer: 1,
      why: 'SQL adalah bahasa untuk bertanya ke basis data. Matplotlib untuk grafik, Git untuk versi, dan Colab adalah lingkungan notebook.' },
    { q: 'Mana pasangan yang tepat antara pustaka dan fungsi utamanya?',
      options: ['pandas: tabel data', 'matplotlib: model machine learning', 'scikit-learn: grafik', 'NumPy: kontrol versi'], answer: 0,
      why: 'pandas menyediakan DataFrame untuk data tabel. Matplotlib untuk grafik dan scikit-learn untuk machine learning.' },
    { q: 'Keunggulan utama notebook seperti Jupyter dan Colab adalah...',
      options: ['Tidak memerlukan kode', 'Selalu lebih cepat dari semua alat', 'Kode, hasil, dan penjelasan berada di satu dokumen', 'Menggantikan basis data'], answer: 2,
      why: 'Notebook menggabungkan sel kode, hasil, dan teks sehingga cocok untuk eksplorasi dan bercerita.' },
    { q: 'Sebelum membagikan notebook, langkah yang menjamin hasilnya bisa diulang adalah...',
      options: ['Menjalankan ulang semua sel dari atas ke bawah', 'Menghapus semua teks', 'Mengganti nama variabel', 'Menjalankan sel terakhir saja'], answer: 0,
      why: 'Notebook mengingat variabel dari urutan eksekusi sebelumnya. Restart and Run All memastikan tidak ada state tersembunyi.' },
    { q: 'Dalam kueri SQL "SELECT produk FROM menu WHERE harga > 10000", bagian WHERE berfungsi untuk...',
      options: ['Memilih tabel', 'Menyaring baris yang memenuhi syarat', 'Mengurutkan hasil', 'Menghapus tabel'], answer: 1,
      why: 'WHERE menyaring baris. FROM memilih tabel, dan ORDER BY mengurutkan.' },
    { q: 'Mengapa nilai pada kueri sebaiknya dimasukkan lewat tanda tanya (?) dan bukan disambung ke teks kueri?',
      options: ['Agar kueri lebih panjang', 'Karena SQL tidak mengenal teks', 'Untuk mencegah SQL injection', 'Agar hasil selalu urut'], answer: 2,
      why: 'Placeholder memastikan input diperlakukan sebagai nilai, bukan bagian dari perintah SQL, sehingga aman dari serangan injection.' },
    { q: 'File .env berisi kunci API sebaiknya...',
      options: ['Diunggah ke GitHub publik agar mudah dipakai', 'Dikirim lewat email ke semua orang', 'Disalin ke dalam notebook', 'Didaftarkan di .gitignore dan tidak diunggah'], answer: 3,
      why: 'Kunci API adalah rahasia. Daftarkan di .gitignore agar tidak ikut terunggah ke repositori.' },
    { q: 'Perintah Git yang mengirim riwayat commit ke GitHub adalah...',
      options: ['git init', 'git add .', 'git pull', 'git push'], answer: 3,
      why: 'git push mengirim commit lokal ke repositori jarak jauh. git pull mengambil perubahan dari sana.' },
    { q: 'Data berukuran 400 GB di sebuah laptop berRAM 16 GB. Pilihan yang paling masuk akal adalah...',
      options: ['Memakai cloud atau pemrosesan terdistribusi seperti Spark', 'Membukanya langsung di spreadsheet', 'Menghapus separuh data tanpa melihat', 'Mengabaikan analisis'], answer: 0,
      why: 'Data jauh lebih besar dari RAM perlu penyimpanan dan pemrosesan yang bisa diskalakan, misalnya cloud, data warehouse, atau Spark.' },
  ], 'Teknologi dan Perangkat Pendukung Data Science'),
});
