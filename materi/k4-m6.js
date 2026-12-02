// Kelas 4 Machine Learning, Modul 6: Teknik Feature Engineering.
// Urutan: konsep -> missing lanjutan -> encoding nominal/ordinal -> frequency & kategori langka -> scaler & outlier -> transformasi miring
//         -> binning -> interaksi & rasio -> fitur waktu -> fitur teks -> seleksi fitur berbasis model -> kebocoran data -> ujian.
Object.assign(window.MATERI, {
  'k4-m6-b1': A({
    judul: 'Apa Itu Feature Engineering dan Kenapa Penting',
    tujuan: 'Kamu memahami feature engineering sebagai proses mengubah data mentah menjadi fitur yang informatif bagi model.',
    isi: `<h3>Fitur adalah bahan baku</h3>
<p>Kualitas model lebih ditentukan oleh fitur daripada algoritma. Feature engineering meliputi: <b>membersihkan</b> (nilai kosong, outlier), <b>mengubah bentuk</b> (encoding, scaling, transformasi), <b>membuat fitur baru</b> (rasio, interaksi, fitur waktu), dan <b>memilih</b> fitur yang berguna.</p>
<p>Pengetahuan domain sangat membantu. Contoh: dari tanggal lahir dan tanggal daftar, buat fitur umur saat daftar; dari total belanja dan jumlah transaksi, buat rata-rata per transaksi.</p>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
rng = np.random.default_rng(0)
total = rng.uniform(100, 1000, 400); jumlah = rng.integers(1, 20, 400)
rata = total / jumlah
y = (rata > 120).astype(int)                       # target bergantung pada rasio
X_mentah = np.c_[total, jumlah]
X_baru = np.c_[total, jumlah, rata]
for nama, X in [("fitur mentah", X_mentah), ("+ rata-rata per transaksi", X_baru)]:
    print(nama, round(cross_val_score(LogisticRegression(max_iter=5000), X, y, cv=5).mean(), 3))</code></pre>`,
    ringkasan: ['Feature engineering mengubah data mentah menjadi fitur informatif.', 'Meliputi pembersihan, transformasi, pembuatan, dan pemilihan fitur.', 'Pengetahuan domain menghasilkan fitur baru yang kuat.'],
    tugas: '<p>Tulis fungsi <code>tambah_rata_transaksi(df)</code> yang mengembalikan salinan df dengan kolom <code>rata_transaksi = total / jumlah</code> dibulatkan 2 desimal (0 bila jumlah 0).</p>',
    starter: 'def tambah_rata_transaksi(df):\n    return df\n',
    solution: 'def tambah_rata_transaksi(df):\n    d = df.copy()\n    d["rata_transaksi"] = (d["total"] / d["jumlah"].where(d["jumlah"] != 0)).fillna(0).round(2)\n    return d\n',
    test: 'import pandas as pd\nh = tambah_rata_transaksi(pd.DataFrame({"total": [100, 50, 10], "jumlah": [4, 0, 3]}))\nassert h["rata_transaksi"].tolist() == [25.0, 0.0, 3.33]',
  }),

  'k4-m6-b2': A({
    judul: 'Nilai Kosong sebagai Informasi: Indikator dan Imputasi KNN',
    tujuan: 'Kamu bisa menambahkan indikator nilai kosong dan memakai KNNImputer untuk imputasi yang lebih cermat.',
    isi: `<h3>Kekosongan bisa bermakna</h3>
<p>Nilai kosong sering tidak acak: pendapatan kosong karena pelanggan enggan mengisi, tanggal pembayaran kosong karena belum bayar. Simpan informasi itu sebagai fitur biner <code>kolom_kosong</code> sebelum mengisi. <code>SimpleImputer(add_indicator=True)</code> melakukannya otomatis.</p>
<p><code>KNNImputer</code> mengisi nilai kosong dengan rata-rata dari k sampel paling mirip, lebih cermat daripada median global bila fitur saling berhubungan.</p>
<pre class="run"><code>import numpy as np
from sklearn.impute import SimpleImputer, KNNImputer
X = np.array([[25, 4.0], [27, np.nan], [52, 9.0], [55, 10.0], [26, 4.5]])
print(SimpleImputer(strategy="median", add_indicator=True).fit_transform(X))
print(KNNImputer(n_neighbors=2).fit_transform(X))</code></pre>
<p>Median global mengisi 6.75, sedangkan KNN mengisi 4.25 dari dua orang berumur mirip (25 dan 26 tahun).</p>`,
    ringkasan: ['Nilai kosong sering bermakna; simpan sebagai fitur indikator.', 'add_indicator=True menambah kolom penanda otomatis.', 'KNNImputer mengisi dari sampel yang mirip.'],
    tugas: '<p>Tulis fungsi <code>tambah_indikator(df, kolom)</code> yang mengembalikan salinan df dengan kolom baru <code>kolom + "_kosong"</code> bernilai 1 bila kosong dan 0 bila tidak, lalu mengisi kolom aslinya dengan median.</p>',
    starter: 'def tambah_indikator(df, kolom):\n    return df\n',
    solution: 'def tambah_indikator(df, kolom):\n    d = df.copy()\n    d[kolom + "_kosong"] = d[kolom].isna().astype(int)\n    d[kolom] = d[kolom].fillna(d[kolom].median())\n    return d\n',
    test: 'import pandas as pd\nh = tambah_indikator(pd.DataFrame({"gaji": [4.0, None, 6.0]}), "gaji")\nassert h["gaji_kosong"].tolist() == [0, 1, 0] and h["gaji"].tolist() == [4.0, 5.0, 6.0]',
  }),

  'k4-m6-b3': A({
    judul: 'Encoding Kategori: Nominal, Ordinal, dan Jebakan Dummy',
    tujuan: 'Kamu bisa memilih encoding yang benar untuk kategori nominal dan ordinal serta menghindari kolom berlebih.',
    isi: `<h3>Nominal atau ordinal</h3>
<table><thead><tr><th>Jenis</th><th>Contoh</th><th>Encoding</th></tr></thead><tbody>
<tr><td>Nominal</td><td>kota, warna, metode bayar</td><td>one-hot</td></tr>
<tr><td>Ordinal</td><td>ukuran S &lt; M &lt; L, tingkat kepuasan</td><td>ordinal dengan urutan eksplisit</td></tr>
<tr><td>Biner</td><td>ya/tidak</td><td>0/1</td></tr></tbody></table>
<ul><li>One-hot dengan k kategori membuat k kolom yang selalu berjumlah 1. Untuk model linear tanpa regularisasi, buang satu kolom (<code>drop="first"</code>) agar tidak terjadi multikolinearitas sempurna.</li>
<li>Kategori dengan ratusan nilai unik (kode pos) membuat terlalu banyak kolom; gunakan frequency encoding atau gabungkan kategori langka (artikel berikutnya).</li></ul>
<pre class="run"><code>import pandas as pd
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder
df = pd.DataFrame({"bayar": ["tunai", "kartu", "qris", "tunai"], "ukuran": ["M", "S", "L", "M"]})
oh = OneHotEncoder(drop="first", sparse_output=False).fit(df[["bayar"]])
print(oh.get_feature_names_out(), oh.transform(df[["bayar"]]))
print(OrdinalEncoder(categories=[["S", "M", "L"]]).fit_transform(df[["ukuran"]]).ravel())</code></pre>`,
    ringkasan: ['One-hot untuk nominal, ordinal dengan urutan eksplisit untuk ordinal.', 'drop="first" mencegah multikolinearitas sempurna pada model linear.', 'Kategori dengan banyak nilai unik perlu strategi khusus.'],
    tugas: '<p>Tulis fungsi <code>one_hot(df, kolom)</code> yang memakai <code>pd.get_dummies(..., prefix=kolom, drop_first=True, dtype=int)</code> dan mengembalikan df tanpa kolom asli ditambah kolom dummy.</p>',
    starter: 'import pandas as pd\n\ndef one_hot(df, kolom):\n    return df\n',
    solution: 'import pandas as pd\n\ndef one_hot(df, kolom):\n    dummy = pd.get_dummies(df[kolom], prefix=kolom, drop_first=True, dtype=int)\n    return pd.concat([df.drop(columns=[kolom]), dummy], axis=1)\n',
    test: 'import pandas as pd\nh = one_hot(pd.DataFrame({"a": [1, 2, 3], "warna": ["biru", "merah", "biru"]}), "warna")\nassert list(h.columns) == ["a", "warna_merah"] and h["warna_merah"].tolist() == [0, 1, 0]',
  }),

  'k4-m6-b4': A({
    judul: 'Frequency Encoding dan Menggabungkan Kategori Langka',
    tujuan: 'Kamu bisa menangani kategori berkardinalitas tinggi dengan frequency encoding dan pengelompokan kategori langka.',
    isi: `<h3>Kardinalitas tinggi</h3>
<p>Kolom seperti kota (ratusan), merek HP, atau kode produk punya banyak nilai unik. One-hot akan membuat ratusan kolom yang sebagian besar nol.</p>
<ul><li><b>Frequency encoding</b>: ganti kategori dengan proporsi kemunculannya di data latih.</li>
<li><b>Kategori langka</b>: gabungkan kategori yang muncul kurang dari batas tertentu menjadi "Lainnya" sebelum one-hot. <code>OneHotEncoder(min_frequency=...)</code> bisa melakukannya.</li>
<li>Target encoding (rata-rata target per kategori) sangat kuat tetapi rawan kebocoran; harus dihitung di dalam validasi silang (<code>TargetEncoder</code> di scikit-learn 1.3+).</li></ul>
<pre class="run"><code>import pandas as pd
latih = pd.Series(["Jakarta"] * 5 + ["Bandung"] * 3 + ["Medan", "Pontianak"])
frek = latih.value_counts(normalize=True)
print(frek.to_dict())
uji = pd.Series(["Bandung", "Ambon"])
print(uji.map(frek).fillna(0).tolist())
langka = frek[frek < 0.15].index
print(latih.where(~latih.isin(langka), "Lainnya").value_counts().to_dict())</code></pre>`,
    ringkasan: ['Frequency encoding mengganti kategori dengan proporsinya.', 'Kategori langka digabung menjadi "Lainnya".', 'Target encoding kuat tetapi harus dihitung di dalam validasi silang.'],
    tugas: '<p>Tulis fungsi <code>gabung_langka(nilai, batas)</code> yang menerima list kategori dan mengembalikan list baru dengan kategori yang proporsinya kurang dari <code>batas</code> diganti <code>"Lainnya"</code>.</p>',
    starter: 'def gabung_langka(nilai, batas):\n    return nilai\n',
    solution: 'from collections import Counter\n\ndef gabung_langka(nilai, batas):\n    c = Counter(nilai)\n    n = len(nilai)\n    return [v if c[v] / n >= batas else "Lainnya" for v in nilai]\n',
    test: 'assert gabung_langka(["A", "A", "A", "B", "C"], 0.3) == ["A", "A", "A", "Lainnya", "Lainnya"]\nassert gabung_langka(["A", "B"], 0.5) == ["A", "B"]',
  }),

  'k4-m6-b5': A({
    judul: 'Memilih Scaler: Standard, MinMax, atau Robust',
    tujuan: 'Kamu bisa memilih scaler yang tepat berdasarkan sebaran data dan keberadaan outlier.',
    isi: `<h3>Tiga pilihan</h3>
<table><thead><tr><th>Scaler</th><th>Dipengaruhi outlier</th><th>Cocok untuk</th></tr></thead><tbody>
<tr><td>StandardScaler</td><td>ya (mean dan std)</td><td>umum, data kira-kira normal</td></tr>
<tr><td>MinMaxScaler</td><td>sangat (min dan max)</td><td>butuh rentang 0-1 (jaringan saraf, citra)</td></tr>
<tr><td>RobustScaler</td><td>tidak banyak (median dan IQR)</td><td>data dengan outlier</td></tr></tbody></table>
<pre class="run"><code>import numpy as np
from sklearn.preprocessing import StandardScaler, MinMaxScaler, RobustScaler
gaji = np.array([[4], [5], [5], [6], [7], [100]], dtype=float)
for sc in [StandardScaler(), MinMaxScaler(), RobustScaler()]:
    print(f"{type(sc).__name__:15}", sc.fit_transform(gaji).ravel().round(2))</code></pre>
<p>Dengan satu outlier (100), MinMaxScaler memampatkan semua gaji normal ke sekitar 0-0.03, sedangkan RobustScaler mempertahankan perbedaannya.</p>`,
    ringkasan: ['StandardScaler umum, MinMaxScaler untuk rentang 0-1.', 'RobustScaler memakai median dan IQR sehingga tahan outlier.', 'Pilih scaler berdasarkan sebaran dan outlier.'],
    tugas: '<p>Tulis fungsi <code>robust_scale(nilai)</code> tanpa scikit-learn yang mengembalikan list <code>(x - median) / IQR</code> dibulatkan 2 desimal memakai <code>np.percentile</code>.</p>',
    starter: 'import numpy as np\n\ndef robust_scale(nilai):\n    return nilai\n',
    solution: 'import numpy as np\n\ndef robust_scale(nilai):\n    a = np.array(nilai, dtype=float)\n    q1, med, q3 = np.percentile(a, [25, 50, 75])\n    return [round(float(v), 2) for v in (a - med) / (q3 - q1)]\n',
    test: 'assert robust_scale([1, 2, 3, 4, 5]) == [-1.0, -0.5, 0.0, 0.5, 1.0]',
  }),

  'k4-m6-b6': A({
    judul: 'Transformasi Data Miring: Log, Akar, dan Yeo-Johnson',
    tujuan: 'Kamu bisa mengenali fitur miring dan mengubah sebarannya agar lebih simetris.',
    isi: `<h3>Kenapa transformasi</h3>
<p>Pendapatan, harga, jumlah pengikut media sosial umumnya <b>miring ke kanan</b>: banyak nilai kecil, sedikit nilai sangat besar. Model linear dan berbasis jarak bekerja lebih baik bila sebarannya lebih simetris.</p>
<ul><li><code>np.log1p(x)</code>: log(1 + x), aman untuk nol.</li><li><code>np.sqrt(x)</code>: lebih lembut dari log.</li>
<li><code>PowerTransformer(method="yeo-johnson")</code>: mencari transformasi terbaik otomatis, bisa untuk nilai negatif.</li></ul>
<p>Ukur kemiringan dengan <b>skewness</b>: di atas 1 tergolong sangat miring.</p>
<pre class="run"><code>import numpy as np
import pandas as pd
from sklearn.preprocessing import PowerTransformer
rng = np.random.default_rng(0)
pendapatan = pd.Series(rng.lognormal(15, 0.9, 1000))
print("skew asli:", round(pendapatan.skew(), 2))
print("skew log1p:", round(np.log1p(pendapatan).skew(), 2))
pt = PowerTransformer(method="yeo-johnson").fit(pendapatan.to_frame())
print("skew yeo-johnson:", round(pd.Series(pt.transform(pendapatan.to_frame()).ravel()).skew(), 2))</code></pre>`,
    ringkasan: ['Banyak fitur bisnis miring ke kanan.', 'log1p, akar, dan Yeo-Johnson membuat sebaran lebih simetris.', 'Skewness di atas 1 menandakan sangat miring.'],
    tugas: '<p>Tulis fungsi <code>perlu_log(nilai)</code> yang mengembalikan <code>True</code> bila skewness pandas <code>Series(nilai).skew()</code> lebih dari 1.</p>',
    starter: 'import pandas as pd\n\ndef perlu_log(nilai):\n    return False\n',
    solution: 'import pandas as pd\n\ndef perlu_log(nilai):\n    return bool(pd.Series(nilai).skew() > 1)\n',
    test: 'assert perlu_log([1, 1, 1, 2, 2, 3, 100]) is True and perlu_log([1, 2, 3, 4, 5]) is False',
  }),

  'k4-m6-b7': A({
    judul: 'Binning: Mengubah Angka Menjadi Kelompok',
    tujuan: 'Kamu bisa mengelompokkan nilai numerik dengan pd.cut, pd.qcut, dan KBinsDiscretizer serta tahu kapan binning berguna.',
    isi: `<h3>Kapan binning</h3>
<ul><li>Hubungan tidak linear yang bertingkat (kelompok umur memengaruhi premi asuransi).</li><li>Mengurangi pengaruh derau dan outlier.</li><li>Membuat hasil lebih mudah dijelaskan ("pelanggan 25-34 tahun").</li></ul>
<p>Binning membuang sebagian informasi, jadi tidak selalu menaikkan akurasi, terutama untuk model pohon yang sudah membuat ambang sendiri.</p>
<table><thead><tr><th>Cara</th><th>Batas</th></tr></thead><tbody>
<tr><td><code>pd.cut</code></td><td>ditentukan manusia atau lebar sama</td></tr>
<tr><td><code>pd.qcut</code></td><td>kuantil: jumlah anggota tiap kelompok sama</td></tr>
<tr><td><code>KBinsDiscretizer</code></td><td>versi scikit-learn, bisa masuk pipeline</td></tr></tbody></table>
<pre class="run"><code>import pandas as pd
umur = pd.Series([18, 22, 25, 31, 38, 45, 52, 60, 67])
print(pd.cut(umur, bins=[0, 24, 34, 49, 120], labels=["<25", "25-34", "35-49", "50+"]).tolist())
print(pd.qcut(umur, q=3, labels=["muda", "menengah", "senior"]).tolist())</code></pre>`,
    ringkasan: ['Binning mengelompokkan angka untuk pola bertingkat dan kemudahan penjelasan.', 'pd.cut memakai batas tetap, pd.qcut memakai kuantil.', 'Binning membuang informasi sehingga tidak selalu meningkatkan model.'],
    tugas: '<p>Tulis fungsi <code>kelompok_umur(umur)</code> yang memakai <code>pd.cut</code> dengan batas <code>[0, 24, 34, 49, 120]</code> dan label <code>["&lt;25", "25-34", "35-49", "50+"]</code>, lalu mengembalikan list label.</p>',
    starter: 'import pandas as pd\n\ndef kelompok_umur(umur):\n    return []\n',
    solution: 'import pandas as pd\n\ndef kelompok_umur(umur):\n    return pd.cut(pd.Series(umur), bins=[0, 24, 34, 49, 120], labels=["<25", "25-34", "35-49", "50+"]).astype(str).tolist()\n',
    test: 'assert kelompok_umur([18, 25, 34, 35, 70]) == ["<25", "25-34", "25-34", "35-49", "50+"]',
  }),

  'k4-m6-b8': A({
    judul: 'Fitur Interaksi, Rasio, dan Polinomial',
    tujuan: 'Kamu bisa membuat fitur gabungan yang menangkap efek bersama beberapa fitur.',
    isi: `<h3>Efek gabungan</h3>
<p>Kadang dua fitur baru bermakna bila digabung. Contoh: harga per meter persegi (harga / luas), rasio utang terhadap pendapatan, BMI (berat / tinggi²), atau interaksi "diskon × hari libur".</p>
<ul><li>Rasio dan selisih dibuat manual berdasarkan domain.</li><li><code>PolynomialFeatures(degree=2, interaction_only=True)</code> membuat semua perkalian pasangan fitur otomatis, tetapi jumlah kolom cepat membengkak.</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import cross_val_score
rng = np.random.default_rng(1)
diskon = rng.uniform(0, 0.5, 300); libur = rng.integers(0, 2, 300)
penjualan = 100 + 50 * diskon + 20 * libur + 300 * diskon * libur + rng.normal(0, 5, 300)
X = np.c_[diskon, libur]
Xi = PolynomialFeatures(degree=2, interaction_only=True, include_bias=False).fit_transform(X)
for nama, XX in [("tanpa interaksi", X), ("dengan interaksi", Xi)]:
    print(nama, round(cross_val_score(LinearRegression(), XX, penjualan, cv=5).mean(), 3))</code></pre>`,
    ringkasan: ['Fitur gabungan menangkap efek bersama beberapa fitur.', 'Rasio domain seperti harga per m² sering sangat informatif.', 'PolynomialFeatures membuat interaksi otomatis tetapi menambah banyak kolom.'],
    tugas: '<p>Tulis fungsi <code>rasio_utang(df)</code> yang mengembalikan salinan df dengan kolom <code>dti = cicilan / pendapatan</code> dibulatkan 3 desimal.</p>',
    starter: 'def rasio_utang(df):\n    return df\n',
    solution: 'def rasio_utang(df):\n    d = df.copy()\n    d["dti"] = (d["cicilan"] / d["pendapatan"]).round(3)\n    return d\n',
    test: 'import pandas as pd\nh = rasio_utang(pd.DataFrame({"cicilan": [3, 1], "pendapatan": [10, 3]}))\nassert h["dti"].tolist() == [0.3, 0.333]',
  }),

  'k4-m6-b9': A({
    judul: 'Fitur dari Tanggal dan Waktu',
    tujuan: 'Kamu bisa mengekstrak fitur dari kolom tanggal, termasuk fitur siklus dengan sinus dan kosinus.',
    isi: `<h3>Waktu punya pola</h3>
<p>Tanggal mentah tidak bisa langsung dipakai model. Ekstrak:</p>
<ul><li>Komponen: tahun, bulan, hari dalam pekan, jam, akhir pekan, tanggal gajian.</li>
<li>Selisih: lama berlangganan (hari), hari sejak transaksi terakhir.</li>
<li><b>Fitur siklus</b>: jam 23 dan jam 0 berdekatan, tetapi angka 23 dan 0 berjauhan. Ubah ke <code>sin(2π·jam/24)</code> dan <code>cos(2π·jam/24)</code>.</li></ul>
<pre class="run"><code>import numpy as np
import pandas as pd
df = pd.DataFrame({"waktu": pd.to_datetime(["2024-05-17 08:30", "2024-05-18 23:10", "2024-05-19 00:20", "2024-06-01 13:00"])})
df["bulan"] = df["waktu"].dt.month
df["hari"] = df["waktu"].dt.dayofweek
df["akhir_pekan"] = (df["hari"] >= 5).astype(int)
df["jam_sin"] = np.sin(2 * np.pi * df["waktu"].dt.hour / 24).round(3)
df["jam_cos"] = np.cos(2 * np.pi * df["waktu"].dt.hour / 24).round(3)
df["hari_sejak_awal"] = (df["waktu"] - df["waktu"].min()).dt.days
print(df)</code></pre>`,
    ringkasan: ['Ekstrak komponen tanggal: bulan, hari, jam, akhir pekan.', 'Hitung selisih waktu seperti lama berlangganan.', 'Gunakan sin dan cos untuk fitur siklus seperti jam dan bulan.'],
    tugas: '<p>Tulis fungsi <code>fitur_siklus(jam)</code> yang mengembalikan tuple <code>(sin, cos)</code> dari <code>2π·jam/24</code> dibulatkan 3 desimal.</p>',
    starter: 'import math\n\ndef fitur_siklus(jam):\n    return (0.0, 0.0)\n',
    solution: 'import math\n\ndef fitur_siklus(jam):\n    sudut = 2 * math.pi * jam / 24\n    return (round(math.sin(sudut), 3), round(math.cos(sudut), 3))\n',
    test: 'assert fitur_siklus(0) == (0.0, 1.0) and fitur_siklus(6) == (1.0, 0.0) and fitur_siklus(18) == (-1.0, -0.0)',
  }),

  'k4-m6-b10': A({
    judul: 'Fitur dari Teks: Bag of Words dan TF-IDF',
    tujuan: 'Kamu bisa mengubah teks menjadi fitur numerik dengan CountVectorizer dan TfidfVectorizer.',
    isi: `<h3>Teks menjadi angka</h3>
<ul><li><b>Bag of words</b> (<code>CountVectorizer</code>): setiap kata menjadi kolom, isinya jumlah kemunculan.</li>
<li><b>TF-IDF</b> (<code>TfidfVectorizer</code>): bobot kata tinggi bila sering muncul di dokumen itu tetapi jarang di dokumen lain, sehingga kata umum seperti "dan" berbobot kecil.</li>
<li><code>ngram_range=(1, 2)</code> menambah pasangan kata ("tidak enak").</li>
<li>Praproses: huruf kecil, buang tanda baca, stopword bahasa Indonesia bisa diberikan lewat <code>stop_words=[...]</code>.</li></ul>
<pre class="run"><code>from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
ulasan = ["kopinya enak dan murah", "pelayanan lambat dan kopi dingin", "enak sekali tempatnya nyaman", "tidak enak dan mahal", "murah enak nyaman", "lambat mahal kecewa"]
label = [1, 0, 1, 0, 1, 0]
vek = TfidfVectorizer(ngram_range=(1, 2), stop_words=["dan", "sekali"])
X = vek.fit_transform(ulasan)
print(X.shape, vek.get_feature_names_out()[:8])
m = LogisticRegression().fit(X, label)
print(m.predict(vek.transform(["kopi murah dan nyaman", "kopi dingin lambat"])))</code></pre>`,
    ringkasan: ['CountVectorizer menghitung kemunculan kata.', 'TF-IDF memberi bobot tinggi pada kata khas dokumen.', 'ngram dan stopword membantu menangkap makna dan mengurangi derau.'],
    tugas: '<p>Tulis fungsi <code>jumlah_kosakata(dokumen)</code> yang memakai <code>CountVectorizer</code> dan mengembalikan banyaknya kata unik.</p>',
    starter: 'from sklearn.feature_extraction.text import CountVectorizer\n\ndef jumlah_kosakata(dokumen):\n    return 0\n',
    solution: 'from sklearn.feature_extraction.text import CountVectorizer\n\ndef jumlah_kosakata(dokumen):\n    return len(CountVectorizer().fit(dokumen).vocabulary_)\n',
    test: 'assert jumlah_kosakata(["kopi enak", "kopi murah enak"]) == 3',
  }),

  'k4-m6-b11': A({
    judul: 'Seleksi Fitur Berbasis Model: RFE dan SelectFromModel',
    tujuan: 'Kamu bisa memilih fitur dengan Recursive Feature Elimination dan importance model.',
    isi: `<h3>Dua metode</h3>
<ul><li><b>RFE</b>: latih model, buang fitur dengan bobot terkecil, ulangi sampai tersisa n fitur.</li>
<li><b>SelectFromModel</b>: pertahankan fitur yang importance atau koefisiennya di atas ambang (misalnya median).</li></ul>
<p>Seleksi fitur harus dilakukan <b>di dalam pipeline</b> agar tidak bocor: fitur dipilih dari data latih tiap fold, bukan dari seluruh data.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.feature_selection import RFE, SelectFromModel
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score
data = load_breast_cancer(as_frame=True)
X, y = data.data, data.target
rfe = make_pipeline(StandardScaler(), RFE(LogisticRegression(max_iter=1000), n_features_to_select=8), LogisticRegression(max_iter=1000))
print("RFE 8 fitur CV:", round(cross_val_score(rfe, X, y, cv=5).mean(), 3))
sfm = SelectFromModel(RandomForestClassifier(n_estimators=100, random_state=0), threshold="median").fit(X, y)
print("SelectFromModel mempertahankan", sfm.get_support().sum(), "dari", X.shape[1], "fitur")</code></pre>`,
    ringkasan: ['RFE membuang fitur terlemah berulang.', 'SelectFromModel mempertahankan fitur di atas ambang importance.', 'Seleksi fitur dilakukan di dalam pipeline agar tidak bocor.'],
    tugas: '<p>Tulis fungsi <code>fitur_rfe(X, y, n)</code> yang menjalankan <code>RFE(LogisticRegression(max_iter=1000), n_features_to_select=n)</code> pada DataFrame X dan mengembalikan list nama fitur terpilih.</p>',
    starter: 'def fitur_rfe(X, y, n):\n    return list(X.columns[:n])\n',
    solution: 'from sklearn.feature_selection import RFE\nfrom sklearn.linear_model import LogisticRegression\n\ndef fitur_rfe(X, y, n):\n    r = RFE(LogisticRegression(max_iter=1000), n_features_to_select=n).fit(X, y)\n    return list(X.columns[r.get_support()])\n',
    test: 'import numpy as np\nimport pandas as pd\nrng = np.random.default_rng(0)\nX = pd.DataFrame({"acak1": rng.normal(size=200), "acak2": rng.normal(size=200), "kuat": rng.normal(size=200)})\ny = (X["kuat"] > 0).astype(int)\nassert fitur_rfe(X, y, 1) == ["kuat"]',
  }),

  'k4-m6-b12': A({
    judul: 'Kebocoran Data (Data Leakage) dan Cara Mencegahnya',
    tujuan: 'Kamu bisa mengenali bentuk kebocoran data yang membuat skor model terlalu optimis dan mencegahnya.',
    isi: `<h3>Bentuk kebocoran</h3>
<table><thead><tr><th>Bentuk</th><th>Contoh</th><th>Pencegahan</th></tr></thead><tbody>
<tr><td>Fitur dari masa depan</td><td>memprediksi churn memakai "tanggal penutupan akun"</td><td>pastikan fitur tersedia saat prediksi dibuat</td></tr>
<tr><td>Praproses di seluruh data</td><td>scaler atau imputer di-fit sebelum split</td><td>pipeline, fit hanya di data latih</td></tr>
<tr><td>Duplikat lintas split</td><td>baris sama di latih dan uji</td><td>hapus duplikat sebelum split</td></tr>
<tr><td>Grup yang sama</td><td>foto pasien yang sama di latih dan uji</td><td>GroupKFold</td></tr>
<tr><td>Deret waktu diacak</td><td>data masa depan dipakai melatih</td><td>TimeSeriesSplit</td></tr></tbody></table>
<p>Tanda bahaya: skor yang terlalu bagus untuk masalah yang sulit, atau satu fitur dengan importance jauh di atas yang lain.</p>
<pre class="run"><code>import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
rng = np.random.default_rng(0)
X = rng.normal(size=(100, 2000)); y = rng.integers(0, 2, 100)       # murni acak
bocor = SelectKBest(f_classif, k=20).fit_transform(X, y)              # seleksi sebelum CV
print("skor bocor:", round(cross_val_score(LogisticRegression(), bocor, y, cv=5).mean(), 3))
aman = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression())
print("skor jujur:", round(cross_val_score(aman, X, y, cv=5).mean(), 3))</code></pre>
<p>Pada data acak, skor jujur harus sekitar 0.5. Versi bocor tampak jauh lebih baik padahal tidak ada pola sama sekali.</p>`,
    ringkasan: ['Kebocoran membuat skor validasi terlalu optimis.', 'Bentuknya: fitur masa depan, praproses sebelum split, duplikat, grup, dan waktu.', 'Gunakan pipeline, GroupKFold, dan TimeSeriesSplit untuk mencegahnya.'],
    tugas: '<p>Tulis fungsi <code>fitur_bocor(fitur_tersedia_jam, waktu_prediksi_jam)</code> yang menerima dictionary <code>{fitur: jam_data_tersedia}</code> dan mengembalikan list fitur (urut abjad) yang tersedia <b>setelah</b> waktu prediksi.</p>',
    starter: 'def fitur_bocor(fitur_tersedia_jam, waktu_prediksi_jam):\n    return []\n',
    solution: 'def fitur_bocor(fitur_tersedia_jam, waktu_prediksi_jam):\n    return sorted(f for f, t in fitur_tersedia_jam.items() if t > waktu_prediksi_jam)\n',
    test: 'assert fitur_bocor({"umur": 0, "tgl_tutup_akun": 720, "keluhan": 10}, 24) == ["tgl_tutup_akun"]',
  }),

  'k4-m6-b13': UJI('Teknik Feature Engineering', [
    ['Menambahkan kolom penanda nilai kosong berguna karena...', ['Mengurangi kolom', 'Kekosongan bisa membawa informasi tentang target', 'Mempercepat model', 'Wajib di scikit-learn'], 1, 'Pola kosong sering tidak acak.'],
    ['Encoding yang tepat untuk ukuran S, M, L adalah...', ['One-hot', 'Ordinal dengan urutan S < M < L', 'Dibuang', 'Frequency'], 1, 'Ukuran punya urutan alami.'],
    ['Untuk kolom kota dengan 400 nilai unik, pendekatan yang wajar adalah...', ['One-hot 400 kolom', 'Frequency encoding atau gabungkan kategori langka', 'Ordinal 0-399', 'Hapus semua baris'], 1, 'Mengurangi kolom tanpa membuang informasi utama.'],
    ['Scaler yang paling tahan outlier adalah...', ['MinMaxScaler', 'StandardScaler', 'RobustScaler', 'Tidak ada'], 2, 'RobustScaler memakai median dan IQR.'],
    ['Transformasi yang aman untuk fitur miring bernilai nol adalah...', ['np.log', 'np.log1p', 'x kuadrat', '1/x'], 1, 'log1p menghitung log(1 + x) sehingga nol tetap terdefinisi.'],
    ['pd.qcut membagi data sehingga...', ['Lebar setiap kelompok sama', 'Jumlah anggota setiap kelompok kira-kira sama', 'Hanya dua kelompok', 'Acak'], 1, 'qcut memakai kuantil.'],
    ['Fitur jam dibuat sinus dan kosinus agar...', ['Lebih kecil', 'Jam 23 dan jam 0 dianggap berdekatan', 'Menjadi kategori', 'Lebih cepat'], 1, 'Representasi siklus menangkap kedekatan melingkar.'],
    ['TF-IDF memberi bobot kecil pada kata yang...', ['Jarang muncul', 'Muncul di hampir semua dokumen', 'Panjang', 'Berhuruf besar'], 1, 'Kata umum tidak membedakan dokumen.'],
    ['Seleksi fitur sebelum validasi silang pada seluruh data menyebabkan...', ['Skor lebih jujur', 'Kebocoran data dan skor terlalu optimis', 'Model lebih sederhana tanpa efek', 'Error'], 1, 'Fitur dipilih dengan melihat label data validasi.'],
    ['Contoh fitur yang membocorkan target pada prediksi churn adalah...', ['Umur pelanggan', 'Tanggal penutupan akun', 'Jumlah keluhan bulan lalu', 'Jenis paket'], 1, 'Tanggal penutupan baru ada setelah pelanggan berhenti.'],
  ]),
});
