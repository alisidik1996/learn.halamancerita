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
    tugas: '<p>Tulis fungsi <code>tahap_alat(alat)</code> yang mengembalikan <code>"penyimpanan"</code> untuk <code>"PostgreSQL"</code> atau <code>"BigQuery"</code>, <code>"pemodelan"</code> untuk <code>"scikit-learn"</code>, <code>"visualisasi"</code> untuk <code>"Tableau"</code> atau <code>"Matplotlib"</code>, <code>"versi"</code> untuk <code>"Git"</code>. Lainnya <code>"lainnya"</code>.</p>',
    starter: 'def tahap_alat(alat):\n    return ""\n\nprint(tahap_alat("Git"))\n',
    solution: 'def tahap_alat(alat):\n    peta = {"PostgreSQL": "penyimpanan", "BigQuery": "penyimpanan", "scikit-learn": "pemodelan",\n            "Tableau": "visualisasi", "Matplotlib": "visualisasi", "Git": "versi"}\n    return peta.get(alat, "lainnya")\n\nprint(tahap_alat("Git"))\n',
    test: 'assert tahap_alat("Git") == "versi" and tahap_alat("BigQuery") == "penyimpanan"\nassert tahap_alat("Matplotlib") == "visualisasi" and tahap_alat("Excel") == "lainnya"',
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
    tugas: '<p>Tulis fungsi <code>omzet_sql(df, kota)</code> yang memasukkan df ke SQLite di memori lalu mengembalikan total omzet kota tersebut dengan query SQL berparameter (<code>?</code>). Kota tanpa transaksi menghasilkan 0.</p>',
    starter: `import sqlite3
${DATA_PY.toko}

def omzet_sql(df, kota):
    return -1

print(omzet_sql(toko, "Bandung"))
`,
    solution: `import sqlite3
${DATA_PY.toko}

def omzet_sql(df, kota):
    con = sqlite3.connect(":memory:")
    df.to_sql("toko", con, index=False)
    hasil = con.execute("SELECT COALESCE(SUM(omzet), 0) FROM toko WHERE kota = ?", (kota,)).fetchone()[0]
    con.close()
    return int(hasil)

print(omzet_sql(toko, "Bandung"))
`,
    test: 'assert omzet_sql(toko, "Bandung") == 215000\nassert omzet_sql(toko, "Jakarta") == 359000\nassert omzet_sql(toko, "Medan") == 0',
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
    tugas: '<p>Tulis fungsi <code>hitung_sel(nb)</code> yang mengembalikan dictionary <code>{"code": n, "markdown": m}</code> dari notebook berbentuk dictionary seperti contoh.</p>',
    starter: 'def hitung_sel(nb):\n    return {"code": 0, "markdown": 0}\n\nprint(hitung_sel({"cells": [{"cell_type": "code"}]}))\n',
    solution: 'def hitung_sel(nb):\n    hasil = {"code": 0, "markdown": 0}\n    for sel in nb["cells"]:\n        if sel["cell_type"] in hasil:\n            hasil[sel["cell_type"]] += 1\n    return hasil\n\nprint(hitung_sel({"cells": [{"cell_type": "code"}]}))\n',
    test: 'nb = {"cells": [{"cell_type": "markdown"}, {"cell_type": "code"}, {"cell_type": "code"}]}\nassert hitung_sel(nb) == {"code": 2, "markdown": 1}\nassert hitung_sel({"cells": [{"cell_type": "code"}]}) == {"code": 1, "markdown": 0}',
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
    tugas: '<p>Tulis fungsi <code>rata_rata_numpy(nilai)</code> yang memakai NumPy untuk mengembalikan tuple <code>(rata-rata, maksimum)</code> dari list angka, rata-rata dibulatkan 2 desimal dan keduanya bertipe float.</p>',
    starter: 'import numpy as np\n\ndef rata_rata_numpy(nilai):\n    return (0.0, 0.0)\n\nprint(rata_rata_numpy([1, 2, 4]))\n',
    solution: 'import numpy as np\n\ndef rata_rata_numpy(nilai):\n    arr = np.array(nilai, dtype=float)\n    return (round(float(arr.mean()), 2), float(arr.max()))\n\nprint(rata_rata_numpy([1, 2, 4]))\n',
    test: 'assert rata_rata_numpy([1, 2, 4]) == (2.33, 4.0)\nassert rata_rata_numpy([10, 10]) == (10.0, 10.0)',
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
    tugas: '<p>Tulis fungsi <code>top_kota(df, n)</code> yang memakai SQL (SQLite di memori) untuk mengembalikan list nama <code>n</code> kota dengan omzet terbesar, urut dari terbesar.</p>',
    starter: `import sqlite3
${DATA_PY.toko}

def top_kota(df, n):
    return []

print(top_kota(toko, 2))
`,
    solution: `import sqlite3
${DATA_PY.toko}

def top_kota(df, n):
    con = sqlite3.connect(":memory:")
    df.to_sql("toko", con, index=False)
    q = "SELECT kota FROM toko GROUP BY kota ORDER BY SUM(omzet) DESC LIMIT ?"
    hasil = [r[0] for r in con.execute(q, (n,))]
    con.close()
    return hasil

print(top_kota(toko, 2))
`,
    test: 'assert top_kota(toko, 2) == ["Jakarta", "Bandung"]\nassert top_kota(toko, 1) == ["Jakarta"]',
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
    tugas: '<p>Tulis fungsi <code>diabaikan(nama_file, aturan)</code> yang mengembalikan <code>True</code> bila nama file cocok dengan salah satu aturan .gitignore sederhana: aturan berakhiran <code>/</code> cocok bila nama file diawali aturan itu, aturan diawali <code>*</code> cocok bila nama file diakhiri sisa aturan, selain itu harus sama persis.</p>',
    starter: 'def diabaikan(nama_file, aturan):\n    return False\n\nprint(diabaikan(".env", [".env", "*.csv"]))\n',
    solution: 'def diabaikan(nama_file, aturan):\n    for a in aturan:\n        if a.endswith("/") and nama_file.startswith(a):\n            return True\n        if a.startswith("*") and nama_file.endswith(a[1:]):\n            return True\n        if nama_file == a:\n            return True\n    return False\n\nprint(diabaikan(".env", [".env", "*.csv"]))\n',
    test: 'a = [".env", "*.csv", "data/raw/"]\nassert diabaikan(".env", a) and diabaikan("toko.csv", a) and diabaikan("data/raw/x.json", a)\nassert not diabaikan("analisis.ipynb", a)',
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
    tugas: '<p>Tulis fungsi <code>total_per_potongan(nilai, ukuran)</code> yang menjumlahkan list angka dengan memprosesnya per potongan berukuran <code>ukuran</code>, lalu mengembalikan tuple <code>(total, banyak_potongan)</code>.</p>',
    starter: 'def total_per_potongan(nilai, ukuran):\n    return (0, 0)\n\nprint(total_per_potongan(list(range(10)), 3))\n',
    solution: 'def total_per_potongan(nilai, ukuran):\n    total, n = 0, 0\n    for i in range(0, len(nilai), ukuran):\n        total += sum(nilai[i:i + ukuran])\n        n += 1\n    return (total, n)\n\nprint(total_per_potongan(list(range(10)), 3))\n',
    test: 'assert total_per_potongan(list(range(10)), 3) == (45, 4)\nassert total_per_potongan([5, 5], 5) == (10, 1)\nassert total_per_potongan([], 3) == (0, 0)',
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
