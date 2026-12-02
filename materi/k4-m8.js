// Kelas 4 (ML), Modul 8: Optimasi Model dengan Hyperparameter Tuning (10 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m8-b1': ART(
    'Kamu bisa membedakan parameter (dipelajari model) dari hyperparameter (ditetapkan sebelum latihan).',
    `<h3>Dua jenis "pengaturan"</h3>
<ul><li><b>Parameter</b>: nilai yang dipelajari model dari data, misalnya koefisien regresi atau ambang di pohon.</li><li><b>Hyperparameter</b>: pengaturan yang kamu tetapkan <i>sebelum</i> latihan, misalnya <code>k</code> pada k-NN, <code>max_depth</code> pada pohon, <code>alpha</code> pada Ridge, dan learning rate.</li></ul>
<p>Hyperparameter tidak bisa dipelajari dari data latih secara langsung, jadi kita mencarinya dengan percobaan dan validasi. Itulah <b>hyperparameter tuning</b>.</p>
<pre class="run"><code>from sklearn.linear_model import Ridge
m = Ridge(alpha=2.0).fit([[1], [2], [3]], [2, 4, 6])
print("hyperparameter alpha:", m.alpha, "| parameter koef:", m.coef_.round(2))</code></pre>`,
    ['Parameter dipelajari dari data, hyperparameter ditetapkan sebelum latihan.', 'Contoh hyperparameter: k, max_depth, alpha, learning rate.', 'Hyperparameter dicari lewat percobaan dan validasi.'],
    '<p>Tulis <code>jenis_pengaturan(nama)</code> yang mengembalikan <code>"hyperparameter"</code> untuk nama di <code>{"k", "max_depth", "alpha", "learning_rate"}</code> dan <code>"parameter"</code> untuk selainnya (misalnya <code>"koefisien"</code>, <code>"bobot"</code>, <code>"intercept"</code>).</p>',
    'def jenis_pengaturan(nama):\n    return None\n\nprint(jenis_pengaturan("k"))\n',
    'def jenis_pengaturan(nama):\n    return "hyperparameter" if nama in {"k", "max_depth", "alpha", "learning_rate"} else "parameter"\n\nprint(jenis_pengaturan("k"))\n',
    'assert jenis_pengaturan("k") == "hyperparameter"\nassert jenis_pengaturan("learning_rate") == "hyperparameter"\nassert jenis_pengaturan("koefisien") == "parameter"\nassert jenis_pengaturan("intercept") == "parameter"'),

  'k4-m8-b2': ART(
    'Kamu bisa membuat grid search sederhana: menyusun semua kombinasi hyperparameter.',
    `<h3>Grid search</h3>
<p>Grid search mencoba <b>semua kombinasi</b> dari daftar nilai yang kamu tentukan, melatih dan menilai tiap kombinasi, lalu memilih yang terbaik. Mudah dan menyeluruh, tetapi jumlah kombinasi cepat meledak: 4 hyperparameter dengan masing-masing 5 nilai berarti 625 kombinasi, belum dikali jumlah fold.</p>
<pre class="run"><code>from itertools import product
grid = {"max_depth": [2, 4], "min_samples_leaf": [1, 5]}
kunci = list(grid)
print([dict(zip(kunci, v)) for v in product(*grid.values())])</code></pre>`,
    ['Grid search mencoba semua kombinasi nilai hyperparameter.', 'Menyeluruh tetapi jumlah kombinasi cepat meledak.', 'Setiap kombinasi dinilai dengan validasi, bukan data uji akhir.'],
    '<p>Tulis <code>buat_grid(grid)</code> yang mengembalikan list dictionary semua kombinasi (urutan kunci dan nilai mengikuti <code>itertools.product</code>).</p>',
    'def buat_grid(grid):\n    return []\n\nprint(buat_grid({"a": [1, 2]}))\n',
    'from itertools import product\n\ndef buat_grid(grid):\n    kunci = list(grid)\n    return [dict(zip(kunci, v)) for v in product(*grid.values())]\n\nprint(buat_grid({"a": [1, 2]}))\n',
    'assert buat_grid({"a": [1, 2], "b": ["x", "y"]}) == [{"a": 1, "b": "x"}, {"a": 1, "b": "y"}, {"a": 2, "b": "x"}, {"a": 2, "b": "y"}]\nassert len(buat_grid({"a": [1, 2, 3], "b": [1, 2], "c": [1, 2]})) == 12'),

  'k4-m8-b3': ART(
    'Kamu bisa memakai GridSearchCV untuk mencari hyperparameter terbaik dengan validasi silang otomatis.',
    `<h3>GridSearchCV</h3>
<p><code>GridSearchCV</code> menjalankan grid search dengan cross-validation dan, setelah selesai, melatih ulang model terbaik pada seluruh data latih. Hasilnya tersedia di <code>best_params_</code>, <code>best_score_</code>, dan <code>best_estimator_</code>. Jangan menilai model akhir dari <code>best_score_</code>; simpan data uji terpisah untuk evaluasi akhir.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import GridSearchCV
from sklearn.neighbors import KNeighborsClassifier
X, y = load_iris(return_X_y=True)
g = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5, 7, 9]}, cv=5).fit(X, y)
print(g.best_params_, round(g.best_score_, 3))</code></pre>`,
    ['GridSearchCV menjalankan grid search dengan cross-validation.', 'Hasil ada di best_params_, best_score_, dan best_estimator_.', 'Evaluasi akhir tetap memakai data uji terpisah.'],
    '<p>Tulis <code>cari_k()</code> yang menjalankan <code>GridSearchCV</code> untuk <code>KNeighborsClassifier</code> dengan <code>n_neighbors</code> dari [1, 3, 5, 7, 9] dan <code>cv=5</code> pada iris, lalu mengembalikan nilai <code>n_neighbors</code> terbaik (int).</p>',
    'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef cari_k():\n    return 0\n\nprint(cari_k())\n',
    'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import GridSearchCV\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef cari_k():\n    X, y = load_iris(return_X_y=True)\n    g = GridSearchCV(KNeighborsClassifier(), {"n_neighbors": [1, 3, 5, 7, 9]}, cv=5).fit(X, y)\n    return int(g.best_params_["n_neighbors"])\n\nprint(cari_k())\n',
    'k = cari_k()\nassert k in (1, 3, 5, 7, 9)'),

  'k4-m8-b4': ART(
    'Kamu memahami random search dan mengapa sering lebih efisien daripada grid search.',
    `<h3>Mengambil kombinasi secara acak</h3>
<p>Random search mencoba sejumlah kombinasi yang <b>diambil acak</b> dari ruang pencarian. Bila hanya beberapa hyperparameter yang benar-benar berpengaruh, random search menjelajahi lebih banyak nilai berbeda untuk hyperparameter penting itu dengan anggaran percobaan yang sama. Di scikit-learn: <code>RandomizedSearchCV</code> dengan <code>n_iter</code>.</p>
<pre class="run"><code>import random
ruang = {"max_depth": [2, 4, 6, 8], "min_samples_leaf": [1, 3, 5]}
rng = random.Random(0)
print([{k: rng.choice(v) for k, v in ruang.items()} for _ in range(3)])</code></pre>`,
    ['Random search mengambil kombinasi acak dari ruang pencarian.', 'Lebih efisien bila hanya sedikit hyperparameter yang berpengaruh.', 'RandomizedSearchCV dengan n_iter mengaturnya di scikit-learn.'],
    '<p>Tulis <code>sampel_acak(ruang, n, seed)</code> yang memakai <code>random.Random(seed)</code> dan mengembalikan list <code>n</code> dictionary, tiap dictionary memilih satu nilai per kunci dengan <code>rng.choice</code> (urutan kunci seperti di <code>ruang</code>).</p>',
    'import random\n\ndef sampel_acak(ruang, n, seed):\n    return []\n\nprint(sampel_acak({"a": [1, 2]}, 2, 0))\n',
    'import random\n\ndef sampel_acak(ruang, n, seed):\n    rng = random.Random(seed)\n    return [{k: rng.choice(v) for k, v in ruang.items()} for _ in range(n)]\n\nprint(sampel_acak({"a": [1, 2]}, 2, 0))\n',
    'ruang = {"d": [2, 4, 6, 8], "m": [1, 3, 5]}\na = sampel_acak(ruang, 5, 0)\nassert len(a) == 5 and all(set(x) == {"d", "m"} for x in a)\nassert all(x["d"] in ruang["d"] and x["m"] in ruang["m"] for x in a)\nassert a == sampel_acak(ruang, 5, 0)'),

  'k4-m8-b5': ART(
    'Kamu bisa membaca hasil pencarian: skor rata-rata per kombinasi dan memilih yang terbaik secara konservatif.',
    `<h3>Membaca cv_results_</h3>
<p>Setiap kombinasi punya skor tiap fold. Selain rata-rata, perhatikan simpangan bakunya: dua kombinasi dengan rata-rata hampir sama sebaiknya dipilih yang lebih sederhana dan lebih stabil. Aturan praktis "satu simpangan baku": pilih model paling sederhana yang skornya dalam satu simpangan baku dari yang terbaik.</p>
<pre class="run"><code>import numpy as np
hasil = {"depth=3": [0.90, 0.92, 0.91], "depth=10": [0.93, 0.85, 0.94]}
for k, v in hasil.items():
    print(k, round(np.mean(v), 3), round(np.std(v), 3))</code></pre>`,
    ['Lihat skor rata-rata dan simpangan baku tiap kombinasi.', 'Pilih yang lebih sederhana dan stabil bila skornya hampir sama.', 'Aturan satu simpangan baku membantu memilih secara konservatif.'],
    '<p>Tulis <code>ringkas_hasil(hasil)</code> yang menerima dictionary nama ke list skor fold dan mengembalikan dictionary nama ke <code>(rata, std)</code> (std populasi) dibulatkan 3 desimal.</p>',
    'import numpy as np\n\ndef ringkas_hasil(hasil):\n    return {}\n\nprint(ringkas_hasil({"a": [1, 1]}))\n',
    'import numpy as np\n\ndef ringkas_hasil(hasil):\n    return {k: (round(float(np.mean(v)), 3), round(float(np.std(v)), 3)) for k, v in hasil.items()}\n\nprint(ringkas_hasil({"a": [1, 1]}))\n',
    'assert ringkas_hasil({"d3": [0.90, 0.92, 0.91], "d10": [0.93, 0.85, 0.94]}) == {"d3": (0.91, 0.008), "d10": (0.907, 0.04)}'),

  'k4-m8-b6': ART(
    'Kamu bisa merancang ruang pencarian yang tepat, termasuk skala logaritmik untuk parameter yang rentangnya lebar.',
    `<h3>Ruang pencarian</h3>
<p>Hyperparameter seperti <code>C</code> (SVM), <code>alpha</code> (Ridge), dan learning rate mempengaruhi model secara <b>kelipatan</b>, bukan selisih. Mencoba 1, 2, 3, 4 kurang berguna; lebih baik <b>skala logaritmik</b>: 0.001, 0.01, 0.1, 1, 10, 100. Mulai dari rentang lebar dan kasar, lalu persempit di sekitar yang terbaik.</p>
<pre class="run"><code>import numpy as np
print(np.logspace(-3, 3, 7))</code></pre>`,
    ['Parameter berskala kelipatan dicari dengan skala logaritmik.', 'Mulai dari rentang lebar dan kasar, lalu persempit.', 'np.logspace membuat nilai berjarak logaritmik.'],
    '<p>Tulis <code>skala_log(awal_pangkat, akhir_pangkat, n)</code> yang mengembalikan list <code>n</code> nilai dari <code>10**awal_pangkat</code> sampai <code>10**akhir_pangkat</code> berjarak logaritmik sama (<code>np.logspace</code>), dibulatkan 6 desimal.</p>',
    'import numpy as np\n\ndef skala_log(awal_pangkat, akhir_pangkat, n):\n    return []\n\nprint(skala_log(-1, 1, 3))\n',
    'import numpy as np\n\ndef skala_log(awal_pangkat, akhir_pangkat, n):\n    return [round(float(v), 6) for v in np.logspace(awal_pangkat, akhir_pangkat, n)]\n\nprint(skala_log(-1, 1, 3))\n',
    'assert skala_log(-1, 1, 3) == [0.1, 1.0, 10.0]\nassert skala_log(-3, 3, 7) == [0.001, 0.01, 0.1, 1.0, 10.0, 100.0, 1000.0]'),

  'k4-m8-b7': ART(
    'Kamu bisa menyetel pohon keputusan dengan beberapa hyperparameter sekaligus.',
    `<h3>Hyperparameter pohon</h3>
<ul><li><code>max_depth</code>: kedalaman maksimum.</li><li><code>min_samples_split</code>: minimal sampel agar sebuah simpul boleh dipecah.</li><li><code>min_samples_leaf</code>: minimal sampel pada daun.</li><li><code>criterion</code>: gini atau entropy.</li></ul>
<p>Pada random forest tambahkan <code>n_estimators</code> (jumlah pohon, lebih banyak biasanya lebih baik namun lebih lambat) dan <code>max_features</code>.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import GridSearchCV
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
g = GridSearchCV(DecisionTreeClassifier(random_state=0), {"max_depth": [2, 3, 5], "min_samples_leaf": [1, 5, 10]}, cv=5).fit(X, y)
print(g.best_params_, round(g.best_score_, 3))</code></pre>`,
    ['Hyperparameter pohon: max_depth, min_samples_split, min_samples_leaf, criterion.', 'Random forest menambah n_estimators dan max_features.', 'GridSearchCV dapat menyetel beberapa hyperparameter sekaligus.'],
    '<p>Tulis <code>setel_pohon()</code> yang menjalankan <code>GridSearchCV</code> pada <code>DecisionTreeClassifier(random_state=0)</code> dengan grid <code>max_depth</code> [2, 3, 5] dan <code>min_samples_leaf</code> [1, 5, 10] (<code>cv=5</code>, breast cancer), dan mengembalikan <code>best_params_</code> (dictionary).</p>',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import GridSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef setel_pohon():\n    return {}\n\nprint(setel_pohon())\n',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import GridSearchCV\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef setel_pohon():\n    X, y = load_breast_cancer(return_X_y=True)\n    g = GridSearchCV(DecisionTreeClassifier(random_state=0), {"max_depth": [2, 3, 5], "min_samples_leaf": [1, 5, 10]}, cv=5).fit(X, y)\n    return dict(g.best_params_)\n\nprint(setel_pohon())\n',
    'p = setel_pohon()\nassert set(p) == {"max_depth", "min_samples_leaf"}\nassert p["max_depth"] in (2, 3, 5) and p["min_samples_leaf"] in (1, 5, 10)'),

  'k4-m8-b8': ART(
    'Kamu bisa menyetel model berbasis jarak seperti SVM dan logistic regression dengan parameter C.',
    `<h3>Parameter C</h3>
<p>Pada SVM dan logistic regression, <code>C</code> adalah kebalikan kekuatan regularisasi: C kecil berarti regularisasi kuat (model sederhana, bias tinggi), C besar berarti regularisasi lemah (model kompleks, risiko overfitting). Cari C dengan skala logaritmik, dan selalu skalakan fitur lebih dulu dalam pipeline.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
X, y = load_breast_cancer(return_X_y=True)
for c in [0.01, 1, 100]:
    print(c, round(cross_val_score(make_pipeline(StandardScaler(), SVC(C=c)), X, y, cv=5).mean(), 3))</code></pre>`,
    ['C adalah kebalikan kekuatan regularisasi pada SVM dan logistic regression.', 'C kecil: model sederhana, C besar: model kompleks.', 'Cari C dengan skala logaritmik dan skalakan fitur dalam pipeline.'],
    '<p>Tulis <code>skor_c(c)</code> yang mengembalikan rata-rata <code>cross_val_score(make_pipeline(StandardScaler(), SVC(C=c)), X, y, cv=5)</code> pada breast cancer dibulatkan 3 desimal.</p>',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\ndef skor_c(c):\n    return 0.0\n\nprint(skor_c(1))\n',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\ndef skor_c(c):\n    X, y = load_breast_cancer(return_X_y=True)\n    return round(float(cross_val_score(make_pipeline(StandardScaler(), SVC(C=c)), X, y, cv=5).mean()), 3)\n\nprint(skor_c(1))\n',
    'assert skor_c(1) > 0.95\nassert skor_c(1) >= skor_c(0.001)'),

  'k4-m8-b9': ART(
    'Kamu bisa menggabungkan pipeline dengan tuning memakai penamaan langkah__parameter dan mencegah kebocoran.',
    `<h3>Tuning di dalam pipeline</h3>
<p>Bila prapemrosesan dan model berada dalam satu pipeline lalu dicari dengan <code>GridSearchCV</code>, setiap fold belajar scaling hanya dari data latih fold itu, sehingga tidak ada kebocoran. Parameter ditulis <code>namalangkah__parameter</code> (dua garis bawah), misalnya <code>svc__C</code>.</p>
<pre class="run"><code>from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
p = make_pipeline(StandardScaler(), SVC())
print(list(p.named_steps))
print([k for k in p.get_params() if k.endswith("C")])</code></pre>`,
    ['Pipeline dalam GridSearchCV mencegah kebocoran antar fold.', 'Parameter ditulis namalangkah__parameter.', 'get_params() menampilkan nama parameter yang tersedia.'],
    '<p>Tulis <code>nama_param(langkah, param)</code> yang mengembalikan nama parameter pipeline <code>langkah + "__" + param</code>, dan <code>buat_grid_pipa(langkah, param, nilai)</code> yang mengembalikan dictionary <code>{nama_param: nilai}</code>.</p>',
    'def nama_param(langkah, param):\n    return ""\n\ndef buat_grid_pipa(langkah, param, nilai):\n    return {}\n\nprint(nama_param("svc", "C"))\n',
    'def nama_param(langkah, param):\n    return langkah + "__" + param\n\ndef buat_grid_pipa(langkah, param, nilai):\n    return {nama_param(langkah, param): nilai}\n\nprint(nama_param("svc", "C"))\n',
    'assert nama_param("svc", "C") == "svc__C"\nassert buat_grid_pipa("svc", "C", [0.1, 1]) == {"svc__C": [0.1, 1]}'),

  'k4-m8-b10': ART(
    'Kamu bisa memilih metrik scoring untuk tuning sesuai masalah dan memahami batasan anggaran waktu.',
    `<h3>Tuning mengoptimalkan metrik yang kamu pilih</h3>
<p>Argumen <code>scoring</code> menentukan apa yang dioptimalkan: <code>"accuracy"</code> (kelas seimbang), <code>"f1"</code> atau <code>"recall"</code> (kelas tidak seimbang atau biaya false negative tinggi), <code>"roc_auc"</code> (kualitas peringkat), <code>"neg_mean_absolute_error"</code> atau <code>"r2"</code> (regresi). Tuning memakan waktu; mulai dari percobaan kecil, kurangi fold, dan gunakan <code>n_jobs=-1</code> untuk paralel.</p>
<pre class="run"><code>def pilih_scoring(masalah, seimbang=True):
    if masalah == "regresi":
        return "neg_mean_absolute_error"
    return "accuracy" if seimbang else "f1"
print(pilih_scoring("regresi"), pilih_scoring("klasifikasi", False))</code></pre>`,
    ['Argumen scoring menentukan metrik yang dioptimalkan saat tuning.', 'Untuk data tidak seimbang gunakan f1, recall, atau roc_auc.', 'Atur anggaran waktu: mulai kecil dan manfaatkan paralel.'],
    '<p>Lengkapi <code>pilih_scoring(masalah, seimbang=True)</code> seperti contoh.</p>',
    'def pilih_scoring(masalah, seimbang=True):\n    return None\n\nprint(pilih_scoring("regresi"))\n',
    'def pilih_scoring(masalah, seimbang=True):\n    if masalah == "regresi":\n        return "neg_mean_absolute_error"\n    return "accuracy" if seimbang else "f1"\n\nprint(pilih_scoring("regresi"))\n',
    'assert pilih_scoring("regresi") == "neg_mean_absolute_error"\nassert pilih_scoring("klasifikasi") == "accuracy"\nassert pilih_scoring("klasifikasi", False) == "f1"'),

  'k4-m8-b11': UJI('Hyperparameter Tuning', [
    ['Hyperparameter adalah...', ['Nilai yang dipelajari dari data', 'Pengaturan yang ditetapkan sebelum pelatihan', 'Label data', 'Hasil prediksi'], 1, 'Hyperparameter ditentukan sebelum latihan dan memengaruhi cara model belajar.'],
    ['Contoh hyperparameter adalah...', ['Koefisien regresi', 'max_depth pada pohon', 'Prediksi', 'Residual'], 1, 'max_depth ditetapkan oleh pengguna, sedangkan koefisien dipelajari dari data.'],
    ['Grid search...', ['Mencoba kombinasi acak saja', 'Mencoba semua kombinasi nilai yang ditentukan', 'Menghapus fitur', 'Tidak memakai validasi'], 1, 'Grid search menyeluruh pada semua kombinasi di grid.'],
    ['Keunggulan random search adalah...', ['Pasti menemukan optimum global', 'Lebih efisien bila hanya sedikit hyperparameter yang berpengaruh', 'Tidak butuh validasi', 'Selalu lebih lambat'], 1, 'Dengan anggaran sama, random search menjelajahi lebih banyak nilai unik tiap hyperparameter.'],
    ['Untuk parameter C yang rentangnya lebar, ruang pencarian yang baik adalah...', ['1, 2, 3, 4', 'Skala logaritmik seperti 0.01, 0.1, 1, 10, 100', 'Hanya nilai 1', 'Angka acak negatif'], 1, 'Pengaruh C berupa kelipatan sehingga skala logaritmik lebih informatif.'],
    ['best_score_ pada GridSearchCV sebaiknya...', ['Dianggap performa akhir', 'Tidak dipakai sebagai satu-satunya bukti; gunakan data uji terpisah untuk evaluasi akhir', 'Diabaikan', 'Selalu sama dengan skor uji'], 1, 'Skor itu sudah dipakai memilih model sehingga cenderung optimistis.'],
    ['Pada pipeline, parameter svc dengan nama C ditulis...', ['svc.C', 'svc__C', 'C_svc', 'svc-C'], 1, 'Format namalangkah__parameter dengan dua garis bawah.'],
    ['Mengapa tuning di dalam pipeline mencegah kebocoran?', ['Karena scaling dipelajari ulang hanya dari data latih tiap fold', 'Karena data dihapus', 'Karena tidak memakai fold', 'Tidak mencegah'], 0, 'Tiap fold melatih transformasi hanya dari data latih fold itu.'],
    ['Pada data sangat tidak seimbang, scoring yang lebih tepat daripada accuracy adalah...', ['f1 atau recall', 'Tidak ada', 'Jumlah fitur', 'Waktu latih'], 0, 'Akurasi menyesatkan, sedangkan f1 atau recall memperhatikan kelas minoritas.'],
    ['C yang besar pada SVM berarti...', ['Regularisasi kuat', 'Regularisasi lemah dan model lebih kompleks', 'Tidak ada pengaruh', 'Fitur dihapus'], 1, 'C adalah kebalikan kekuatan regularisasi, sehingga C besar memungkinkan model lebih rumit.'],
  ]),
});
