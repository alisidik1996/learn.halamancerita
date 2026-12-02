// Kelas 4 Belajar Machine Learning untuk Pemula, Modul 0: Persiapan Belajar.
// Urutan: tentang kelas -> prasyarat -> alat & library -> dataset bawaan -> X dan y -> matematika yang dibutuhkan -> cara bereksperimen.
Object.assign(window.MATERI, {
  'k4-m0-b1': A({
    judul: 'Tentang Kelas Machine Learning dan Peta Belajarnya',
    tujuan: 'Kamu tahu isi kelas ini, urutan modulnya, dan proyek yang akan kamu bangun di akhir.',
    isi: `<h3>Isi kelas</h3>
<table><thead><tr><th>Modul</th><th>Isi</th></tr></thead><tbody>
<tr><td>1. Hi, Machine Learning!</td><td>konsep ML, jenis pembelajaran, peran ML di industri, model pertama</td></tr>
<tr><td>2. ML Workflow</td><td>dari masalah, data, praproses, pembagian data, pelatihan, evaluasi, sampai deployment</td></tr>
<tr><td>3. Klasifikasi</td><td>KNN, Logistic Regression, Decision Tree, Random Forest, SVM, Naive Bayes, metrik klasifikasi</td></tr>
<tr><td>4. Regresi</td><td>regresi linear, polinomial, regularisasi, metrik regresi, model berbasis pohon</td></tr>
<tr><td>5. Clustering</td><td>K-Means, memilih k, hierarchical, DBSCAN, PCA</td></tr>
<tr><td>6. Feature Engineering</td><td>missing value, encoding, scaling, transformasi, fitur baru, kebocoran data</td></tr>
<tr><td>7. Overfitting dan Underfitting</td><td>bias-varians, learning curve, validasi silang, regularisasi</td></tr>
<tr><td>8. Hyperparameter Tuning</td><td>GridSearchCV, RandomizedSearchCV, tuning dalam pipeline</td></tr>
<tr><td>9-10. Penutup dan Proyek Akhir</td><td>membangun model ML dari ujung ke ujung</td></tr></tbody></table>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
model = KNeighborsClassifier().fit(X, y)
print("Prediksi bunga baru:", model.predict([[5.1, 3.5, 1.4, 0.2]]))</code></pre>
<p>Empat baris di atas sudah melatih model klasifikasi pertama. Kelas ini menjelaskan apa yang terjadi di balik setiap baris dan bagaimana memastikan modelnya benar-benar bagus.</p>`,
    ringkasan: ['Kelas ini membahas konsep, workflow, klasifikasi, regresi, clustering, feature engineering, overfitting, dan tuning.', 'scikit-learn memakai pola yang sama: buat model, fit, predict.', 'Kelas ditutup dengan proyek membangun model dari ujung ke ujung.'],
    tugas: '<p>Tulis fungsi <code>jumlah_kelas_iris()</code> yang memuat dataset iris dan mengembalikan banyaknya kelas unik pada target.</p>',
    starter: 'from sklearn.datasets import load_iris\n\ndef jumlah_kelas_iris():\n    return 0\n\nprint(jumlah_kelas_iris())\n',
    solution: 'from sklearn.datasets import load_iris\n\ndef jumlah_kelas_iris():\n    X, y = load_iris(return_X_y=True)\n    return len(set(y))\n\nprint(jumlah_kelas_iris())\n',
    test: 'assert jumlah_kelas_iris() == 3',
  }),

  'k4-m0-b2': A({
    judul: 'Prasyarat: Python, NumPy, pandas, dan Statistik Dasar',
    tujuan: 'Kamu bisa memeriksa kesiapanmu dalam Python, NumPy, pandas, dan statistik dasar sebelum belajar ML.',
    isi: `<h3>Yang perlu dikuasai</h3>
<ul><li><b>Python</b>: list, dictionary, fungsi, loop, list comprehension.</li>
<li><b>NumPy</b>: array, operasi vektor, <code>shape</code>, indeks dan boolean mask.</li>
<li><b>pandas</b>: DataFrame, memilih kolom, menyaring, <code>groupby</code>, nilai kosong.</li>
<li><b>Statistik</b>: rata-rata, median, simpangan baku, korelasi, distribusi.</li></ul>
<p>Bila salah satu masih goyah, ulangi Kelas 3 (Python) atau Kelas 5 (Analisis Data). Kamu tidak perlu menguasai kalkulus untuk memakai scikit-learn, tetapi pemahaman intuisi matematika akan dibahas seperlunya.</p>
<pre class="run"><code>import numpy as np
import pandas as pd
df = pd.DataFrame({"luas": [36, 45, 60, 72, 90], "harga": [350, 420, 560, 650, 820]})
print(df.describe().loc[["mean", "std"]])
print("korelasi luas-harga:", round(df["luas"].corr(df["harga"]), 3))
arr = df.to_numpy()
print(arr.shape, arr[arr[:, 0] > 50])</code></pre>`,
    ringkasan: ['Kuasai dasar Python, NumPy, pandas, dan statistik deskriptif.', 'Korelasi dan sebaran membantu memahami data sebelum memodelkan.', 'Matematika lanjutan dibahas seperlunya saat dibutuhkan.'],
    tugas: '<p>Tulis fungsi <code>korelasi(x, y)</code> yang memakai pandas atau NumPy untuk mengembalikan korelasi Pearson dua list, dibulatkan 3 desimal.</p>',
    starter: 'import numpy as np\n\ndef korelasi(x, y):\n    return 0.0\n\nprint(korelasi([36, 45, 60, 72, 90], [350, 420, 560, 650, 820]))\n',
    solution: 'import numpy as np\n\ndef korelasi(x, y):\n    return round(float(np.corrcoef(x, y)[0, 1]), 3)\n\nprint(korelasi([36, 45, 60, 72, 90], [350, 420, 560, 650, 820]))\n',
    test: 'assert korelasi([1, 2, 3], [2, 4, 6]) == 1.0\nassert korelasi([1, 2, 3], [3, 2, 1]) == -1.0\nassert 0.99 < korelasi([36, 45, 60, 72, 90], [350, 420, 560, 650, 820]) <= 1',
  }),

  'k4-m0-b3': A({
    judul: 'Alat dan Library Machine Learning',
    tujuan: 'Kamu mengenal library utama ML di Python, kegunaannya, dan konsep API estimator scikit-learn.',
    isi: `<h3>Ekosistem</h3>
<table><thead><tr><th>Library</th><th>Kegunaan</th></tr></thead><tbody>
<tr><td>NumPy, pandas</td><td>data numerik dan tabel</td></tr>
<tr><td>matplotlib, seaborn</td><td>visualisasi</td></tr>
<tr><td><b>scikit-learn</b></td><td>ML klasik: praproses, model, evaluasi, tuning</td></tr>
<tr><td>XGBoost, LightGBM</td><td>gradient boosting untuk data tabel</td></tr>
<tr><td>TensorFlow/Keras, PyTorch</td><td>deep learning</td></tr>
<tr><td>joblib</td><td>menyimpan model</td></tr></tbody></table>
<h3>API estimator scikit-learn</h3>
<ul><li><b>Estimator</b>: objek yang belajar dari data lewat <code>fit(X, y)</code>.</li>
<li><b>Predictor</b>: punya <code>predict(X)</code> dan sering <code>predict_proba(X)</code>.</li>
<li><b>Transformer</b>: punya <code>transform(X)</code> atau <code>fit_transform</code> (misalnya scaler).</li>
<li>Hyperparameter diatur saat membuat objek: <code>KNeighborsClassifier(n_neighbors=5)</code>; parameter hasil belajar berakhiran garis bawah: <code>coef_</code>, <code>classes_</code>.</li></ul>
<pre class="run"><code>import sklearn
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
X = [[1], [2], [3]]; y = [2, 4, 6]
skala = StandardScaler().fit(X)
print(skala.transform(X).ravel())
m = LinearRegression().fit(X, y)
print(m.coef_, m.intercept_, m.get_params())
print("versi scikit-learn:", sklearn.__version__)</code></pre>`,
    ringkasan: ['scikit-learn adalah library utama ML klasik di Python.', 'Estimator belajar lewat fit, predictor memprediksi, transformer mengubah data.', 'Hyperparameter diatur saat membuat objek; hasil belajar berakhiran garis bawah.'],
    tugas: '<p>Tulis fungsi <code>koefisien(X, y)</code> yang melatih <code>LinearRegression</code> dan mengembalikan tuple <code>(kemiringan, intersep)</code> dibulatkan 2 desimal untuk data satu fitur.</p>',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef koefisien(X, y):\n    return (0.0, 0.0)\n\nprint(koefisien([[1], [2], [3]], [3, 5, 7]))\n',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef koefisien(X, y):\n    m = LinearRegression().fit(X, y)\n    return (round(float(m.coef_[0]), 2), round(float(m.intercept_), 2))\n\nprint(koefisien([[1], [2], [3]], [3, 5, 7]))\n',
    test: 'assert koefisien([[1], [2], [3]], [3, 5, 7]) == (2.0, 1.0)\nassert koefisien([[0], [1]], [5, 5]) == (0.0, 5.0)',
  }),

  'k4-m0-b4': A({
    judul: 'Dataset untuk Berlatih: Bawaan scikit-learn dan Sumber Terbuka',
    tujuan: 'Kamu bisa memuat dataset bawaan scikit-learn, mengenali bentuknya, dan tahu sumber dataset terbuka lain.',
    isi: `<h3>Dataset bawaan</h3>
<table><thead><tr><th>Fungsi</th><th>Masalah</th><th>Ukuran</th></tr></thead><tbody>
<tr><td><code>load_iris</code></td><td>klasifikasi 3 jenis bunga</td><td>150 × 4</td></tr>
<tr><td><code>load_breast_cancer</code></td><td>klasifikasi tumor ganas/jinak</td><td>569 × 30</td></tr>
<tr><td><code>load_wine</code></td><td>klasifikasi 3 jenis anggur</td><td>178 × 13</td></tr>
<tr><td><code>load_diabetes</code></td><td>regresi perkembangan penyakit</td><td>442 × 10</td></tr>
<tr><td><code>make_classification</code>, <code>make_blobs</code></td><td>data sintetis sesuai kebutuhan</td><td>bebas</td></tr></tbody></table>
<p><code>as_frame=True</code> mengembalikan DataFrame pandas lengkap dengan nama kolom. Sumber lain: Kaggle, UCI ML Repository, OpenML (<code>fetch_openml</code>), dan data.go.id.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer, make_blobs
data = load_breast_cancer(as_frame=True)
df = data.frame
print(df.shape)
print(df["target"].value_counts().rename(index=dict(enumerate(data.target_names))))
X, y = make_blobs(n_samples=200, centers=3, random_state=0)
print(X.shape, set(y))</code></pre>`,
    ringkasan: ['scikit-learn punya dataset bawaan untuk klasifikasi dan regresi.', 'as_frame=True memberi DataFrame dengan nama kolom.', 'make_classification dan make_blobs membuat data sintetis.'],
    tugas: '<p>Tulis fungsi <code>info_dataset()</code> yang memuat <code>load_wine</code> dan mengembalikan tuple <code>(jumlah_baris, jumlah_fitur, jumlah_kelas)</code>.</p>',
    starter: 'from sklearn.datasets import load_wine\n\ndef info_dataset():\n    return (0, 0, 0)\n\nprint(info_dataset())\n',
    solution: 'from sklearn.datasets import load_wine\n\ndef info_dataset():\n    X, y = load_wine(return_X_y=True)\n    return (X.shape[0], X.shape[1], len(set(y)))\n\nprint(info_dataset())\n',
    test: 'assert info_dataset() == (178, 13, 3)',
  }),

  'k4-m0-b5': A({
    judul: 'Data untuk Model: Matriks Fitur X dan Target y',
    tujuan: 'Kamu bisa menyiapkan data dari DataFrame menjadi matriks fitur X dan target y dengan bentuk yang benar.',
    isi: `<h3>Bentuk data ML</h3>
<ul><li><b>X</b>: matriks 2 dimensi berukuran (n_sampel, n_fitur). Setiap baris satu contoh, setiap kolom satu fitur.</li>
<li><b>y</b>: vektor 1 dimensi berukuran (n_sampel,) berisi target.</li></ul>
<p>Kesalahan umum: memberi X satu dimensi. Satu fitur pun harus 2D: <code>df[["luas"]]</code> (dua kurung) atau <code>arr.reshape(-1, 1)</code>. Fitur harus berupa angka; kategori diubah dulu (dibahas di Modul 6).</p>
<pre class="run"><code>import numpy as np
import pandas as pd
df = pd.DataFrame({"luas": [36, 45, 60, 72], "kamar": [1, 2, 2, 3], "harga": [350, 420, 560, 650]})
X = df[["luas", "kamar"]]
y = df["harga"]
print(X.shape, y.shape)
print(df["luas"].shape, df[["luas"]].shape)        # 1D vs 2D
arr = np.array([36, 45, 60])
print(arr.reshape(-1, 1).shape)</code></pre>`,
    ringkasan: ['X berbentuk 2D (sampel, fitur), y berbentuk 1D (sampel,).', 'Satu fitur tetap harus 2D: df[["kolom"]] atau reshape(-1, 1).', 'Fitur harus berupa angka sebelum masuk model.'],
    tugas: '<p>Tulis fungsi <code>pisah_xy(df, target)</code> yang mengembalikan tuple <code>(X, y)</code>: X berisi semua kolom selain target (DataFrame), y kolom target (Series).</p>',
    starter: 'import pandas as pd\n\ndef pisah_xy(df, target):\n    return (df, df)\n',
    solution: 'import pandas as pd\n\ndef pisah_xy(df, target):\n    return (df.drop(columns=[target]), df[target])\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2], "b": [3, 4], "y": [0, 1]})\nX, y = pisah_xy(df, "y")\nassert list(X.columns) == ["a", "b"] and y.tolist() == [0, 1] and X.shape == (2, 2)',
  }),

  'k4-m0-b6': A({
    judul: 'Matematika yang Dibutuhkan untuk Machine Learning',
    tujuan: 'Kamu mengenal konsep matematika di balik ML (aljabar linear, statistik, kalkulus) pada tingkat intuisi.',
    isi: `<h3>Tiga bidang</h3>
<table><thead><tr><th>Bidang</th><th>Konsep</th><th>Dipakai di</th></tr></thead><tbody>
<tr><td>Aljabar linear</td><td>vektor, matriks, dot product, jarak</td><td>representasi data, regresi linear, KNN, PCA</td></tr>
<tr><td>Statistik dan peluang</td><td>rata-rata, varians, distribusi, Teorema Bayes</td><td>evaluasi, Naive Bayes, probabilitas prediksi</td></tr>
<tr><td>Kalkulus</td><td>turunan, gradien</td><td>gradient descent untuk melatih model</td></tr></tbody></table>
<p>Contoh: KNN menghitung <b>jarak Euclidean</b> <code>√Σ(aᵢ - bᵢ)²</code> antara dua titik; regresi linear menghitung <b>dot product</b> bobot dan fitur. Matematika ini dibahas lebih dalam di Kelas 6.</p>
<pre class="run"><code>import numpy as np
a = np.array([5.1, 3.5])
b = np.array([6.2, 2.9])
print("jarak:", round(float(np.sqrt(((a - b) ** 2).sum())), 3), round(float(np.linalg.norm(a - b)), 3))
w = np.array([2.0, 0.5]); x = np.array([3, 4])
print("prediksi linear:", w @ x + 1.0)</code></pre>`,
    ringkasan: ['Aljabar linear merepresentasikan data dan model.', 'Statistik dan peluang dipakai untuk evaluasi dan model probabilistik.', 'Kalkulus (gradien) dipakai untuk melatih model.'],
    tugas: '<p>Tulis fungsi <code>jarak_euclid(a, b)</code> yang mengembalikan jarak Euclidean dua list angka, dibulatkan 3 desimal, tanpa library.</p>',
    starter: 'def jarak_euclid(a, b):\n    return 0.0\n\nprint(jarak_euclid([0, 0], [3, 4]))\n',
    solution: 'def jarak_euclid(a, b):\n    return round(sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5, 3)\n\nprint(jarak_euclid([0, 0], [3, 4]))\n',
    test: 'assert jarak_euclid([0, 0], [3, 4]) == 5.0\nassert jarak_euclid([1, 1, 1], [1, 1, 1]) == 0.0\nassert jarak_euclid([5.1, 3.5], [6.2, 2.9]) == 1.253',
  }),

  'k4-m0-b7': A({
    judul: 'Machine Learning sebagai Eksperimen: Baseline dan Reproduksibilitas',
    tujuan: 'Kamu bisa membangun model baseline, membandingkan model secara adil, dan menjaga eksperimen bisa diulang.',
    isi: `<h3>Cara kerja praktisi</h3>
<ol><li>Mulai dari <b>baseline</b>: tebakan paling sederhana (kelas terbanyak untuk klasifikasi, rata-rata untuk regresi). Model yang tidak mengalahkan baseline tidak berguna.</li>
<li>Ubah satu hal setiap kali (fitur, model, atau hyperparameter) dan catat hasilnya.</li>
<li>Bandingkan dengan data uji yang sama dan metrik yang sama.</li>
<li>Tetapkan <code>random_state</code> pada pembagian data dan model agar hasil bisa diulang.</li></ol>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.dummy import DummyClassifier
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
catatan = {}
for nama, m in [("baseline", DummyClassifier(strategy="most_frequent")), ("pohon", DecisionTreeClassifier(max_depth=4, random_state=42))]:
    catatan[nama] = round(m.fit(X_l, y_l).score(X_u, y_u), 3)
print(catatan)</code></pre>`,
    ringkasan: ['Selalu bandingkan model dengan baseline sederhana.', 'Ubah satu hal setiap kali dan catat hasilnya.', 'random_state membuat eksperimen bisa diulang.'],
    tugas: '<p>Tulis fungsi <code>akurasi_baseline(y)</code> yang mengembalikan akurasi bila selalu menebak kelas terbanyak, dibulatkan 3 desimal.</p>',
    starter: 'def akurasi_baseline(y):\n    return 0.0\n\nprint(akurasi_baseline([0, 1, 1, 1]))\n',
    solution: 'from collections import Counter\n\ndef akurasi_baseline(y):\n    return round(Counter(y).most_common(1)[0][1] / len(y), 3)\n\nprint(akurasi_baseline([0, 1, 1, 1]))\n',
    test: 'assert akurasi_baseline([0, 1, 1, 1]) == 0.75\nassert akurasi_baseline(["a", "b", "c"]) == 0.333',
  }),
});
