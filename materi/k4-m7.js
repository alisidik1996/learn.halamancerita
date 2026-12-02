// Kelas 4 Machine Learning, Modul 7: Overfitting dan Underfitting.
// Urutan: bias-varians -> underfitting -> overfitting -> learning curve -> validation curve -> stabilitas CV -> regularisasi
//         -> early stopping & data/ensemble -> studi kasus -> ujian.
Object.assign(window.MATERI, {
  'k4-m7-b1': A({
    judul: 'Generalisasi, Bias, dan Varians',
    tujuan: 'Kamu memahami tujuan generalisasi dan trade-off bias-varians sebagai sumber underfitting dan overfitting.',
    isi: `<h3>Dua sumber kesalahan</h3>
<ul><li><b>Bias</b>: model terlalu sederhana sehingga salah secara sistematis (garis lurus untuk pola melengkung). Bias tinggi → <b>underfitting</b>.</li>
<li><b>Varians</b>: model terlalu peka terhadap data latih tertentu; dilatih pada sampel lain, hasilnya sangat berbeda. Varians tinggi → <b>overfitting</b>.</li></ul>
<p>Menambah kerumitan model menurunkan bias tetapi menaikkan varians. Model terbaik berada di titik seimbang, yang ditemukan dengan validasi.</p>
<table><thead><tr><th>Kondisi</th><th>Skor latih</th><th>Skor validasi</th></tr></thead><tbody>
<tr><td>Underfitting</td><td>rendah</td><td>rendah</td></tr><tr><td>Pas</td><td>tinggi</td><td>tinggi, dekat skor latih</td></tr><tr><td>Overfitting</td><td>sangat tinggi</td><td>jauh lebih rendah</td></tr></tbody></table>
<pre class="run"><code>import numpy as np
from sklearn.tree import DecisionTreeRegressor
rng = np.random.default_rng(0)
x = np.linspace(0, 6, 60).reshape(-1, 1)
for kedalaman in [1, 3, 12]:
    pred = []
    for s in range(5):                       # 5 sampel data berbeda
        y = np.sin(x.ravel()) + rng.normal(0, 0.3, 60)
        pred.append(DecisionTreeRegressor(max_depth=kedalaman, random_state=0).fit(x, y).predict([[3.0]])[0])
    print(f"kedalaman {kedalaman:2}: rata prediksi di x=3 {np.mean(pred):.2f} (asli {np.sin(3):.2f}), sebaran {np.std(pred):.2f}")</code></pre>`,
    ringkasan: ['Bias tinggi menyebabkan underfitting, varians tinggi menyebabkan overfitting.', 'Kerumitan model menukar bias dengan varians.', 'Bandingkan skor latih dan validasi untuk mendiagnosis.'],
    tugas: '<p>Tulis fungsi <code>diagnosa(skor_latih, skor_val, batas_rendah=0.7, batas_selisih=0.1)</code> yang mengembalikan <code>"underfitting"</code>, <code>"overfitting"</code>, atau <code>"pas"</code>.</p>',
    starter: 'def diagnosa(skor_latih, skor_val, batas_rendah=0.7, batas_selisih=0.1):\n    return "pas"\n',
    solution: 'def diagnosa(skor_latih, skor_val, batas_rendah=0.7, batas_selisih=0.1):\n    if skor_latih < batas_rendah:\n        return "underfitting"\n    if skor_latih - skor_val > batas_selisih:\n        return "overfitting"\n    return "pas"\n',
    test: 'assert diagnosa(0.6, 0.58) == "underfitting" and diagnosa(0.99, 0.75) == "overfitting" and diagnosa(0.9, 0.86) == "pas"',
  }),

  'k4-m7-b2': A({
    judul: 'Underfitting: Ciri dan Cara Mengatasinya',
    tujuan: 'Kamu bisa mengenali underfitting dan menaikkan kapasitas model dengan tepat.',
    isi: `<h3>Ciri</h3>
<p>Skor latih dan validasi sama-sama rendah; residual menunjukkan pola yang jelas (misalnya melengkung). Model tidak cukup mampu menangkap pola.</p>
<h3>Cara mengatasi</h3>
<ul><li>Tambah fitur yang informatif atau fitur interaksi/polinomial.</li><li>Pakai model yang lebih fleksibel (pohon lebih dalam, ensemble, kernel SVM).</li>
<li>Kurangi regularisasi (alpha lebih kecil, C lebih besar).</li><li>Latih lebih lama untuk model iteratif.</li></ul>
<p>Menambah data <b>tidak</b> banyak membantu underfitting, karena masalahnya ada pada kapasitas model.</p>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures
from sklearn.pipeline import make_pipeline
rng = np.random.default_rng(1)
x = rng.uniform(-3, 3, 200).reshape(-1, 1); y = x.ravel() ** 2 + rng.normal(0, 0.5, 200)
for nama, m in [("linear", LinearRegression()), ("polinomial 2", make_pipeline(PolynomialFeatures(2), LinearRegression()))]:
    m.fit(x[:150], y[:150])
    print(f"{nama:13} R2 latih {m.score(x[:150], y[:150]):.3f}  validasi {m.score(x[150:], y[150:]):.3f}")</code></pre>`,
    ringkasan: ['Underfitting: skor latih dan validasi sama-sama rendah.', 'Atasi dengan fitur lebih baik, model lebih fleksibel, atau regularisasi lebih lemah.', 'Menambah data tidak banyak membantu underfitting.'],
    tugas: '<p>Tulis fungsi <code>saran_underfitting(regularisasi_kuat, fitur_sedikit)</code> yang mengembalikan list saran: tambahkan <code>"kurangi regularisasi"</code> bila regularisasi kuat, <code>"tambah fitur"</code> bila fitur sedikit, dan selalu akhiri dengan <code>"coba model lebih fleksibel"</code>.</p>',
    starter: 'def saran_underfitting(regularisasi_kuat, fitur_sedikit):\n    return ["tambah data"]\n',
    solution: 'def saran_underfitting(regularisasi_kuat, fitur_sedikit):\n    saran = []\n    if regularisasi_kuat:\n        saran.append("kurangi regularisasi")\n    if fitur_sedikit:\n        saran.append("tambah fitur")\n    saran.append("coba model lebih fleksibel")\n    return saran\n',
    test: 'assert saran_underfitting(True, True) == ["kurangi regularisasi", "tambah fitur", "coba model lebih fleksibel"]\nassert saran_underfitting(False, False) == ["coba model lebih fleksibel"]',
  }),

  'k4-m7-b3': A({
    judul: 'Overfitting: Ciri dan Cara Mengatasinya',
    tujuan: 'Kamu bisa mengenali overfitting dan menguranginya dengan data, penyederhanaan, dan regularisasi.',
    isi: `<h3>Ciri</h3>
<p>Skor latih jauh lebih tinggi dari skor validasi. Model menghafal derau dan kebetulan di data latih. Sering terjadi bila model sangat fleksibel dan data sedikit, atau fitur jauh lebih banyak dari sampel.</p>
<h3>Cara mengatasi</h3>
<ul><li>Tambah data latih (bila memungkinkan).</li><li>Sederhanakan model: batasi kedalaman pohon, kurangi derajat polinomial, naikkan k pada KNN.</li>
<li>Regularisasi: alpha lebih besar, C lebih kecil.</li><li>Kurangi fitur yang tidak relevan.</li><li>Ensemble (random forest) dan early stopping.</li></ul>
<pre class="run"><code>from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
X, y = make_classification(n_samples=400, n_features=10, n_informative=4, flip_y=0.2, random_state=2)
X_l, X_v, y_l, y_v = train_test_split(X, y, random_state=0)
for k in [1, 5, 25]:
    m = KNeighborsClassifier(n_neighbors=k).fit(X_l, y_l)
    print(f"k={k:2}: latih {m.score(X_l, y_l):.3f}, validasi {m.score(X_v, y_v):.3f}, selisih {m.score(X_l, y_l) - m.score(X_v, y_v):.3f}")</code></pre>`,
    ringkasan: ['Overfitting: skor latih jauh di atas skor validasi.', 'Atasi dengan data lebih banyak, model lebih sederhana, regularisasi, atau ensemble.', 'Fitur tidak relevan memperbesar risiko overfitting.'],
    tugas: '<p>Tulis fungsi <code>selisih_skor(model, X_l, y_l, X_v, y_v)</code> yang melatih model dan mengembalikan selisih skor latih dikurangi skor validasi, dibulatkan 3 desimal.</p>',
    starter: 'def selisih_skor(model, X_l, y_l, X_v, y_v):\n    return 0.0\n',
    solution: 'def selisih_skor(model, X_l, y_l, X_v, y_v):\n    model.fit(X_l, y_l)\n    return round(model.score(X_l, y_l) - model.score(X_v, y_v), 3)\n',
    test: 'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = make_classification(n_samples=400, n_features=10, n_informative=4, flip_y=0.2, random_state=2)\nX_l, X_v, y_l, y_v = train_test_split(X, y, random_state=0)\nassert selisih_skor(KNeighborsClassifier(n_neighbors=1), X_l, y_l, X_v, y_v) > selisih_skor(KNeighborsClassifier(n_neighbors=25), X_l, y_l, X_v, y_v)',
  }),

  'k4-m7-b4': A({
    judul: 'Learning Curve: Apakah Menambah Data Akan Membantu?',
    tujuan: 'Kamu bisa membuat dan membaca learning curve untuk menentukan apakah perlu lebih banyak data atau model lain.',
    isi: `<h3>Learning curve</h3>
<p>Learning curve memplot skor latih dan validasi terhadap <b>ukuran data latih</b>.</p>
<ul><li>Kedua kurva bertemu di skor rendah: underfitting; menambah data tidak membantu, perbaiki model atau fitur.</li>
<li>Ada celah besar dan kurva validasi masih naik: overfitting yang bisa dikurangi dengan menambah data.</li>
<li>Kedua kurva bertemu di skor tinggi: model sudah baik.</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.datasets import load_digits
from sklearn.model_selection import learning_curve
from sklearn.tree import DecisionTreeClassifier
X, y = load_digits(return_X_y=True)
ukuran, latih, val = learning_curve(DecisionTreeClassifier(random_state=0), X, y, train_sizes=[0.1, 0.3, 0.6, 1.0], cv=5)
for n, l, v in zip(ukuran, latih.mean(axis=1), val.mean(axis=1)):
    print(f"{n:5} data: latih {l:.3f}, validasi {v:.3f}, celah {l - v:.3f}")</code></pre>`,
    ringkasan: ['Learning curve memplot skor terhadap ukuran data latih.', 'Celah besar dengan validasi yang terus naik berarti data tambahan membantu.', 'Dua kurva rendah yang bertemu berarti perlu model atau fitur lebih baik.'],
    tugas: '<p>Tulis fungsi <code>perlu_data_lagi(skor_val)</code> yang menerima list skor validasi dari ukuran data kecil ke besar dan mengembalikan <code>True</code> bila kenaikan dua titik terakhir masih lebih dari 0.01.</p>',
    starter: 'def perlu_data_lagi(skor_val):\n    return False\n',
    solution: 'def perlu_data_lagi(skor_val):\n    return skor_val[-1] - skor_val[-2] > 0.01\n',
    test: 'assert perlu_data_lagi([0.6, 0.7, 0.78]) is True and perlu_data_lagi([0.6, 0.8, 0.805]) is False',
  }),

  'k4-m7-b5': A({
    judul: 'Validation Curve: Menemukan Kerumitan yang Pas',
    tujuan: 'Kamu bisa membuat validation curve untuk satu hyperparameter dan memilih nilainya.',
    isi: `<h3>Validation curve</h3>
<p>Validation curve memplot skor latih dan validasi terhadap nilai satu <b>hyperparameter</b> yang mengatur kerumitan (kedalaman pohon, alpha, C, k). Di sisi sederhana keduanya rendah (underfitting); di sisi rumit skor latih terus naik tetapi validasi turun (overfitting). Pilih nilai di puncak kurva validasi.</p>
<pre class="run"><code>import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import validation_curve
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
nilai = [1, 2, 3, 4, 6, 8, 12]
latih, val = validation_curve(DecisionTreeClassifier(random_state=0), X, y, param_name="max_depth", param_range=nilai, cv=5)
for d, l, v in zip(nilai, latih.mean(axis=1), val.mean(axis=1)):
    print(f"max_depth={d:2}: latih {l:.3f}, validasi {v:.3f}")
print("terbaik:", nilai[int(np.argmax(val.mean(axis=1)))])</code></pre>`,
    ringkasan: ['Validation curve memplot skor terhadap satu hyperparameter.', 'Sisi sederhana underfitting, sisi rumit overfitting.', 'Pilih nilai dengan skor validasi tertinggi.'],
    tugas: '<p>Tulis fungsi <code>nilai_terbaik(nilai, skor_val)</code> yang mengembalikan nilai hyperparameter dengan skor validasi tertinggi; bila seri, pilih yang lebih sederhana (yang muncul lebih dulu).</p>',
    starter: 'def nilai_terbaik(nilai, skor_val):\n    return nilai[-1]\n',
    solution: 'def nilai_terbaik(nilai, skor_val):\n    return nilai[skor_val.index(max(skor_val))]\n',
    test: 'assert nilai_terbaik([1, 2, 3, 4], [0.8, 0.9, 0.9, 0.85]) == 2 and nilai_terbaik([5], [0.1]) == 5',
  }),

  'k4-m7-b6': A({
    judul: 'Validasi Silang untuk Mengukur Kestabilan Model',
    tujuan: 'Kamu bisa memakai simpangan baku skor validasi silang untuk menilai kestabilan dan membandingkan model dengan adil.',
    isi: `<h3>Rata-rata dan sebaran</h3>
<p>Dua model dengan rata-rata skor CV sama belum tentu sama baik: model dengan simpangan baku besar tidak stabil, hasilnya sangat tergantung data mana yang dipakai. Laporkan selalu <code>rata ± std</code>.</p>
<ul><li><code>RepeatedStratifiedKFold</code> mengulang k-fold beberapa kali dengan pengacakan berbeda untuk estimasi lebih mantap.</li>
<li><code>cross_validate(..., return_train_score=True)</code> sekaligus memberi skor latih untuk mendeteksi overfitting.</li></ul>
<pre class="run"><code>from sklearn.datasets import load_wine
from sklearn.model_selection import cross_validate, RepeatedStratifiedKFold
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
X, y = load_wine(return_X_y=True)
cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=3, random_state=0)
for m in [DecisionTreeClassifier(random_state=0), RandomForestClassifier(n_estimators=100, random_state=0)]:
    r = cross_validate(m, X, y, cv=cv, return_train_score=True)
    print(f"{type(m).__name__:24} latih {r['train_score'].mean():.3f}  validasi {r['test_score'].mean():.3f} ± {r['test_score'].std():.3f}")</code></pre>`,
    ringkasan: ['Laporkan skor CV sebagai rata-rata ± simpangan baku.', 'Simpangan baku besar menandakan model tidak stabil.', 'cross_validate dengan return_train_score mendeteksi overfitting.'],
    tugas: '<p>Tulis fungsi <code>lebih_stabil(skor_a, skor_b)</code> yang menerima dua list skor CV dan mengembalikan <code>"A"</code> atau <code>"B"</code> untuk model dengan simpangan baku populasi lebih kecil.</p>',
    starter: 'def lebih_stabil(skor_a, skor_b):\n    return "A"\n',
    solution: 'import statistics\n\ndef lebih_stabil(skor_a, skor_b):\n    return "A" if statistics.pstdev(skor_a) <= statistics.pstdev(skor_b) else "B"\n',
    test: 'assert lebih_stabil([0.9, 0.7, 0.95], [0.85, 0.86, 0.84]) == "B" and lebih_stabil([0.8, 0.8], [0.9, 0.7]) == "A"',
  }),

  'k4-m7-b7': A({
    judul: 'Regularisasi sebagai Rem Overfitting',
    tujuan: 'Kamu bisa mengatur kekuatan regularisasi pada regresi logistik dan Ridge untuk menyeimbangkan bias dan varians.',
    isi: `<h3>Hukuman kerumitan</h3>
<p>Regularisasi menambahkan hukuman terhadap koefisien yang besar sehingga model lebih sederhana dan tidak menghafal derau.</p>
<table><thead><tr><th>Model</th><th>Pengatur</th><th>Regularisasi lebih kuat bila</th></tr></thead><tbody>
<tr><td>Ridge, Lasso</td><td>alpha</td><td>alpha lebih besar</td></tr>
<tr><td>LogisticRegression, SVC</td><td>C</td><td>C lebih kecil</td></tr>
<tr><td>Pohon</td><td>max_depth, min_samples_leaf, ccp_alpha</td><td>kedalaman kecil, daun besar</td></tr></tbody></table>
<pre class="run"><code>from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_validate
X, y = make_classification(n_samples=120, n_features=60, n_informative=5, random_state=0)
for C in [100, 1, 0.05, 0.001]:
    r = cross_validate(LogisticRegression(C=C, max_iter=5000), X, y, cv=5, return_train_score=True)
    print(f"C={C:7}: latih {r['train_score'].mean():.3f}, validasi {r['test_score'].mean():.3f}")</code></pre>`,
    ringkasan: ['Regularisasi menghukum koefisien besar agar model lebih sederhana.', 'Alpha besar atau C kecil berarti regularisasi lebih kuat.', 'Terlalu kuat menyebabkan underfitting; cari titik seimbang.'],
    tugas: '<p>Tulis fungsi <code>lebih_kuat(model, nilai_a, nilai_b)</code> yang mengembalikan nilai mana (a atau b) yang memberi regularisasi lebih kuat: untuk model <code>"ridge"</code> atau <code>"lasso"</code> nilai lebih besar, untuk <code>"logistic"</code> atau <code>"svc"</code> nilai lebih kecil.</p>',
    starter: 'def lebih_kuat(model, nilai_a, nilai_b):\n    return max(nilai_a, nilai_b)\n',
    solution: 'def lebih_kuat(model, nilai_a, nilai_b):\n    if model in ("ridge", "lasso"):\n        return max(nilai_a, nilai_b)\n    return min(nilai_a, nilai_b)\n',
    test: 'assert lebih_kuat("ridge", 0.1, 10) == 10 and lebih_kuat("logistic", 0.1, 10) == 0.1 and lebih_kuat("svc", 5, 1) == 1',
  }),

  'k4-m7-b8': A({
    judul: 'Early Stopping, Data Tambahan, dan Ensemble',
    tujuan: 'Kamu mengenal early stopping pada model iteratif dan peran data tambahan serta ensemble dalam mengurangi overfitting.',
    isi: `<h3>Berhenti pada waktu yang tepat</h3>
<p>Model iteratif (gradient boosting, jaringan saraf) makin cocok dengan data latih setiap iterasi. <b>Early stopping</b> memantau skor validasi dan berhenti saat skor itu tidak membaik lagi selama beberapa iterasi.</p>
<ul><li><code>GradientBoostingClassifier(n_iter_no_change=10, validation_fraction=0.1)</code>.</li>
<li><code>MLPClassifier(early_stopping=True)</code>.</li></ul>
<h3>Data dan ensemble</h3>
<p>Lebih banyak data yang representatif adalah cara paling ampuh mengurangi varians. Ensemble seperti bagging (random forest) merata-ratakan banyak model sehingga varians turun.</p>
<pre class="run"><code>from sklearn.datasets import make_classification
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import train_test_split
X, y = make_classification(n_samples=1500, n_features=20, flip_y=0.1, random_state=0)
X_l, X_u, y_l, y_u = train_test_split(X, y, random_state=0)
penuh = GradientBoostingClassifier(n_estimators=500, random_state=0).fit(X_l, y_l)
henti = GradientBoostingClassifier(n_estimators=500, n_iter_no_change=10, validation_fraction=0.15, random_state=0).fit(X_l, y_l)
print("tanpa early stopping:", penuh.n_estimators_, "pohon, uji", round(penuh.score(X_u, y_u), 3))
print("dengan early stopping:", henti.n_estimators_, "pohon, uji", round(henti.score(X_u, y_u), 3))</code></pre>`,
    ringkasan: ['Early stopping berhenti saat skor validasi tidak membaik.', 'Data representatif tambahan mengurangi varians.', 'Ensemble bagging merata-ratakan model sehingga lebih stabil.'],
    tugas: '<p>Tulis fungsi <code>iterasi_berhenti(skor_val, kesabaran)</code> yang mengembalikan indeks iterasi terbaik (skor tertinggi pertama) bila setelahnya ada <code>kesabaran</code> iterasi berturut-turut tanpa perbaikan; bila tidak pernah berhenti, kembalikan indeks terakhir.</p>',
    starter: 'def iterasi_berhenti(skor_val, kesabaran):\n    return len(skor_val) - 1\n',
    solution: 'def iterasi_berhenti(skor_val, kesabaran):\n    terbaik, idx, tunggu = float("-inf"), 0, 0\n    for i, s in enumerate(skor_val):\n        if s > terbaik:\n            terbaik, idx, tunggu = s, i, 0\n        else:\n            tunggu += 1\n            if tunggu >= kesabaran:\n                return idx\n    return len(skor_val) - 1\n',
    test: 'assert iterasi_berhenti([0.6, 0.7, 0.72, 0.71, 0.70, 0.69], 3) == 2\nassert iterasi_berhenti([0.5, 0.6, 0.7], 2) == 2',
  }),

  'k4-m7-b9': A({
    judul: 'Studi Kasus: Mencari Kedalaman Pohon yang Pas',
    tujuan: 'Kamu bisa menggabungkan validation curve, validasi silang, dan data uji untuk memilih model yang tidak underfit maupun overfit.',
    isi: `<h3>Langkah</h3>
<ol><li>Sisihkan data uji.</li><li>Pada data latih, jalankan validation curve untuk <code>max_depth</code> dan <code>min_samples_leaf</code>.</li><li>Pilih kombinasi dengan skor validasi tertinggi dan selisih latih-validasi kecil.</li><li>Latih ulang pada seluruh data latih, nilai sekali di data uji.</li></ol>
<pre class="run"><code>import itertools
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, cross_validate
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.2, random_state=1, stratify=y)
hasil = []
for d, leaf in itertools.product([2, 3, 4, 6, None], [1, 5, 15]):
    r = cross_validate(DecisionTreeClassifier(max_depth=d, min_samples_leaf=leaf, random_state=0), X_l, y_l, cv=5, return_train_score=True)
    hasil.append((r["test_score"].mean(), r["train_score"].mean(), d, leaf))
val, lat, d, leaf = max(hasil, key=lambda h: h[0])
print(f"terbaik max_depth={d}, min_samples_leaf={leaf}: validasi {val:.3f}, latih {lat:.3f}")
akhir = DecisionTreeClassifier(max_depth=d, min_samples_leaf=leaf, random_state=0).fit(X_l, y_l)
print("skor uji akhir:", round(akhir.score(X_u, y_u), 3))</code></pre>`,
    ringkasan: ['Sisihkan data uji, pilih hyperparameter dengan validasi silang di data latih.', 'Perhatikan skor validasi dan selisih latih-validasi.', 'Nilai sekali di data uji setelah model final dipilih.'],
    tugas: '<p>Tulis fungsi <code>pilih_kombinasi(hasil)</code> yang menerima list tuple <code>(skor_val, skor_latih, param)</code> dan mengembalikan param dengan skor validasi tertinggi; bila seri, pilih yang selisih latih-validasinya lebih kecil.</p>',
    starter: 'def pilih_kombinasi(hasil):\n    return hasil[0][2]\n',
    solution: 'def pilih_kombinasi(hasil):\n    return max(hasil, key=lambda h: (h[0], -(h[1] - h[0])))[2]\n',
    test: 'h = [(0.90, 1.00, "dalam"), (0.92, 0.95, "sedang"), (0.92, 0.99, "lebih dalam"), (0.80, 0.81, "dangkal")]\nassert pilih_kombinasi(h) == "sedang"',
  }),

  'k4-m7-b10': UJI('Overfitting dan Underfitting', [
    ['Skor latih 0.65 dan validasi 0.63 menandakan...', ['Overfitting', 'Underfitting', 'Model sempurna', 'Kebocoran data'], 1, 'Keduanya rendah: model kurang mampu menangkap pola.'],
    ['Skor latih 1.00 dan validasi 0.72 menandakan...', ['Underfitting', 'Overfitting', 'Pas', 'Data tidak seimbang'], 1, 'Model menghafal data latih.'],
    ['Varians tinggi berarti model...', ['Terlalu sederhana', 'Sangat peka terhadap data latih tertentu', 'Tidak punya parameter', 'Selalu akurat'], 1, 'Hasil berubah banyak bila dilatih pada sampel berbeda.'],
    ['Cara yang TIDAK banyak membantu underfitting adalah...', ['Menambah fitur informatif', 'Memakai model lebih fleksibel', 'Menambah data latih', 'Mengurangi regularisasi'], 2, 'Masalah underfitting ada pada kapasitas model.'],
    ['Learning curve memplot skor terhadap...', ['Nilai hyperparameter', 'Ukuran data latih', 'Jumlah fitur', 'Waktu'], 1, 'Validation curve yang memplot terhadap hyperparameter.'],
    ['Pada validation curve, sisi hyperparameter yang sangat rumit biasanya menunjukkan...', ['Underfitting', 'Overfitting', 'Skor validasi tertinggi', 'Tidak ada perubahan'], 1, 'Skor latih tinggi tetapi validasi turun.'],
    ['Pada LogisticRegression, regularisasi lebih kuat berarti...', ['C lebih besar', 'C lebih kecil', 'max_iter lebih besar', 'Tidak bisa diatur'], 1, 'C adalah kebalikan kekuatan regularisasi.'],
    ['Early stopping menghentikan pelatihan saat...', ['Skor latih mencapai 1', 'Skor validasi tidak membaik selama beberapa iterasi', 'Data habis', 'Waktu 1 menit'], 1, 'Mencegah model terus menghafal data latih.'],
    ['Simpangan baku skor CV yang besar menandakan...', ['Model stabil', 'Model tidak stabil antar pembagian data', 'Underfitting pasti', 'Data uji bocor'], 1, 'Kinerja sangat bergantung pada data yang dipakai.'],
  ]),
});
