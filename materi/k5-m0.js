// Kelas 5 Belajar Fundamental Analisis Data, Modul 0: Persiapan Belajar.
// Urutan: tentang kelas -> peran data analyst -> alat kerja -> dataset kelas -> pandas dasar -> membaca berbagai format -> merumuskan pertanyaan.
Object.assign(window.MATERI, {
  'k5-m0-b1': A({
    judul: 'Tentang Kelas Analisis Data dan Peta Belajarnya',
    tujuan: 'Kamu tahu isi kelas analisis data, urutan modulnya, dan proyek yang akan dihasilkan.',
    isi: `<h3>Isi kelas</h3>
<table><thead><tr><th>Modul</th><th>Isi</th></tr></thead><tbody>
<tr><td>1. Dasar-Dasar Analisis Data</td><td>jenis analisis, proses analisis, pertanyaan bisnis, KPI, jenis data, sampling</td></tr>
<tr><td>2. Statistik Deskriptif</td><td>pemusatan, sebaran, persentil, bentuk distribusi, korelasi, ringkasan per kelompok</td></tr>
<tr><td>3. Pertimbangan Pengolahan Data</td><td>kualitas, bias, kredibilitas sumber, privasi, keamanan, etika</td></tr>
<tr><td>4. Data Wrangling</td><td>gathering, assessing, cleaning, reshape, transformasi dengan pandas</td></tr>
<tr><td>5. Exploratory Data Analysis</td><td>univariat, bivariat, multivariat, analisis waktu, insight</td></tr>
<tr><td>6. Data Visualization</td><td>prinsip, memilih grafik, matplotlib, seaborn, storytelling</td></tr>
<tr><td>7. Pengembangan Dashboard</td><td>desain KPI, Streamlit, filter interaktif, deploy</td></tr>
<tr><td>8-9. Penutup dan Proyek Akhir</td><td>proyek analisis data dan dashboard</td></tr></tbody></table>
<pre class="run"><code>${DATA_PY.pesanan}
print(pesanan.shape)
print(pesanan.head())</code></pre>
<p>Dataset pesanan toko online di atas dipakai sepanjang kelas.</p>`,
    ringkasan: ['Kelas ini bergerak dari dasar analisis sampai dashboard Streamlit.', 'Statistik, kualitas data, wrangling, EDA, dan visualisasi adalah inti analisis.', 'Satu dataset pesanan dipakai sepanjang kelas.'],
    tugas: '<p>Tulis fungsi <code>ukuran(df)</code> yang mengembalikan tuple <code>(jumlah_baris, jumlah_kolom)</code>.</p>',
    starter: 'def ukuran(df):\n    return (0, 0)\n',
    solution: 'def ukuran(df):\n    return (df.shape[0], df.shape[1])\n',
    test: `${DATA_PY.pesanan}\nassert ukuran(pesanan) == (400, 8)`,
  }),

  'k5-m0-b2': A({
    judul: 'Peran Data Analyst dan Alur Kerjanya',
    tujuan: 'Kamu memahami tanggung jawab data analyst, keterampilan yang dibutuhkan, dan hasil kerjanya.',
    isi: `<h3>Tanggung jawab</h3>
<ul><li>Menerjemahkan pertanyaan bisnis menjadi pertanyaan data.</li><li>Mengambil data (SQL, berkas, API) dan membersihkannya.</li><li>Menganalisis: ringkasan, perbandingan, tren, segmentasi.</li><li>Menyajikan: laporan, grafik, dashboard, rekomendasi.</li></ul>
<h3>Keterampilan</h3>
<table><thead><tr><th>Teknis</th><th>Non-teknis</th></tr></thead><tbody>
<tr><td>SQL, spreadsheet, Python (pandas), statistik deskriptif, visualisasi, alat BI</td><td>pemahaman bisnis, rasa ingin tahu, komunikasi, berpikir kritis</td></tr></tbody></table>
<p>Hasil kerja analyst dinilai dari keputusan yang dihasilkannya, bukan dari banyaknya grafik.</p>
<pre class="run"><code>${DATA_PY.pesanan}
print("Omzet total:", f"Rp{pesanan['total'].sum():,}")
print(pesanan.groupby("kategori")["total"].sum().sort_values(ascending=False))</code></pre>`,
    ringkasan: ['Data analyst menerjemahkan pertanyaan bisnis, mengolah, menganalisis, dan menyajikan data.', 'Butuh kombinasi keterampilan teknis dan komunikasi.', 'Nilai analisis terletak pada keputusan yang dihasilkan.'],
    tugas: '<p>Tulis fungsi <code>kategori_terlaris(df)</code> yang mengembalikan nama kategori dengan total omzet terbesar.</p>',
    starter: 'def kategori_terlaris(df):\n    return ""\n',
    solution: 'def kategori_terlaris(df):\n    return df.groupby("kategori")["total"].sum().idxmax()\n',
    test: `${DATA_PY.pesanan}\nassert kategori_terlaris(pesanan) == pesanan.groupby("kategori")["total"].sum().sort_values().index[-1]\nimport pandas as pd\nassert kategori_terlaris(pd.DataFrame({"kategori": ["A", "B"], "total": [1, 5]})) == "B"`,
  }),

  'k5-m0-b3': A({
    judul: 'Alat Kerja: Jupyter, pandas, matplotlib, seaborn, dan Streamlit',
    tujuan: 'Kamu mengenal alat yang dipakai di kelas ini dan cara memasangnya.',
    isi: `<h3>Alat</h3>
<table><thead><tr><th>Alat</th><th>Fungsi</th></tr></thead><tbody>
<tr><td>Jupyter / Google Colab</td><td>notebook untuk eksplorasi</td></tr>
<tr><td>pandas</td><td>membaca, membersihkan, dan mengolah tabel</td></tr>
<tr><td>NumPy</td><td>perhitungan numerik</td></tr>
<tr><td>matplotlib, seaborn</td><td>grafik</td></tr>
<tr><td>Streamlit</td><td>dashboard web interaktif dengan Python</td></tr></tbody></table>
<pre><code>pip install pandas numpy matplotlib seaborn streamlit</code></pre>
<p>Editor di platform ini sudah menyediakan pandas, NumPy, dan matplotlib. Streamlit dijalankan di komputermu sendiri (Modul 7).</p>
<pre class="run"><code>import pandas as pd, numpy as np, matplotlib
print("pandas", pd.__version__, "| numpy", np.__version__, "| matplotlib", matplotlib.__version__)</code></pre>`,
    ringkasan: ['Notebook untuk eksplorasi, pandas untuk tabel, matplotlib dan seaborn untuk grafik.', 'Streamlit membuat dashboard web dengan Python.', 'Pasang semuanya dengan pip.'],
    tugas: '<p>Tulis fungsi <code>paket_kurang(terpasang)</code> yang mengembalikan list paket wajib (<code>["pandas", "numpy", "matplotlib", "seaborn", "streamlit"]</code>) yang belum ada di list <code>terpasang</code>, urut seperti daftar wajib.</p>',
    starter: 'def paket_kurang(terpasang):\n    return []\n',
    solution: 'def paket_kurang(terpasang):\n    return [p for p in ["pandas", "numpy", "matplotlib", "seaborn", "streamlit"] if p not in terpasang]\n',
    test: 'assert paket_kurang(["pandas", "numpy"]) == ["matplotlib", "seaborn", "streamlit"]',
  }),

  'k5-m0-b4': A({
    judul: 'Dataset Kelas: Pesanan Toko Online',
    tujuan: 'Kamu mengenal kolom dataset pesanan, tipe datanya, dan pertanyaan yang bisa dijawab.',
    isi: `<h3>Kamus data</h3>
<table><thead><tr><th>Kolom</th><th>Arti</th><th>Tipe</th></tr></thead><tbody>
<tr><td>id_pesanan</td><td>nomor unik pesanan</td><td>int</td></tr>
<tr><td>tanggal</td><td>tanggal pesanan (Jan-Jun 2024)</td><td>datetime</td></tr>
<tr><td>kota</td><td>kota pembeli</td><td>kategori</td></tr>
<tr><td>kategori</td><td>kategori produk</td><td>kategori</td></tr>
<tr><td>jumlah, harga</td><td>banyak barang, harga satuan</td><td>int</td></tr>
<tr><td>rating</td><td>ulasan 1-5</td><td>ordinal</td></tr>
<tr><td>total</td><td>jumlah × harga</td><td>int</td></tr></tbody></table>
<p>Pertanyaan contoh: kota mana yang omzetnya terbesar? Bagaimana tren omzet per bulan? Apakah kategori tertentu punya rating lebih rendah?</p>
<pre class="run"><code>${DATA_PY.pesanan}
print(pesanan.dtypes)
print(pesanan["kota"].value_counts())</code></pre>`,
    ringkasan: ['Dataset berisi 400 pesanan dengan kota, kategori, jumlah, harga, rating, total.', 'Kamus data menjelaskan arti dan tipe setiap kolom.', 'Dataset bisa menjawab pertanyaan omzet, tren, dan kepuasan.'],
    tugas: '<p>Tulis fungsi <code>pesanan_per_kota(df)</code> yang mengembalikan dictionary jumlah pesanan per kota.</p>',
    starter: 'def pesanan_per_kota(df):\n    return {}\n',
    solution: 'def pesanan_per_kota(df):\n    return {k: int(v) for k, v in df["kota"].value_counts().items()}\n',
    test: `${DATA_PY.pesanan}\nh = pesanan_per_kota(pesanan)\nassert sum(h.values()) == 400 and h["Jakarta"] == int((pesanan["kota"] == "Jakarta").sum())`,
  }),

  'k5-m0-b5': A({
    judul: 'Pengingat pandas: Series, DataFrame, dan Operasi Dasar',
    tujuan: 'Kamu bisa memilih kolom, menyaring baris, mengurutkan, dan menambah kolom dengan pandas.',
    isi: `<h3>Operasi dasar</h3>
<table><thead><tr><th>Kebutuhan</th><th>Kode</th></tr></thead><tbody>
<tr><td>Satu kolom (Series)</td><td><code>df["kota"]</code></td></tr>
<tr><td>Beberapa kolom</td><td><code>df[["kota", "total"]]</code></td></tr>
<tr><td>Saring</td><td><code>df[df["total"] &gt; 500_000]</code>, gabung dengan <code>&amp;</code>, <code>|</code></td></tr>
<tr><td>Baris dan kolom tertentu</td><td><code>df.loc[kondisi, ["kota"]]</code>, <code>df.iloc[0:5]</code></td></tr>
<tr><td>Urutkan</td><td><code>df.sort_values("total", ascending=False)</code></td></tr>
<tr><td>Kolom baru</td><td><code>df["bulan"] = df["tanggal"].dt.month</code></td></tr></tbody></table>
<pre class="run"><code>${DATA_PY.pesanan}
besar = pesanan[(pesanan["total"] >= 1_000_000) & (pesanan["kota"] == "Jakarta")]
print(len(besar))
print(besar.sort_values("total", ascending=False)[["id_pesanan", "kategori", "total"]].head(3))</code></pre>`,
    ringkasan: ['df["kolom"] memberi Series, df[["a", "b"]] memberi DataFrame.', 'Saring dengan kondisi boolean yang digabung & dan |.', 'loc memakai label, iloc memakai posisi.'],
    tugas: '<p>Tulis fungsi <code>pesanan_besar(df, kota, batas)</code> yang mengembalikan banyaknya pesanan di kota tertentu dengan total minimal batas.</p>',
    starter: 'def pesanan_besar(df, kota, batas):\n    return 0\n',
    solution: 'def pesanan_besar(df, kota, batas):\n    return int(((df["kota"] == kota) & (df["total"] >= batas)).sum())\n',
    test: `${DATA_PY.pesanan}\nassert pesanan_besar(pesanan, "Jakarta", 1_000_000) == len(pesanan.query("kota == 'Jakarta' and total >= 1000000"))\nassert pesanan_besar(pesanan, "Bali", 0) == 0`,
  }),

  'k5-m0-b6': A({
    judul: 'Membaca Data dari CSV, Excel, JSON, dan SQL',
    tujuan: 'Kamu bisa membaca data dari berbagai format dengan pandas dan mengatur parameter penting.',
    isi: `<h3>Fungsi pembaca</h3>
<table><thead><tr><th>Format</th><th>Fungsi</th><th>Parameter penting</th></tr></thead><tbody>
<tr><td>CSV</td><td><code>pd.read_csv</code></td><td><code>sep</code>, <code>parse_dates</code>, <code>dtype</code>, <code>encoding</code></td></tr>
<tr><td>Excel</td><td><code>pd.read_excel</code></td><td><code>sheet_name</code></td></tr>
<tr><td>JSON</td><td><code>pd.read_json</code>, <code>pd.json_normalize</code></td><td>struktur bersarang</td></tr>
<tr><td>SQL</td><td><code>pd.read_sql(query, koneksi)</code></td><td>kueri SQL</td></tr></tbody></table>
<p>Berkas CSV dari Excel Indonesia sering memakai titik koma (<code>sep=";"</code>) dan koma desimal (<code>decimal=","</code>).</p>
<pre class="run"><code>import io, sqlite3
import pandas as pd
csv_id = "tanggal;kota;total\\n2024-01-05;Jakarta;150000,5\\n2024-01-06;Bandung;75000,0\\n"
df = pd.read_csv(io.StringIO(csv_id), sep=";", decimal=",", parse_dates=["tanggal"])
print(df.dtypes)
con = sqlite3.connect(":memory:")
df.to_sql("pesanan", con, index=False)
print(pd.read_sql("SELECT kota, SUM(total) AS omzet FROM pesanan GROUP BY kota", con))</code></pre>`,
    ringkasan: ['read_csv, read_excel, read_json, read_sql membaca berbagai format.', 'Atur sep, decimal, parse_dates, dan dtype sesuai berkas.', 'read_sql memuat hasil kueri langsung menjadi DataFrame.'],
    tugas: '<p>Tulis fungsi <code>baca_csv_id(teks)</code> yang membaca teks CSV bergaya Indonesia (pemisah titik koma, desimal koma) dan mengembalikan jumlah kolom <code>total</code>.</p>',
    starter: 'import io\nimport pandas as pd\n\ndef baca_csv_id(teks):\n    return pd.read_csv(io.StringIO(teks)).shape[0]\n',
    solution: 'import io\nimport pandas as pd\n\ndef baca_csv_id(teks):\n    return float(pd.read_csv(io.StringIO(teks), sep=";", decimal=",")["total"].sum())\n',
    test: 'assert baca_csv_id("kota;total\\nA;1,5\\nB;2,5\\n") == 4.0',
  }),

  'k5-m0-b7': A({
    judul: 'Merumuskan Pertanyaan Analisis yang Baik',
    tujuan: 'Kamu bisa menulis pertanyaan analisis yang spesifik, terukur, dan bisa ditindaklanjuti.',
    isi: `<h3>Pertanyaan SMART</h3>
<ul><li><b>Specific</b>: jelas objeknya (kategori Fashion di Jakarta).</li><li><b>Measurable</b>: ada metrik (omzet, jumlah pesanan, rating rata-rata).</li><li><b>Action-oriented</b>: jawabannya mengarah ke tindakan.</li><li><b>Relevant</b>: penting bagi tujuan bisnis.</li><li><b>Time-bound</b>: ada periode (Januari-Juni 2024).</li></ul>
<p>Kurang baik: "Bagaimana penjualan kita?" Lebih baik: "Kategori mana yang omzetnya turun dari kuartal 1 ke kuartal 2 2024, dan di kota mana penurunannya paling besar?"</p>
<pre class="run"><code>${DATA_PY.pesanan}
pesanan["kuartal"] = pesanan["tanggal"].dt.quarter
t = pesanan.pivot_table(index="kategori", columns="kuartal", values="total", aggfunc="sum")
t["perubahan_%"] = ((t[2] - t[1]) / t[1] * 100).round(1)
print(t)</code></pre>`,
    ringkasan: ['Pertanyaan analisis yang baik bersifat SMART.', 'Pertanyaan spesifik menentukan data dan metrik yang dibutuhkan.', 'Jawaban harus mengarah ke tindakan.'],
    tugas: '<p>Tulis fungsi <code>skor_smart(pertanyaan)</code> yang memberi 1 poin untuk setiap unsur yang ditemukan (huruf kecil): menyebut metrik (<code>"omzet"</code>, <code>"pesanan"</code>, atau <code>"rating"</code>), menyebut periode (<code>"2024"</code> atau <code>"bulan"</code> atau <code>"kuartal"</code>), dan menyebut segmen (<code>"kota"</code> atau <code>"kategori"</code>). Kembalikan total poin 0 sampai 3.</p>',
    starter: 'def skor_smart(pertanyaan):\n    return 0\n',
    solution: 'def skor_smart(pertanyaan):\n    p = pertanyaan.lower()\n    unsur = [("omzet", "pesanan", "rating"), ("2024", "bulan", "kuartal"), ("kota", "kategori")]\n    return sum(any(k in p for k in kata) for kata in unsur)\n',
    test: 'assert skor_smart("Kategori mana yang omzetnya turun pada kuartal 2 2024?") == 3\nassert skor_smart("Bagaimana penjualan kita?") == 0',
  }),
});
