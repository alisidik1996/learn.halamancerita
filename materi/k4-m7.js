// Kelas 4 (ML), Modul 7: Overfitting dan Underfitting (9 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m7-b1': ART(
    'Kamu memahami trade-off bias dan varians serta bisa mendiagnosis model dari skor latih dan uji.',
    `<h3>Bias dan varians</h3>
<ul><li><b>Bias tinggi</b>: model terlalu sederhana, salah secara sistematis (underfitting).</li><li><b>Varians tinggi</b>: model terlalu peka pada data latih, berubah drastis bila datanya berganti (overfitting).</li></ul>
<p>Model yang baik menyeimbangkan keduanya. Diagnosis cepat: bandingkan skor latih dan uji. Latih tinggi dan uji jauh lebih rendah berarti overfitting. Keduanya rendah berarti underfitting.</p>
<pre class="run"><code>def diagnosis(latih, uji):
    if latih - uji &gt; 0.1:
        return "overfitting"
    if latih &lt; 0.7 and uji &lt; 0.7:
        return "underfitting"
    return "baik"
print(diagnosis(0.99, 0.75), diagnosis(0.6, 0.58), diagnosis(0.9, 0.88))</code></pre>`,
    ['Bias tinggi menyebabkan underfitting, varians tinggi menyebabkan overfitting.', 'Bandingkan skor latih dan uji untuk mendiagnosis.', 'Tujuannya keseimbangan, yaitu model yang menggeneralisasi.'],
    '<p>Lengkapi <code>diagnosis(latih, uji)</code> seperti contoh (selisih lebih dari 0.1 berarti overfitting; keduanya di bawah 0.7 berarti underfitting; selain itu baik).</p>',
    'def diagnosis(latih, uji):\n    return None\n\nprint(diagnosis(0.9, 0.9))\n',
    'def diagnosis(latih, uji):\n    if latih - uji > 0.1:\n        return "overfitting"\n    if latih < 0.7 and uji < 0.7:\n        return "underfitting"\n    return "baik"\n\nprint(diagnosis(0.9, 0.9))\n',
    'assert diagnosis(0.99, 0.75) == "overfitting"\nassert diagnosis(0.6, 0.58) == "underfitting"\nassert diagnosis(0.9, 0.88) == "baik"\nassert diagnosis(0.9, 0.8) == "baik"'),

  'k4-m7-b2': ART(
    'Kamu bisa mengenali underfitting lewat model yang terlalu sederhana untuk datanya.',
    `<h3>Garis lurus untuk data melengkung</h3>
<p>Underfitting terjadi bila model tidak cukup fleksibel menangkap pola: garis lurus untuk data berbentuk parabola, pohon sangat dangkal, atau fitur yang terlalu sedikit. Ciri: error tinggi <b>di data latih juga</b>. Obat: model lebih fleksibel, fitur lebih baik, regularisasi lebih longgar, atau latih lebih lama.</p>
<pre class="run"><code>import numpy as np
x = np.linspace(-3, 3, 30)
y = x ** 2
garis = np.polyval(np.polyfit(x, y, 1), x)
print(round(float(((y - garis) ** 2).mean()), 2))</code></pre>`,
    ['Underfitting berarti model terlalu sederhana untuk polanya.', 'Ciri khas: error tinggi pada data latih juga.', 'Obat: model lebih fleksibel, fitur lebih baik, atau regularisasi lebih longgar.'],
    '<p>Tulis <code>mse_polyfit(x, y, derajat)</code> yang mencocokkan polinomial berderajat <code>derajat</code> (<code>np.polyfit</code>) pada data lalu mengembalikan MSE pada data yang sama, dibulatkan 4 desimal.</p>',
    'import numpy as np\n\ndef mse_polyfit(x, y, derajat):\n    return 0.0\n\nprint(mse_polyfit([1, 2, 3], [1, 4, 9], 1))\n',
    'import numpy as np\n\ndef mse_polyfit(x, y, derajat):\n    x, y = np.array(x, dtype=float), np.array(y, dtype=float)\n    pred = np.polyval(np.polyfit(x, y, derajat), x)\n    return round(float(((y - pred) ** 2).mean()), 4)\n\nprint(mse_polyfit([1, 2, 3], [1, 4, 9], 1))\n',
    'x = list(range(-3, 4))\ny = [v * v for v in x]\nassert mse_polyfit(x, y, 1) == 12.0\nassert mse_polyfit(x, y, 2) == 0.0'),

  'k4-m7-b3': ART(
    'Kamu bisa mendemonstrasikan overfitting: error latih mengecil sementara error uji membesar.',
    `<h3>Model yang menghafal</h3>
<p>Dengan derajat polinomial yang tinggi, kurva bisa melewati hampir semua titik latih (error latih kecil) tetapi berayun liar di antaranya, sehingga error pada data baru besar. Semakin kompleks model, semakin kecil error latih, tetapi error uji turun lalu naik kembali. Titik terendah error uji adalah kompleksitas ideal.</p>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(0)
xl = np.linspace(0, 1, 10); yl = np.sin(2 * np.pi * xl) + rng.normal(0, 0.2, 10)
xu = np.linspace(0.02, 0.98, 50); yu = np.sin(2 * np.pi * xu)
for d in [1, 3, 9]:
    c = np.polyfit(xl, yl, d)
    print(d, round(((yl - np.polyval(c, xl)) ** 2).mean(), 3), round(((yu - np.polyval(c, xu)) ** 2).mean(), 3))</code></pre>`,
    ['Model kompleks menekan error latih tetapi error uji bisa naik.', 'Error uji terendah menunjukkan kompleksitas yang ideal.', 'Kurva yang berayun liar adalah ciri overfitting.'],
    '<p>Tulis <code>mse_latih_uji(derajat)</code> yang membangkitkan data seperti contoh (seed 0), mencocokkan polinomial berderajat <code>derajat</code> pada data latih, dan mengembalikan <code>(mse_latih, mse_uji)</code> dibulatkan 3 desimal.</p>',
    'import numpy as np\n\ndef mse_latih_uji(derajat):\n    return 0.0, 0.0\n\nprint(mse_latih_uji(3))\n',
    'import numpy as np\n\ndef mse_latih_uji(derajat):\n    rng = np.random.default_rng(0)\n    xl = np.linspace(0, 1, 10)\n    yl = np.sin(2 * np.pi * xl) + rng.normal(0, 0.2, 10)\n    xu = np.linspace(0.02, 0.98, 50)\n    yu = np.sin(2 * np.pi * xu)\n    c = np.polyfit(xl, yl, derajat)\n    return round(float(((yl - np.polyval(c, xl)) ** 2).mean()), 3), round(float(((yu - np.polyval(c, xu)) ** 2).mean()), 3)\n\nprint(mse_latih_uji(3))\n',
    'l1, u1 = mse_latih_uji(1)\nl3, u3 = mse_latih_uji(3)\nl9, u9 = mse_latih_uji(9)\nassert l9 < l3 < l1, "error latih turun saat derajat naik"\nassert u9 > u3, "derajat 9 overfitting"\nassert u1 > u3, "derajat 1 underfitting"'),

  'k4-m7-b4': ART(
    'Kamu bisa membaca learning curve untuk memutuskan apakah menambah data akan membantu.',
    `<h3>Learning curve</h3>
<p>Kurva belajar memplot skor latih dan uji terhadap jumlah data latih. Bila kedua kurva rendah dan bertemu, model underfitting dan menambah data tidak membantu (butuh model lebih kuat). Bila ada celah besar antara latih (tinggi) dan uji (rendah) yang menyempit saat data bertambah, model overfitting dan data tambahan membantu.</p>
<pre class="run"><code>latih = [1.0, 0.99, 0.97, 0.96]
uji = [0.70, 0.78, 0.84, 0.88]
print([round(a - b, 2) for a, b in zip(latih, uji)])</code></pre>`,
    ['Learning curve memplot skor terhadap jumlah data latih.', 'Dua kurva rendah dan bertemu: underfitting, tambah data tidak membantu.', 'Celah besar yang menyempit: overfitting, tambah data membantu.'],
    '<p>Tulis <code>celah_belajar(latih, uji)</code> yang mengembalikan <code>(celah, menyempit)</code>: list selisih <code>latih - uji</code> (2 desimal) dan <code>True</code> bila celah terakhir lebih kecil dari celah pertama.</p>',
    'def celah_belajar(latih, uji):\n    return [], False\n\nprint(celah_belajar([1.0], [0.5]))\n',
    'def celah_belajar(latih, uji):\n    celah = [round(a - b, 2) for a, b in zip(latih, uji)]\n    return celah, celah[-1] < celah[0]\n\nprint(celah_belajar([1.0], [0.5]))\n',
    'assert celah_belajar([1.0, 0.99, 0.97, 0.96], [0.70, 0.78, 0.84, 0.88]) == ([0.3, 0.21, 0.13, 0.08], True)\nassert celah_belajar([0.6, 0.6], [0.5, 0.6])[1] is True\nassert celah_belajar([0.9, 0.95], [0.8, 0.7])[1] is False'),

  'k4-m7-b5': ART(
    'Kamu bisa memakai validation curve untuk memilih nilai hyperparameter yang menyeimbangkan bias dan varians.',
    `<h3>Validation curve</h3>
<p>Ubah satu hyperparameter (misalnya kedalaman pohon) dan catat skor latih serta skor validasi. Pada awalnya keduanya naik; setelah titik tertentu skor latih terus naik sedangkan skor validasi turun. Pilih nilai dengan skor validasi tertinggi.</p>
<pre class="run"><code>skor = {1: 0.82, 3: 0.91, 5: 0.93, 10: 0.90, 20: 0.88}
print(max(skor, key=skor.get))</code></pre>`,
    ['Validation curve mengubah satu hyperparameter dan membandingkan skor.', 'Skor validasi biasanya naik lalu turun saat model terlalu kompleks.', 'Pilih nilai dengan skor validasi tertinggi.'],
    '<p>Tulis <code>parameter_terbaik(skor_validasi)</code>: dictionary nilai parameter ke skor validasi. Kembalikan parameter dengan skor tertinggi; bila seri, parameter terkecil (lebih sederhana).</p>',
    'def parameter_terbaik(skor_validasi):\n    return None\n\nprint(parameter_terbaik({1: 0.5}))\n',
    'def parameter_terbaik(skor_validasi):\n    return min(skor_validasi, key=lambda p: (-skor_validasi[p], p))\n\nprint(parameter_terbaik({1: 0.5}))\n',
    'assert parameter_terbaik({1: 0.82, 3: 0.91, 5: 0.93, 10: 0.90}) == 5\nassert parameter_terbaik({10: 0.9, 3: 0.9, 5: 0.8}) == 3'),

  'k4-m7-b6': ART(
    'Kamu bisa meringkas hasil cross-validation dengan rata-rata dan simpangan baku skor.',
    `<h3>Seberapa stabil modelnya?</h3>
<p>Cross-validation memberi k skor. Laporkan <b>rata-rata</b> dan <b>simpangan baku</b>: rata-rata menunjukkan performa, simpangan baku menunjukkan kestabilan. Simpangan baku besar berarti performa sangat bergantung pada pembagian data, dan skor tunggal tidak bisa dipercaya.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
s = cross_val_score(DecisionTreeClassifier(random_state=0), X, y, cv=5)
print(s.round(3), round(s.mean(), 3), round(s.std(), 3))</code></pre>`,
    ['Cross-validation menghasilkan k skor.', 'Laporkan rata-rata (performa) dan simpangan baku (kestabilan).', 'Simpangan baku besar berarti skor tunggal tidak dapat dipercaya.'],
    '<p>Tulis <code>ringkas_cv(skor)</code> yang mengembalikan <code>(rata, simpangan_baku_populasi)</code> dibulatkan 3 desimal.</p>',
    'import numpy as np\n\ndef ringkas_cv(skor):\n    return 0.0, 0.0\n\nprint(ringkas_cv([0.9, 0.95]))\n',
    'import numpy as np\n\ndef ringkas_cv(skor):\n    a = np.array(skor, dtype=float)\n    return round(float(a.mean()), 3), round(float(a.std()), 3)\n\nprint(ringkas_cv([0.9, 0.95]))\n',
    'assert ringkas_cv([0.9, 0.95]) == (0.925, 0.025)\nassert ringkas_cv([0.8, 0.8, 0.8]) == (0.8, 0.0)'),

  'k4-m7-b7': ART(
    'Kamu bisa menunjukkan bahwa regularisasi mengurangi overfitting pada model yang terlalu fleksibel.',
    `<h3>Regularisasi sebagai rem</h3>
<p>Pada regresi polinomial berderajat tinggi, koefisien menjadi sangat besar dan kurva berayun. Ridge menambah penalti pada besar koefisien sehingga kurva lebih halus dan error uji lebih rendah. Alpha adalah hyperparameter yang perlu disetel.</p>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LinearRegression, Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

rng = np.random.default_rng(0)
x = np.sort(rng.uniform(0, 1, 15)).reshape(-1, 1)
y = np.sin(2 * np.pi * x).ravel() + rng.normal(0, 0.2, 15)
xu = np.linspace(0.05, 0.95, 60).reshape(-1, 1); yu = np.sin(2 * np.pi * xu).ravel()
for m in [LinearRegression(), Ridge(alpha=0.01)]:
    p = make_pipeline(PolynomialFeatures(10), StandardScaler(), m).fit(x, y)
    print(type(m).__name__, round(float(((yu - p.predict(xu)) ** 2).mean()), 3))</code></pre>`,
    ['Model fleksibel tanpa batas menghasilkan koefisien besar dan kurva berayun.', 'Ridge menambah penalti sehingga kurva lebih halus.', 'Alpha adalah hyperparameter yang perlu disetel.'],
    '<p>Tulis <code>bandingkan_ridge()</code> yang membangkitkan data seperti contoh dan mengembalikan <code>(mse_ols, mse_ridge)</code> pada data uji (float, 3 desimal) untuk <code>LinearRegression</code> dan <code>Ridge(alpha=0.01)</code> pada pipeline polinomial derajat 10.</p>',
    'import numpy as np\nfrom sklearn.linear_model import LinearRegression, Ridge\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\n\ndef bandingkan_ridge():\n    return 0.0, 0.0\n\nprint(bandingkan_ridge())\n',
    'import numpy as np\nfrom sklearn.linear_model import LinearRegression, Ridge\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\n\ndef bandingkan_ridge():\n    rng = np.random.default_rng(0)\n    x = np.sort(rng.uniform(0, 1, 15)).reshape(-1, 1)\n    y = np.sin(2 * np.pi * x).ravel() + rng.normal(0, 0.2, 15)\n    xu = np.linspace(0.05, 0.95, 60).reshape(-1, 1)\n    yu = np.sin(2 * np.pi * xu).ravel()\n    hasil = []\n    for m in [LinearRegression(), Ridge(alpha=0.01)]:\n        p = make_pipeline(PolynomialFeatures(10), StandardScaler(), m).fit(x, y)\n        hasil.append(round(float(((yu - p.predict(xu)) ** 2).mean()), 3))\n    return tuple(hasil)\n\nprint(bandingkan_ridge())\n',
    'ols, ridge = bandingkan_ridge()\nassert ridge < ols, "Ridge harus lebih baik pada data uji"'),

  'k4-m7-b8': ART(
    'Kamu memahami early stopping dan pruning sebagai cara menghentikan model sebelum menghafal.',
    `<h3>Berhenti pada waktu yang tepat</h3>
<p><b>Early stopping</b>: pada pelatihan iteratif (boosting, jaringan saraf), pantau skor validasi dan hentikan bila tidak membaik selama beberapa putaran ("kesabaran"). <b>Pruning</b>: memangkas cabang pohon yang tidak menambah generalisasi (<code>ccp_alpha</code>). <b>Dropout</b> pada jaringan saraf mematikan sebagian neuron acak saat latihan. Semuanya membatasi kompleksitas efektif model.</p>
<pre class="run"><code>val = [0.60, 0.70, 0.75, 0.74, 0.73, 0.72]
terbaik, sabar, tunggu = 0, 2, 0
for i, v in enumerate(val):
    if v &gt; val[terbaik]:
        terbaik, tunggu = i, 0
    else:
        tunggu += 1
        if tunggu &gt;= sabar:
            break
print(terbaik)</code></pre>`,
    ['Early stopping berhenti ketika skor validasi tidak membaik lagi.', 'Pruning memangkas cabang pohon yang tidak membantu generalisasi.', 'Dropout mematikan sebagian neuron acak saat latihan.'],
    '<p>Tulis <code>early_stopping(skor_val, sabar)</code> yang mengembalikan indeks skor validasi terbaik yang ditemukan sebelum perulangan dihentikan: berhenti bila <code>sabar</code> putaran berturut-turut tidak melampaui skor terbaik.</p>',
    'def early_stopping(skor_val, sabar):\n    return 0\n\nprint(early_stopping([0.5, 0.6], 2))\n',
    'def early_stopping(skor_val, sabar):\n    terbaik, tunggu = 0, 0\n    for i, v in enumerate(skor_val):\n        if v > skor_val[terbaik]:\n            terbaik, tunggu = i, 0\n        elif i > 0:\n            tunggu += 1\n            if tunggu >= sabar:\n                break\n    return terbaik\n\nprint(early_stopping([0.5, 0.6], 2))\n',
    'assert early_stopping([0.60, 0.70, 0.75, 0.74, 0.73, 0.72], 2) == 2\nassert early_stopping([0.5, 0.6, 0.7, 0.8], 2) == 3\nassert early_stopping([0.5, 0.4, 0.3, 0.9], 2) == 0\nassert early_stopping([0.5, 0.4, 0.9], 3) == 2'),

  'k4-m7-b9': ART(
    'Kamu bisa menyetel kompleksitas model dengan validasi silang pada studi kasus nyata.',
    `<h3>Studi kasus: kedalaman pohon yang pas</h3>
<p>Untuk data diagnosis kanker, kita coba beberapa kedalaman pohon dan menilainya dengan 5-fold cross-validation. Kedalaman sangat dangkal underfit, tanpa batas overfit; biasanya ada kedalaman menengah yang terbaik.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
for d in [1, 2, 3, 5, None]:
    s = cross_val_score(DecisionTreeClassifier(max_depth=d, random_state=0), X, y, cv=5).mean()
    print(d, round(s, 3))</code></pre>`,
    ['Gunakan cross-validation untuk menilai beberapa tingkat kompleksitas.', 'Kedalaman terlalu dangkal underfit dan tanpa batas overfit.', 'Pilih kedalaman dengan skor validasi terbaik dan sederhana.'],
    '<p>Tulis <code>kedalaman_terbaik(kandidat)</code> yang menilai tiap kedalaman di <code>kandidat</code> dengan <code>cross_val_score(..., cv=5).mean()</code> pada breast cancer (<code>DecisionTreeClassifier(max_depth=d, random_state=0)</code>) dan mengembalikan kedalaman dengan skor tertinggi (seri: yang pertama di daftar).</p>',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef kedalaman_terbaik(kandidat):\n    return kandidat[0]\n\nprint(kedalaman_terbaik([1, 3]))\n',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef kedalaman_terbaik(kandidat):\n    X, y = load_breast_cancer(return_X_y=True)\n    skor = [cross_val_score(DecisionTreeClassifier(max_depth=d, random_state=0), X, y, cv=5).mean() for d in kandidat]\n    return kandidat[skor.index(max(skor))]\n\nprint(kedalaman_terbaik([1, 3]))\n',
    'k = kedalaman_terbaik([1, 2, 3, 5, None])\nassert k in (2, 3, 5)\nassert kedalaman_terbaik([1]) == 1'),

  'k4-m7-b10': UJI('Overfitting dan Underfitting', [
    ['Skor latih 0.99 dan skor uji 0.72 menandakan...', ['Underfitting', 'Overfitting', 'Model ideal', 'Data uji terlalu mudah'], 1, 'Selisih besar antara latih dan uji menunjukkan model menghafal data latih.'],
    ['Skor latih 0.55 dan uji 0.54 menandakan...', ['Overfitting', 'Underfitting', 'Model ideal', 'Kebocoran data'], 1, 'Keduanya rendah berarti model terlalu sederhana untuk menangkap pola.'],
    ['Bias tinggi umumnya terkait dengan...', ['Overfitting', 'Underfitting', 'Data bersih', 'Learning rate'], 1, 'Model terlalu sederhana salah secara sistematis (bias tinggi).'],
    ['Varians tinggi berarti...', ['Model stabil', 'Model sangat peka terhadap data latih', 'Model terlalu sederhana', 'Tidak ada data uji'], 1, 'Model berubah drastis bila data latih berganti, ciri overfitting.'],
    ['Pada learning curve, celah besar yang menyempit saat data bertambah menunjukkan...', ['Underfitting', 'Overfitting yang terbantu oleh data tambahan', 'Model sempurna', 'Bug'], 1, 'Menambah data mengurangi kecenderungan menghafal sehingga skor uji naik.'],
    ['Cara membatasi overfitting pada pohon adalah...', ['Menambah kedalaman', 'Membatasi max_depth atau memangkas pohon', 'Menghapus data uji', 'Menambah fitur acak'], 1, 'Membatasi kompleksitas pohon mencegahnya menghafal.'],
    ['Regularisasi Ridge membantu karena...', ['Menaikkan koefisien', 'Menahan koefisien agar tidak terlalu besar', 'Menambah data', 'Menghapus fitur'], 1, 'Penalti pada besar koefisien membuat model lebih halus dan menggeneralisasi lebih baik.'],
    ['Early stopping menghentikan pelatihan ketika...', ['Skor latih mencapai 1', 'Skor validasi tidak membaik selama beberapa putaran', 'Data habis', 'Seed berubah'], 1, 'Berhenti sebelum model mulai menghafal data latih.'],
    ['Simpangan baku skor cross-validation yang besar berarti...', ['Performa stabil', 'Performa sangat bergantung pada pembagian data', 'Model sempurna', 'Data seimbang'], 1, 'Skor tunggal tidak dapat dipercaya bila variasi antar fold besar.'],
    ['Validation curve dipakai untuk...', ['Mengganti data', 'Memilih nilai hyperparameter dengan skor validasi terbaik', 'Menghitung akurasi uji akhir saja', 'Menskalakan fitur'], 1, 'Dengan mengubah satu hyperparameter dan melihat skor validasi, kita menemukan kompleksitas yang pas.'],
  ]),
});
