// Kelas 4 Machine Learning, Modul 8: Optimasi Model dengan Hyperparameter Tuning.
// Urutan: konsep -> grid manual -> GridSearchCV -> RandomizedSearchCV -> cv_results_ -> ruang pencarian -> hyperparameter pohon/forest
//         -> hyperparameter SVM & logistik -> tuning dalam pipeline & data uji final -> scoring & refit -> ujian.
Object.assign(window.MATERI, {
  'k4-m8-b1': A({
    judul: 'Hyperparameter Tuning: Konsep dan Alurnya',
    tujuan: 'Kamu memahami perbedaan parameter dan hyperparameter serta alur tuning yang tidak membocorkan data uji.',
    isi: `<h3>Dua jenis pengaturan</h3>
<ul><li><b>Parameter</b>: dipelajari dari data saat <code>fit</code> (koefisien regresi, ambang pohon).</li>
<li><b>Hyperparameter</b>: ditentukan sebelum pelatihan dan mengatur cara model belajar (<code>max_depth</code>, <code>C</code>, <code>n_neighbors</code>).</li></ul>
<h3>Alur tuning</h3>
<ol><li>Sisihkan data uji.</li><li>Tentukan ruang pencarian hyperparameter.</li><li>Untuk setiap kombinasi, hitung skor validasi silang di data latih.</li><li>Pilih kombinasi terbaik, latih ulang di seluruh data latih.</li><li>Nilai <b>sekali</b> di data uji.</li></ol>
<pre class="run"><code>from sklearn.tree import DecisionTreeClassifier
from sklearn.datasets import load_iris
m = DecisionTreeClassifier(max_depth=3, min_samples_leaf=2, random_state=0)
print("hyperparameter:", {k: v for k, v in m.get_params().items() if k in ("max_depth", "min_samples_leaf")})
X, y = load_iris(return_X_y=True)
m.fit(X, y)
print("parameter hasil belajar (ambang simpul akar):", round(m.tree_.threshold[0], 2))</code></pre>`,
    ringkasan: ['Parameter dipelajari, hyperparameter ditentukan sebelum pelatihan.', 'Tuning memakai validasi silang di data latih.', 'Data uji dipakai sekali setelah hyperparameter dipilih.'],
    tugas: '<p>Tulis fungsi <code>banyak_kombinasi(ruang)</code> yang menerima dictionary <code>{nama: [nilai...]}</code> dan mengembalikan jumlah kombinasi grid search.</p>',
    starter: 'def banyak_kombinasi(ruang):\n    return len(ruang)\n',
    solution: 'import math\n\ndef banyak_kombinasi(ruang):\n    return math.prod(len(v) for v in ruang.values())\n',
    test: 'assert banyak_kombinasi({"max_depth": [2, 4, 6], "min_samples_leaf": [1, 5]}) == 6\nassert banyak_kombinasi({"C": [0.1, 1, 10, 100]}) == 4',
  }),

  'k4-m8-b2': A({
    judul: 'Grid Search Manual dengan Loop dan Validasi Silang',
    tujuan: 'Kamu bisa menjalankan grid search sendiri dengan itertools.product dan cross_val_score untuk memahami cara kerjanya.',
    isi: `<h3>Mencoba semua kombinasi</h3>
<p>Grid search mencoba setiap kombinasi dari daftar nilai hyperparameter. Menulisnya manual membantu memahami apa yang dilakukan GridSearchCV.</p>
<pre class="run"><code>import itertools
from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
X, y = load_wine(return_X_y=True)
ruang = {"n_neighbors": [1, 5, 15], "weights": ["uniform", "distance"]}
hasil = []
for k, w in itertools.product(ruang["n_neighbors"], ruang["weights"]):
    m = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k, weights=w))
    hasil.append((cross_val_score(m, X, y, cv=5).mean(), k, w))
for s, k, w in sorted(hasil, reverse=True):
    print(f"k={k:2} weights={w:8} CV={s:.3f}")</code></pre>
<p>Jumlah pelatihan = kombinasi × fold. Enam kombinasi dengan 5-fold berarti 30 kali melatih model.</p>`,
    ringkasan: ['Grid search mencoba semua kombinasi nilai hyperparameter.', 'Setiap kombinasi dinilai dengan validasi silang.', 'Biaya = jumlah kombinasi × jumlah fold.'],
    tugas: '<p>Tulis fungsi <code>grid_manual(X, y, daftar_k)</code> yang mengembalikan k terbaik untuk KNeighborsClassifier berdasarkan rata-rata cross_val_score (cv=5). Bila seri, pilih k terkecil.</p>',
    starter: 'def grid_manual(X, y, daftar_k):\n    return daftar_k[0]\n',
    solution: 'from sklearn.model_selection import cross_val_score\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef grid_manual(X, y, daftar_k):\n    skor = {k: cross_val_score(KNeighborsClassifier(n_neighbors=k), X, y, cv=5).mean() for k in daftar_k}\n    return max(sorted(skor), key=lambda k: skor[k])\n',
    test: 'from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=300, n_features=5, flip_y=0.15, random_state=1)\nassert grid_manual(X, y, [1, 15]) == 15',
  }),

  'k4-m8-b3': A({
    judul: 'GridSearchCV',
    tujuan: 'Kamu bisa memakai GridSearchCV untuk mencari hyperparameter terbaik dan memakai model terbaiknya.',
    isi: `<h3>Otomatisasi grid search</h3>
<pre><code>GridSearchCV(estimator, param_grid, cv=5, scoring="accuracy", n_jobs=-1)</code></pre>
<ul><li><code>best_params_</code>: kombinasi terbaik.</li><li><code>best_score_</code>: skor CV terbaik.</li>
<li><code>best_estimator_</code>: model yang sudah dilatih ulang di seluruh data latih dengan kombinasi terbaik (karena <code>refit=True</code>).</li>
<li>Objek GridSearchCV bisa langsung <code>predict</code> dan <code>score</code>.</li></ul>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
gs = GridSearchCV(DecisionTreeClassifier(random_state=0), {"max_depth": [2, 3, 4, 6, None], "min_samples_leaf": [1, 5, 10]}, cv=5)
gs.fit(X_l, y_l)
print(gs.best_params_, round(gs.best_score_, 3))
print("skor uji:", round(gs.score(X_u, y_u), 3))</code></pre>`,
    ringkasan: ['GridSearchCV mencoba semua kombinasi dengan validasi silang.', 'best_params_, best_score_, dan best_estimator_ menyimpan hasilnya.', 'Dengan refit=True, model terbaik siap dipakai untuk prediksi.'],
    tugas: '<p>Tulis fungsi <code>cari_kedalaman(X, y, nilai)</code> yang memakai GridSearchCV (cv=5) pada DecisionTreeClassifier(random_state=0) dengan <code>max_depth</code> dari list nilai dan mengembalikan max_depth terbaik.</p>',
    starter: 'def cari_kedalaman(X, y, nilai):\n    return nilai[0]\n',
    solution: 'from sklearn.model_selection import GridSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef cari_kedalaman(X, y, nilai):\n    gs = GridSearchCV(DecisionTreeClassifier(random_state=0), {"max_depth": nilai}, cv=5).fit(X, y)\n    return gs.best_params_["max_depth"]\n',
    test: 'from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\nassert cari_kedalaman(X, y, [1, 3]) == 3',
  }),

  'k4-m8-b4': A({
    judul: 'RandomizedSearchCV: Pencarian Acak yang Efisien',
    tujuan: 'Kamu bisa memakai RandomizedSearchCV dengan distribusi nilai dan memahami kapan lebih efisien daripada grid.',
    isi: `<h3>Kenapa acak</h3>
<p>Grid search membengkak cepat: 5 hyperparameter × 5 nilai = 3125 kombinasi. RandomizedSearchCV mengambil <code>n_iter</code> kombinasi acak dari daftar atau <b>distribusi</b>. Karena biasanya hanya beberapa hyperparameter yang benar-benar penting, pencarian acak sering menemukan hasil hampir sama baik dengan biaya jauh lebih kecil.</p>
<ul><li>Distribusi dari <code>scipy.stats</code>: <code>randint(2, 20)</code>, <code>uniform(0, 1)</code>, <code>loguniform(1e-3, 1e2)</code>.</li>
<li>Tetapkan <code>random_state</code> agar bisa diulang.</li></ul>
<pre class="run"><code>from scipy.stats import randint
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import RandomizedSearchCV
from sklearn.ensemble import RandomForestClassifier
X, y = load_breast_cancer(return_X_y=True)
ruang = {"n_estimators": randint(30, 120), "max_depth": randint(2, 12), "min_samples_leaf": randint(1, 10), "max_features": ["sqrt", "log2"]}
rs = RandomizedSearchCV(RandomForestClassifier(random_state=0), ruang, n_iter=6, cv=3, random_state=0)
rs.fit(X, y)
print(rs.best_params_, round(rs.best_score_, 3))</code></pre>`,
    ringkasan: ['RandomizedSearchCV mencoba n_iter kombinasi acak.', 'Distribusi scipy.stats memungkinkan nilai kontinu.', 'Lebih efisien dari grid bila ruang pencarian besar.'],
    tugas: '<p>Tulis fungsi <code>hemat_waktu(ruang, n_iter)</code> yang mengembalikan persentase pelatihan yang dihemat RandomizedSearchCV dibanding grid search penuh, dibulatkan 1 desimal (ruang berupa dictionary list nilai).</p>',
    starter: 'def hemat_waktu(ruang, n_iter):\n    return 0.0\n',
    solution: 'import math\n\ndef hemat_waktu(ruang, n_iter):\n    total = math.prod(len(v) for v in ruang.values())\n    return round(100 * (1 - min(n_iter, total) / total), 1)\n',
    test: 'assert hemat_waktu({"a": [1, 2, 3, 4, 5], "b": [1, 2, 3, 4], "c": [1, 2, 3, 4, 5]}, 20) == 80.0\nassert hemat_waktu({"a": [1, 2]}, 10) == 0.0',
  }),

  'k4-m8-b5': A({
    judul: 'Membaca cv_results_ untuk Memahami Hasil Tuning',
    tujuan: 'Kamu bisa menganalisis cv_results_ untuk melihat skor setiap kombinasi, kestabilan, dan waktu pelatihan.',
    isi: `<h3>Lebih dari best_params_</h3>
<p><code>cv_results_</code> berisi semua kombinasi yang dicoba: <code>params</code>, <code>mean_test_score</code>, <code>std_test_score</code>, <code>rank_test_score</code>, <code>mean_fit_time</code>, dan skor per fold. Mengubahnya ke DataFrame membantu melihat:</p>
<ul><li>Apakah beberapa kombinasi teratas nyaris sama? Pilih yang lebih sederhana atau lebih cepat.</li>
<li>Apakah nilai terbaik ada di <b>ujung</b> ruang pencarian? Bila ya, perluas ruangnya.</li>
<li>Hyperparameter mana yang paling berpengaruh.</li></ul>
<pre class="run"><code>import pandas as pd
from sklearn.datasets import load_wine
from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
X, y = load_wine(return_X_y=True)
gs = GridSearchCV(make_pipeline(StandardScaler(), SVC()), {"svc__C": [0.01, 0.1, 1, 10], "svc__gamma": ["scale", 0.01, 1]}, cv=5).fit(X, y)
df = pd.DataFrame(gs.cv_results_)[["param_svc__C", "param_svc__gamma", "mean_test_score", "std_test_score", "rank_test_score"]]
print(df.sort_values("rank_test_score").head(5).round(3))</code></pre>`,
    ringkasan: ['cv_results_ menyimpan skor, sebaran, peringkat, dan waktu tiap kombinasi.', 'Bila beberapa kombinasi setara, pilih yang lebih sederhana atau cepat.', 'Nilai terbaik di ujung ruang menandakan ruang perlu diperluas.'],
    tugas: '<p>Tulis fungsi <code>di_ujung(nilai_terbaik, daftar_nilai)</code> yang mengembalikan <code>True</code> bila nilai terbaik adalah nilai terkecil atau terbesar di daftar (urutan numerik).</p>',
    starter: 'def di_ujung(nilai_terbaik, daftar_nilai):\n    return False\n',
    solution: 'def di_ujung(nilai_terbaik, daftar_nilai):\n    return nilai_terbaik in (min(daftar_nilai), max(daftar_nilai))\n',
    test: 'assert di_ujung(10, [0.1, 1, 10]) is True and di_ujung(1, [0.1, 1, 10]) is False and di_ujung(0.1, [1, 0.1, 10]) is True',
  }),

  'k4-m8-b6': A({
    judul: 'Merancang Ruang Pencarian Hyperparameter',
    tujuan: 'Kamu bisa menentukan rentang dan skala nilai hyperparameter (linear atau logaritmik) dengan strategi kasar ke halus.',
    isi: `<h3>Prinsip</h3>
<ul><li><b>Skala log</b> untuk hyperparameter yang efeknya berlipat: C, alpha, learning rate, gamma. Contoh <code>np.logspace(-3, 3, 7)</code> = 0.001 sampai 1000.</li>
<li><b>Skala linear/bilangan bulat</b> untuk kedalaman, jumlah tetangga, jumlah pohon.</li>
<li><b>Kasar ke halus</b>: mulai dari rentang lebar dengan sedikit titik, lalu persempit di sekitar nilai terbaik.</li>
<li>Prioritaskan hyperparameter yang paling berpengaruh; biarkan sisanya bawaan.</li></ul>
<pre class="run"><code>import numpy as np
print("log:", np.logspace(-3, 3, 7))
terbaik = 10.0
halus = np.logspace(np.log10(terbaik) - 1, np.log10(terbaik) + 1, 5)
print("ruang halus di sekitar 10:", halus.round(3))
print("linear:", list(range(2, 13, 2)))</code></pre>`,
    ringkasan: ['Gunakan skala log untuk C, alpha, gamma, learning rate.', 'Gunakan skala linear untuk kedalaman, k, jumlah pohon.', 'Mulai kasar, lalu persempit di sekitar nilai terbaik.'],
    tugas: '<p>Tulis fungsi <code>ruang_log(pangkat_min, pangkat_max)</code> yang mengembalikan list nilai 10 pangkat bilangan bulat dari pangkat_min sampai pangkat_max sebagai float.</p>',
    starter: 'def ruang_log(pangkat_min, pangkat_max):\n    return []\n',
    solution: 'def ruang_log(pangkat_min, pangkat_max):\n    return [float(10 ** p) for p in range(pangkat_min, pangkat_max + 1)]\n',
    test: 'assert ruang_log(-2, 2) == [0.01, 0.1, 1.0, 10.0, 100.0]',
  }),

  'k4-m8-b7': A({
    judul: 'Hyperparameter Decision Tree dan Random Forest',
    tujuan: 'Kamu mengenal hyperparameter terpenting pohon dan random forest beserta pengaruhnya.',
    isi: `<h3>Pohon keputusan</h3>
<table><thead><tr><th>Hyperparameter</th><th>Pengaruh</th><th>Rentang umum</th></tr></thead><tbody>
<tr><td>max_depth</td><td>kerumitan utama</td><td>2-15 atau None</td></tr>
<tr><td>min_samples_leaf</td><td>daun minimal, menghaluskan</td><td>1-50</td></tr>
<tr><td>criterion</td><td>gini atau entropy</td><td>jarang berpengaruh besar</td></tr></tbody></table>
<h3>Random forest</h3>
<table><thead><tr><th>Hyperparameter</th><th>Pengaruh</th></tr></thead><tbody>
<tr><td>n_estimators</td><td>lebih banyak lebih stabil, tetapi lebih lambat; jarang overfitting</td></tr>
<tr><td>max_features</td><td>keragaman pohon; "sqrt" untuk klasifikasi</td></tr>
<tr><td>max_depth, min_samples_leaf</td><td>kerumitan tiap pohon</td></tr>
<tr><td>class_weight</td><td>untuk data tidak seimbang</td></tr></tbody></table>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier
X, y = load_breast_cancer(return_X_y=True)
for n in [10, 50, 200]:
    s = cross_val_score(RandomForestClassifier(n_estimators=n, random_state=0), X, y, cv=5)
    print(f"n_estimators={n:3}: {s.mean():.3f} ± {s.std():.3f}")</code></pre>`,
    ringkasan: ['max_depth dan min_samples_leaf mengatur kerumitan pohon.', 'n_estimators membuat random forest stabil; max_features mengatur keragaman.', 'Tuning fokus pada hyperparameter paling berpengaruh.'],
    tugas: '<p>Tulis fungsi <code>ruang_forest()</code> yang mengembalikan dictionary ruang pencarian dengan kunci <code>"n_estimators"</code> ([100, 300]), <code>"max_depth"</code> ([None, 5, 10]), dan <code>"min_samples_leaf"</code> ([1, 5]).</p>',
    starter: 'def ruang_forest():\n    return {}\n',
    solution: 'def ruang_forest():\n    return {"n_estimators": [100, 300], "max_depth": [None, 5, 10], "min_samples_leaf": [1, 5]}\n',
    test: 'r = ruang_forest()\nassert r["max_depth"] == [None, 5, 10] and len(r["n_estimators"]) * len(r["max_depth"]) * len(r["min_samples_leaf"]) == 12',
  }),

  'k4-m8-b8': A({
    judul: 'Hyperparameter SVM dan Regresi Logistik: C dan gamma',
    tujuan: 'Kamu memahami pengaruh C dan gamma serta cara mencarinya pada skala logaritmik.',
    isi: `<h3>C</h3>
<p>C mengatur seberapa besar model menghukum kesalahan pada data latih. C besar: batas mengikuti data latih dengan ketat (risiko overfitting). C kecil: margin lebar, model lebih sederhana.</p>
<h3>gamma (kernel RBF)</h3>
<p>gamma mengatur jangkauan pengaruh satu titik. gamma besar: pengaruh sempit, batas sangat berliku. gamma kecil: batas halus. C dan gamma saling berinteraksi, jadi dicari bersama pada grid 2 dimensi berskala log.</p>
<pre class="run"><code>import numpy as np
from sklearn.datasets import make_moons
from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
X, y = make_moons(n_samples=300, noise=0.25, random_state=0)
gs = GridSearchCV(make_pipeline(StandardScaler(), SVC()), {"svc__C": np.logspace(-2, 2, 5), "svc__gamma": np.logspace(-2, 2, 5)}, cv=5).fit(X, y)
skor = gs.cv_results_["mean_test_score"].reshape(5, 5)
print("baris = C, kolom = gamma\\n", skor.round(2))
print(gs.best_params_)</code></pre>`,
    ringkasan: ['C besar mengikuti data latih ketat, C kecil membuat margin lebar.', 'gamma besar membuat batas berliku, gamma kecil halus.', 'Cari C dan gamma bersama pada grid berskala log.'],
    tugas: '<p>Tulis fungsi <code>grid_svm()</code> yang mengembalikan dictionary param_grid untuk pipeline bernama langkah <code>svc</code> dengan <code>svc__C</code> dan <code>svc__gamma</code> masing-masing <code>[0.1, 1, 10]</code>.</p>',
    starter: 'def grid_svm():\n    return {"C": [0.1, 1, 10], "gamma": [0.1, 1, 10]}\n',
    solution: 'def grid_svm():\n    return {"svc__C": [0.1, 1, 10], "svc__gamma": [0.1, 1, 10]}\n',
    test: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nfrom sklearn.model_selection import GridSearchCV\nfrom sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\ngs = GridSearchCV(make_pipeline(StandardScaler(), SVC()), grid_svm(), cv=3).fit(X, y)\nassert set(gs.best_params_) == {"svc__C", "svc__gamma"}',
  }),

  'k4-m8-b9': A({
    judul: 'Tuning di dalam Pipeline dan Evaluasi Akhir pada Data Uji',
    tujuan: 'Kamu bisa melakukan tuning pada pipeline lengkap dengan notasi langkah__parameter dan mengevaluasi model final dengan jujur.',
    isi: `<h3>Notasi langkah__parameter</h3>
<p>Dalam pipeline, hyperparameter ditulis <code>nama_langkah__nama_parameter</code>, misalnya <code>model__C</code> atau <code>pra__num__isi__strategy</code>. Dengan begitu, pilihan praproses (strategi imputasi, ada atau tidak scaling) juga bisa ikut di-tuning, dan setiap fold memproses data tanpa bocor.</p>
<h3>Skor CV terbaik terlalu optimis</h3>
<p><code>best_score_</code> sedikit optimis karena kombinasi dipilih justru karena skornya tinggi. Karena itu laporkan skor <b>data uji</b> yang tidak pernah disentuh selama tuning. Untuk estimasi yang lebih ketat dipakai <b>nested cross-validation</b>.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression
X, y = load_breast_cancer(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
pipe = Pipeline([("skala", StandardScaler()), ("pca", PCA()), ("model", LogisticRegression(max_iter=2000))])
gs = GridSearchCV(pipe, {"pca__n_components": [5, 10, 20], "model__C": [0.01, 0.1, 1, 10]}, cv=5).fit(X_l, y_l)
print(gs.best_params_, "CV:", round(gs.best_score_, 3), "uji:", round(gs.score(X_u, y_u), 3))</code></pre>`,
    ringkasan: ['Hyperparameter dalam pipeline ditulis langkah__parameter.', 'Praproses juga bisa di-tuning tanpa kebocoran.', 'best_score_ sedikit optimis; laporkan skor data uji atau pakai nested CV.'],
    tugas: '<p>Tulis fungsi <code>nama_param(langkah, parameter)</code> yang mengembalikan nama hyperparameter pipeline, misalnya <code>("model", "C")</code> menjadi <code>"model__C"</code>; langkah bersarang berupa list digabung dengan <code>__</code>.</p>',
    starter: 'def nama_param(langkah, parameter):\n    return parameter\n',
    solution: 'def nama_param(langkah, parameter):\n    if isinstance(langkah, (list, tuple)):\n        langkah = "__".join(langkah)\n    return langkah + "__" + parameter\n',
    test: 'assert nama_param("model", "C") == "model__C" and nama_param(["pra", "num", "isi"], "strategy") == "pra__num__isi__strategy"',
  }),

  'k4-m8-b10': A({
    judul: 'Metrik Scoring, Refit, dan Biaya Tuning',
    tujuan: 'Kamu bisa memilih metrik yang dioptimalkan saat tuning, memakai beberapa metrik sekaligus, dan menimbang biaya komputasi.',
    isi: `<h3>Tuning mengoptimalkan metrik yang kamu pilih</h3>
<p>Bawaan <code>scoring</code> adalah akurasi (klasifikasi) atau R² (regresi). Untuk deteksi penipuan, optimalkan <code>"recall"</code>, <code>"f1"</code>, atau <code>"average_precision"</code>; untuk regresi bisnis, <code>"neg_mean_absolute_error"</code>.</p>
<p>Beberapa metrik bisa dihitung sekaligus: <code>scoring={"f1": "f1", "recall": "recall"}</code> dengan <code>refit="f1"</code> untuk memilih model akhir berdasarkan F1.</p>
<h3>Biaya</h3>
<p>Waktu tuning ≈ kombinasi × fold × waktu satu pelatihan. Gunakan <code>n_jobs=-1</code>, RandomizedSearchCV, sampel data lebih kecil di tahap kasar, dan berhenti ketika peningkatan sudah tidak berarti bagi bisnis.</p>
<pre class="run"><code>from sklearn.datasets import make_classification
from sklearn.model_selection import GridSearchCV
from sklearn.linear_model import LogisticRegression
X, y = make_classification(n_samples=1500, weights=[0.92], random_state=4)
gs = GridSearchCV(LogisticRegression(max_iter=2000), {"C": [0.01, 1], "class_weight": [None, "balanced"]},
                  scoring={"akurasi": "accuracy", "recall": "recall"}, refit="recall", cv=5).fit(X, y)
print("dipilih berdasarkan recall:", gs.best_params_)
r = gs.cv_results_
for p, a, rc in zip(r["params"], r["mean_test_akurasi"], r["mean_test_recall"]):
    print(p, "akurasi", round(a, 3), "recall", round(rc, 3))</code></pre>`,
    ringkasan: ['Pilih scoring sesuai tujuan bisnis, bukan selalu akurasi.', 'Beberapa metrik bisa dihitung dengan refit memilih metrik utama.', 'Biaya tuning = kombinasi × fold × waktu latih; gunakan strategi hemat.'],
    tugas: '<p>Tulis fungsi <code>estimasi_waktu(kombinasi, fold, detik_per_latih, n_jobs)</code> yang mengembalikan perkiraan menit tuning (dibulatkan 1 desimal) dengan asumsi pekerjaan terbagi rata ke n_jobs.</p>',
    starter: 'def estimasi_waktu(kombinasi, fold, detik_per_latih, n_jobs):\n    return 0.0\n',
    solution: 'def estimasi_waktu(kombinasi, fold, detik_per_latih, n_jobs):\n    return round(kombinasi * fold * detik_per_latih / n_jobs / 60, 1)\n',
    test: 'assert estimasi_waktu(60, 5, 12, 4) == 15.0 and estimasi_waktu(10, 3, 2, 1) == 1.0',
  }),

  'k4-m8-b11': UJI('Optimasi Model dengan Hyperparameter Tuning', [
    ['Contoh hyperparameter adalah...', ['coef_', 'max_depth', 'intercept_', 'cluster_centers_'], 1, 'max_depth ditentukan sebelum pelatihan.'],
    ['Grid dengan 4 nilai C, 3 nilai gamma, dan cv=5 melatih model sebanyak...', ['12 kali', '60 kali', '20 kali', '7 kali'], 1, '4 × 3 kombinasi × 5 fold = 60.'],
    ['Atribut GridSearchCV yang berisi model terbaik yang sudah dilatih ulang adalah...', ['best_score_', 'best_estimator_', 'cv_results_', 'param_grid'], 1, 'Dengan refit=True, best_estimator_ dilatih di seluruh data latih.'],
    ['Kelebihan RandomizedSearchCV adalah...', ['Pasti menemukan kombinasi terbaik', 'Lebih efisien untuk ruang pencarian besar', 'Tidak butuh validasi silang', 'Tidak butuh hyperparameter'], 1, 'Hanya n_iter kombinasi acak yang dicoba.'],
    ['Skala yang tepat untuk mencari nilai C adalah...', ['Linear 1, 2, 3, 4', 'Logaritmik 0.01, 0.1, 1, 10, 100', 'Hanya 1', 'Acak tanpa batas'], 1, 'Efek C berlipat sehingga dicari pada skala log.'],
    ['Bila nilai terbaik berada di ujung ruang pencarian, sebaiknya...', ['Berhenti', 'Perluas ruang pencarian ke arah itu', 'Hapus hyperparameter', 'Ganti data uji'], 1, 'Nilai optimal mungkin berada di luar rentang.'],
    ['Nama hyperparameter C pada langkah bernama "model" di pipeline adalah...', ['C', 'model.C', 'model__C', 'C__model'], 2, 'Pipeline memakai dua garis bawah sebagai pemisah.'],
    ['Kenapa skor data uji tetap perlu dilaporkan setelah tuning?', ['Lebih tinggi', 'best_score_ sedikit optimis karena dipakai untuk memilih', 'Wajib scikit-learn', 'Tidak perlu'], 1, 'Data uji yang tidak tersentuh memberi estimasi jujur.'],
    ['Untuk deteksi penipuan, scoring yang lebih tepat daripada akurasi adalah...', ['accuracy', 'recall atau average_precision', 'r2', 'neg_mean_squared_error'], 1, 'Kelas penipuan jarang sehingga akurasi menyesatkan.'],
    ['refit="f1" pada GridSearchCV dengan beberapa metrik berarti...', ['Semua metrik diabaikan', 'Model akhir dipilih berdasarkan F1', 'Model dilatih ulang 1 kali saja', 'F1 tidak dihitung'], 1, 'refit menentukan metrik utama untuk memilih best_estimator_.'],
  ]),
});
