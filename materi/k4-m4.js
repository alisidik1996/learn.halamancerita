// Kelas 4 Machine Learning, Modul 4: Supervised Learning - Regresi.
// Urutan: konsep -> regresi linear sederhana -> berganda -> fungsi biaya -> gradient descent -> polinomial -> Ridge/Lasso -> metrik
//         -> analisis residual -> model pohon untuk regresi -> scaling & regularisasi -> studi kasus -> ujian.
Object.assign(window.MATERI, {
  'k4-m4-b1': A({
    judul: 'Konsep Regresi: Memprediksi Nilai Kontinu',
    tujuan: 'Kamu memahami tugas regresi, contohnya di industri, dan baseline rata-rata.',
    isi: `<h3>Regresi</h3>
<p>Regresi memprediksi <b>angka kontinu</b>: harga rumah, permintaan barang, waktu pengiriman, pendapatan bulan depan. Model belajar fungsi <code>y ≈ f(X)</code>. Galat (residual) adalah <code>y - ŷ</code>.</p>
<p>Baseline regresi adalah menebak <b>rata-rata</b> (atau median) target untuk semua sampel. Model yang baik harus galatnya jauh lebih kecil dari baseline ini.</p>
<pre class="run"><code>from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
X, y = load_diabetes(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.25, random_state=0)
for m in [DummyRegressor(strategy="mean"), LinearRegression()]:
    pred = m.fit(X_l, y_l).predict(X_u)
    print(type(m).__name__, "MAE:", round(mean_absolute_error(y_u, pred), 1))</code></pre>`,
    ringkasan: ['Regresi memprediksi nilai kontinu.', 'Residual adalah selisih nilai asli dan prediksi.', 'Baseline regresi adalah menebak rata-rata target.'],
    tugas: '<p>Tulis fungsi <code>mae_baseline(y_latih, y_uji)</code> yang mengembalikan MAE bila semua data uji ditebak dengan rata-rata y_latih, dibulatkan 2 desimal.</p>',
    starter: 'def mae_baseline(y_latih, y_uji):\n    return 0.0\n',
    solution: 'def mae_baseline(y_latih, y_uji):\n    rata = sum(y_latih) / len(y_latih)\n    return round(sum(abs(v - rata) for v in y_uji) / len(y_uji), 2)\n',
    test: 'assert mae_baseline([10, 20, 30], [20, 40]) == 10.0\nassert mae_baseline([5], [5, 5]) == 0.0',
  }),

  'k4-m4-b2': A({
    judul: 'Regresi Linear Sederhana dan Metode Kuadrat Terkecil',
    tujuan: 'Kamu bisa menghitung garis regresi y = a + bx dengan rumus kuadrat terkecil dan menafsirkan koefisiennya.',
    isi: `<h3>Garis terbaik</h3>
<p>Regresi linear sederhana mencari garis <code>ŷ = a + b·x</code> yang meminimalkan jumlah kuadrat galat. Rumus tertutupnya:</p>
<p><code>b = Σ(x - x̄)(y - ȳ) / Σ(x - x̄)²</code>, <code>a = ȳ - b·x̄</code></p>
<p>Tafsiran: setiap kenaikan x satu satuan, y naik b satuan rata-rata. <code>a</code> adalah nilai y saat x = 0 (tidak selalu bermakna).</p>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LinearRegression
luas = np.array([36, 45, 54, 60, 72, 90])
harga = np.array([340, 410, 470, 520, 640, 790])     # juta
b = ((luas - luas.mean()) * (harga - harga.mean())).sum() / ((luas - luas.mean()) ** 2).sum()
a = harga.mean() - b * luas.mean()
print("manual: a =", round(a, 2), "b =", round(b, 3))
m = LinearRegression().fit(luas.reshape(-1, 1), harga)
print("sklearn:", round(m.intercept_, 2), round(m.coef_[0], 3))
print("rumah 80 m2 ≈ Rp", round(m.predict([[80]])[0]), "juta")</code></pre>`,
    ringkasan: ['Regresi linear sederhana memodelkan ŷ = a + b·x.', 'Kuadrat terkecil meminimalkan jumlah kuadrat galat.', 'b adalah perubahan rata-rata y untuk kenaikan x satu satuan.'],
    tugas: '<p>Tulis fungsi <code>garis_regresi(x, y)</code> tanpa scikit-learn yang mengembalikan tuple <code>(a, b)</code> dibulatkan 3 desimal.</p>',
    starter: 'def garis_regresi(x, y):\n    return (0.0, 0.0)\n',
    solution: 'def garis_regresi(x, y):\n    mx, my = sum(x) / len(x), sum(y) / len(y)\n    b = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / sum((xi - mx) ** 2 for xi in x)\n    return (round(my - b * mx, 3), round(b, 3))\n',
    test: 'assert garis_regresi([1, 2, 3], [3, 5, 7]) == (1.0, 2.0)\nassert garis_regresi([0, 1, 2, 3], [1, 3, 2, 5]) == (1.1, 1.1)',
  }),

  'k4-m4-b3': A({
    judul: 'Regresi Linear Berganda',
    tujuan: 'Kamu bisa melatih regresi dengan banyak fitur, menafsirkan koefisiennya, dan mewaspadai multikolinearitas.',
    isi: `<h3>Banyak fitur</h3>
<p><code>ŷ = b₀ + b₁x₁ + b₂x₂ + ... + bₙxₙ</code>. Setiap koefisien bᵢ menunjukkan perubahan y untuk kenaikan xᵢ satu satuan <b>dengan fitur lain tetap</b>.</p>
<ul><li>Koefisien hanya bisa dibandingkan besarnya bila fitur distandarkan.</li>
<li><b>Multikolinearitas</b>: fitur saling berkorelasi tinggi (luas bangunan dan jumlah kamar) membuat koefisien tidak stabil dan sulit ditafsirkan, walau prediksi tetap baik.</li>
<li>Asumsi: hubungan linear, galat independen, varians galat konstan.</li></ul>
<pre class="run"><code>import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
rng = np.random.default_rng(1)
n = 200
df = pd.DataFrame({"luas": rng.uniform(30, 150, n), "jarak_km": rng.uniform(1, 30, n), "umur_bangunan": rng.uniform(0, 40, n)})
df["harga"] = 50 + 6 * df["luas"] - 4 * df["jarak_km"] - 2 * df["umur_bangunan"] + rng.normal(0, 30, n)
m = LinearRegression().fit(df[["luas", "jarak_km", "umur_bangunan"]], df["harga"])
print(dict(zip(m.feature_names_in_, m.coef_.round(2))), round(m.intercept_, 1))
print("korelasi antar fitur:\\n", df.drop(columns="harga").corr().round(2))</code></pre>`,
    ringkasan: ['Regresi berganda memakai banyak fitur dengan satu koefisien per fitur.', 'Koefisien berarti pengaruh fitur dengan fitur lain tetap.', 'Multikolinearitas membuat koefisien tidak stabil.'],
    tugas: '<p>Tulis fungsi <code>koef_berganda(df, fitur, target)</code> yang melatih LinearRegression dan mengembalikan dictionary <code>{fitur: koefisien}</code> dibulatkan 1 desimal.</p>',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef koef_berganda(df, fitur, target):\n    return {}\n',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef koef_berganda(df, fitur, target):\n    m = LinearRegression().fit(df[fitur], df[target])\n    return {f: round(float(c), 1) for f, c in zip(fitur, m.coef_)}\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3, 4, 5], "b": [2, 1, 4, 3, 5]})\ndf["y"] = 3 * df["a"] - 2 * df["b"] + 1\nassert koef_berganda(df, ["a", "b"], "y") == {"a": 3.0, "b": -2.0}',
  }),

  'k4-m4-b4': A({
    judul: 'Fungsi Biaya: MSE sebagai Ukuran Kesalahan',
    tujuan: 'Kamu memahami fungsi biaya Mean Squared Error dan kenapa pelatihan berarti meminimalkannya.',
    isi: `<h3>Fungsi biaya</h3>
<p>Pelatihan adalah mencari parameter yang membuat <b>fungsi biaya</b> sekecil mungkin. Untuk regresi linear, biayanya <b>MSE</b>: <code>J(a, b) = (1/n) Σ (yᵢ - (a + b·xᵢ))²</code>.</p>
<ul><li>Kuadrat membuat galat positif dan menghukum galat besar lebih berat.</li>
<li>Akibatnya MSE peka terhadap outlier. Alternatif: MAE (absolut) atau Huber loss.</li>
<li>Bentuk MSE terhadap parameter seperti mangkuk; titik terendahnya adalah solusi terbaik.</li></ul>
<pre class="run"><code>import numpy as np
x = np.array([1, 2, 3, 4]); y = np.array([3, 5, 7, 9])
def mse(a, b):
    return ((y - (a + b * x)) ** 2).mean()
for b in [1.0, 1.5, 2.0, 2.5, 3.0]:
    print(f"b={b}: MSE={mse(1, b):.2f}")</code></pre>
<p>MSE terkecil (0) ada di b = 2, yaitu kemiringan garis yang sebenarnya.</p>`,
    ringkasan: ['Pelatihan meminimalkan fungsi biaya.', 'MSE adalah rata-rata kuadrat galat dan menghukum galat besar.', 'MSE peka outlier; MAE atau Huber lebih tahan.'],
    tugas: '<p>Tulis fungsi <code>mse(y_asli, y_pred)</code> tanpa library yang mengembalikan Mean Squared Error dibulatkan 3 desimal.</p>',
    starter: 'def mse(y_asli, y_pred):\n    return 0.0\n',
    solution: 'def mse(y_asli, y_pred):\n    return round(sum((a - p) ** 2 for a, p in zip(y_asli, y_pred)) / len(y_asli), 3)\n',
    test: 'assert mse([3, 5, 7], [3, 5, 7]) == 0.0 and mse([1, 2, 3], [2, 2, 5]) == 1.667',
  }),

  'k4-m4-b5': A({
    judul: 'Gradient Descent: Menuruni Lembah Fungsi Biaya',
    tujuan: 'Kamu memahami cara gradient descent memperbarui parameter dan pengaruh learning rate.',
    isi: `<h3>Langkah demi langkah</h3>
<p>Gradient descent memulai dari parameter acak, menghitung arah turunan (gradien) fungsi biaya, lalu melangkah ke arah sebaliknya: <code>θ ← θ - η · ∂J/∂θ</code>. Untuk MSE regresi sederhana:</p>
<p><code>∂J/∂b = -(2/n) Σ xᵢ(yᵢ - ŷᵢ)</code>, <code>∂J/∂a = -(2/n) Σ (yᵢ - ŷᵢ)</code></p>
<ul><li><b>Learning rate</b> η terlalu kecil: lambat. Terlalu besar: melompat dan menyimpang.</li>
<li>Fitur yang distandarkan membuat gradient descent jauh lebih cepat konvergen.</li>
<li>Varian: batch, stochastic (<code>SGDRegressor</code>), mini-batch.</li></ul>
<pre class="run"><code>import numpy as np
x = np.array([1, 2, 3, 4, 5], dtype=float); y = 2 * x + 1
a = b = 0.0
for langkah in range(1, 2001):
    galat = y - (a + b * x)
    a += 0.02 * 2 * galat.mean()
    b += 0.02 * 2 * (x * galat).mean()
    if langkah in (1, 10, 100, 2000):
        print(langkah, round(a, 3), round(b, 3), "MSE", round((galat ** 2).mean(), 4))</code></pre>`,
    ringkasan: ['Gradient descent memperbarui parameter berlawanan arah gradien.', 'Learning rate terlalu kecil lambat, terlalu besar menyimpang.', 'Scaling fitur mempercepat konvergensi.'],
    tugas: '<p>Tulis fungsi <code>latih_gd(x, y, lr, langkah)</code> yang menjalankan gradient descent untuk ŷ = a + b·x dari a = b = 0 dan mengembalikan tuple <code>(a, b)</code> dibulatkan 2 desimal.</p>',
    starter: 'def latih_gd(x, y, lr, langkah):\n    return (0.0, 0.0)\n',
    solution: 'def latih_gd(x, y, lr, langkah):\n    a = b = 0.0\n    n = len(x)\n    for _ in range(langkah):\n        galat = [yi - (a + b * xi) for xi, yi in zip(x, y)]\n        a += lr * 2 * sum(galat) / n\n        b += lr * 2 * sum(xi * g for xi, g in zip(x, galat)) / n\n    return (round(a, 2), round(b, 2))\n',
    test: 'assert latih_gd([1, 2, 3, 4, 5], [3, 5, 7, 9, 11], 0.02, 3000) == (1.0, 2.0)',
  }),

  'k4-m4-b6': A({
    judul: 'Regresi Polinomial untuk Hubungan Melengkung',
    tujuan: 'Kamu bisa memodelkan hubungan tidak linear dengan PolynomialFeatures dan memilih derajat yang tepat.',
    isi: `<h3>Garis lurus tidak selalu cukup</h3>
<p>Bila hubungan melengkung (misalnya hasil panen naik lalu turun terhadap jumlah pupuk), tambahkan fitur pangkat: <code>x, x², x³</code>. Model tetap "linear" terhadap koefisiennya sehingga bisa dilatih dengan LinearRegression.</p>
<ul><li>Derajat terlalu rendah: underfitting. Terlalu tinggi: kurva berliku menghafal derau (overfitting), terutama di ujung data.</li>
<li>Pilih derajat dengan validasi silang.</li>
<li>Scaling dianjurkan karena x³ bisa sangat besar.</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import cross_val_score
rng = np.random.default_rng(0)
pupuk = rng.uniform(0, 10, 80).reshape(-1, 1)
panen = 2 + 3 * pupuk.ravel() - 0.3 * pupuk.ravel() ** 2 + rng.normal(0, 1, 80)
for d in [1, 2, 3, 10]:
    m = make_pipeline(PolynomialFeatures(d), LinearRegression())
    print(f"derajat {d:2}: CV R2 = {cross_val_score(m, pupuk, panen, cv=5).mean():.3f}")</code></pre>`,
    ringkasan: ['PolynomialFeatures menambah fitur pangkat untuk hubungan melengkung.', 'Derajat tinggi rawan overfitting, derajat rendah underfitting.', 'Pilih derajat dengan validasi silang.'],
    tugas: '<p>Tulis fungsi <code>derajat_terbaik(X, y, kandidat)</code> yang mengembalikan derajat polinomial dengan rata-rata <code>cross_val_score</code> (cv=5, R²) tertinggi.</p>',
    starter: 'def derajat_terbaik(X, y, kandidat):\n    return kandidat[0]\n',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.model_selection import cross_val_score\n\ndef derajat_terbaik(X, y, kandidat):\n    skor = {d: cross_val_score(make_pipeline(PolynomialFeatures(d), LinearRegression()), X, y, cv=5).mean() for d in kandidat}\n    return max(skor, key=skor.get)\n',
    test: 'import numpy as np\nrng = np.random.default_rng(0)\nX = rng.uniform(0, 10, 80).reshape(-1, 1)\ny = 2 + 3 * X.ravel() - 0.3 * X.ravel() ** 2 + rng.normal(0, 1, 80)\nassert derajat_terbaik(X, y, [1, 2]) == 2',
  }),

  'k4-m4-b7': A({
    judul: 'Regularisasi: Ridge dan Lasso',
    tujuan: 'Kamu memahami cara Ridge dan Lasso mengecilkan koefisien untuk mencegah overfitting dan memilih fitur.',
    isi: `<h3>Menghukum model yang terlalu rumit</h3>
<p>Regularisasi menambahkan hukuman pada besar koefisien ke fungsi biaya:</p>
<ul><li><b>Ridge (L2)</b>: <code>MSE + α Σ b²</code>. Mengecilkan semua koefisien, stabil saat fitur berkorelasi.</li>
<li><b>Lasso (L1)</b>: <code>MSE + α Σ |b|</code>. Bisa membuat koefisien tepat 0, sehingga sekaligus memilih fitur.</li>
<li><b>ElasticNet</b>: gabungan keduanya.</li></ul>
<p>α (alpha) besar = hukuman kuat = model lebih sederhana. Pilih α dengan validasi silang (<code>RidgeCV</code>, <code>LassoCV</code>). Fitur wajib distandarkan agar hukuman adil.</p>
<pre class="run"><code>import numpy as np
from sklearn.datasets import make_regression
from sklearn.linear_model import LinearRegression, Ridge, Lasso
X, y = make_regression(n_samples=60, n_features=10, n_informative=3, noise=10, random_state=0)
for m in [LinearRegression(), Ridge(alpha=10), Lasso(alpha=5)]:
    m.fit(X, y)
    print(f"{type(m).__name__:16} koef nol: {int((np.abs(m.coef_) < 1e-6).sum())}, |koef| total: {np.abs(m.coef_).sum():.1f}")</code></pre>`,
    ringkasan: ['Ridge (L2) mengecilkan semua koefisien.', 'Lasso (L1) bisa membuat koefisien nol sehingga memilih fitur.', 'Pilih alpha dengan validasi silang dan standarkan fitur.'],
    tugas: '<p>Tulis fungsi <code>fitur_lasso(X, y, nama, alpha)</code> yang melatih Lasso dan mengembalikan list nama fitur dengan koefisien tidak nol.</p>',
    starter: 'from sklearn.linear_model import Lasso\n\ndef fitur_lasso(X, y, nama, alpha):\n    return list(nama)\n',
    solution: 'from sklearn.linear_model import Lasso\n\ndef fitur_lasso(X, y, nama, alpha):\n    m = Lasso(alpha=alpha).fit(X, y)\n    return [n for n, c in zip(nama, m.coef_) if abs(c) > 1e-9]\n',
    test: 'import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(100, 3))\ny = 5 * X[:, 0] + rng.normal(0, 0.1, 100)\nassert fitur_lasso(X, y, ["a", "b", "c"], 0.5) == ["a"]',
  }),

  'k4-m4-b8': A({
    judul: 'Metrik Regresi: MAE, RMSE, MAPE, dan R²',
    tujuan: 'Kamu bisa menghitung dan memilih metrik regresi yang sesuai kebutuhan bisnis.',
    isi: `<h3>Empat metrik</h3>
<table><thead><tr><th>Metrik</th><th>Arti</th><th>Kapan dipakai</th></tr></thead><tbody>
<tr><td>MAE</td><td>rata-rata galat absolut, satuan target</td><td>mudah dijelaskan: "rata-rata meleset Rp20 juta"</td></tr>
<tr><td>RMSE</td><td>akar MSE, satuan target</td><td>galat besar sangat merugikan</td></tr>
<tr><td>MAPE</td><td>rata-rata galat dalam persen</td><td>membandingkan skala berbeda; bermasalah bila y mendekati 0</td></tr>
<tr><td>R²</td><td>1 - SS_res / SS_tot</td><td>proporsi variasi yang dijelaskan; 0 = setara rata-rata</td></tr></tbody></table>
<pre class="run"><code>import numpy as np
from sklearn.metrics import mean_absolute_error, mean_squared_error, mean_absolute_percentage_error, r2_score
asli = np.array([300, 450, 520, 610, 800])
pred = np.array([320, 430, 560, 600, 700])
print("MAE ", mean_absolute_error(asli, pred))
print("RMSE", round(mean_squared_error(asli, pred) ** 0.5, 2))
print("MAPE", round(mean_absolute_percentage_error(asli, pred) * 100, 2), "%")
print("R2  ", round(r2_score(asli, pred), 4))</code></pre>
<p>RMSE (50) jauh lebih besar dari MAE (38) karena satu galat besar (800 diprediksi 700).</p>`,
    ringkasan: ['MAE mudah dijelaskan, RMSE menghukum galat besar.', 'MAPE dalam persen tetapi bermasalah saat nilai asli mendekati nol.', 'R² mengukur proporsi variasi yang dijelaskan model.'],
    tugas: '<p>Tulis fungsi <code>r2(y_asli, y_pred)</code> tanpa library yang mengembalikan R² dibulatkan 4 desimal.</p>',
    starter: 'def r2(y_asli, y_pred):\n    return 0.0\n',
    solution: 'def r2(y_asli, y_pred):\n    rata = sum(y_asli) / len(y_asli)\n    ss_res = sum((a - p) ** 2 for a, p in zip(y_asli, y_pred))\n    ss_tot = sum((a - rata) ** 2 for a in y_asli)\n    return round(1 - ss_res / ss_tot, 4)\n',
    test: 'assert r2([1, 2, 3], [1, 2, 3]) == 1.0 and r2([1, 2, 3], [2, 2, 2]) == 0.0\nassert r2([300, 450, 520, 610, 800], [320, 430, 560, 600, 700]) == 0.9098',
  }),

  'k4-m4-b9': A({
    judul: 'Analisis Residual: Memeriksa Asumsi Model',
    tujuan: 'Kamu bisa membaca pola residual untuk mendeteksi hubungan tidak linear, varians tidak konstan, dan outlier.',
    isi: `<h3>Residual yang sehat</h3>
<p>Residual <code>y - ŷ</code> seharusnya tersebar acak di sekitar 0 tanpa pola. Pola menandakan masalah:</p>
<table><thead><tr><th>Pola pada plot residual vs prediksi</th><th>Arti</th><th>Perbaikan</th></tr></thead><tbody>
<tr><td>Melengkung (U)</td><td>hubungan tidak linear</td><td>fitur polinomial atau model pohon</td></tr>
<tr><td>Melebar seperti corong</td><td>varians tidak konstan</td><td>transformasi log pada target</td></tr>
<tr><td>Beberapa titik sangat jauh</td><td>outlier</td><td>periksa data, model yang tahan outlier</td></tr></tbody></table>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LinearRegression
rng = np.random.default_rng(2)
x = rng.uniform(0, 10, 100).reshape(-1, 1)
y = 1 + x.ravel() ** 2 + rng.normal(0, 2, 100)          # sebenarnya kuadrat
pred = LinearRegression().fit(x, y).predict(x)
res = y - pred
urut = np.argsort(pred)
tiga = np.array_split(res[urut], 3)
print("rata residual per sepertiga prediksi:", [round(t.mean(), 2) for t in tiga])</code></pre>
<p>Residual positif di ujung dan negatif di tengah: pola U, tanda garis lurus tidak cukup.</p>`,
    ringkasan: ['Residual sehat tersebar acak di sekitar nol.', 'Pola U menandakan nonlinear, pola corong menandakan varians tidak konstan.', 'Perbaiki dengan fitur polinomial, transformasi log, atau model lain.'],
    tugas: '<p>Tulis fungsi <code>residual(y_asli, y_pred)</code> yang mengembalikan list residual dan <code>rata_residual(y_asli, y_pred)</code> yang mengembalikan rata-ratanya dibulatkan 3 desimal.</p>',
    starter: 'def residual(y_asli, y_pred):\n    return []\n\ndef rata_residual(y_asli, y_pred):\n    return 1.0\n',
    solution: 'def residual(y_asli, y_pred):\n    return [a - p for a, p in zip(y_asli, y_pred)]\n\ndef rata_residual(y_asli, y_pred):\n    r = residual(y_asli, y_pred)\n    return round(sum(r) / len(r), 3)\n',
    test: 'assert residual([3, 5], [2, 6]) == [1, -1] and rata_residual([3, 5], [2, 6]) == 0.0\nassert rata_residual([10, 10], [7, 9]) == 2.0',
  }),

  'k4-m4-b10': A({
    judul: 'Regresi dengan Model Pohon dan Ensemble',
    tujuan: 'Kamu bisa memakai DecisionTreeRegressor, RandomForestRegressor, dan GradientBoostingRegressor serta tahu kelebihannya.',
    isi: `<h3>Tanpa asumsi garis</h3>
<p>Model pohon membagi data menjadi kotak-kotak dan memprediksi rata-rata target di setiap daun. Kelebihan: menangkap hubungan tidak linear dan interaksi fitur, tidak butuh scaling. Kekurangan: tidak bisa ekstrapolasi di luar rentang data latih.</p>
<table><thead><tr><th>Model</th><th>Ciri</th></tr></thead><tbody>
<tr><td>DecisionTreeRegressor</td><td>sederhana, mudah overfitting</td></tr>
<tr><td>RandomForestRegressor</td><td>rata-rata banyak pohon (bagging), stabil</td></tr>
<tr><td>GradientBoostingRegressor</td><td>pohon dibangun berurutan memperbaiki galat sebelumnya (boosting), sering paling akurat di data tabel</td></tr></tbody></table>
<pre class="run"><code>from sklearn.datasets import load_diabetes
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
X, y = load_diabetes(return_X_y=True)
for m in [LinearRegression(), DecisionTreeRegressor(max_depth=4, random_state=0),
          RandomForestRegressor(n_estimators=100, min_samples_leaf=5, random_state=0),
          GradientBoostingRegressor(n_estimators=100, max_depth=2, random_state=0)]:
    s = cross_val_score(m, X, y, cv=5, scoring="neg_mean_absolute_error")
    print(f"{type(m).__name__:26} MAE {-s.mean():.1f}")</code></pre>`,
    ringkasan: ['Pohon regresi memprediksi rata-rata target di setiap daun.', 'Random forest memakai bagging, gradient boosting membangun pohon berurutan.', 'Model pohon menangkap nonlinearitas tetapi tidak bisa ekstrapolasi.'],
    tugas: '<p>Tulis fungsi <code>prediksi_pohon(X, y, x_baru, kedalaman)</code> yang melatih DecisionTreeRegressor (random_state=0) dan mengembalikan prediksi untuk satu baris x_baru, dibulatkan 2 desimal.</p>',
    starter: 'from sklearn.tree import DecisionTreeRegressor\n\ndef prediksi_pohon(X, y, x_baru, kedalaman):\n    return 0.0\n',
    solution: 'from sklearn.tree import DecisionTreeRegressor\n\ndef prediksi_pohon(X, y, x_baru, kedalaman):\n    m = DecisionTreeRegressor(max_depth=kedalaman, random_state=0).fit(X, y)\n    return round(float(m.predict([x_baru])[0]), 2)\n',
    test: 'X = [[1], [2], [3], [10], [11], [12]]\ny = [5, 6, 7, 50, 52, 54]\nassert prediksi_pohon(X, y, [2.5], 1) == 6.0 and prediksi_pohon(X, y, [100], 1) == 52.0',
  }),

  'k4-m4-b11': A({
    judul: 'Scaling dan Regularisasi dalam Pipeline Regresi',
    tujuan: 'Kamu bisa menggabungkan scaling, regularisasi, dan pemilihan alpha otomatis dalam satu pipeline tanpa kebocoran.',
    isi: `<h3>Kenapa digabung</h3>
<p>Hukuman regularisasi bergantung pada besar koefisien, dan besar koefisien bergantung pada skala fitur. Tanpa scaling, fitur berskala kecil dihukum tidak adil. Pipeline memastikan scaler di-fit di data latih setiap fold.</p>
<p><code>RidgeCV(alphas=[...])</code> memilih alpha terbaik dengan validasi silang internal. Target yang sangat miring (harga, pendapatan) sering lebih baik dimodelkan dalam log: <code>TransformedTargetRegressor(func=np.log1p, inverse_func=np.expm1)</code>.</p>
<pre class="run"><code>import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import RidgeCV
from sklearn.model_selection import cross_val_score
X, y = load_diabetes(return_X_y=True)
X = X * np.array([1, 100, 1, 1000, 1, 1, 1, 1, 1, 10])     # buat skala tidak seragam
tanpa = RidgeCV(alphas=np.logspace(-3, 3, 13))
dengan = make_pipeline(StandardScaler(), RidgeCV(alphas=np.logspace(-3, 3, 13)))
for nama, m in [("tanpa scaling", tanpa), ("dengan scaling", dengan)]:
    print(nama, round(cross_val_score(m, X, y, cv=5).mean(), 4))
print("alpha terpilih:", dengan.fit(X, y)[-1].alpha_)</code></pre>`,
    ringkasan: ['Regularisasi butuh scaling agar hukuman adil antar fitur.', 'RidgeCV dan LassoCV memilih alpha otomatis.', 'TransformedTargetRegressor memodelkan target dalam log.'],
    tugas: '<p>Tulis fungsi <code>alpha_terbaik(X, y, alphas)</code> yang memakai pipeline StandardScaler + RidgeCV dan mengembalikan alpha terpilih sebagai float.</p>',
    starter: 'def alpha_terbaik(X, y, alphas):\n    return float(alphas[0])\n',
    solution: 'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import RidgeCV\n\ndef alpha_terbaik(X, y, alphas):\n    return float(make_pipeline(StandardScaler(), RidgeCV(alphas=alphas)).fit(X, y)[-1].alpha_)\n',
    test: 'import numpy as np\nrng = np.random.default_rng(0)\nX = rng.normal(size=(40, 30))\ny = X[:, 0] + rng.normal(0, 3, 40)\na = alpha_terbaik(X, y, [0.001, 1000.0])\nassert a == 1000.0',
  }),

  'k4-m4-b12': A({
    judul: 'Studi Kasus: Prediksi Harga Rumah',
    tujuan: 'Kamu bisa membangun model regresi lengkap dengan fitur numerik dan kategori, membandingkan model, dan melaporkan galat dalam rupiah.',
    isi: `<h3>Kasus</h3>
<p>Agen properti ingin memperkirakan harga rumah dari luas, jumlah kamar, jarak ke pusat kota, umur bangunan, dan kota. Data sintetis berikut meniru pola pasar.</p>
<pre class="run"><code>import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.linear_model import RidgeCV
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
rng = np.random.default_rng(5)
n = 600
df = pd.DataFrame({"luas": rng.uniform(30, 200, n), "kamar": rng.integers(1, 6, n), "jarak": rng.uniform(1, 35, n),
                   "umur": rng.uniform(0, 40, n), "kota": rng.choice(["Jakarta", "Bandung", "Surabaya"], n)})
premium = df["kota"].map({"Jakarta": 1.4, "Bandung": 1.0, "Surabaya": 1.1})
df["harga"] = (premium * (8 * df["luas"] + 40 * df["kamar"] - 9 * df["jarak"] - 3 * df["umur"]) + rng.normal(0, 60, n)).clip(lower=100)
X, y = df.drop(columns="harga"), df["harga"]
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.2, random_state=0)
pra = ColumnTransformer([("num", StandardScaler(), ["luas", "kamar", "jarak", "umur"]), ("kat", OneHotEncoder(), ["kota"])])
for nama, m in [("ridge", RidgeCV()), ("forest", RandomForestRegressor(n_estimators=200, min_samples_leaf=3, random_state=0))]:
    p = Pipeline([("pra", pra), ("m", m)]).fit(X_l, y_l).predict(X_u)
    print(f"{nama:6} MAE Rp{mean_absolute_error(y_u, p):.0f} juta, R2 {r2_score(y_u, p):.3f}")</code></pre>
<p>Random forest menang karena harga dipengaruhi <b>interaksi</b> kota dengan fitur lain (premium dikalikan), yang tidak ditangkap model linear tanpa fitur interaksi.</p>`,
    ringkasan: ['Regresi lengkap: data, ColumnTransformer, beberapa model, evaluasi.', 'Laporkan galat dalam satuan bisnis (rupiah).', 'Interaksi fitur bisa membuat model pohon unggul atas model linear.'],
    tugas: '<p>Tulis fungsi <code>laporan_mae(y_asli, y_pred)</code> yang mengembalikan kalimat <code>"Rata-rata prediksi meleset Rp X juta."</code> dengan X MAE dibulatkan ke bilangan bulat.</p>',
    starter: 'def laporan_mae(y_asli, y_pred):\n    return ""\n',
    solution: 'def laporan_mae(y_asli, y_pred):\n    mae = sum(abs(a - p) for a, p in zip(y_asli, y_pred)) / len(y_asli)\n    return f"Rata-rata prediksi meleset Rp {round(mae)} juta."\n',
    test: 'assert laporan_mae([500, 700], [480, 760]) == "Rata-rata prediksi meleset Rp 40 juta."',
  }),

  'k4-m4-b13': UJI('Supervised Learning - Regresi', [
    ['Baseline paling sederhana untuk regresi adalah...', ['Menebak nol', 'Menebak rata-rata target', 'Menebak acak', 'Memakai KNN'], 1, 'Model harus mengalahkan tebakan rata-rata.'],
    ['Pada ŷ = 50 + 6·luas, koefisien 6 berarti...', ['Harga minimal 6', 'Setiap tambah 1 m², harga naik rata-rata 6', 'Ada 6 fitur', 'R² = 6'], 1, 'Koefisien adalah perubahan y per satu satuan x.'],
    ['Learning rate gradient descent yang terlalu besar menyebabkan...', ['Konvergen lebih cepat selalu', 'Melompati minimum dan bisa menyimpang', 'Tidak ada pengaruh', 'Underfitting'], 1, 'Langkah terlalu besar melewati titik terendah.'],
    ['Regresi polinomial dengan derajat sangat tinggi rawan...', ['Underfitting', 'Overfitting', 'Tidak bisa dilatih', 'Error sintaks'], 1, 'Kurva berliku menghafal derau.'],
    ['Regularisasi yang bisa membuat koefisien tepat nol adalah...', ['Ridge', 'Lasso', 'Linear biasa', 'PolynomialFeatures'], 1, 'Hukuman L1 mendorong koefisien kecil menjadi nol.'],
    ['Metrik yang paling menghukum galat besar adalah...', ['MAE', 'RMSE', 'Median absolute error', 'Akurasi'], 1, 'Kuadrat galat membesarkan pengaruh galat besar.'],
    ['R² = 0 berarti model...', ['Sempurna', 'Setara menebak rata-rata', 'Selalu salah', 'Overfitting'], 1, 'Tidak menjelaskan variasi lebih baik dari rata-rata.'],
    ['Residual berpola U terhadap prediksi menandakan...', ['Model sempurna', 'Hubungan tidak linear', 'Data terlalu banyak', 'Learning rate kecil'], 1, 'Model linear gagal menangkap lengkungan.'],
    ['Kekurangan model pohon untuk regresi adalah...', ['Butuh scaling', 'Tidak bisa ekstrapolasi di luar rentang data latih', 'Tidak bisa nonlinear', 'Hanya satu fitur'], 1, 'Prediksi pohon dibatasi rata-rata nilai di daun.'],
    ['Kenapa fitur distandarkan sebelum Ridge?', ['Agar lebih cepat saja', 'Agar hukuman koefisien adil antar fitur', 'Agar R² naik pasti', 'Tidak perlu'], 1, 'Skala fitur memengaruhi besar koefisien yang dihukum.'],
  ]),
});
