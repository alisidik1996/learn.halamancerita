// Kelas 4 Machine Learning, Modul 2: Machine Learning Workflow.
// Urutan: masalah -> data -> EDA -> missing -> pembersihan -> outlier -> encoding -> scaling -> seleksi fitur -> pembagian data
//         -> validasi silang -> pemilihan model -> pelatihan -> evaluasi -> pipeline -> menyimpan -> deployment & monitoring -> dokumentasi -> ujian.
Object.assign(window.MATERI, {
  'k4-m2-b1': A({
    judul: 'Merumuskan Masalah dan Metrik Keberhasilan',
    tujuan: 'Kamu bisa mengubah kebutuhan bisnis menjadi rumusan masalah ML dengan target, fitur, dan metrik yang jelas.',
    isi: `<h3>Mulai dari pertanyaan, bukan algoritma</h3>
<p>Workflow ML: <b>rumusan masalah → data → praproses → pembagian data → pemodelan → evaluasi → deployment → monitoring</b>. Langkah pertama paling menentukan. Jawab:</p>
<ol><li>Keputusan apa yang ingin dibantu? (misalnya memilih pelanggan untuk kampanye retensi)</li>
<li>Apa targetnya dan kapan diketahui? (berhenti berlangganan dalam 30 hari)</li>
<li>Fitur apa yang tersedia <b>saat prediksi dibuat</b>?</li>
<li>Metrik teknis apa (recall, MAE) dan metrik bisnis apa (biaya yang dihemat)?</li>
<li>Baseline apa yang harus dikalahkan?</li></ol>
<pre class="run"><code>rumusan = {
    "keputusan": "pilih pelanggan untuk diberi promo retensi",
    "target": "berhenti dalam 30 hari (1/0)",
    "tugas": "klasifikasi biner",
    "metrik_teknis": "recall kelas berhenti",
    "metrik_bisnis": "pelanggan yang bertahan per Rp promo",
    "baseline": "pilih pelanggan dengan keluhan terbanyak",
}
for k, v in rumusan.items():
    print(f"{k:14}: {v}")</code></pre>`,
    ringkasan: ['Workflow ML dimulai dari rumusan masalah, bukan algoritma.', 'Tetapkan target, fitur yang tersedia saat prediksi, dan metrik teknis serta bisnis.', 'Tentukan baseline yang harus dikalahkan.'],
    tugas: '<p>Tulis fungsi <code>rumusan_lengkap(r)</code> yang mengembalikan list kunci wajib yang belum ada di dictionary <code>r</code>, urut: <code>["target", "tugas", "metrik_teknis", "baseline"]</code>.</p>',
    starter: 'def rumusan_lengkap(r):\n    return []\n\nprint(rumusan_lengkap({"target": "churn"}))\n',
    solution: 'def rumusan_lengkap(r):\n    return [k for k in ["target", "tugas", "metrik_teknis", "baseline"] if k not in r]\n\nprint(rumusan_lengkap({"target": "churn"}))\n',
    test: 'assert rumusan_lengkap({"target": "churn"}) == ["tugas", "metrik_teknis", "baseline"]\nassert rumusan_lengkap({"target": 1, "tugas": 1, "metrik_teknis": 1, "baseline": 1}) == []',
  }),

  'k4-m2-b2': A({
    judul: 'Mengumpulkan dan Memahami Sumber Data',
    tujuan: 'Kamu bisa mengidentifikasi sumber data, menggabungkannya, dan memeriksa apakah data cukup untuk pemodelan.',
    isi: `<h3>Sumber data</h3>
<ul><li>Basis data internal (transaksi, CRM, log aplikasi) lewat SQL.</li><li>Berkas CSV/Excel, API, data publik (BPS, Kaggle).</li><li>Pelabelan manual bila label belum ada.</li></ul>
<h3>Periksa kecukupan</h3>
<ul><li><b>Jumlah</b>: aturan kasar minimal puluhan contoh per fitur dan ratusan contoh per kelas.</li>
<li><b>Keterwakilan</b>: periode, wilayah, dan segmen mencakup kondisi saat model dipakai.</li>
<li><b>Waktu</b>: fitur harus diambil dari sebelum target terjadi, agar tidak bocor.</li></ul>
<pre class="run"><code>import pandas as pd
pelanggan = pd.DataFrame({"id": [1, 2, 3, 4], "umur": [25, 41, 33, 52]})
transaksi = pd.DataFrame({"id": [1, 1, 2, 3, 3, 3], "nilai": [50, 70, 120, 30, 40, 20]})
fitur = transaksi.groupby("id")["nilai"].agg(total="sum", frekuensi="count").reset_index()
data = pelanggan.merge(fitur, on="id", how="left").fillna({"total": 0, "frekuensi": 0})
print(data)</code></pre>
<p>Pelanggan 4 belum pernah bertransaksi; <code>how="left"</code> mempertahankannya dan nilainya diisi 0 alih-alih hilang dari data.</p>`,
    ringkasan: ['Data berasal dari basis data internal, berkas, API, atau data publik.', 'Periksa jumlah, keterwakilan, dan urutan waktu fitur terhadap target.', 'Gabungkan tabel dengan merge dan agregasi per entitas.'],
    tugas: '<p>Tulis fungsi <code>gabung_fitur(pelanggan, transaksi)</code> yang mengembalikan DataFrame pelanggan dengan kolom <code>total</code> (jumlah nilai transaksi, 0 bila tidak ada) memakai merge left.</p>',
    starter: 'import pandas as pd\n\ndef gabung_fitur(pelanggan, transaksi):\n    return pelanggan\n',
    solution: 'import pandas as pd\n\ndef gabung_fitur(pelanggan, transaksi):\n    total = transaksi.groupby("id")["nilai"].sum().rename("total").reset_index()\n    hasil = pelanggan.merge(total, on="id", how="left")\n    hasil["total"] = hasil["total"].fillna(0)\n    return hasil\n',
    test: 'import pandas as pd\np = pd.DataFrame({"id": [1, 2, 3]})\nt = pd.DataFrame({"id": [1, 1, 2], "nilai": [5, 7, 3]})\nassert gabung_fitur(p, t)["total"].tolist() == [12, 3, 0]',
  }),

  'k4-m2-b3': A({
    judul: 'Exploratory Data Analysis untuk Machine Learning',
    tujuan: 'Kamu bisa menjalankan EDA yang relevan untuk ML: sebaran target, tipe fitur, nilai kosong, dan korelasi dengan target.',
    isi: `<h3>Pertanyaan EDA sebelum memodelkan</h3>
<ul><li>Bagaimana sebaran target? Klasifikasi: seimbang atau tidak. Regresi: miring atau ada nilai ekstrem.</li>
<li>Fitur mana numerik, mana kategori? Berapa nilai unik kategori?</li>
<li>Berapa persen nilai kosong per kolom?</li>
<li>Fitur mana yang paling berkorelasi dengan target? Ada fitur yang hampir identik satu sama lain?</li></ul>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
df = load_breast_cancer(as_frame=True).frame
print("ukuran:", df.shape)
print("proporsi target:", df["target"].value_counts(normalize=True).round(3).to_dict())
print("kolom kosong:", int(df.isna().sum().sum()))
kor = df.corr()["target"].drop("target").abs().sort_values(ascending=False)
print(kor.head(5).round(3))</code></pre>`,
    ringkasan: ['EDA untuk ML memeriksa target, tipe fitur, nilai kosong, dan korelasi.', 'Ketidakseimbangan target memengaruhi metrik dan pembagian data.', 'Korelasi dengan target memberi petunjuk awal fitur penting.'],
    tugas: '<p>Tulis fungsi <code>fitur_terkuat(df, target, n)</code> yang mengembalikan list n nama fitur dengan korelasi absolut terbesar terhadap target.</p>',
    starter: 'def fitur_terkuat(df, target, n):\n    return []\n',
    solution: 'def fitur_terkuat(df, target, n):\n    kor = df.corr()[target].drop(target).abs().sort_values(ascending=False)\n    return list(kor.index[:n])\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3, 4], "b": [4, 1, 3, 2], "c": [8, 6, 4, 2], "y": [1, 2, 3, 4]})\nassert set(fitur_terkuat(df, "y", 2)) == {"a", "c"}',
  }),

  'k4-m2-b4': A({
    judul: 'Menangani Nilai Kosong: Menghapus atau Mengisi',
    tujuan: 'Kamu bisa memilih antara menghapus dan mengisi nilai kosong, serta memakai SimpleImputer dengan benar.',
    isi: `<h3>Pilihan</h3>
<table><thead><tr><th>Cara</th><th>Kapan</th></tr></thead><tbody>
<tr><td>Hapus baris (<code>dropna</code>)</td><td>sedikit baris kosong dan acak</td></tr>
<tr><td>Hapus kolom</td><td>kolom kosong sebagian besar dan tidak penting</td></tr>
<tr><td>Isi median/mean</td><td>numerik; median lebih tahan pencilan</td></tr>
<tr><td>Isi modus atau "Tidak diketahui"</td><td>kategori</td></tr>
<tr><td>Imputasi model (KNN, iteratif)</td><td>pola kosong berhubungan dengan fitur lain</td></tr></tbody></table>
<p>Aturan penting: statistik pengisi (misalnya median) <b>dihitung dari data latih saja</b>, lalu diterapkan ke data uji. <code>SimpleImputer</code> melakukannya lewat <code>fit</code> di data latih dan <code>transform</code> di keduanya.</p>
<pre class="run"><code>import numpy as np
from sklearn.impute import SimpleImputer
X_latih = np.array([[25, 5.0], [np.nan, 7.0], [40, np.nan], [35, 6.0]])
X_uji = np.array([[np.nan, np.nan]])
imp = SimpleImputer(strategy="median").fit(X_latih)
print("median latih:", imp.statistics_)
print(imp.transform(X_latih))
print(imp.transform(X_uji))</code></pre>`,
    ringkasan: ['Hapus bila kosongnya sedikit, isi bila ingin mempertahankan data.', 'Median untuk numerik, modus atau label khusus untuk kategori.', 'Statistik pengisi dihitung dari data latih saja.'],
    tugas: '<p>Tulis fungsi <code>isi_median(latih, uji)</code> yang memakai <code>SimpleImputer(strategy="median")</code> di-fit pada array latih dan mengembalikan hasil transform array uji sebagai list of list.</p>',
    starter: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef isi_median(latih, uji):\n    return uji\n',
    solution: 'import numpy as np\nfrom sklearn.impute import SimpleImputer\n\ndef isi_median(latih, uji):\n    imp = SimpleImputer(strategy="median").fit(np.array(latih, dtype=float))\n    return imp.transform(np.array(uji, dtype=float)).tolist()\n',
    test: 'import numpy as np\nassert isi_median([[1, 10], [3, 30], [np.nan, 20]], [[np.nan, np.nan]]) == [[2.0, 20.0]]',
  }),

  'k4-m2-b5': A({
    judul: 'Membersihkan Data: Duplikat, Tipe, dan Nilai Tidak Konsisten',
    tujuan: 'Kamu bisa membersihkan duplikat, memperbaiki tipe data, dan menyeragamkan nilai kategori sebelum pemodelan.',
    isi: `<h3>Masalah umum</h3>
<ul><li><b>Duplikat</b> membuat model melihat contoh yang sama berkali-kali dan bisa bocor ke data uji.</li>
<li><b>Tipe salah</b>: angka tersimpan sebagai teks ("1.250"), tanggal sebagai teks.</li>
<li><b>Kategori tidak seragam</b>: "Jakarta", "jakarta ", "DKI Jakarta".</li>
<li><b>Nilai mustahil</b>: umur 230, harga negatif.</li></ul>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "kota": ["Jakarta", "jakarta ", "Bandung", "DKI Jakarta", "Bandung"],
    "pendapatan": ["5.000.000", "5.000.000", "7.500.000", "6.200.000", "7.500.000"],
    "umur": [30, 30, 230, 41, 28],
})
d = df.copy()
d["kota"] = d["kota"].str.strip().str.title().replace({"Dki Jakarta": "Jakarta"})
d["pendapatan"] = d["pendapatan"].str.replace(".", "", regex=False).astype(int)
d = d[d["umur"].between(17, 100)].drop_duplicates()
print(d)
print(d.dtypes)</code></pre>`,
    ringkasan: ['Hapus duplikat agar tidak bocor ke data uji.', 'Perbaiki tipe data angka dan tanggal yang tersimpan sebagai teks.', 'Seragamkan kategori dan buang nilai mustahil.'],
    tugas: '<p>Tulis fungsi <code>bersihkan(df)</code> untuk kolom <code>kota</code> (strip dan title) dan <code>pendapatan</code> (teks dengan titik ribuan menjadi int), lalu hapus duplikat dan reset index.</p>',
    starter: 'import pandas as pd\n\ndef bersihkan(df):\n    return df\n',
    solution: 'import pandas as pd\n\ndef bersihkan(df):\n    d = df.copy()\n    d["kota"] = d["kota"].str.strip().str.title()\n    d["pendapatan"] = d["pendapatan"].str.replace(".", "", regex=False).astype(int)\n    return d.drop_duplicates().reset_index(drop=True)\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["jakarta ", "Jakarta"], "pendapatan": ["5.000.000", "5.000.000"]})\nh = bersihkan(df)\nassert len(h) == 1 and h.loc[0, "kota"] == "Jakarta" and h.loc[0, "pendapatan"] == 5000000',
  }),

  'k4-m2-b6': A({
    judul: 'Mendeteksi dan Menangani Outlier dengan Aturan IQR',
    tujuan: 'Kamu bisa mendeteksi outlier dengan IQR dan memilih penanganan yang tepat: biarkan, potong, atau hapus.',
    isi: `<h3>Aturan IQR</h3>
<p>IQR = Q3 - Q1. Nilai di bawah <code>Q1 - 1.5 × IQR</code> atau di atas <code>Q3 + 1.5 × IQR</code> dianggap outlier.</p>
<h3>Penanganan</h3>
<ul><li><b>Periksa dulu</b>: salah input (umur 230) atau nilai sah yang jarang (pelanggan kaya)?</li>
<li>Salah input: perbaiki atau hapus.</li>
<li>Nilai sah: biarkan, <b>potong</b> (clip/winsorize) ke batas, atau transformasi log.</li>
<li>Model berbasis pohon relatif tahan outlier; regresi linear dan KNN tidak.</li></ul>
<pre class="run"><code>import numpy as np
gaji = np.array([5, 6, 6, 7, 7, 8, 9, 10, 45])
q1, q3 = np.percentile(gaji, [25, 75])
iqr = q3 - q1
bawah, atas = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print("batas:", bawah, atas, "outlier:", gaji[(gaji < bawah) | (gaji > atas)])
print("dipotong:", np.clip(gaji, bawah, atas))</code></pre>`,
    ringkasan: ['Outlier IQR: di luar Q1 - 1.5 IQR atau Q3 + 1.5 IQR.', 'Bedakan salah input dan nilai sah yang jarang.', 'Penanganan: perbaiki, hapus, potong, atau transformasi log.'],
    tugas: '<p>Tulis fungsi <code>outlier_iqr(data)</code> yang mengembalikan list nilai outlier menurut aturan IQR memakai <code>np.percentile</code>.</p>',
    starter: 'import numpy as np\n\ndef outlier_iqr(data):\n    return []\n',
    solution: 'import numpy as np\n\ndef outlier_iqr(data):\n    a = np.array(data)\n    q1, q3 = np.percentile(a, [25, 75])\n    iqr = q3 - q1\n    return [x for x in data if x < q1 - 1.5 * iqr or x > q3 + 1.5 * iqr]\n',
    test: 'assert outlier_iqr([5, 6, 6, 7, 7, 8, 9, 10, 45]) == [45]\nassert outlier_iqr([1, 2, 3, 4]) == []',
  }),

  'k4-m2-b7': A({
    judul: 'Mengubah Kategori Menjadi Angka: One-Hot dan Ordinal Encoding',
    tujuan: 'Kamu bisa memilih one-hot atau ordinal encoding sesuai jenis kategori dan memakainya dengan scikit-learn.',
    isi: `<h3>Model butuh angka</h3>
<table><thead><tr><th>Encoding</th><th>Untuk</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>One-hot</b></td><td>kategori tanpa urutan (nominal)</td><td>kota → kolom kota_Bandung, kota_Jakarta, ...</td></tr>
<tr><td><b>Ordinal</b></td><td>kategori berurutan</td><td>pendidikan SMA &lt; S1 &lt; S2 → 0, 1, 2</td></tr></tbody></table>
<p>Memberi angka 0, 1, 2 pada kota adalah kesalahan: model mengira Surabaya "lebih besar" dari Bandung. Gunakan <code>OneHotEncoder(handle_unknown="ignore")</code> agar kategori baru di data uji tidak membuat error.</p>
<pre class="run"><code>import pandas as pd
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder
df = pd.DataFrame({"kota": ["Bandung", "Jakarta", "Surabaya"], "pendidikan": ["SMA", "S2", "S1"]})
oh = OneHotEncoder(handle_unknown="ignore", sparse_output=False).fit(df[["kota"]])
print(oh.get_feature_names_out(), oh.transform(pd.DataFrame({"kota": ["Jakarta", "Medan"]})))
ordi = OrdinalEncoder(categories=[["SMA", "S1", "S2"]]).fit(df[["pendidikan"]])
print(ordi.transform(df[["pendidikan"]]).ravel())
print(pd.get_dummies(df["kota"], prefix="kota").astype(int))</code></pre>`,
    ringkasan: ['One-hot untuk kategori tanpa urutan, ordinal untuk kategori berurutan.', 'Jangan memberi angka berurutan pada kategori nominal.', 'handle_unknown="ignore" mengamankan kategori baru di data uji.'],
    tugas: '<p>Tulis fungsi <code>kode_pendidikan(nilai)</code> yang memakai <code>OrdinalEncoder</code> dengan urutan <code>["SMA", "D3", "S1", "S2"]</code> dan mengembalikan list kode int untuk list <code>nilai</code>.</p>',
    starter: 'from sklearn.preprocessing import OrdinalEncoder\n\ndef kode_pendidikan(nilai):\n    return []\n',
    solution: 'from sklearn.preprocessing import OrdinalEncoder\n\ndef kode_pendidikan(nilai):\n    enc = OrdinalEncoder(categories=[["SMA", "D3", "S1", "S2"]])\n    return [int(v) for v in enc.fit_transform([[x] for x in nilai]).ravel()]\n',
    test: 'assert kode_pendidikan(["S1", "SMA", "S2", "D3"]) == [2, 0, 3, 1]',
  }),

  'k4-m2-b8': A({
    judul: 'Menyamakan Skala Fitur: StandardScaler dan MinMaxScaler',
    tujuan: 'Kamu memahami kapan scaling dibutuhkan dan bisa memakai StandardScaler serta MinMaxScaler tanpa kebocoran data.',
    isi: `<h3>Kenapa skala penting</h3>
<p>Fitur pendapatan (jutaan) dan umur (puluhan) berbeda skala. Model berbasis jarak (KNN, K-Means, SVM) dan berbasis gradien (regresi logistik, jaringan saraf) akan didominasi fitur berskala besar. Model pohon tidak terpengaruh.</p>
<table><thead><tr><th>Scaler</th><th>Rumus</th><th>Hasil</th></tr></thead><tbody>
<tr><td>StandardScaler</td><td>(x - mean) / std</td><td>rata-rata 0, std 1</td></tr>
<tr><td>MinMaxScaler</td><td>(x - min) / (max - min)</td><td>rentang 0 sampai 1</td></tr>
<tr><td>RobustScaler</td><td>(x - median) / IQR</td><td>tahan outlier</td></tr></tbody></table>
<p>Fit scaler <b>hanya di data latih</b>, lalu transform data latih dan uji.</p>
<pre class="run"><code>from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
X, y = load_wine(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)
tanpa = KNeighborsClassifier().fit(X_l, y_l).score(X_u, y_u)
sc = StandardScaler().fit(X_l)
dengan = KNeighborsClassifier().fit(sc.transform(X_l), y_l).score(sc.transform(X_u), y_u)
print("KNN tanpa scaling:", round(tanpa, 3), "| dengan scaling:", round(dengan, 3))</code></pre>`,
    ringkasan: ['Scaling penting untuk model berbasis jarak dan gradien, tidak untuk pohon.', 'StandardScaler, MinMaxScaler, dan RobustScaler punya kegunaan berbeda.', 'Fit scaler di data latih saja untuk mencegah kebocoran.'],
    tugas: '<p>Tulis fungsi <code>minmax(latih, uji)</code> yang memakai <code>MinMaxScaler</code> di-fit pada latih (list of list) dan mengembalikan hasil transform uji sebagai list of list dibulatkan 2 desimal.</p>',
    starter: 'from sklearn.preprocessing import MinMaxScaler\n\ndef minmax(latih, uji):\n    return uji\n',
    solution: 'from sklearn.preprocessing import MinMaxScaler\n\ndef minmax(latih, uji):\n    sc = MinMaxScaler().fit(latih)\n    return [[round(float(v), 2) for v in baris] for baris in sc.transform(uji)]\n',
    test: 'assert minmax([[0, 10], [10, 30]], [[5, 20], [20, 10]]) == [[0.5, 0.5], [2.0, 0.0]]',
  }),

  'k4-m2-b9': A({
    judul: 'Seleksi Fitur Dasar: Varians, Korelasi, dan SelectKBest',
    tujuan: 'Kamu bisa membuang fitur yang tidak informatif atau berlebihan dan memilih fitur terbaik secara statistik.',
    isi: `<h3>Kenapa memilih fitur</h3>
<p>Fitur yang tidak relevan menambah derau, memperlambat pelatihan, dan meningkatkan risiko overfitting. Cara dasar:</p>
<ul><li><b>Varians rendah</b>: kolom yang nilainya hampir selalu sama (<code>VarianceThreshold</code>).</li>
<li><b>Korelasi tinggi antar fitur</b>: dua fitur hampir identik; simpan salah satu.</li>
<li><b>Uji statistik terhadap target</b>: <code>SelectKBest(f_classif, k)</code> untuk klasifikasi, <code>f_regression</code> untuk regresi.</li>
<li><b>Berbasis model</b>: importance dari pohon atau koefisien regresi (Modul 3 dan 6).</li></ul>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.feature_selection import SelectKBest, f_classif, VarianceThreshold
data = load_breast_cancer(as_frame=True)
X, y = data.data, data.target
vt = VarianceThreshold(threshold=0.01).fit(X)
print("fitur bervarians rendah dibuang:", X.shape[1] - vt.get_support().sum())
skb = SelectKBest(f_classif, k=5).fit(X, y)
print(list(X.columns[skb.get_support()]))</code></pre>`,
    ringkasan: ['Fitur tidak relevan menambah derau dan risiko overfitting.', 'Buang fitur bervarians rendah dan fitur yang berkorelasi sangat tinggi.', 'SelectKBest memilih k fitur terbaik dengan uji statistik.'],
    tugas: '<p>Tulis fungsi <code>pilih_fitur(X, y, k)</code> yang memakai <code>SelectKBest(f_classif, k=k)</code> pada DataFrame X dan mengembalikan list nama kolom terpilih.</p>',
    starter: 'from sklearn.feature_selection import SelectKBest, f_classif\n\ndef pilih_fitur(X, y, k):\n    return list(X.columns[:k])\n',
    solution: 'from sklearn.feature_selection import SelectKBest, f_classif\n\ndef pilih_fitur(X, y, k):\n    s = SelectKBest(f_classif, k=k).fit(X, y)\n    return list(X.columns[s.get_support()])\n',
    test: 'import pandas as pd\nX = pd.DataFrame({"acak": [5, 1, 4, 2, 3, 3], "kuat": [1, 1, 2, 8, 9, 9]})\ny = [0, 0, 0, 1, 1, 1]\nassert pilih_fitur(X, y, 1) == ["kuat"]',
  }),

  'k4-m2-b10': A({
    judul: 'Membagi Data: Latih, Validasi, dan Uji',
    tujuan: 'Kamu bisa membagi data menjadi latih, validasi, dan uji dengan stratifikasi serta memahami fungsi tiap bagian.',
    isi: `<h3>Tiga bagian</h3>
<table><thead><tr><th>Bagian</th><th>Dipakai untuk</th><th>Porsi umum</th></tr></thead><tbody>
<tr><td>Latih</td><td>melatih parameter model</td><td>60-70%</td></tr>
<tr><td>Validasi</td><td>memilih model dan hyperparameter</td><td>15-20%</td></tr>
<tr><td>Uji</td><td>penilaian akhir, dipakai sekali di akhir</td><td>15-20%</td></tr></tbody></table>
<p>Bila data uji dipakai berulang untuk memilih model, skornya ikut "tercemar" dan terlalu optimis. Untuk data deret waktu, bagi berdasarkan waktu (latih masa lalu, uji masa depan), bukan acak.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
X, y = load_breast_cancer(return_X_y=True)
X_sisa, X_uji, y_sisa, y_uji = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
X_lat, X_val, y_lat, y_val = train_test_split(X_sisa, y_sisa, test_size=0.25, random_state=42, stratify=y_sisa)
for nama, yy in [("latih", y_lat), ("validasi", y_val), ("uji", y_uji)]:
    print(f"{nama:8} {len(yy):4} baris, proporsi kelas 1 = {yy.mean():.3f}")</code></pre>`,
    ringkasan: ['Data latih untuk belajar, validasi untuk memilih, uji untuk penilaian akhir.', 'Data uji dipakai sekali di akhir agar skornya jujur.', 'Data deret waktu dibagi berdasarkan waktu, bukan acak.'],
    tugas: '<p>Tulis fungsi <code>bagi_tiga(X, y)</code> yang membagi data menjadi 60% latih, 20% validasi, 20% uji (dua kali train_test_split, random_state=0, stratify) dan mengembalikan tuple jumlah baris <code>(latih, validasi, uji)</code>.</p>',
    starter: 'from sklearn.model_selection import train_test_split\n\ndef bagi_tiga(X, y):\n    return (0, 0, 0)\n',
    solution: 'from sklearn.model_selection import train_test_split\n\ndef bagi_tiga(X, y):\n    X_s, X_u, y_s, y_u = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)\n    X_l, X_v, y_l, y_v = train_test_split(X_s, y_s, test_size=0.25, random_state=0, stratify=y_s)\n    return (len(X_l), len(X_v), len(X_u))\n',
    test: 'X = [[i] for i in range(100)]\ny = [i % 2 for i in range(100)]\nassert bagi_tiga(X, y) == (60, 20, 20)',
  }),

  'k4-m2-b11': A({
    judul: 'Validasi Silang (K-Fold Cross-Validation)',
    tujuan: 'Kamu bisa memakai k-fold cross-validation untuk menilai model lebih andal dibanding satu kali pembagian.',
    isi: `<h3>Kenapa satu pembagian tidak cukup</h3>
<p>Skor dari satu pembagian latih-uji bergantung pada keberuntungan baris mana yang masuk uji. <b>K-fold</b> membagi data menjadi k bagian; model dilatih k kali, setiap kali satu bagian menjadi validasi. Hasilnya k skor: rata-rata memperkirakan kinerja, simpangan baku menunjukkan kestabilan.</p>
<ul><li><code>cross_val_score(model, X, y, cv=5)</code>.</li>
<li>Untuk klasifikasi, cv bilangan bulat otomatis memakai <code>StratifiedKFold</code>.</li>
<li>Deret waktu memakai <code>TimeSeriesSplit</code>.</li></ul>
<pre class="run"><code>from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.tree import DecisionTreeClassifier
X, y = load_wine(return_X_y=True)
m = DecisionTreeClassifier(random_state=0)
satu_kali = [round(m.fit(*p[::2]).score(*p[1::2]), 3) for p in [train_test_split(X, y, test_size=0.3, random_state=s)[0:4] for s in range(3)]]
print("satu pembagian, beda seed:", satu_kali)
skor = cross_val_score(m, X, y, cv=5)
print("5-fold:", skor.round(3), "rata-rata", round(skor.mean(), 3), "std", round(skor.std(), 3))</code></pre>`,
    ringkasan: ['Skor satu pembagian bisa kebetulan tinggi atau rendah.', 'K-fold melatih k kali dan merata-ratakan skornya.', 'Klasifikasi memakai StratifiedKFold, deret waktu memakai TimeSeriesSplit.'],
    tugas: '<p>Tulis fungsi <code>skor_cv(model, X, y, k)</code> yang mengembalikan tuple <code>(rata_rata, std)</code> dari <code>cross_val_score</code> dengan cv=k, dibulatkan 3 desimal.</p>',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef skor_cv(model, X, y, k):\n    return (0.0, 0.0)\n',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef skor_cv(model, X, y, k):\n    s = cross_val_score(model, X, y, cv=k)\n    return (round(float(s.mean()), 3), round(float(s.std()), 3))\n',
    test: 'from sklearn.datasets import load_iris\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = load_iris(return_X_y=True)\nr, s = skor_cv(KNeighborsClassifier(), X, y, 5)\nassert 0.9 < r <= 1 and 0 <= s < 0.1',
  }),

  'k4-m2-b12': A({
    judul: 'Memilih Model: Baseline dan Beberapa Kandidat',
    tujuan: 'Kamu bisa membandingkan beberapa model kandidat secara adil dengan validasi silang dan memilih berdasarkan kebutuhan.',
    isi: `<h3>Tidak ada model terbaik untuk semua masalah</h3>
<p>Teorema "no free lunch": tidak ada satu algoritma yang selalu menang. Praktiknya: buat baseline, coba beberapa keluarga model, bandingkan dengan validasi silang dan metrik yang sama.</p>
<table><thead><tr><th>Pertimbangan</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Kinerja</td><td>skor CV rata-rata dan kestabilannya</td></tr>
<tr><td>Interpretasi</td><td>regresi logistik dan pohon dangkal mudah dijelaskan</td></tr>
<tr><td>Kecepatan</td><td>KNN lambat saat prediksi pada data besar</td></tr>
<tr><td>Ukuran data</td><td>model sederhana untuk data kecil</td></tr></tbody></table>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
X, y = load_breast_cancer(return_X_y=True)
kandidat = {
    "baseline": DummyClassifier(),
    "logistik": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "random forest": RandomForestClassifier(n_estimators=100, random_state=0),
}
for nama, m in kandidat.items():
    s = cross_val_score(m, X, y, cv=5)
    print(f"{nama:14} {s.mean():.3f} ± {s.std():.3f}")</code></pre>`,
    ringkasan: ['Tidak ada model yang selalu terbaik; bandingkan beberapa kandidat.', 'Gunakan validasi silang dan metrik yang sama untuk semua kandidat.', 'Pertimbangkan kinerja, interpretasi, kecepatan, dan ukuran data.'],
    tugas: '<p>Tulis fungsi <code>pilih_kandidat(kandidat, X, y)</code> yang mengembalikan nama model di dictionary dengan rata-rata <code>cross_val_score</code> (cv=3) tertinggi.</p>',
    starter: 'from sklearn.model_selection import cross_val_score\n\ndef pilih_kandidat(kandidat, X, y):\n    return list(kandidat)[0]\n',
    solution: 'from sklearn.model_selection import cross_val_score\n\ndef pilih_kandidat(kandidat, X, y):\n    skor = {n: cross_val_score(m, X, y, cv=3).mean() for n, m in kandidat.items()}\n    return max(skor, key=skor.get)\n',
    test: 'from sklearn.datasets import load_iris\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.tree import DecisionTreeClassifier\nX, y = load_iris(return_X_y=True)\nassert pilih_kandidat({"dummy": DummyClassifier(), "pohon": DecisionTreeClassifier(random_state=0)}, X, y) == "pohon"',
  }),

  'k4-m2-b13': A({
    judul: 'Melatih Model dan Membaca Hasil Pelatihan',
    tujuan: 'Kamu bisa melatih model final, membaca parameter hasil belajar, dan memprediksi probabilitas.',
    isi: `<h3>Setelah model dipilih</h3>
<ol><li>Latih ulang model terpilih pada seluruh data latih (latih + validasi).</li>
<li>Periksa parameter hasil belajar: <code>coef_</code> (regresi), <code>feature_importances_</code> (pohon), <code>classes_</code>.</li>
<li>Gunakan <code>predict_proba</code> bila butuh tingkat keyakinan, misalnya untuk menentukan ambang keputusan.</li></ol>
<pre class="run"><code>import pandas as pd
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
data = load_breast_cancer(as_frame=True)
X_l, X_u, y_l, y_u = train_test_split(data.data, data.target, test_size=0.2, random_state=0, stratify=data.target)
rf = RandomForestClassifier(n_estimators=200, random_state=0).fit(X_l, y_l)
penting = pd.Series(rf.feature_importances_, index=X_l.columns).sort_values(ascending=False)
print(penting.head(5).round(3))
print("kelas:", rf.classes_, "peluang 3 baris uji:", rf.predict_proba(X_u[:3]).round(2).tolist())</code></pre>`,
    ringkasan: ['Latih ulang model terpilih pada seluruh data latih.', 'coef_ dan feature_importances_ menunjukkan apa yang dipelajari model.', 'predict_proba memberi tingkat keyakinan prediksi.'],
    tugas: '<p>Tulis fungsi <code>fitur_terpenting(X, y)</code> yang melatih <code>RandomForestClassifier(n_estimators=100, random_state=0)</code> pada DataFrame X dan mengembalikan nama fitur dengan importance terbesar.</p>',
    starter: 'from sklearn.ensemble import RandomForestClassifier\n\ndef fitur_terpenting(X, y):\n    return X.columns[0]\n',
    solution: 'from sklearn.ensemble import RandomForestClassifier\n\ndef fitur_terpenting(X, y):\n    rf = RandomForestClassifier(n_estimators=100, random_state=0).fit(X, y)\n    return X.columns[rf.feature_importances_.argmax()]\n',
    test: 'import pandas as pd\nX = pd.DataFrame({"acak": [3, 1, 2, 3, 1, 2, 3, 1], "kuat": [0, 0, 0, 0, 1, 1, 1, 1]})\nassert fitur_terpenting(X, [0, 0, 0, 0, 1, 1, 1, 1]) == "kuat"',
  }),

  'k4-m2-b14': A({
    judul: 'Evaluasi Model: Metrik Klasifikasi dan Regresi',
    tujuan: 'Kamu bisa memilih dan menghitung metrik yang sesuai: confusion matrix, precision, recall, F1, MAE, RMSE, dan R².',
    isi: `<h3>Klasifikasi</h3>
<ul><li><b>Confusion matrix</b>: TP, FP, FN, TN.</li>
<li><b>Akurasi</b> = (TP + TN) / semua; menyesatkan pada kelas tidak seimbang.</li>
<li><b>Precision</b> = TP / (TP + FP): seberapa tepat prediksi positif.</li>
<li><b>Recall</b> = TP / (TP + FN): seberapa banyak positif tertangkap.</li>
<li><b>F1</b>: rata-rata harmonik precision dan recall.</li></ul>
<h3>Regresi</h3>
<ul><li><b>MAE</b>: rata-rata selisih absolut, satuan sama dengan target.</li>
<li><b>RMSE</b>: akar rata-rata kuadrat galat, menghukum galat besar.</li>
<li><b>R²</b>: proporsi variasi target yang dijelaskan model (1 = sempurna, 0 = setara menebak rata-rata).</li></ul>
<pre class="run"><code>from sklearn.metrics import confusion_matrix, classification_report, mean_absolute_error, mean_squared_error, r2_score
y_asli = [1, 0, 1, 1, 0, 0, 1, 0]
y_pred = [1, 0, 0, 1, 0, 1, 1, 0]
print(confusion_matrix(y_asli, y_pred))
print(classification_report(y_asli, y_pred, digits=2))
r_asli, r_pred = [300, 450, 520], [320, 430, 560]
print("MAE", mean_absolute_error(r_asli, r_pred), "RMSE", round(mean_squared_error(r_asli, r_pred) ** 0.5, 1), "R2", round(r2_score(r_asli, r_pred), 3))</code></pre>`,
    ringkasan: ['Confusion matrix dasar dari akurasi, precision, recall, dan F1.', 'Pilih metrik sesuai biaya kesalahan; akurasi menyesatkan pada data tidak seimbang.', 'Regresi memakai MAE, RMSE, dan R².'],
    tugas: '<p>Tulis fungsi <code>precision_recall(y_asli, y_pred)</code> tanpa scikit-learn yang mengembalikan tuple <code>(precision, recall)</code> untuk kelas 1, dibulatkan 3 desimal (0 bila pembagi nol).</p>',
    starter: 'def precision_recall(y_asli, y_pred):\n    return (0.0, 0.0)\n',
    solution: 'def precision_recall(y_asli, y_pred):\n    tp = sum(a == 1 and p == 1 for a, p in zip(y_asli, y_pred))\n    fp = sum(a == 0 and p == 1 for a, p in zip(y_asli, y_pred))\n    fn = sum(a == 1 and p == 0 for a, p in zip(y_asli, y_pred))\n    pr = tp / (tp + fp) if tp + fp else 0.0\n    rc = tp / (tp + fn) if tp + fn else 0.0\n    return (round(pr, 3), round(rc, 3))\n',
    test: 'assert precision_recall([1, 0, 1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 0, 1, 1, 0]) == (0.75, 0.75)\nassert precision_recall([1, 1], [0, 0]) == (0.0, 0.0)',
  }),

  'k4-m2-b15': A({
    judul: 'Pipeline dan ColumnTransformer',
    tujuan: 'Kamu bisa menyatukan praproses dan model dalam Pipeline serta memproses kolom numerik dan kategori berbeda dengan ColumnTransformer.',
    isi: `<h3>Kenapa pipeline</h3>
<ul><li>Mencegah kebocoran: imputer dan scaler di-fit hanya pada data latih di setiap fold validasi silang.</li>
<li>Satu objek: <code>fit</code>, <code>predict</code>, dan disimpan sekaligus.</li>
<li>Langkah praproses yang sama otomatis diterapkan pada data baru saat produksi.</li></ul>
<p><code>ColumnTransformer</code> menerapkan praproses berbeda per kelompok kolom: numerik diisi median lalu distandarkan, kategori diisi modus lalu one-hot.</p>
<pre class="run"><code>import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
df = pd.DataFrame({"umur": [25, None, 40, 35, 50, 23], "kota": ["A", "B", "A", None, "B", "A"], "beli": [0, 1, 1, 0, 1, 0]})
praproses = ColumnTransformer([
    ("num", Pipeline([("isi", SimpleImputer(strategy="median")), ("skala", StandardScaler())]), ["umur"]),
    ("kat", Pipeline([("isi", SimpleImputer(strategy="most_frequent")), ("oh", OneHotEncoder(handle_unknown="ignore"))]), ["kota"]),
])
model = Pipeline([("pra", praproses), ("lr", LogisticRegression())])
model.fit(df[["umur", "kota"]], df["beli"])
print(model.predict(pd.DataFrame({"umur": [45, None], "kota": ["B", "C"]})))</code></pre>`,
    ringkasan: ['Pipeline menyatukan praproses dan model serta mencegah kebocoran.', 'ColumnTransformer memproses kelompok kolom secara berbeda.', 'Satu objek pipeline siap dipakai untuk data baru.'],
    tugas: '<p>Tulis fungsi <code>buat_pipeline()</code> yang mengembalikan <code>Pipeline</code> berisi langkah <code>"isi"</code> (SimpleImputer median), <code>"skala"</code> (StandardScaler), dan <code>"model"</code> (LogisticRegression).</p>',
    starter: 'from sklearn.pipeline import Pipeline\n\ndef buat_pipeline():\n    return None\n',
    solution: 'from sklearn.pipeline import Pipeline\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef buat_pipeline():\n    return Pipeline([("isi", SimpleImputer(strategy="median")), ("skala", StandardScaler()), ("model", LogisticRegression())])\n',
    test: 'import numpy as np\np = buat_pipeline()\nassert list(p.named_steps) == ["isi", "skala", "model"]\np.fit([[1], [2], [np.nan], [10], [11], [12]], [0, 0, 0, 1, 1, 1])\nassert list(p.predict([[1.5], [11.5]])) == [0, 1]',
  }),

  'k4-m2-b16': A({
    judul: 'Menyimpan dan Memuat Model dengan joblib',
    tujuan: 'Kamu bisa menyimpan pipeline terlatih ke berkas, memuatnya kembali, dan mencatat versi agar model bisa dipakai ulang.',
    isi: `<h3>Simpan pipeline, bukan hanya model</h3>
<p>Model yang dilatih di notebook harus disimpan agar bisa dipakai aplikasi lain tanpa melatih ulang. Simpan <b>seluruh pipeline</b> (praproses + model) supaya data baru diproses dengan cara yang sama.</p>
<pre><code>import joblib
joblib.dump(pipeline, "model_churn_v1.joblib")
model = joblib.load("model_churn_v1.joblib")</code></pre>
<ul><li>Catat versi scikit-learn; berkas dari versi berbeda bisa gagal dimuat.</li>
<li>Simpan metadata: tanggal latih, data yang dipakai, metrik, daftar fitur.</li>
<li>Jangan memuat berkas joblib/pickle dari sumber tak tepercaya karena bisa menjalankan kode berbahaya.</li></ul>
<pre class="run"><code>import json, joblib, sklearn
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
m = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X, y)
joblib.dump(m, "iris_v1.joblib")
with open("iris_v1.json", "w") as f:
    json.dump({"sklearn": sklearn.__version__, "akurasi_latih": round(m.score(X, y), 3), "fitur": 4}, f)
dimuat = joblib.load("iris_v1.joblib")
print((dimuat.predict(X) == m.predict(X)).all(), open("iris_v1.json").read())</code></pre>`,
    ringkasan: ['Simpan seluruh pipeline dengan joblib agar praproses ikut tersimpan.', 'Catat versi library dan metadata model.', 'Jangan memuat berkas pickle dari sumber tak tepercaya.'],
    tugas: '<p>Tulis fungsi <code>simpan_muat(model, path)</code> yang menyimpan model dengan joblib, memuatnya kembali, dan mengembalikan objek yang dimuat.</p>',
    starter: 'import joblib\n\ndef simpan_muat(model, path):\n    return None\n',
    solution: 'import joblib\n\ndef simpan_muat(model, path):\n    joblib.dump(model, path)\n    return joblib.load(path)\n',
    test: 'import os\nfrom sklearn.linear_model import LinearRegression\nm = LinearRegression().fit([[1], [2]], [2, 4])\nd = simpan_muat(m, "uji.joblib")\nassert os.path.exists("uji.joblib") and round(float(d.predict([[3]])[0]), 6) == 6.0',
  }),

  'k4-m2-b17': A({
    judul: 'Deployment dan Monitoring Model',
    tujuan: 'Kamu mengenal cara menyajikan model (batch dan API) serta memantau kinerja dan pergeseran data setelah dipakai.',
    isi: `<h3>Cara menyajikan model</h3>
<table><thead><tr><th>Cara</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Batch</td><td>skor seluruh pelanggan setiap malam, hasil disimpan ke tabel</td></tr>
<tr><td>Real-time API</td><td>FastAPI menerima data satu transaksi dan mengembalikan skor penipuan</td></tr>
<tr><td>Aplikasi</td><td>dashboard Streamlit untuk tim internal</td></tr></tbody></table>
<h3>Monitoring</h3>
<ul><li><b>Kinerja</b>: bandingkan prediksi dengan hasil nyata saat label tersedia.</li>
<li><b>Data drift</b>: sebaran fitur bergeser dari data latih (misalnya rata-rata umur pelanggan baru berubah).</li>
<li><b>Sistem</b>: latensi, error, jumlah permintaan.</li>
<li>Tetapkan jadwal atau pemicu <b>pelatihan ulang</b>.</li></ul>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(0)
latih = rng.normal(35, 8, 1000)          # umur saat pelatihan
produksi = rng.normal(42, 8, 1000)       # umur pelanggan bulan ini
geser = abs(produksi.mean() - latih.mean()) / latih.std()
print("pergeseran (dalam std):", round(geser, 2), "-> periksa model" if geser > 0.5 else "-> aman")</code></pre>`,
    ringkasan: ['Model disajikan secara batch, lewat API, atau dalam aplikasi.', 'Pantau kinerja, data drift, dan kesehatan sistem.', 'Tetapkan jadwal atau pemicu pelatihan ulang.'],
    tugas: '<p>Tulis fungsi <code>ada_drift(latih, produksi, batas=0.5)</code> yang mengembalikan <code>True</code> bila selisih rata-rata absolut dibagi std latih (populasi) melebihi batas.</p>',
    starter: 'import numpy as np\n\ndef ada_drift(latih, produksi, batas=0.5):\n    return False\n',
    solution: 'import numpy as np\n\ndef ada_drift(latih, produksi, batas=0.5):\n    l, p = np.array(latih, dtype=float), np.array(produksi, dtype=float)\n    return bool(abs(p.mean() - l.mean()) / l.std() > batas)\n',
    test: 'assert ada_drift([1, 2, 3, 4, 5], [5, 6, 7, 8, 9]) is True\nassert ada_drift([1, 2, 3, 4, 5], [1, 2, 3, 4, 6]) is False',
  }),

  'k4-m2-b18': A({
    judul: 'Dokumentasi dan Reproduksibilitas Proyek ML',
    tujuan: 'Kamu bisa mendokumentasikan proyek ML dengan model card dan menjaga hasil bisa direproduksi.',
    isi: `<h3>Reproduksibilitas</h3>
<ul><li><code>random_state</code> di pembagian data dan model.</li><li>Versi library di <code>requirements.txt</code>.</li><li>Versi data (tanggal pengambilan atau hash berkas).</li><li>Kode di Git, bukan hanya notebook yang dijalankan acak.</li></ul>
<h3>Model card</h3>
<p>Dokumen singkat yang menyertai model: tujuan, data latih, fitur, metrik di data uji, batasan, risiko bias, dan pemilik model. Model card membantu pengguna tahu kapan model boleh dan tidak boleh dipakai.</p>
<pre class="run"><code>import hashlib
data_csv = "umur,beli\\n25,0\\n40,1\\n"
model_card = {
    "nama": "Prediksi pembelian v1",
    "tujuan": "memilih pelanggan untuk promo",
    "data": {"baris": 2, "hash": hashlib.md5(data_csv.encode()).hexdigest()[:8]},
    "metrik_uji": {"recall": 0.81, "precision": 0.64},
    "batasan": "dilatih dari pelanggan Jawa; belum diuji untuk luar Jawa",
}
for k, v in model_card.items():
    print(f"{k:12}: {v}")</code></pre>`,
    ringkasan: ['Reproduksibilitas: seed, versi library, versi data, dan Git.', 'Model card menjelaskan tujuan, data, metrik, batasan, dan risiko model.', 'Dokumentasi menentukan kapan model boleh dipakai.'],
    tugas: '<p>Tulis fungsi <code>card_lengkap(card)</code> yang mengembalikan <code>True</code> bila dictionary memuat semua kunci <code>"tujuan"</code>, <code>"data"</code>, <code>"metrik_uji"</code>, dan <code>"batasan"</code> dengan nilai yang tidak kosong.</p>',
    starter: 'def card_lengkap(card):\n    return True\n',
    solution: 'def card_lengkap(card):\n    return all(card.get(k) for k in ["tujuan", "data", "metrik_uji", "batasan"])\n',
    test: 'assert card_lengkap({"tujuan": "a", "data": {"n": 1}, "metrik_uji": {"f1": 0.7}, "batasan": "b"}) is True\nassert card_lengkap({"tujuan": "a", "data": {}, "metrik_uji": {"f1": 1}, "batasan": "b"}) is False',
  }),

  'k4-m2-b19': UJI('Machine Learning Workflow', [
    ['Langkah pertama workflow ML adalah...', ['Memilih algoritma', 'Merumuskan masalah, target, dan metrik', 'Tuning hyperparameter', 'Deployment'], 1, 'Rumusan menentukan data, model, dan metrik yang dibutuhkan.'],
    ['Statistik pengisi nilai kosong (median) sebaiknya dihitung dari...', ['Seluruh data', 'Data latih saja', 'Data uji saja', 'Data produksi'], 1, 'Menghitung dari data uji membocorkan informasi.'],
    ['Encoding yang tepat untuk kolom kota adalah...', ['Ordinal 0, 1, 2', 'One-hot', 'Dibiarkan teks', 'Dibuang'], 1, 'Kota tidak berurutan sehingga memakai one-hot.'],
    ['Model yang TIDAK terpengaruh skala fitur adalah...', ['KNN', 'SVM', 'Decision Tree', 'K-Means'], 2, 'Pohon memisah berdasarkan ambang per fitur, bukan jarak.'],
    ['Nilai di atas Q3 + 1.5 × IQR dianggap...', ['Normal', 'Outlier', 'Median', 'Kosong'], 1, 'Itu aturan IQR untuk outlier.'],
    ['Fungsi data validasi adalah...', ['Penilaian akhir', 'Memilih model dan hyperparameter', 'Melatih parameter', 'Tidak ada'], 1, 'Data uji disimpan untuk penilaian akhir.'],
    ['Keunggulan k-fold cross-validation adalah...', ['Lebih cepat', 'Penilaian lebih andal karena dirata-rata dari k pembagian', 'Tidak butuh data', 'Menambah fitur'], 1, 'Mengurangi pengaruh keberuntungan satu pembagian.'],
    ['Pada data deteksi penipuan yang sangat tidak seimbang, metrik yang menyesatkan adalah...', ['Recall', 'Precision', 'Akurasi', 'F1'], 2, 'Selalu menebak "bukan penipuan" pun akurasinya tinggi.'],
    ['Manfaat utama Pipeline adalah...', ['Menaikkan akurasi otomatis', 'Mencegah kebocoran dan menyatukan langkah', 'Menghapus outlier', 'Membagi data'], 1, 'Praproses di-fit pada data latih setiap fold.'],
    ['Data drift berarti...', ['Model rusak', 'Sebaran data produksi bergeser dari data latih', 'Data hilang', 'Model terlalu sederhana'], 1, 'Drift membuat kinerja model bisa turun sehingga perlu dipantau.'],
  ]),
});
