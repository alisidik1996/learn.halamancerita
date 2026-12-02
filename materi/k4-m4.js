// Kelas 4 (ML), Modul 4: Supervised Learning - Regresi (12 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m4-b1': ART(
    'Kamu memahami regresi sebagai prediksi angka kontinu dan bisa mengukur kesalahannya dengan MAE.',
    `<h3>Memprediksi angka</h3>
<p>Regresi memprediksi nilai kontinu: harga rumah, suhu, jumlah penjualan. Berbeda dari klasifikasi, "benar atau salah" tidak cocok. Kita mengukur <b>seberapa jauh</b> prediksi dari kenyataan. Ukuran paling intuitif: <b>MAE</b> (mean absolute error), rata-rata selisih mutlak.</p>
<pre class="run"><code>aktual = [300, 450, 520]
prediksi = [320, 430, 540]
print(sum(abs(a - p) for a, p in zip(aktual, prediksi)) / len(aktual))</code></pre>`,
    ['Regresi memprediksi angka kontinu.', 'Kualitas diukur dari jarak prediksi ke kenyataan, bukan benar atau salah.', 'MAE adalah rata-rata selisih mutlak dan mudah ditafsirkan.'],
    '<p>Tulis <code>mae(aktual, prediksi)</code> yang mengembalikan rata-rata selisih mutlak sebagai float.</p>',
    'def mae(aktual, prediksi):\n    return 0.0\n\nprint(mae([1, 2], [2, 4]))\n',
    'def mae(aktual, prediksi):\n    return sum(abs(a - p) for a, p in zip(aktual, prediksi)) / len(aktual)\n\nprint(mae([1, 2], [2, 4]))\n',
    'assert mae([300, 450, 520], [320, 430, 540]) == 20.0\nassert mae([1, 2], [1, 2]) == 0.0\nassert mae([0], [5]) == 5.0'),

  'k4-m4-b2': ART(
    'Kamu bisa menghitung regresi linear sederhana (satu fitur): kemiringan dan titik potong.',
    `<h3>Garis terbaik</h3>
<p>Regresi linear sederhana mencari garis <code>y = a x + b</code> yang paling dekat dengan titik data (meminimalkan kuadrat selisih). Solusi tertutupnya: <code>a = cov(x, y) / var(x)</code> dan <code>b = rata(y) - a x rata(x)</code>.</p>
<pre class="run"><code>import numpy as np
x = np.array([1, 2, 3, 4])
y = np.array([3, 5, 7, 9])
a = ((x - x.mean()) * (y - y.mean())).sum() / ((x - x.mean()) ** 2).sum()
b = y.mean() - a * x.mean()
print(a, b)</code></pre>`,
    ['Regresi linear mencari garis y = ax + b dengan kuadrat selisih terkecil.', 'a = kovarians(x, y) / varians(x) dan b = rata y - a x rata x.', 'a menunjukkan perubahan y untuk setiap kenaikan satu x.'],
    '<p>Tulis <code>fit_garis(x, y)</code> yang mengembalikan <code>(a, b)</code> dibulatkan 4 desimal.</p>',
    'def fit_garis(x, y):\n    return 0.0, 0.0\n\nprint(fit_garis([1, 2], [2, 4]))\n',
    'import numpy as np\n\ndef fit_garis(x, y):\n    x, y = np.array(x, dtype=float), np.array(y, dtype=float)\n    a = ((x - x.mean()) * (y - y.mean())).sum() / ((x - x.mean()) ** 2).sum()\n    b = y.mean() - a * x.mean()\n    return round(float(a), 4), round(float(b), 4)\n\nprint(fit_garis([1, 2], [2, 4]))\n',
    'assert fit_garis([1, 2, 3, 4], [3, 5, 7, 9]) == (2.0, 1.0)\nassert fit_garis([0, 10], [5, 5]) == (0.0, 5.0)\nassert fit_garis([1, 2, 3], [2, 4, 7]) == (2.5, -0.6667)'),

  'k4-m4-b3': ART(
    'Kamu bisa memakai regresi linear berganda dengan banyak fitur dan membaca koefisiennya.',
    `<h3>Banyak fitur sekaligus</h3>
<p><code>y = b + w1 x1 + w2 x2 + ...</code>. Tiap koefisien menunjukkan perubahan y bila fitur itu naik satu satuan sementara fitur lain tetap. Koefisien hanya bisa dibandingkan antar fitur bila fitur berskala sama.</p>
<pre class="run"><code>from sklearn.linear_model import LinearRegression
X = [[30, 1], [45, 2], [60, 2], [80, 3]]
y = [330, 480, 600, 810]
m = LinearRegression().fit(X, y)
print(m.coef_.round(2), round(m.intercept_, 2))</code></pre>`,
    ['Regresi berganda memakai beberapa fitur sekaligus.', 'Tiap koefisien adalah efek satu fitur dengan fitur lain tetap.', 'Bandingkan koefisien antar fitur hanya bila skalanya sama.'],
    '<p>Tulis <code>koefisien(X, y)</code> yang melatih <code>LinearRegression</code> dan mengembalikan <code>(list_koefisien, intercept)</code> dibulatkan 2 desimal (list Python berisi float).</p>',
    'from sklearn.linear_model import LinearRegression\n\ndef koefisien(X, y):\n    return [], 0.0\n\nprint(koefisien([[1], [2]], [2, 4]))\n',
    'from sklearn.linear_model import LinearRegression\n\ndef koefisien(X, y):\n    m = LinearRegression().fit(X, y)\n    return [round(float(c), 2) for c in m.coef_], round(float(m.intercept_), 2)\n\nprint(koefisien([[1], [2]], [2, 4]))\n',
    'X = [[1, 0], [2, 1], [3, 0], [4, 1]]\ny = [5, 9, 11, 15]\nassert koefisien(X, y) == ([3.0, 1.0], 2.0)\nassert koefisien([[1], [2], [3]], [10, 20, 30]) == ([10.0], 0.0)'),

  'k4-m4-b4': ART(
    'Kamu memahami fungsi biaya MSE dan mengapa kesalahan dikuadratkan.',
    `<h3>Fungsi biaya</h3>
<p>Untuk menilai garis, kita butuh satu angka kesalahan: <b>MSE</b> (mean squared error) = rata-rata kuadrat selisih. Pengkuadratan membuat selisih positif dan negatif tidak saling meniadakan dan menghukum kesalahan besar lebih berat. Pelatihan berarti mencari parameter yang membuat MSE sekecil mungkin. <b>RMSE</b> adalah akarnya, kembali ke satuan target.</p>
<pre class="run"><code>aktual = [3, 5, 7]
prediksi = [2, 6, 9]
mse = sum((a - p) ** 2 for a, p in zip(aktual, prediksi)) / 3
print(mse, mse ** 0.5)</code></pre>`,
    ['MSE adalah rata-rata kuadrat selisih, dan pelatihan meminimalkannya.', 'Kuadrat mencegah selisih saling meniadakan dan menghukum kesalahan besar.', 'RMSE memakai satuan yang sama dengan target.'],
    '<p>Tulis <code>mse(aktual, prediksi)</code> dan <code>rmse(aktual, prediksi)</code> (RMSE dibulatkan 3 desimal).</p>',
    'def mse(aktual, prediksi):\n    return 0.0\n\ndef rmse(aktual, prediksi):\n    return 0.0\n\nprint(mse([1], [2]))\n',
    'def mse(aktual, prediksi):\n    return sum((a - p) ** 2 for a, p in zip(aktual, prediksi)) / len(aktual)\n\ndef rmse(aktual, prediksi):\n    return round(mse(aktual, prediksi) ** 0.5, 3)\n\nprint(mse([1], [2]))\n',
    'assert mse([3, 5, 7], [2, 6, 9]) == 2.0\nassert rmse([3, 5, 7], [2, 6, 9]) == 1.414\nassert mse([1, 1], [1, 1]) == 0.0'),

  'k4-m4-b5': ART(
    'Kamu memahami gradient descent: memperbaiki parameter sedikit demi sedikit searah penurunan biaya.',
    `<h3>Menuruni lembah</h3>
<p>Gradient descent mencari parameter dengan mengulang: hitung gradien (arah kenaikan biaya), lalu bergerak berlawanan arah sejauh <b>learning rate</b>. Learning rate terlalu besar membuat loncat melewati lembah, terlalu kecil membuat sangat lambat. Untuk garis dan MSE: gradien <code>w</code> = <code>-2/n x jumlah(x (y - ŷ))</code>, gradien <code>b</code> = <code>-2/n x jumlah(y - ŷ)</code>.</p>
<pre class="run"><code>import numpy as np
x = np.array([1.0, 2.0, 3.0]); y = np.array([2.0, 4.0, 6.0])
w = b = 0.0
for _ in range(500):
    galat = y - (w * x + b)
    w += 0.05 * (2 / 3) * (x * galat).sum()
    b += 0.05 * (2 / 3) * galat.sum()
print(round(w, 2), round(b, 2))</code></pre>`,
    ['Gradient descent memperbarui parameter berlawanan arah gradien biaya.', 'Learning rate mengatur ukuran langkah: terlalu besar loncat, terlalu kecil lambat.', 'Diulang banyak kali sampai biaya hampir tidak turun.'],
    '<p>Tulis <code>gradient_descent(x, y, lr, iterasi)</code> yang memulai dari <code>w = b = 0</code>, memakai pembaruan seperti contoh (MSE), dan mengembalikan <code>(w, b)</code> dibulatkan 2 desimal.</p>',
    'import numpy as np\n\ndef gradient_descent(x, y, lr, iterasi):\n    return 0.0, 0.0\n\nprint(gradient_descent([1, 2, 3], [2, 4, 6], 0.05, 500))\n',
    'import numpy as np\n\ndef gradient_descent(x, y, lr, iterasi):\n    x, y = np.array(x, dtype=float), np.array(y, dtype=float)\n    w = b = 0.0\n    n = len(x)\n    for _ in range(iterasi):\n        galat = y - (w * x + b)\n        w += lr * (2 / n) * (x * galat).sum()\n        b += lr * (2 / n) * galat.sum()\n    return round(float(w), 2), round(float(b), 2)\n\nprint(gradient_descent([1, 2, 3], [2, 4, 6], 0.05, 500))\n',
    'assert gradient_descent([1, 2, 3], [2, 4, 6], 0.05, 2000) == (2.0, 0.0)\nw, b = gradient_descent([1, 2, 3, 4], [3, 5, 7, 9], 0.05, 5000)\nassert (w, b) == (2.0, 1.0)\nassert gradient_descent([1, 2, 3], [2, 4, 6], 0.05, 0) == (0.0, 0.0)'),

  'k4-m4-b6': ART(
    'Kamu bisa memakai regresi polinomial untuk hubungan melengkung dengan menambah fitur pangkat.',
    `<h3>Garis lurus tidak selalu cukup</h3>
<p>Bila hubungan melengkung, tambahkan fitur <code>x²</code>, <code>x³</code>, dan seterusnya. Modelnya tetap linear terhadap koefisien, hanya fiturnya yang diperluas. Derajat terlalu tinggi menyebabkan overfitting, dan fitur sebaiknya diskalakan.</p>
<pre class="run"><code>import numpy as np
x = np.array([1, 2, 3, 4])
fitur = np.column_stack([x, x ** 2])
print(fitur)</code></pre>`,
    ['Regresi polinomial menambah fitur pangkat untuk hubungan melengkung.', 'Model tetap linear terhadap koefisien.', 'Derajat terlalu tinggi menyebabkan overfitting.'],
    '<p>Tulis <code>fitur_poli(x, derajat)</code> yang mengembalikan list bersarang: tiap baris berisi <code>[x, x^2, ..., x^derajat]</code> untuk satu nilai <code>x</code>.</p>',
    'def fitur_poli(x, derajat):\n    return []\n\nprint(fitur_poli([2], 2))\n',
    'def fitur_poli(x, derajat):\n    return [[v ** p for p in range(1, derajat + 1)] for v in x]\n\nprint(fitur_poli([2], 2))\n',
    'assert fitur_poli([1, 2, 3], 3) == [[1, 1, 1], [2, 4, 8], [3, 9, 27]]\nassert fitur_poli([5], 1) == [[5]]\nassert fitur_poli([], 2) == []'),

  'k4-m4-b7': ART(
    'Kamu memahami regularisasi (Ridge dan Lasso) yang menahan koefisien agar tidak terlalu besar.',
    `<h3>Menghukum model yang terlalu rumit</h3>
<p>Regularisasi menambahkan <b>penalti</b> pada fungsi biaya agar koefisien tetap kecil. <b>Ridge (L2)</b> menambah <code>alpha x jumlah(w²)</code>: mengecilkan semua koefisien. <b>Lasso (L1)</b> menambah <code>alpha x jumlah(|w|)</code>: bisa menjadikan sebagian koefisien tepat nol (seleksi fitur otomatis). Alpha besar berarti penalti kuat.</p>
<pre class="run"><code>w = [3.0, -2.0, 0.5]
alpha = 0.1
print(alpha * sum(v ** 2 for v in w), alpha * sum(abs(v) for v in w))</code></pre>`,
    ['Regularisasi menambah penalti agar koefisien tetap kecil dan model tidak overfit.', 'Ridge (L2) mengecilkan semua koefisien, Lasso (L1) bisa menjadikan sebagian nol.', 'Alpha besar berarti penalti kuat.'],
    '<p>Tulis <code>penalti(w, alpha, jenis)</code>: <code>jenis</code> <code>"l2"</code> mengembalikan <code>alpha x jumlah(w²)</code>, <code>"l1"</code> mengembalikan <code>alpha x jumlah(|w|)</code>, dibulatkan 4 desimal.</p>',
    'def penalti(w, alpha, jenis):\n    return 0.0\n\nprint(penalti([1, 2], 0.1, "l2"))\n',
    'def penalti(w, alpha, jenis):\n    if jenis == "l2":\n        return round(alpha * sum(v ** 2 for v in w), 4)\n    return round(alpha * sum(abs(v) for v in w), 4)\n\nprint(penalti([1, 2], 0.1, "l2"))\n',
    'assert penalti([3.0, -2.0, 0.5], 0.1, "l2") == 1.325\nassert penalti([3.0, -2.0, 0.5], 0.1, "l1") == 0.55\nassert penalti([0, 0], 5, "l2") == 0.0'),

  'k4-m4-b8': ART(
    'Kamu bisa menghitung R² dan memahami artinya sebagai proporsi variasi yang dijelaskan model.',
    `<h3>R²: seberapa baik dibanding tebakan rata-rata</h3>
<p>R² = 1 - (jumlah kuadrat residual / jumlah kuadrat total). Nilai 1 berarti sempurna, 0 berarti sama dengan selalu menebak rata-rata, dan negatif berarti lebih buruk dari menebak rata-rata. Selain R², laporkan MAE atau RMSE yang berada dalam satuan target.</p>
<pre class="run"><code>aktual = [3, 5, 7, 9]
prediksi = [2.8, 5.1, 7.2, 8.9]
rata = sum(aktual) / 4
ss_res = sum((a - p) ** 2 for a, p in zip(aktual, prediksi))
ss_tot = sum((a - rata) ** 2 for a in aktual)
print(round(1 - ss_res / ss_tot, 4))</code></pre>`,
    ['R² membandingkan model dengan tebakan selalu rata-rata.', '1 sempurna, 0 sama dengan tebakan rata-rata, negatif lebih buruk.', 'Laporkan juga MAE atau RMSE dalam satuan target.'],
    '<p>Tulis <code>r2(aktual, prediksi)</code> yang mengembalikan R² dibulatkan 4 desimal.</p>',
    'def r2(aktual, prediksi):\n    return 0.0\n\nprint(r2([1, 2, 3], [1, 2, 3]))\n',
    'def r2(aktual, prediksi):\n    rata = sum(aktual) / len(aktual)\n    ss_res = sum((a - p) ** 2 for a, p in zip(aktual, prediksi))\n    ss_tot = sum((a - rata) ** 2 for a in aktual)\n    return round(1 - ss_res / ss_tot, 4)\n\nprint(r2([1, 2, 3], [1, 2, 3]))\n',
    'assert r2([3, 5, 7, 9], [2.8, 5.1, 7.2, 8.9]) == 0.995\nassert r2([1, 2, 3], [1, 2, 3]) == 1.0\nassert r2([1, 2, 3], [2, 2, 2]) == 0.0\nassert r2([1, 2, 3], [3, 2, 1]) == -3.0'),

  'k4-m4-b9': ART(
    'Kamu bisa memeriksa residual untuk menilai apakah model regresi masuk akal.',
    `<h3>Residual</h3>
<p>Residual = aktual - prediksi. Pada model yang baik, residual tersebar acak di sekitar nol tanpa pola. Pola (misalnya melengkung) menandakan model melewatkan hubungan, sedangkan residual yang makin lebar untuk nilai besar menandakan varians tidak konstan. Plot residual terhadap prediksi adalah pemeriksaan standar.</p>
<pre class="run"><code>aktual = [3, 5, 7, 9]
prediksi = [2.5, 5.5, 6.5, 9.5]
res = [a - p for a, p in zip(aktual, prediksi)]
print(res, sum(res))</code></pre>`,
    ['Residual adalah aktual dikurangi prediksi.', 'Residual yang baik acak di sekitar nol tanpa pola.', 'Plot residual terhadap prediksi menunjukkan pola yang terlewat.'],
    '<p>Tulis <code>analisis_residual(aktual, prediksi)</code> yang mengembalikan <code>(residual, rata_residual, indeks_terbesar)</code>: list residual, rata-rata residual (3 desimal), dan indeks residual dengan nilai mutlak terbesar.</p>',
    'def analisis_residual(aktual, prediksi):\n    return [], 0.0, 0\n\nprint(analisis_residual([1], [1]))\n',
    'def analisis_residual(aktual, prediksi):\n    res = [a - p for a, p in zip(aktual, prediksi)]\n    besar = max(range(len(res)), key=lambda i: abs(res[i]))\n    return res, round(sum(res) / len(res), 3), besar\n\nprint(analisis_residual([1], [1]))\n',
    'assert analisis_residual([3, 5, 7, 9], [2.5, 5.5, 6.5, 10.5]) == ([0.5, -0.5, 0.5, -1.5], -0.25, 3)\nassert analisis_residual([1, 2], [1, 2]) == ([0, 0], 0.0, 0)'),

  'k4-m4-b10': ART(
    'Kamu bisa memakai pohon dan random forest untuk regresi dan memahami kapan lebih baik dari model linear.',
    `<h3>Regresi tanpa asumsi garis</h3>
<p>Pohon regresi memprediksi rata-rata target di tiap daun. Mereka menangkap hubungan non-linear dan interaksi fitur tanpa rekayasa fitur, tetapi prediksinya berbentuk tangga dan tidak bisa mengekstrapolasi di luar rentang data latih. Random forest merata-ratakan banyak pohon sehingga lebih halus dan stabil.</p>
<pre class="run"><code>from sklearn.datasets import load_diabetes
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)
Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.25, random_state=0)
m = RandomForestRegressor(n_estimators=100, random_state=0).fit(Xl, yl)
print(round(m.score(Xu, yu), 3))</code></pre>`,
    ['Pohon dan random forest menangkap hubungan non-linear tanpa asumsi garis.', 'Prediksi berbentuk tangga dan tidak mengekstrapolasi di luar data latih.', 'Random forest merata-ratakan banyak pohon sehingga lebih stabil.'],
    '<p>Tulis <code>skor_forest(seed)</code> yang melatih <code>RandomForestRegressor(n_estimators=100, random_state=seed)</code> pada diabetes (<code>test_size=0.25, random_state=seed</code>) dan mengembalikan R² uji (float).</p>',
    'from sklearn.datasets import load_diabetes\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.model_selection import train_test_split\n\ndef skor_forest(seed):\n    return 0.0\n\nprint(skor_forest(0))\n',
    'from sklearn.datasets import load_diabetes\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.model_selection import train_test_split\n\ndef skor_forest(seed):\n    X, y = load_diabetes(return_X_y=True)\n    Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.25, random_state=seed)\n    m = RandomForestRegressor(n_estimators=100, random_state=seed).fit(Xl, yl)\n    return float(m.score(Xu, yu))\n\nprint(skor_forest(0))\n',
    'a = skor_forest(0)\nassert 0.1 < a < 0.7 and isinstance(a, float)\nassert skor_forest(0) == a'),

  'k4-m4-b11': ART(
    'Kamu bisa memakai Ridge dengan scaling dan melihat pengaruh alpha terhadap koefisien.',
    `<h3>Scaling sebelum regularisasi</h3>
<p>Regularisasi menghukum koefisien secara seragam, sehingga fitur berskala besar dan kecil diperlakukan tidak adil bila tidak diskalakan. Selalu standarkan fitur sebelum Ridge atau Lasso. Bila alpha dinaikkan, koefisien mengecil menuju nol.</p>
<pre class="run"><code>from sklearn.datasets import load_diabetes
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_diabetes(return_X_y=True)
for a in [0.01, 1, 100]:
    m = make_pipeline(StandardScaler(), Ridge(alpha=a)).fit(X, y)
    print(a, round(abs(m[-1].coef_).sum(), 1))</code></pre>`,
    ['Standarkan fitur sebelum Ridge atau Lasso.', 'Alpha yang lebih besar mengecilkan koefisien.', 'Pipeline menjaga scaling konsisten.'],
    '<p>Tulis <code>total_koefisien(alpha)</code> yang melatih <code>make_pipeline(StandardScaler(), Ridge(alpha=alpha))</code> pada seluruh diabetes dan mengembalikan jumlah nilai mutlak koefisien dibulatkan 1 desimal.</p>',
    'from sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import Ridge\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\ndef total_koefisien(alpha):\n    return 0.0\n\nprint(total_koefisien(1))\n',
    'from sklearn.datasets import load_diabetes\nfrom sklearn.linear_model import Ridge\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\ndef total_koefisien(alpha):\n    X, y = load_diabetes(return_X_y=True)\n    m = make_pipeline(StandardScaler(), Ridge(alpha=alpha)).fit(X, y)\n    return round(float(abs(m[-1].coef_).sum()), 1)\n\nprint(total_koefisien(1))\n',
    'assert total_koefisien(0.01) > total_koefisien(1) > total_koefisien(100) > 0'),

  'k4-m4-b12': ART(
    'Kamu bisa mengerjakan studi kasus regresi utuh: memodelkan harga rumah dari luas dan jumlah kamar.',
    `<h3>Studi kasus: prediksi harga rumah</h3>
<p>Data buatan berikut meniru harga rumah (juta rupiah) sebagai fungsi luas dan kamar dengan sedikit derau. Alurnya: buat data, bagi, latih, evaluasi dengan MAE dan R², lalu pakai untuk memprediksi rumah baru.</p>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(0)
luas = rng.uniform(30, 150, 200)
kamar = rng.integers(1, 5, 200)
harga = 8 * luas + 60 * kamar + 100 + rng.normal(0, 30, 200)
X = np.column_stack([luas, kamar])
Xl, Xu, yl, yu = train_test_split(X, harga, test_size=0.25, random_state=0)
m = LinearRegression().fit(Xl, yl)
print(round(mean_absolute_error(yu, m.predict(Xu)), 1), round(r2_score(yu, m.predict(Xu)), 3))</code></pre>`,
    ['Alur utuh: data, bagi, latih, evaluasi dengan MAE dan R², lalu prediksi.', 'Derau pada data membuat error tidak mungkin nol.', 'Koefisien yang dipelajari mendekati hubungan yang membangkitkan data.'],
    '<p>Tulis <code>prediksi_rumah(luas, kamar)</code> yang membangkitkan data seperti contoh (seed 0, 200 rumah), melatih <code>LinearRegression</code> pada <b>seluruh</b> data, dan mengembalikan prediksi harga (float, dibulatkan 0 desimal sebagai bilangan bulat Python).</p>',
    'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef prediksi_rumah(luas, kamar):\n    return 0\n\nprint(prediksi_rumah(100, 3))\n',
    'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\ndef prediksi_rumah(luas, kamar):\n    rng = np.random.default_rng(0)\n    l = rng.uniform(30, 150, 200)\n    k = rng.integers(1, 5, 200)\n    harga = 8 * l + 60 * k + 100 + rng.normal(0, 30, 200)\n    m = LinearRegression().fit(np.column_stack([l, k]), harga)\n    return int(round(float(m.predict([[luas, kamar]])[0])))\n\nprint(prediksi_rumah(100, 3))\n',
    'p = prediksi_rumah(100, 3)\nassert type(p) is int and 1000 < p < 1200\nassert prediksi_rumah(120, 3) > p'),

  'k4-m4-b13': UJI('Regresi', [
    ['Regresi memprediksi...', ['Kategori', 'Nilai kontinu', 'Kelompok', 'Probabilitas kelas saja'], 1, 'Regresi memprediksi angka kontinu seperti harga atau suhu.'],
    ['MAE adalah...', ['Akar rata-rata kuadrat selisih', 'Rata-rata selisih mutlak', 'Jumlah residual', 'Koefisien terbesar'], 1, 'MAE merata-ratakan nilai mutlak selisih prediksi dan aktual.'],
    ['Mengapa selisih dikuadratkan pada MSE?', ['Agar selisih positif dan negatif tidak saling meniadakan dan kesalahan besar dihukum lebih berat', 'Agar angka lebih besar', 'Agar tanpa satuan', 'Tidak ada alasan'], 0, 'Kuadrat membuat semua selisih positif dan menekankan kesalahan besar.'],
    ['Learning rate yang terlalu besar pada gradient descent dapat menyebabkan...', ['Konvergensi lebih cepat selalu', 'Loncat melewati minimum dan tidak konvergen', 'Model otomatis benar', 'Tidak ada efek'], 1, 'Langkah terlalu besar bisa melompati lembah biaya sehingga biaya malah naik.'],
    ['Regresi polinomial menambah...', ['Label baru', 'Fitur pangkat dari fitur asli', 'Data uji', 'Pencilan'], 1, 'Fitur x², x³, dan seterusnya memungkinkan kurva, sementara model tetap linear dalam koefisien.'],
    ['Lasso (L1) dapat...', ['Menjadikan sebagian koefisien tepat nol', 'Menaikkan semua koefisien', 'Menghapus data', 'Mengubah target'], 0, 'Penalti L1 mendorong sebagian koefisien menjadi nol sehingga berfungsi sebagai seleksi fitur.'],
    ['R² bernilai 0 berarti...', ['Model sempurna', 'Model sama baik dengan selalu menebak rata-rata', 'Model selalu salah', 'Data kosong'], 1, 'R² 0 setara dengan model sederhana yang selalu memprediksi rata-rata target.'],
    ['Pola melengkung pada plot residual menandakan...', ['Model sudah ideal', 'Model melewatkan hubungan non-linear', 'Data terlalu banyak', 'Tidak ada arti'], 1, 'Residual yang berpola berarti ada struktur yang belum ditangkap model.'],
    ['Pohon regresi tidak bisa...', ['Menangkap non-linearitas', 'Mengekstrapolasi di luar rentang data latih', 'Dipakai pada data tabular', 'Dilatih'], 1, 'Prediksi pohon konstan per daun sehingga tidak melampaui rentang target latih.'],
    ['Sebelum memakai Ridge, sebaiknya fitur...', ['Dihapus', 'Distandarkan', 'Diubah jadi teks', 'Diacak'], 1, 'Penalti memengaruhi koefisien tergantung skala fitur, jadi standarisasi diperlukan.'],
  ]),
});
