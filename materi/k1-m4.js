// Kelas 1 Belajar Dasar Data Science, Modul 4: Teknologi dan Perangkat Pendukung Data Science.
// Urutan: peta tools -> bahasa (Python, R, SQL, spreadsheet) -> notebook -> library inti -> basis data & SQL -> Git -> big data & cloud -> ujian.
Object.assign(window.MATERI, {
  'k1-m4-b1': A({
    judul: 'Peta Tools Data Science di Setiap Tahap Proyek',
    tujuan: 'Kamu bisa memetakan alat yang umum dipakai ke tahap-tahap siklus hidup proyek data science.',
    isi: `<h3>Alat per tahap</h3>
<table><thead><tr><th>Tahap</th><th>Alat yang umum</th></tr></thead><tbody>
<tr><td>Pengumpulan dan penyimpanan</td><td>MySQL, PostgreSQL, BigQuery, Google Sheets, Amazon S3</td></tr>
<tr><td>Pengolahan dan pembersihan</td><td>SQL, Python (pandas), Spark</td></tr>
<tr><td>Analisis dan pemodelan</td><td>Python (NumPy, pandas, scikit-learn), R, Jupyter</td></tr>
<tr><td>Visualisasi dan dashboard</td><td>Matplotlib, Seaborn, Tableau, Power BI, Looker Studio, Metabase</td></tr>
<tr><td>Kolaborasi dan versi</td><td>Git, GitHub, GitLab</td></tr>
<tr><td>Penerapan</td><td>Docker, Streamlit, FastAPI, layanan cloud</td></tr></tbody></table>
<p>Kamu tidak perlu menguasai semuanya. Kombinasi <b>SQL + Python (pandas) + satu alat visualisasi + Git</b> sudah cukup untuk sebagian besar pekerjaan awal.</p>
<pre class="run"><code>stack_awal = {"query": "SQL", "olah": "pandas", "visual": "Matplotlib", "versi": "Git"}
for fungsi, alat in stack_awal.items():
    print(f"{fungsi:7}: {alat}")</code></pre>`,
    ringkasan: ['Setiap tahap proyek punya alat yang umum dipakai.', 'SQL, Python (pandas), satu alat visualisasi, dan Git adalah bekal awal yang cukup.', 'Alat adalah sarana; pemilihan mengikuti kebutuhan tahap dan tim.'],
    tugas: '<p>Alat apa yang dipakai untuk mencatat riwayat perubahan kode dan berkolaborasi? Isi <code>jawaban</code> dengan nama alatnya.</p>',
    ...JAWAB({ isian: '"Git"', cek: 'assert str(jawaban).strip().lower() in ("git", "github", "git dan github"), "alat pengelola versi"' }),
  }),

  'k1-m4-b2': A({
    judul: 'Python, R, SQL, dan Spreadsheet: Kapan Memakai yang Mana',
    tujuan: 'Kamu bisa memilih bahasa atau alat yang paling cocok untuk sebuah tugas data.',
    isi: `<h3>Perbandingan singkat</h3>
<table><thead><tr><th>Alat</th><th>Kekuatan</th><th>Keterbatasan</th></tr></thead><tbody>
<tr><td><b>Spreadsheet</b> (Excel, Google Sheets)</td><td>cepat untuk data kecil, mudah dibagikan</td><td>lambat untuk data besar, rawan salah ketik, sulit diulang</td></tr>
<tr><td><b>SQL</b></td><td>mengambil dan mengagregasi data langsung di basis data</td><td>kurang cocok untuk statistik lanjut dan machine learning</td></tr>
<tr><td><b>Python</b></td><td>serbaguna: pembersihan, analisis, ML, otomatisasi, aplikasi</td><td>perlu belajar pemrograman</td></tr>
<tr><td><b>R</b></td><td>kuat di statistik dan visualisasi akademik</td><td>lebih jarang dipakai untuk aplikasi produksi</td></tr></tbody></table>
<h3>Satu pertanyaan, dua cara</h3>
<p>"Berapa omzet per kota?" bisa dijawab dengan SQL di basis data atau dengan pandas di Python. Keduanya memberi hasil sama.</p>
<pre class="run"><code>import sqlite3
${DATA_PY.toko}
con = sqlite3.connect(":memory:")
toko.to_sql("toko", con, index=False)
print(con.execute("SELECT kota, SUM(omzet) FROM toko GROUP BY kota ORDER BY kota").fetchall())
print(toko.groupby("kota")["omzet"].sum())</code></pre>`,
    ringkasan: ['Spreadsheet untuk data kecil, SQL untuk mengambil dan mengagregasi di basis data.', 'Python paling serbaguna, R kuat di statistik.', 'Satu pertanyaan bisa dijawab dengan beberapa alat; pilih yang paling efisien.'],
    tugas: '<p>Kode menjalankan SQL untuk menghitung omzet satu kota. Ubah nilai <code>kota</code> dari <code>"Bandung"</code> menjadi <code>"Surabaya"</code>, jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: `import sqlite3
${DATA_PY.toko}
con = sqlite3.connect(":memory:")
toko.to_sql("toko", con, index=False)
kota = "Bandung"      # ubah menjadi "Surabaya"
hasil = con.execute("SELECT SUM(omzet) FROM toko WHERE kota = ?", (kota,)).fetchone()[0]
print("Omzet", kota, ":", hasil)`, akhir: `import sqlite3
${DATA_PY.toko}
con = sqlite3.connect(":memory:")
toko.to_sql("toko", con, index=False)
kota = "Surabaya"
hasil = con.execute("SELECT SUM(omzet) FROM toko WHERE kota = ?", (kota,)).fetchone()[0]
print("Omzet", kota, ":", hasil)`, cek: 'assert kota == "Surabaya", "ubah kota menjadi Surabaya"\nassert hasil == 212000' }),
  }),

  'k1-m4-b3': A({
    judul: 'Jupyter Notebook dan Google Colab',
    tujuan: 'Kamu memahami cara kerja notebook, jenis sel, dan kebiasaan baik agar notebook bisa dijalankan ulang.',
    isi: `<h3>Apa itu notebook</h3>
<p>Notebook adalah dokumen interaktif yang menggabungkan <b>sel kode</b>, <b>hasil</b> (tabel, grafik), dan <b>sel markdown</b> (penjelasan). Jupyter Notebook berjalan di laptop, Google Colab menjalankan notebook di cloud secara gratis.</p>
<h3>Hal penting</h3>
<ul><li>Sel dijalankan dengan <b>Shift + Enter</b>. Variabel dari sel sebelumnya tetap tersimpan di memori (kernel).</li>
<li>Urutan menjalankan sel bisa berbeda dengan urutan tampilnya. Sebelum dibagikan, pilih <b>Restart & Run All</b> untuk memastikan notebook berjalan dari atas ke bawah.</li>
<li>Gunakan sel markdown untuk judul, tujuan, dan kesimpulan, sehingga notebook bisa dibaca seperti laporan.</li>
<li>File <code>.ipynb</code> sebenarnya JSON berisi daftar sel.</li></ul>
<pre class="run"><code>import json
nb = {"cells": [
    {"cell_type": "markdown", "source": ["# Analisis Toko Kopi"]},
    {"cell_type": "code", "source": ["import pandas as pd"]},
    {"cell_type": "code", "source": ["toko = pd.read_csv('toko.csv')"]},
]}
jenis = [c["cell_type"] for c in nb["cells"]]
print(jenis)
print(json.dumps(nb)[:60], "...")</code></pre>`,
    ringkasan: ['Notebook menggabungkan kode, hasil, dan penjelasan dalam satu dokumen.', 'Kernel menyimpan variabel; urutan menjalankan sel memengaruhi hasil.', 'Restart & Run All sebelum membagikan notebook.'],
    tugas: '<p>Pada Jupyter dan Google Colab, tombol keyboard apa yang menjalankan satu sel? Isi <code>jawaban</code>, misalnya <code>"Ctrl + S"</code>.</p>',
    ...JAWAB({ isian: '"Shift + Enter"', cek: 'assert str(jawaban).lower().replace(" ", "") == "shift+enter", "kombinasi Shift dengan Enter"' }),
  }),

  'k1-m4-b4': A({
    judul: 'Library Inti Python: NumPy, pandas, Matplotlib, dan scikit-learn',
    tujuan: 'Kamu tahu fungsi masing-masing library inti dan bisa memakainya dalam satu alur kecil.',
    isi: `<h3>Empat library inti</h3>
<table><thead><tr><th>Library</th><th>Untuk apa</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>NumPy</b></td><td>array angka dan perhitungan cepat</td><td><code>np.mean(arr)</code></td></tr>
<tr><td><b>pandas</b></td><td>tabel data: membaca, membersihkan, mengelompokkan</td><td><code>df.groupby("kota").sum()</code></td></tr>
<tr><td><b>Matplotlib</b> / Seaborn</td><td>grafik</td><td><code>plt.bar(x, y)</code></td></tr>
<tr><td><b>scikit-learn</b></td><td>machine learning: model, evaluasi, praproses</td><td><code>LinearRegression().fit(X, y)</code></td></tr></tbody></table>
<h3>Satu alur kecil</h3>
<pre class="run"><code>import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
${DATA_PY.toko}
x = toko[["jumlah"]]                         # pandas
y = toko["omzet"]
print("Rata-rata omzet (NumPy):", np.mean(y.to_numpy()))
model = LinearRegression().fit(x, y)         # scikit-learn
print("Perkiraan omzet untuk 4 barang:", round(model.predict(pd.DataFrame({"jumlah": [4]}))[0]))
fig, ax = plt.subplots()                     # Matplotlib
ax.scatter(toko["jumlah"], toko["omzet"])
plt.close(fig)</code></pre>`,
    ringkasan: ['NumPy untuk array angka, pandas untuk tabel.', 'Matplotlib dan Seaborn untuk grafik.', 'scikit-learn untuk machine learning.'],
    tugas: '<p>Library Python apa yang dipakai untuk machine learning (model, praproses, evaluasi)? Isi <code>jawaban</code> dengan namanya.</p>',
    ...JAWAB({ isian: '"scikit-learn"', cek: 'assert str(jawaban).strip().lower().replace(" ", "") in ("scikit-learn", "sklearn", "scikitlearn"), "namanya diawali scikit"' }),
  }),

  'k1-m4-b5': A({
    judul: 'Basis Data dan SQL untuk Data Scientist',
    tujuan: 'Kamu memahami peran basis data relasional dan bisa menulis query SELECT, WHERE, GROUP BY, dan ORDER BY sederhana.',
    isi: `<h3>Basis data relasional</h3>
<p>Data perusahaan biasanya tersimpan di basis data relasional (MySQL, PostgreSQL, SQL Server). Data dibagi ke beberapa <b>tabel</b> yang dihubungkan oleh <b>kunci</b>, misalnya tabel pesanan menyimpan <code>id_pelanggan</code> yang merujuk ke tabel pelanggan. SQL (Structured Query Language) adalah bahasa untuk mengambil dan mengolah data di sana.</p>
<h3>Kerangka query</h3>
<pre><code>SELECT kolom, fungsi_agregat(kolom)
FROM tabel
WHERE kondisi
GROUP BY kolom
ORDER BY kolom DESC
LIMIT n;</code></pre>
<pre class="run"><code>import sqlite3
${DATA_PY.toko}
con = sqlite3.connect(":memory:")
toko.to_sql("toko", con, index=False)
query = """
SELECT produk, SUM(jumlah) AS terjual, SUM(omzet) AS omzet
FROM toko
WHERE kota = 'Jakarta'
GROUP BY produk
ORDER BY omzet DESC
"""
for baris in con.execute(query):
    print(baris)</code></pre>
<p>SQL dibahas lengkap di Kelas 2. Di sini cukup kenali bahwa query ini mengambil, menyaring, mengelompokkan, dan mengurutkan data dalam satu perintah.</p>`,
    ringkasan: ['Basis data relasional menyimpan data di tabel yang dihubungkan dengan kunci.', 'SQL memakai pola SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.', 'Agregasi di basis data efisien untuk data besar.'],
    tugas: '<p>Kueri SQL di editor menghitung total omzet Jakarta. Ubah <code>\'Jakarta\'</code> di dalam teks kueri menjadi <code>\'Bandung\'</code>, jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: `import sqlite3
${DATA_PY.toko}
con = sqlite3.connect(":memory:")
toko.to_sql("toko", con, index=False)
query = "SELECT SUM(omzet) FROM toko WHERE kota = 'Jakarta'"
hasil = con.execute(query).fetchone()[0]
print(hasil)`, akhir: `import sqlite3
${DATA_PY.toko}
con = sqlite3.connect(":memory:")
toko.to_sql("toko", con, index=False)
query = "SELECT SUM(omzet) FROM toko WHERE kota = 'Bandung'"
hasil = con.execute(query).fetchone()[0]
print(hasil)`, cek: 'assert "Bandung" in query, "ganti kota di kueri"\nassert hasil == 215000' }),
  }),

  'k1-m4-b6': A({
    judul: 'Git dan GitHub: Mengelola Versi dan Berkolaborasi',
    tujuan: 'Kamu memahami konsep repository, commit, branch, dan push, serta kebiasaan baik memakai Git di proyek data.',
    isi: `<h3>Konsep dasar</h3>
<ul><li><b>Repository</b>: folder proyek yang riwayat perubahannya dicatat Git.</li>
<li><b>Commit</b>: titik simpan dengan pesan, misalnya "Tambah pembersihan kolom kota".</li>
<li><b>Branch</b>: jalur kerja terpisah untuk fitur atau eksperimen.</li>
<li><b>Push / pull</b>: mengirim dan mengambil perubahan dari repositori online (GitHub).</li>
<li><b>Pull request</b>: permintaan menggabungkan branch setelah direviu.</li></ul>
<h3>Perintah harian</h3>
<pre><code>git init
git add analisis.ipynb
git commit -m "Tambah EDA penjualan"
git push origin main</code></pre>
<h3>Kebiasaan baik untuk proyek data</h3>
<ul><li>Jangan commit kata sandi, kunci API, atau file <code>.env</code>; masukkan ke <code>.gitignore</code>.</li>
<li>Jangan commit data besar atau data pribadi.</li><li>Commit kecil dengan pesan yang menjelaskan apa yang berubah.</li></ul>
<pre class="run"><code>gitignore = """.env
data/raw/
*.csv
__pycache__/"""
print(gitignore.splitlines())</code></pre>`,
    ringkasan: ['Git mencatat riwayat perubahan; GitHub menyimpannya online untuk kolaborasi.', 'Commit, branch, push, dan pull request adalah alur kerja dasar.', 'Jangan commit rahasia, data besar, atau data pribadi.'],
    tugas: '<p>List <code>gitignore</code> berisi berkas yang tidak boleh di-commit. Tambahkan <code>".env"</code> (berkas berisi kunci rahasia) ke dalam list, jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: 'gitignore = ["data/raw/", "*.csv", "__pycache__/"]      # tambahkan ".env"\nfor aturan in gitignore:\n    print(aturan)', akhir: 'gitignore = ["data/raw/", "*.csv", "__pycache__/", ".env"]\nfor aturan in gitignore:\n    print(aturan)', cek: 'assert ".env" in gitignore, "tambahkan .env ke list"' }),
  }),

  'k1-m4-b7': A({
    judul: 'Big Data dan Cloud: Saat Laptop Tidak Lagi Cukup',
    tujuan: 'Kamu mengenal alat big data dan layanan cloud yang umum, serta kapan perlu beralih ke sana.',
    isi: `<h3>Tanda butuh alat yang lebih besar</h3>
<ul><li>Data tidak muat di memori laptop (puluhan GB ke atas).</li><li>Proses butuh berjam-jam dan harus diulang setiap hari.</li><li>Banyak orang harus mengakses data yang sama.</li></ul>
<h3>Alat yang umum</h3>
<table><thead><tr><th>Kategori</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Pemrosesan terdistribusi</td><td>Apache Spark (PySpark), Hadoop</td></tr>
<tr><td>Gudang data cloud</td><td>Google BigQuery, Amazon Redshift, Snowflake</td></tr>
<tr><td>Penyimpanan objek</td><td>Google Cloud Storage, Amazon S3</td></tr>
<tr><td>Platform ML</td><td>Vertex AI, SageMaker, Azure ML</td></tr>
<tr><td>Penjadwalan pipeline</td><td>Apache Airflow, Cloud Composer</td></tr></tbody></table>
<p>Prinsip utamanya: <b>bawa komputasi ke data</b>. Agregasi dilakukan di gudang data atau Spark, lalu hanya hasil ringkasnya yang ditarik ke pandas.</p>
<h3>Contoh: memproses data per potongan (chunk)</h3>
<pre class="run"><code>import pandas as pd
data = pd.DataFrame({"omzet": range(1, 100_001)})
data.to_csv("besar.csv", index=False)
total = 0
for potongan in pd.read_csv("besar.csv", chunksize=20_000):   # baca 20 ribu baris per kali
    total += potongan["omzet"].sum()
print("Total:", total)</code></pre>`,
    ringkasan: ['Beralih ke alat big data bila data tidak muat di memori atau proses terlalu lama.', 'Spark, BigQuery, cloud storage, dan platform ML adalah alat umum.', 'Bawa komputasi ke data; tarik hasil ringkas saja.'],
    tugas: '<p>Ubah <code>ukuran</code> potongan menjadi <code>25_000</code>, jalankan, lalu isi <code>jawaban</code> dengan banyaknya potongan yang tercetak.</p>',
    ...JAWAB({ kode: 'import pandas as pd\ndata = pd.DataFrame({"omzet": range(1, 100_001)})\ndata.to_csv("besar.csv", index=False)\nukuran = 20_000      # ubah menjadi 25_000\ntotal, potongan = 0, 0\nfor bagian in pd.read_csv("besar.csv", chunksize=ukuran):\n    total += bagian["omzet"].sum()\n    potongan += 1\nprint("Total:", total, "| potongan:", potongan)', isian: '4', ubah: ['ukuran = 20_000', 'ukuran = 25_000'], cek: 'assert ukuran == 25_000, "ubah ukuran menjadi 25_000"\nassert jawaban == potongan, "salin angka potongan yang tercetak"' }),
  }),

  'k1-m4-b8': UJI('Teknologi dan Perangkat Pendukung Data Science', [
    ['Kombinasi alat yang cukup untuk sebagian besar pekerjaan awal adalah...', ['Photoshop dan Word', 'SQL, Python (pandas), satu alat visualisasi, dan Git', 'Hanya Excel', 'Hanya Spark'], 1, 'Kombinasi ini mencakup pengambilan data, pengolahan, penyajian, dan versi.'],
    ['Alat yang paling tepat untuk mengagregasi data langsung di basis data adalah...', ['SQL', 'Photoshop', 'PowerPoint', 'Matplotlib'], 0, 'SQL menjalankan agregasi di tempat data disimpan.'],
    ['Sebelum membagikan notebook, sebaiknya...', ['Menghapus semua markdown', 'Restart dan jalankan semua sel dari atas', 'Mengganti nama file', 'Menutup laptop'], 1, 'Ini memastikan notebook berjalan berurutan tanpa bergantung pada sel yang dijalankan acak.'],
    ['Library Python untuk machine learning adalah...', ['scikit-learn', 'Matplotlib', 'json', 'sqlite3'], 0, 'scikit-learn menyediakan model, praproses, dan evaluasi.'],
    ['Pada SQL, klausa untuk mengelompokkan baris adalah...', ['WHERE', 'GROUP BY', 'LIMIT', 'FROM'], 1, 'GROUP BY mengelompokkan baris berdasarkan kolom tertentu sebelum diagregasi.'],
    ['File yang tidak boleh di-commit ke GitHub publik adalah...', ['README.md', '.env berisi kunci API', 'analisis.ipynb', '.gitignore'], 1, 'Kunci API di repositori publik bisa disalahgunakan orang lain.'],
    ['Google BigQuery termasuk kategori...', ['Gudang data cloud', 'Editor teks', 'Library grafik', 'Sistem operasi'], 0, 'BigQuery adalah gudang data cloud untuk query data berukuran sangat besar.'],
    ['Prinsip "bawa komputasi ke data" berarti...', ['Menyalin semua data ke laptop', 'Mengolah data di tempat penyimpanannya dan menarik hasil ringkas', 'Mencetak data', 'Menghapus data lama'], 1, 'Memindahkan data besar mahal dan lambat; hasil ringkas jauh lebih kecil.'],
  ]),
});
