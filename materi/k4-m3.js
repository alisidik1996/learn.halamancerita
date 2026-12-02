// Kelas 4 Machine Learning, Modul 3: Supervised Learning - Klasifikasi.
// Urutan: konsep -> KNN -> Logistic Regression -> Decision Tree (cara kerja, kedalaman) -> Random Forest -> Naive Bayes -> SVM
//         -> confusion matrix -> metrik multikelas -> ROC/AUC -> data tidak seimbang -> ambang -> interpretasi -> studi kasus -> ujian.
const IRIS_SPLIT = `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
X, y = load_breast_cancer(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)`;
Object.assign(window.MATERI, {
  'k4-m3-b1': A({
    judul: 'Konsep Klasifikasi: Biner, Multikelas, dan Decision Boundary',
    tujuan: 'Kamu memahami klasifikasi biner dan multikelas serta konsep batas keputusan yang dipelajari model.',
    isi: `<h3>Klasifikasi</h3>
<p>Klasifikasi memprediksi <b>kategori</b>. <b>Biner</b>: dua kelas (penipuan/bukan). <b>Multikelas</b>: lebih dari dua (jenis bunga, kategori berita). <b>Multilabel</b>: satu sampel bisa punya beberapa label sekaligus (genre film).</p>
<h3>Decision boundary</h3>
<p>Model klasifikasi pada dasarnya membagi ruang fitur menjadi wilayah per kelas. Batasnya disebut <b>decision boundary</b>. Regresi logistik membuat batas lurus; pohon keputusan membuat batas berbentuk tangga; KNN dan SVM dengan kernel bisa membuat batas melengkung.</p>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
X = np.array([[1, 1], [2, 1], [1, 2], [6, 5], [7, 6], [6, 7], [2, 6], [3, 7]])
y = np.array([0, 0, 0, 1, 1, 1, 2, 2])
for m in [LogisticRegression(max_iter=1000), DecisionTreeClassifier(random_state=0)]:
    m.fit(X, y)
    print(type(m).__name__, m.predict([[1.5, 1.5], [6.5, 6], [2.5, 6.5], [4, 4]]))</code></pre>`,
    ringkasan: ['Klasifikasi memprediksi kategori: biner, multikelas, atau multilabel.', 'Model membagi ruang fitur dengan decision boundary.', 'Bentuk batas berbeda antar model: lurus, tangga, atau melengkung.'],
    tugas: '<p>Tulis fungsi <code>jenis_klasifikasi(y)</code> yang mengembalikan <code>"biner"</code> bila target punya 2 kelas unik, <code>"multikelas"</code> bila lebih dari 2.</p>',
    starter: 'def jenis_klasifikasi(y):\n    return "biner"\n',
    solution: 'def jenis_klasifikasi(y):\n    return "biner" if len(set(y)) == 2 else "multikelas"\n',
    test: 'assert jenis_klasifikasi([0, 1, 1]) == "biner" and jenis_klasifikasi(["a", "b", "c"]) == "multikelas"',
  }),

  'k4-m3-b2': A({
    judul: 'K-Nearest Neighbors: Memilih Nilai k dan Bobot Jarak',
    tujuan: 'Kamu bisa memilih k terbaik untuk KNN dengan validasi silang dan memahami pengaruh bobot jarak.',
    isi: `<h3>Hyperparameter KNN</h3>
<ul><li><code>n_neighbors</code> (k): kecil → batas berliku, peka derau; besar → batas halus. Pilih ganjil untuk biner agar tidak seri.</li>
<li><code>weights="distance"</code>: tetangga lebih dekat bersuara lebih besar.</li>
<li><code>metric</code>: Euclidean (bawaan), Manhattan, dan lainnya.</li></ul>
<p>KNN wajib memakai fitur yang sudah distandarkan. Kelemahan: lambat untuk data besar dan kurang baik pada data berdimensi tinggi.</p>
<pre class="run"><code>${IRIS_SPLIT}
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import cross_val_score
for k in [1, 3, 5, 11, 21, 51]:
    m = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k))
    print(f"k={k:2}  CV={cross_val_score(m, X_l, y_l, cv=5).mean():.3f}")</code></pre>`,
    ringkasan: ['k kecil peka derau, k besar terlalu halus; pilih dengan validasi silang.', 'weights="distance" memberi bobot lebih pada tetangga dekat.', 'KNN butuh scaling dan lambat untuk data besar.'],
    tugas: '<p>Tulis fungsi <code>k_terbaik(X, y, kandidat)</code> yang mengembalikan k dengan rata-rata <code>cross_val_score</code> (cv=5) tertinggi untuk pipeline StandardScaler + KNN. Bila seri, pilih k terkecil.</p>',
    starter: 'def k_terbaik(X, y, kandidat):\n    return kandidat[0]\n',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.model_selection import cross_val_score\n\ndef k_terbaik(X, y, kandidat):\n    skor = {k: cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k)), X, y, cv=5).mean() for k in kandidat}\n    return max(sorted(skor), key=lambda k: skor[k])\n',
    test: 'from sklearn.datasets import make_classification\nX, y = make_classification(n_samples=300, n_features=5, flip_y=0.15, random_state=1)\nk = k_terbaik(X, y, [1, 15])\nassert k == 15',
  }),

  'k4-m3-b3': A({
    judul: 'Logistic Regression: Klasifikasi dengan Probabilitas',
    tujuan: 'Kamu memahami cara kerja regresi logistik, fungsi sigmoid, dan cara membaca koefisiennya.',
    isi: `<h3>Cara kerja</h3>
<p>Regresi logistik menghitung skor linear <code>z = w·x + b</code>, lalu mengubahnya menjadi peluang dengan <b>sigmoid</b> <code>p = 1 / (1 + e^-z)</code>. Bila p ≥ 0.5, diprediksi kelas 1. Walau namanya "regresi", ini model klasifikasi.</p>
<ul><li>Koefisien positif menaikkan peluang kelas 1; negatif menurunkannya. Pada fitur yang distandarkan, besar koefisien bisa dibandingkan.</li>
<li>Hyperparameter <code>C</code>: kebalikan kekuatan regularisasi; C kecil = model lebih sederhana.</li>
<li>Cepat, mudah dijelaskan, dan menjadi baseline yang kuat.</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LogisticRegression
jam_belajar = np.array([[1], [2], [3], [4], [5], [6], [7], [8]])
lulus = np.array([0, 0, 0, 1, 0, 1, 1, 1])
m = LogisticRegression().fit(jam_belajar, lulus)
w, b = m.coef_[0][0], m.intercept_[0]
print("w =", round(w, 3), "b =", round(b, 3))
for jam in [2, 4.5, 7]:
    z = w * jam + b
    print(jam, "jam -> peluang lulus", round(1 / (1 + np.exp(-z)), 3), m.predict_proba([[jam]])[0, 1].round(3))</code></pre>`,
    ringkasan: ['Regresi logistik mengubah skor linear menjadi peluang dengan sigmoid.', 'Koefisien positif menaikkan peluang kelas 1.', 'C mengatur regularisasi; model ini cepat dan mudah dijelaskan.'],
    tugas: '<p>Tulis fungsi <code>sigmoid(z)</code> yang mengembalikan <code>1 / (1 + e^-z)</code> dibulatkan 4 desimal memakai <code>math.exp</code>.</p>',
    starter: 'import math\n\ndef sigmoid(z):\n    return 0.0\n',
    solution: 'import math\n\ndef sigmoid(z):\n    return round(1 / (1 + math.exp(-z)), 4)\n',
    test: 'assert sigmoid(0) == 0.5 and sigmoid(2) == 0.8808 and sigmoid(-2) == 0.1192',
  }),

  'k4-m3-b4': A({
    judul: 'Decision Tree: Cara Pohon Memilih Pertanyaan',
    tujuan: 'Kamu memahami cara pohon keputusan memisah data dengan Gini impurity dan bisa membaca aturan pohon.',
    isi: `<h3>Pohon keputusan</h3>
<p>Pohon membuat serangkaian pertanyaan ya/tidak ("pendapatan ≤ 5 juta?"). Di setiap simpul, ia memilih fitur dan ambang yang membuat anak-anaknya paling <b>murni</b> (berisi satu kelas). Ukuran ketidakmurnian umum: <b>Gini</b> <code>1 - Σ pᵢ²</code> atau entropi.</p>
<ul><li>Gini 0: simpul murni. Gini 0.5: dua kelas seimbang.</li>
<li>Kelebihan: mudah dijelaskan, tidak butuh scaling, menangani interaksi fitur.</li>
<li>Kelemahan: mudah overfitting bila terlalu dalam, tidak stabil terhadap perubahan kecil data.</li></ul>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text
data = load_iris()
pohon = DecisionTreeClassifier(max_depth=2, random_state=0).fit(data.data, data.target)
print(export_text(pohon, feature_names=list(data.feature_names)))
def gini(jumlah):
    n = sum(jumlah)
    return round(1 - sum((c / n) ** 2 for c in jumlah), 3)
print(gini([50, 50, 50]), gini([50, 0, 0]), gini([0, 49, 5]))</code></pre>`,
    ringkasan: ['Pohon memilih fitur dan ambang yang membuat simpul anak paling murni.', 'Gini impurity 1 - Σ p² bernilai 0 untuk simpul murni.', 'Pohon mudah dijelaskan tetapi mudah overfitting.'],
    tugas: '<p>Tulis fungsi <code>gini(jumlah_per_kelas)</code> yang mengembalikan Gini impurity dibulatkan 3 desimal.</p>',
    starter: 'def gini(jumlah_per_kelas):\n    return 0.0\n',
    solution: 'def gini(jumlah_per_kelas):\n    n = sum(jumlah_per_kelas)\n    return round(1 - sum((c / n) ** 2 for c in jumlah_per_kelas), 3)\n',
    test: 'assert gini([50, 50]) == 0.5 and gini([10, 0]) == 0.0 and gini([0, 49, 5]) == 0.168',
  }),

  'k4-m3-b5': A({
    judul: 'Decision Tree: Mengendalikan Kedalaman dan Mencegah Overfitting',
    tujuan: 'Kamu bisa mengatur max_depth, min_samples_leaf, dan pruning untuk menyeimbangkan kinerja latih dan uji.',
    isi: `<h3>Hyperparameter pengendali</h3>
<table><thead><tr><th>Hyperparameter</th><th>Efek</th></tr></thead><tbody>
<tr><td><code>max_depth</code></td><td>batas kedalaman pohon</td></tr>
<tr><td><code>min_samples_split</code></td><td>minimal sampel agar simpul boleh dipecah</td></tr>
<tr><td><code>min_samples_leaf</code></td><td>minimal sampel di setiap daun</td></tr>
<tr><td><code>ccp_alpha</code></td><td>cost-complexity pruning: memangkas cabang yang kurang bermanfaat</td></tr></tbody></table>
<p>Pohon tanpa batas akan terus memecah sampai setiap daun murni, menghafal derau. Tanda overfitting: skor latih mendekati 1 tetapi skor uji jauh lebih rendah.</p>
<pre class="run"><code>${IRIS_SPLIT}
from sklearn.tree import DecisionTreeClassifier
for d in [1, 2, 3, 5, None]:
    m = DecisionTreeClassifier(max_depth=d, random_state=0).fit(X_l, y_l)
    print(f"max_depth={str(d):4} daun={m.get_n_leaves():3} latih={m.score(X_l, y_l):.3f} uji={m.score(X_u, y_u):.3f}")</code></pre>`,
    ringkasan: ['max_depth, min_samples_leaf, dan ccp_alpha mengendalikan kerumitan pohon.', 'Pohon tanpa batas menghafal derau.', 'Pilih nilai yang memberi skor validasi terbaik, bukan skor latih.'],
    tugas: '<p>Tulis fungsi <code>jumlah_daun(X, y, kedalaman)</code> yang melatih DecisionTreeClassifier (random_state=0) dengan max_depth tertentu dan mengembalikan jumlah daunnya.</p>',
    starter: 'from sklearn.tree import DecisionTreeClassifier\n\ndef jumlah_daun(X, y, kedalaman):\n    return 0\n',
    solution: 'from sklearn.tree import DecisionTreeClassifier\n\ndef jumlah_daun(X, y, kedalaman):\n    return int(DecisionTreeClassifier(max_depth=kedalaman, random_state=0).fit(X, y).get_n_leaves())\n',
    test: 'from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\nassert jumlah_daun(X, y, 1) == 2 and jumlah_daun(X, y, 2) == 3',
  }),

  'k4-m3-b6': A({
    judul: 'Random Forest: Banyak Pohon Lebih Andal daripada Satu',
    tujuan: 'Kamu memahami konsep ensemble bagging pada Random Forest dan hyperparameter utamanya.',
    isi: `<h3>Ensemble</h3>
<p>Random Forest melatih banyak pohon, masing-masing pada <b>sampel bootstrap</b> data dan hanya melihat <b>subset acak fitur</b> di setiap pemisahan. Prediksi akhir adalah suara terbanyak. Karena kesalahan pohon-pohon berbeda, rata-ratanya lebih stabil dan jarang overfitting dibanding satu pohon.</p>
<ul><li><code>n_estimators</code>: jumlah pohon (100 sampai 500 umum).</li>
<li><code>max_features</code>: fitur yang dipertimbangkan per pemisahan (bawaan "sqrt").</li>
<li><code>max_depth</code>, <code>min_samples_leaf</code>: kerumitan tiap pohon.</li>
<li><code>oob_score=True</code>: penilaian memakai sampel yang tidak terambil bootstrap.</li>
<li><code>n_jobs=-1</code>: memakai semua inti prosesor.</li></ul>
<pre class="run"><code>${IRIS_SPLIT}
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
pohon = DecisionTreeClassifier(random_state=0).fit(X_l, y_l)
hutan = RandomForestClassifier(n_estimators=200, oob_score=True, random_state=0).fit(X_l, y_l)
print("satu pohon uji:", round(pohon.score(X_u, y_u), 3))
print("random forest uji:", round(hutan.score(X_u, y_u), 3), "OOB:", round(hutan.oob_score_, 3))</code></pre>`,
    ringkasan: ['Random Forest menggabungkan banyak pohon dari sampel dan fitur acak.', 'Suara terbanyak membuat prediksi lebih stabil dibanding satu pohon.', 'n_estimators, max_features, dan OOB score adalah pengaturan penting.'],
    tugas: '<p>Tulis fungsi <code>suara_terbanyak(prediksi_pohon)</code> yang menerima list prediksi dari banyak pohon untuk satu sampel dan mengembalikan kelas dengan suara terbanyak (bila seri, kelas terkecil).</p>',
    starter: 'def suara_terbanyak(prediksi_pohon):\n    return prediksi_pohon[0]\n',
    solution: 'from collections import Counter\n\ndef suara_terbanyak(prediksi_pohon):\n    c = Counter(prediksi_pohon)\n    terbanyak = max(c.values())\n    return min(k for k, v in c.items() if v == terbanyak)\n',
    test: 'assert suara_terbanyak([1, 0, 1, 1, 0]) == 1 and suara_terbanyak([2, 1, 2, 1]) == 1 and suara_terbanyak([3, 0, 0]) == 0',
  }),

  'k4-m3-b7': A({
    judul: 'Naive Bayes: Klasifikasi dengan Teorema Bayes',
    tujuan: 'Kamu memahami cara kerja Naive Bayes, asumsi independensinya, dan variannya untuk data numerik dan teks.',
    isi: `<h3>Teorema Bayes</h3>
<p><code>P(kelas | fitur) ∝ P(fitur | kelas) × P(kelas)</code>. Naive Bayes menghitung peluang tiap kelas dan memilih yang terbesar. Disebut "naive" karena mengasumsikan fitur saling independen bila kelasnya diketahui, sehingga <code>P(fitur | kelas)</code> cukup dikali per fitur.</p>
<table><thead><tr><th>Varian</th><th>Data</th></tr></thead><tbody>
<tr><td>GaussianNB</td><td>fitur numerik kontinu</td></tr>
<tr><td>MultinomialNB</td><td>hitungan kata (klasifikasi teks)</td></tr>
<tr><td>BernoulliNB</td><td>fitur biner ada/tidak</td></tr></tbody></table>
<p>Kelebihan: sangat cepat, butuh sedikit data, baseline kuat untuk teks (filter spam).</p>
<pre class="run"><code>from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
pesan = ["menang hadiah gratis sekarang", "rapat jam tiga", "gratis pulsa klik tautan", "laporan rapat minggu ini", "hadiah undian klik", "jadwal makan siang"]
label = ["spam", "bukan", "spam", "bukan", "spam", "bukan"]
vek = CountVectorizer().fit(pesan)
nb = MultinomialNB().fit(vek.transform(pesan), label)
uji = ["klik hadiah gratis", "rapat laporan"]
print(nb.predict(vek.transform(uji)), nb.predict_proba(vek.transform(uji)).round(2))</code></pre>`,
    ringkasan: ['Naive Bayes memakai Teorema Bayes dengan asumsi fitur independen.', 'GaussianNB untuk numerik, MultinomialNB untuk hitungan kata.', 'Cepat dan menjadi baseline kuat untuk klasifikasi teks.'],
    tugas: '<p>Tulis fungsi <code>posterior(prior, likelihood)</code> yang menerima dua dictionary <code>{kelas: nilai}</code> dan mengembalikan dictionary peluang posterior ternormalisasi (jumlah 1) dibulatkan 3 desimal.</p>',
    starter: 'def posterior(prior, likelihood):\n    return prior\n',
    solution: 'def posterior(prior, likelihood):\n    tak_normal = {k: prior[k] * likelihood[k] for k in prior}\n    total = sum(tak_normal.values())\n    return {k: round(v / total, 3) for k, v in tak_normal.items()}\n',
    test: 'assert posterior({"spam": 0.3, "bukan": 0.7}, {"spam": 0.8, "bukan": 0.1}) == {"spam": 0.774, "bukan": 0.226}',
  }),

  'k4-m3-b8': A({
    judul: 'Support Vector Machine: Margin Terlebar dan Kernel',
    tujuan: 'Kamu memahami konsep margin, support vector, kernel, serta hyperparameter C dan gamma pada SVM.',
    isi: `<h3>Margin terlebar</h3>
<p>SVM mencari garis (hyperplane) pemisah dengan <b>margin terlebar</b>, yaitu jarak terbesar ke titik terdekat dari tiap kelas. Titik-titik terdekat itu disebut <b>support vector</b>; hanya mereka yang menentukan batas.</p>
<ul><li><b>Kernel</b> memungkinkan batas melengkung: <code>linear</code>, <code>rbf</code> (bawaan), <code>poly</code>.</li>
<li><code>C</code>: besar = sedikit toleransi kesalahan latih (rawan overfitting); kecil = margin lebih lebar.</li>
<li><code>gamma</code> (rbf): besar = batas sangat berliku.</li>
<li>Wajib scaling. Kurang cocok untuk data sangat besar (lambat).</li></ul>
<pre class="run"><code>from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
X, y = make_moons(n_samples=300, noise=0.2, random_state=0)
X_l, X_u, y_l, y_u = train_test_split(X, y, random_state=0)
for kernel in ["linear", "rbf"]:
    m = make_pipeline(StandardScaler(), SVC(kernel=kernel, C=1.0)).fit(X_l, y_l)
    print(kernel, "uji:", round(m.score(X_u, y_u), 3), "support vector:", m[-1].n_support_.sum())</code></pre>`,
    ringkasan: ['SVM mencari pemisah dengan margin terlebar; support vector menentukan batas.', 'Kernel rbf atau poly membuat batas melengkung.', 'C dan gamma mengatur kerumitan; SVM wajib scaling.'],
    tugas: '<p>Tulis fungsi <code>skor_svm(X_l, y_l, X_u, y_u, kernel)</code> yang melatih pipeline StandardScaler + SVC dengan kernel tertentu dan mengembalikan akurasi uji dibulatkan 3 desimal.</p>',
    starter: 'def skor_svm(X_l, y_l, X_u, y_u, kernel):\n    return 0.0\n',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\ndef skor_svm(X_l, y_l, X_u, y_u, kernel):\n    m = make_pipeline(StandardScaler(), SVC(kernel=kernel)).fit(X_l, y_l)\n    return round(m.score(X_u, y_u), 3)\n',
    test: 'from sklearn.datasets import make_moons\nfrom sklearn.model_selection import train_test_split\nX, y = make_moons(n_samples=300, noise=0.2, random_state=0)\nX_l, X_u, y_l, y_u = train_test_split(X, y, random_state=0)\nassert skor_svm(X_l, y_l, X_u, y_u, "rbf") > skor_svm(X_l, y_l, X_u, y_u, "linear")',
  }),

  'k4-m3-b9': A({
    judul: 'Confusion Matrix dan Classification Report',
    tujuan: 'Kamu bisa membaca confusion matrix dan classification report untuk memahami jenis kesalahan model.',
    isi: `<h3>Membaca confusion matrix</h3>
<table><thead><tr><th></th><th>Prediksi 0</th><th>Prediksi 1</th></tr></thead><tbody>
<tr><td><b>Aktual 0</b></td><td>TN (benar negatif)</td><td>FP (alarm palsu)</td></tr>
<tr><td><b>Aktual 1</b></td><td>FN (terlewat)</td><td>TP (benar positif)</td></tr></tbody></table>
<p>Setiap jenis kesalahan punya biaya berbeda. Pada skrining kanker, FN (kanker terlewat) jauh lebih mahal daripada FP (pemeriksaan lanjutan). Pada filter spam, FP (email penting masuk spam) lebih menyebalkan daripada FN.</p>
<pre class="run"><code>${IRIS_SPLIT}
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import confusion_matrix, classification_report
m = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_l, y_l)
pred = m.predict(X_u)
tn, fp, fn, tp = confusion_matrix(y_u, pred).ravel()
print("TN", tn, "FP", fp, "FN", fn, "TP", tp)
print(classification_report(y_u, pred, target_names=["ganas", "jinak"], digits=3))</code></pre>`,
    ringkasan: ['Confusion matrix memisahkan TN, FP, FN, dan TP.', 'Jenis kesalahan punya biaya berbeda sesuai masalah.', 'classification_report merangkum precision, recall, F1 per kelas.'],
    tugas: '<p>Tulis fungsi <code>hitung_cm(y_asli, y_pred)</code> tanpa scikit-learn yang mengembalikan dictionary <code>{"TN", "FP", "FN", "TP"}</code> untuk label 0/1.</p>',
    starter: 'def hitung_cm(y_asli, y_pred):\n    return {"TN": 0, "FP": 0, "FN": 0, "TP": 0}\n',
    solution: 'def hitung_cm(y_asli, y_pred):\n    hasil = {"TN": 0, "FP": 0, "FN": 0, "TP": 0}\n    for a, p in zip(y_asli, y_pred):\n        kunci = ("T" if a == p else "F") + ("P" if p == 1 else "N")\n        hasil[kunci] += 1\n    return hasil\n',
    test: 'assert hitung_cm([1, 0, 1, 1, 0], [1, 1, 0, 1, 0]) == {"TN": 1, "FP": 1, "FN": 1, "TP": 2}',
  }),

  'k4-m3-b10': A({
    judul: 'Metrik untuk Klasifikasi Multikelas: Macro, Micro, dan Weighted',
    tujuan: 'Kamu bisa menghitung dan memilih rata-rata macro, micro, atau weighted untuk metrik multikelas.',
    isi: `<h3>Dari per kelas ke satu angka</h3>
<p>Pada multikelas, precision, recall, dan F1 dihitung per kelas lalu dirata-rata:</p>
<ul><li><b>Macro</b>: rata-rata biasa semua kelas; setiap kelas sama penting, sehingga kelas kecil yang buruk terlihat.</li>
<li><b>Weighted</b>: rata-rata berbobot jumlah sampel per kelas.</li>
<li><b>Micro</b>: menghitung TP, FP, FN total; pada klasifikasi satu label, micro F1 sama dengan akurasi.</li></ul>
<pre class="run"><code>from sklearn.metrics import f1_score, precision_score
y_asli = ["kucing"] * 6 + ["anjing"] * 3 + ["burung"] * 1
y_pred = ["kucing"] * 6 + ["anjing", "anjing", "kucing"] + ["kucing"]
for avg in ["macro", "weighted", "micro"]:
    print(avg, round(f1_score(y_asli, y_pred, average=avg, zero_division=0), 3))
print("per kelas:", f1_score(y_asli, y_pred, average=None, labels=["kucing", "anjing", "burung"], zero_division=0).round(3))</code></pre>
<p>Model gagal total di kelas burung. Weighted dan micro F1 masih tampak tinggi, sedangkan macro F1 turun jelas.</p>`,
    ringkasan: ['Macro memberi bobot sama pada setiap kelas.', 'Weighted berbobot jumlah sampel; micro F1 sama dengan akurasi pada satu label.', 'Gunakan macro bila kelas kecil penting.'],
    tugas: '<p>Tulis fungsi <code>macro_f1(y_asli, y_pred)</code> yang memakai <code>f1_score(average="macro", zero_division=0)</code> dan mengembalikan nilainya dibulatkan 3 desimal.</p>',
    starter: 'def macro_f1(y_asli, y_pred):\n    return 0.0\n',
    solution: 'from sklearn.metrics import f1_score\n\ndef macro_f1(y_asli, y_pred):\n    return round(f1_score(y_asli, y_pred, average="macro", zero_division=0), 3)\n',
    test: 'assert macro_f1(["a", "b", "c"], ["a", "b", "c"]) == 1.0\nassert macro_f1(["a", "a", "b"], ["a", "a", "a"]) == 0.4',
  }),

  'k4-m3-b11': A({
    judul: 'Kurva ROC dan AUC',
    tujuan: 'Kamu memahami kurva ROC, makna AUC, dan memakai roc_auc_score untuk membandingkan model.',
    isi: `<h3>ROC</h3>
<p>Model memberi peluang; ambang menentukan kelas. Kurva <b>ROC</b> memplot <b>True Positive Rate</b> (recall) terhadap <b>False Positive Rate</b> (FP / (FP + TN)) untuk semua ambang. Kurva yang mendekati pojok kiri atas lebih baik.</p>
<h3>AUC</h3>
<p><b>AUC</b> adalah luas di bawah kurva ROC: peluang model memberi skor lebih tinggi kepada sampel positif acak dibanding sampel negatif acak. 0.5 setara menebak, 1.0 sempurna. AUC tidak bergantung ambang, cocok untuk membandingkan model. Pada data sangat tidak seimbang, lengkapi dengan kurva precision-recall.</p>
<pre class="run"><code>${IRIS_SPLIT}
from sklearn.metrics import roc_auc_score, roc_curve
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import GaussianNB
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
for m in [make_pipeline(StandardScaler(), LogisticRegression()), GaussianNB()]:
    p = m.fit(X_l, y_l).predict_proba(X_u)[:, 1]
    fpr, tpr, ambang = roc_curve(y_u, p)
    print(type(m[-1] if hasattr(m, "steps") else m).__name__, "AUC", round(roc_auc_score(y_u, p), 4), "titik kurva:", len(fpr))</code></pre>`,
    ringkasan: ['Kurva ROC memplot TPR terhadap FPR untuk semua ambang.', 'AUC adalah peluang positif mendapat skor lebih tinggi dari negatif.', 'AUC 0.5 setara menebak; lengkapi dengan kurva precision-recall pada data tidak seimbang.'],
    tugas: '<p>Tulis fungsi <code>auc_manual(y, skor)</code> tanpa scikit-learn yang menghitung AUC dengan membandingkan semua pasangan positif-negatif (menang 1, seri 0.5), dibulatkan 3 desimal.</p>',
    starter: 'def auc_manual(y, skor):\n    return 0.5\n',
    solution: 'def auc_manual(y, skor):\n    pos = [s for s, t in zip(skor, y) if t == 1]\n    neg = [s for s, t in zip(skor, y) if t == 0]\n    total = sum(1 if p > n else 0.5 if p == n else 0 for p in pos for n in neg)\n    return round(total / (len(pos) * len(neg)), 3)\n',
    test: 'assert auc_manual([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]) == 0.75\nassert auc_manual([0, 1], [0.2, 0.9]) == 1.0',
  }),

  'k4-m3-b12': A({
    judul: 'Menangani Data Tidak Seimbang',
    tujuan: 'Kamu bisa menangani kelas tidak seimbang dengan metrik yang tepat, class_weight, dan resampling.',
    isi: `<h3>Masalah</h3>
<p>Penipuan 1%, churn 5%, penyakit langka 0.1%. Model cenderung memprediksi kelas mayoritas. Akurasi tinggi tetapi kelas minoritas, yang justru penting, terlewat.</p>
<h3>Strategi</h3>
<ul><li><b>Metrik</b>: recall, precision, F1 kelas minoritas, PR-AUC; bukan akurasi.</li>
<li><b>Stratified split</b> dan stratified CV.</li>
<li><b>class_weight="balanced"</b>: kesalahan pada kelas minoritas dihukum lebih berat.</li>
<li><b>Resampling</b>: oversampling minoritas (termasuk SMOTE dari library imbalanced-learn) atau undersampling mayoritas, <i>hanya di data latih</i>.</li>
<li><b>Ambang keputusan</b> disesuaikan (artikel berikutnya).</li></ul>
<pre class="run"><code>from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score, accuracy_score
X, y = make_classification(n_samples=3000, weights=[0.97], flip_y=0, random_state=3)
X_l, X_u, y_l, y_u = train_test_split(X, y, stratify=y, random_state=0)
for cw in [None, "balanced"]:
    pred = LogisticRegression(class_weight=cw, max_iter=1000).fit(X_l, y_l).predict(X_u)
    print(f"class_weight={cw}: akurasi {accuracy_score(y_u, pred):.3f}, recall minoritas {recall_score(y_u, pred):.3f}")</code></pre>`,
    ringkasan: ['Data tidak seimbang membuat model mengabaikan kelas minoritas.', 'Gunakan metrik kelas minoritas, stratifikasi, dan class_weight="balanced".', 'Resampling hanya dilakukan di data latih.'],
    tugas: '<p>Tulis fungsi <code>bobot_seimbang(y)</code> yang mengembalikan dictionary bobot per kelas dengan rumus scikit-learn <code>n_sampel / (n_kelas × jumlah_kelas_itu)</code>, dibulatkan 3 desimal.</p>',
    starter: 'def bobot_seimbang(y):\n    return {}\n',
    solution: 'from collections import Counter\n\ndef bobot_seimbang(y):\n    c = Counter(y)\n    return {k: round(len(y) / (len(c) * v), 3) for k, v in c.items()}\n',
    test: 'assert bobot_seimbang([0] * 9 + [1]) == {0: 0.556, 1: 5.0}\nassert bobot_seimbang(["a", "b"]) == {"a": 1.0, "b": 1.0}',
  }),

  'k4-m3-b13': A({
    judul: 'Memilih Ambang Keputusan',
    tujuan: 'Kamu bisa mengubah ambang keputusan dari 0.5 untuk menyeimbangkan precision dan recall sesuai biaya bisnis.',
    isi: `<h3>Ambang 0.5 bukan aturan</h3>
<p><code>predict</code> memakai ambang 0.5 pada <code>predict_proba</code>. Menurunkan ambang menaikkan recall (lebih banyak positif tertangkap) tetapi menurunkan precision (lebih banyak alarm palsu), dan sebaliknya.</p>
<p>Pilih ambang dari tujuan bisnis: target recall minimal 90%, atau minimalkan biaya total <code>FN × biaya_FN + FP × biaya_FP</code>. Tentukan ambang di data validasi, bukan data uji.</p>
<pre class="run"><code>${IRIS_SPLIT}
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import precision_score, recall_score
y_l2, y_u2 = 1 - y_l, 1 - y_u          # jadikan "ganas" sebagai kelas positif
p = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_l, y_l2).predict_proba(X_u)[:, 1]
for t in [0.2, 0.5, 0.8]:
    pred = (p >= t).astype(int)
    print(f"ambang {t}: precision {precision_score(y_u2, pred):.3f}, recall {recall_score(y_u2, pred):.3f}")</code></pre>`,
    ringkasan: ['predict memakai ambang 0.5, tetapi ambang bisa diubah.', 'Ambang rendah menaikkan recall, ambang tinggi menaikkan precision.', 'Pilih ambang di data validasi berdasarkan biaya bisnis.'],
    tugas: '<p>Tulis fungsi <code>ambang_biaya_terendah(y, peluang, biaya_fn, biaya_fp, kandidat)</code> yang mengembalikan ambang dari kandidat dengan biaya total terkecil (prediksi 1 bila peluang ≥ ambang).</p>',
    starter: 'def ambang_biaya_terendah(y, peluang, biaya_fn, biaya_fp, kandidat):\n    return 0.5\n',
    solution: 'def ambang_biaya_terendah(y, peluang, biaya_fn, biaya_fp, kandidat):\n    def biaya(t):\n        fn = sum(1 for a, p in zip(y, peluang) if a == 1 and p < t)\n        fp = sum(1 for a, p in zip(y, peluang) if a == 0 and p >= t)\n        return fn * biaya_fn + fp * biaya_fp\n    return min(kandidat, key=biaya)\n',
    test: 'y = [0, 0, 0, 1, 1]\np = [0.1, 0.3, 0.6, 0.4, 0.9]\nassert ambang_biaya_terendah(y, p, 10, 1, [0.35, 0.5, 0.7]) == 0.35\nassert ambang_biaya_terendah(y, p, 1, 10, [0.35, 0.5, 0.7]) == 0.7',
  }),

  'k4-m3-b14': A({
    judul: 'Interpretasi Model: Feature Importance dan Permutation Importance',
    tujuan: 'Kamu bisa menjelaskan fitur mana yang paling memengaruhi model dengan koefisien, feature importance, dan permutation importance.',
    isi: `<h3>Tiga cara</h3>
<table><thead><tr><th>Cara</th><th>Untuk</th><th>Catatan</th></tr></thead><tbody>
<tr><td>Koefisien</td><td>model linear</td><td>bandingkan setelah fitur distandarkan</td></tr>
<tr><td><code>feature_importances_</code></td><td>pohon dan ensemble</td><td>cepat, tetapi bias ke fitur dengan banyak nilai unik</td></tr>
<tr><td>Permutation importance</td><td>model apa pun</td><td>acak satu fitur di data uji, ukur penurunan skor</td></tr></tbody></table>
<p>Importance menunjukkan apa yang dipakai model, bukan sebab-akibat di dunia nyata. Untuk penjelasan per prediksi, ada metode seperti SHAP.</p>
<pre class="run"><code>import pandas as pd
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.inspection import permutation_importance
data = load_breast_cancer(as_frame=True)
X_l, X_u, y_l, y_u = train_test_split(data.data, data.target, random_state=0, stratify=data.target)
rf = RandomForestClassifier(n_estimators=100, random_state=0).fit(X_l, y_l)
perm = permutation_importance(rf, X_u, y_u, n_repeats=5, random_state=0)
hasil = pd.DataFrame({"impurity": rf.feature_importances_, "permutasi": perm.importances_mean}, index=X_l.columns)
print(hasil.sort_values("permutasi", ascending=False).head(5).round(3))</code></pre>`,
    ringkasan: ['Koefisien, feature_importances_, dan permutation importance menjelaskan model.', 'Permutation importance bekerja untuk model apa pun.', 'Importance bukan bukti sebab-akibat.'],
    tugas: '<p>Tulis fungsi <code>importance_permutasi(skor_asli, skor_setelah_acak)</code> yang menerima skor asli dan dictionary <code>{fitur: skor_setelah_fitur_diacak}</code>, lalu mengembalikan list fitur diurutkan dari penurunan skor terbesar.</p>',
    starter: 'def importance_permutasi(skor_asli, skor_setelah_acak):\n    return list(skor_setelah_acak)\n',
    solution: 'def importance_permutasi(skor_asli, skor_setelah_acak):\n    return sorted(skor_setelah_acak, key=lambda f: skor_asli - skor_setelah_acak[f], reverse=True)\n',
    test: 'assert importance_permutasi(0.95, {"a": 0.94, "b": 0.70, "c": 0.90}) == ["b", "c", "a"]',
  }),

  'k4-m3-b15': A({
    judul: 'Studi Kasus: Klasifikasi Pelanggan Berhenti dari Awal sampai Akhir',
    tujuan: 'Kamu bisa menjalankan proyek klasifikasi lengkap: data, pipeline, perbandingan model, evaluasi, dan kesimpulan.',
    isi: `<h3>Kasus</h3>
<p>Perusahaan langganan ingin memprediksi pelanggan yang akan berhenti agar diberi promo. Data sintetis berisi lama berlangganan, tagihan bulanan, jumlah keluhan, dan jenis paket.</p>
<pre class="run"><code>import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report
rng = np.random.default_rng(7)
n = 800
df = pd.DataFrame({"bulan": rng.integers(1, 60, n), "tagihan": rng.normal(150, 40, n).round(), "keluhan": rng.poisson(1.2, n), "paket": rng.choice(["dasar", "premium"], n)})
logit = -1.5 - 0.05 * df["bulan"] + 0.01 * (df["tagihan"] - 150) + 0.8 * df["keluhan"] + np.where(df["paket"] == "dasar", 0.5, 0)
df["berhenti"] = (rng.random(n) < 1 / (1 + np.exp(-logit))).astype(int)
X, y = df.drop(columns="berhenti"), df["berhenti"]
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.25, stratify=y, random_state=0)
pra = ColumnTransformer([("num", StandardScaler(), ["bulan", "tagihan", "keluhan"]), ("kat", OneHotEncoder(), ["paket"])])
kandidat = {"logistik": LogisticRegression(class_weight="balanced"), "forest": RandomForestClassifier(n_estimators=200, min_samples_leaf=5, class_weight="balanced", random_state=0)}
for nama, m in kandidat.items():
    p = Pipeline([("pra", pra), ("m", m)])
    print(nama, "CV recall:", round(cross_val_score(p, X_l, y_l, cv=5, scoring="recall").mean(), 3))
akhir = Pipeline([("pra", pra), ("m", kandidat["logistik"])]).fit(X_l, y_l)
print(classification_report(y_u, akhir.predict(X_u), digits=3))</code></pre>
<p>Kesimpulan ditulis untuk bisnis: berapa persen pelanggan yang akan berhenti berhasil ditangkap (recall), berapa yang salah sasaran (precision), dan fitur apa yang paling berpengaruh.</p>`,
    ringkasan: ['Proyek klasifikasi: rumusan, data, pipeline, perbandingan model, evaluasi.', 'Pilih metrik sesuai tujuan (di sini recall kelas berhenti).', 'Sampaikan hasil dalam bahasa bisnis.'],
    tugas: '<p>Tulis fungsi <code>ringkas_hasil(y_asli, y_pred)</code> yang mengembalikan kalimat <code>"Model menangkap R% pelanggan yang berhenti dengan ketepatan P%."</code> dengan R recall dan P precision kelas 1 dalam persen bulat.</p>',
    starter: 'def ringkas_hasil(y_asli, y_pred):\n    return ""\n',
    solution: 'from sklearn.metrics import precision_score, recall_score\n\ndef ringkas_hasil(y_asli, y_pred):\n    r = round(100 * recall_score(y_asli, y_pred))\n    p = round(100 * precision_score(y_asli, y_pred))\n    return f"Model menangkap {r}% pelanggan yang berhenti dengan ketepatan {p}%."\n',
    test: 'assert ringkas_hasil([1, 1, 1, 1, 0, 0], [1, 1, 1, 0, 1, 0]) == "Model menangkap 75% pelanggan yang berhenti dengan ketepatan 75%."',
  }),

  'k4-m3-b16': UJI('Supervised Learning - Klasifikasi', [
    ['Regresi logistik mengubah skor linear menjadi peluang dengan fungsi...', ['ReLU', 'Sigmoid', 'Softmax saja', 'Kuadrat'], 1, 'Sigmoid memetakan bilangan real ke rentang 0 sampai 1.'],
    ['Gini impurity bernilai 0 berarti simpul...', ['Seimbang', 'Murni berisi satu kelas', 'Kosong', 'Rusak'], 1, 'Tidak ada campuran kelas di simpul itu.'],
    ['Random Forest lebih stabil dari satu pohon karena...', ['Memakai satu fitur', 'Menggabungkan banyak pohon dari sampel dan fitur acak', 'Tidak punya hyperparameter', 'Selalu dalam'], 1, 'Kesalahan pohon-pohon berbeda saling menutupi saat suara digabung.'],
    ['Naive Bayes disebut "naive" karena...', ['Sederhana dibuat', 'Mengasumsikan fitur independen bila kelas diketahui', 'Tidak memakai peluang', 'Hanya untuk dua kelas'], 1, 'Asumsi independensi memungkinkan peluang dikalikan per fitur.'],
    ['Pada SVM, titik yang menentukan batas disebut...', ['Centroid', 'Support vector', 'Outlier', 'Daun'], 1, 'Hanya titik terdekat ke batas yang memengaruhi posisi hyperplane.'],
    ['Pada skrining penyakit, kesalahan paling mahal biasanya...', ['False positive', 'False negative', 'True negative', 'True positive'], 1, 'Pasien sakit yang terlewat tidak mendapat penanganan.'],
    ['Metrik multikelas yang memberi bobot sama pada setiap kelas adalah...', ['Micro', 'Weighted', 'Macro', 'Akurasi'], 2, 'Macro merata-ratakan metrik per kelas tanpa bobot ukuran.'],
    ['AUC bernilai 0.5 berarti model...', ['Sempurna', 'Setara menebak acak', 'Selalu salah', 'Overfitting'], 1, 'Model tidak bisa memisahkan positif dan negatif lebih baik dari acak.'],
    ['class_weight="balanced" berguna untuk...', ['Mempercepat pelatihan', 'Data dengan kelas tidak seimbang', 'Menghapus outlier', 'Scaling'], 1, 'Kesalahan pada kelas minoritas diberi bobot lebih besar.'],
    ['Menurunkan ambang keputusan dari 0.5 ke 0.3 biasanya...', ['Menaikkan precision', 'Menaikkan recall', 'Tidak berpengaruh', 'Menghapus kelas'], 1, 'Lebih banyak sampel diprediksi positif sehingga lebih banyak positif tertangkap.'],
  ]),
});
