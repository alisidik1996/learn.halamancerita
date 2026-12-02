// Kelas 6 Matematika, Modul 6: Matematika pada Algoritma AI.
// Urutan: aljabar linear (vektor, kemiripan, matriks, invers & sistem linear, eigen & PCA) -> kalkulus (turunan & gradien, gradient descent,
//         regresi dengan GD, aturan rantai) -> jaringan saraf (aktivasi & loss, MLE, neuron) -> computer vision (citra, konvolusi)
//         -> NLP (teks sebagai vektor, embedding) -> time series (komponen & autokorelasi, stasioneritas & AR, ARIMA & forecasting) -> ujian.
Object.assign(window.MATERI, {
  'k6-m6-b1': A({
    judul: 'Vektor sebagai Representasi Data',
    tujuan: 'Kamu memahami vektor sebagai daftar angka, operasi penjumlahan dan perkalian skalar, serta kombinasi linear.',
    isi: `<h3>Data adalah vektor</h3>
<p>Satu pelanggan dengan fitur [umur, belanja, kunjungan] adalah vektor berdimensi 3. Satu gambar 28×28 piksel adalah vektor berdimensi 784. Satu kata bisa menjadi vektor embedding berdimensi ratusan.</p>
<ul><li>Penjumlahan per elemen: <code>a + b</code>.</li><li>Perkalian skalar: <code>k·a</code> memperpanjang atau membalik vektor.</li>
<li>Kombinasi linear <code>w₁x₁ + w₂x₂ + ... + b</code> adalah inti regresi linear dan neuron.</li></ul>
<pre class="run"><code>import numpy as np
a = np.array([25, 150, 4])
b = np.array([30, 90, 2])
print(a + b, 2 * a, a - b)
w = np.array([0.1, 0.02, 1.5])
print("kombinasi linear w·a + 1 =", w @ a + 1)</code></pre>`,
    ringkasan: ['Setiap baris data, gambar, atau kata bisa direpresentasikan sebagai vektor.', 'Penjumlahan dan perkalian skalar bekerja per elemen.', 'Kombinasi linear adalah inti model linear dan neuron.'],
    tugas: '<p>Tulis fungsi <code>kombinasi_linear(w, x, b)</code> tanpa NumPy yang mengembalikan <code>Σ wᵢxᵢ + b</code>.</p>',
    starter: 'def kombinasi_linear(w, x, b):\n    return b\n',
    solution: 'def kombinasi_linear(w, x, b):\n    return sum(wi * xi for wi, xi in zip(w, x)) + b\n',
    test: 'assert kombinasi_linear([2, 3], [1, 4], 1) == 15 and kombinasi_linear([0.5], [4], 0) == 2.0',
  }),

  'k6-m6-b2': A({
    judul: 'Dot Product, Norma, dan Cosine Similarity',
    tujuan: 'Kamu bisa menghitung dot product, norma L1 dan L2, jarak, serta cosine similarity dan tahu kegunaannya.',
    isi: `<h3>Ukuran pada vektor</h3>
<table><thead><tr><th>Ukuran</th><th>Rumus</th><th>Dipakai di</th></tr></thead><tbody>
<tr><td>Dot product</td><td>a·b = Σ aᵢbᵢ</td><td>prediksi linear, perhatian (attention)</td></tr>
<tr><td>Norma L2</td><td>‖a‖ = √Σ aᵢ²</td><td>panjang vektor, regularisasi Ridge</td></tr>
<tr><td>Norma L1</td><td>Σ |aᵢ|</td><td>regularisasi Lasso</td></tr>
<tr><td>Jarak Euclidean</td><td>‖a - b‖</td><td>KNN, K-Means</td></tr>
<tr><td>Cosine similarity</td><td>a·b / (‖a‖‖b‖)</td><td>kemiripan dokumen, rekomendasi</td></tr></tbody></table>
<p>Cosine hanya mengukur <b>arah</b>, tidak peduli panjang: dokumen pendek dan panjang dengan topik sama tetap mirip.</p>
<pre class="run"><code>import numpy as np
a, b = np.array([3, 4]), np.array([6, 8])
print("dot", a @ b, "| L2", np.linalg.norm(a), "| L1", np.abs(a).sum(), "| jarak", np.linalg.norm(a - b))
print("cosine", a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))</code></pre>`,
    ringkasan: ['Dot product menjumlahkan perkalian elemen berpasangan.', 'Norma L2 dan L1 mengukur panjang; jarak adalah norma selisih.', 'Cosine similarity mengukur kesamaan arah.'],
    tugas: '<p>Tulis fungsi <code>cosine(a, b)</code> tanpa NumPy yang mengembalikan cosine similarity dibulatkan 4 desimal.</p>',
    starter: 'def cosine(a, b):\n    return 0.0\n',
    solution: 'def cosine(a, b):\n    d = sum(x * y for x, y in zip(a, b))\n    return round(d / ((sum(x * x for x in a) ** 0.5) * (sum(y * y for y in b) ** 0.5)), 4)\n',
    test: 'assert cosine([3, 4], [6, 8]) == 1.0 and cosine([1, 0], [0, 1]) == 0.0 and cosine([1, 1], [1, 0]) == 0.7071',
  }),

  'k6-m6-b3': A({
    judul: 'Matriks dan Perkalian Matriks',
    tujuan: 'Kamu memahami matriks sebagai tabel data atau transformasi dan bisa mengalikan matriks dengan syarat ukurannya.',
    isi: `<h3>Matriks</h3>
<p>Dataset n sampel × p fitur adalah matriks X. Bobot satu layer jaringan saraf adalah matriks W. Perkalian <code>X @ W</code> menghitung keluaran seluruh sampel sekaligus.</p>
<ul><li>A (m×n) × B (n×p) = C (m×p); kolom A harus sama dengan baris B.</li>
<li><code>C[i][j]</code> = dot product baris i A dengan kolom j B.</li>
<li>Perkalian matriks tidak komutatif: AB ≠ BA pada umumnya.</li>
<li>Transpos Aᵀ menukar baris dan kolom; identitas I memenuhi AI = A.</li></ul>
<pre class="run"><code>import numpy as np
X = np.array([[1, 2], [3, 4], [5, 6]])      # 3 sampel, 2 fitur
W = np.array([[0.5, -1, 2], [1, 0, -0.5]])  # 2 masukan -> 3 keluaran
print((X @ W).shape)
print(X @ W)
print(X.T.shape, np.allclose(X @ np.eye(2), X))</code></pre>`,
    ringkasan: ['Dataset adalah matriks sampel × fitur.', 'A (m×n) × B (n×p) menghasilkan m×p.', 'Perkalian matriks tidak komutatif; transpos menukar baris dan kolom.'],
    tugas: '<p>Tulis fungsi <code>kali(A, B)</code> tanpa NumPy untuk mengalikan dua matriks list of list; kembalikan <code>None</code> bila ukurannya tidak cocok.</p>',
    starter: 'def kali(A, B):\n    return None\n',
    solution: 'def kali(A, B):\n    if len(A[0]) != len(B):\n        return None\n    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]\n',
    test: 'assert kali([[1, 2], [3, 4]], [[5, 6], [7, 8]]) == [[19, 22], [43, 50]] and kali([[1, 2]], [[1, 2]]) is None',
  }),

  'k6-m6-b4': A({
    judul: 'Determinan, Invers, dan Sistem Persamaan Linear',
    tujuan: 'Kamu bisa menghitung determinan dan invers matriks 2×2, menyelesaikan sistem linear, dan memahami kaitannya dengan regresi.',
    isi: `<h3>Determinan dan invers</h3>
<p>Untuk A = [[a, b], [c, d]], <code>det = ad - bc</code>. Bila det = 0, A singular (tidak punya invers): kolom-kolomnya bergantung linear, misalnya dua fitur yang identik (multikolinearitas sempurna). <code>A⁻¹ = (1/det)[[d, -b], [-c, a]]</code>.</p>
<h3>Sistem linear dan persamaan normal</h3>
<p>Sistem A·v = b diselesaikan dengan <code>np.linalg.solve</code>. Koefisien regresi linear memenuhi <b>persamaan normal</b> <code>(XᵀX)w = Xᵀy</code>.</p>
<pre class="run"><code>import numpy as np
A = np.array([[2, 1], [1, 3]])
print("det", round(np.linalg.det(A), 3), "| solusi 2x+y=5, x+3y=10:", np.linalg.solve(A, [5, 10]))
X = np.c_[np.ones(5), [1, 2, 3, 4, 5]]; y = np.array([3.1, 4.9, 7.2, 8.8, 11.1])
w = np.linalg.solve(X.T @ X, X.T @ y)
print("persamaan normal: intersep %.2f, kemiringan %.2f" % tuple(w))</code></pre>`,
    ringkasan: ['det = ad - bc; det 0 berarti singular.', 'np.linalg.solve menyelesaikan sistem A·v = b.', 'Regresi linear diselesaikan dengan persamaan normal (XᵀX)w = Xᵀy.'],
    tugas: '<p>Tulis fungsi <code>invers2(A)</code> untuk matriks 2×2 yang mengembalikan invers (tiap elemen dibulatkan 4 desimal) atau <code>None</code> bila determinan 0.</p>',
    starter: 'def invers2(A):\n    return None\n',
    solution: 'def invers2(A):\n    (a, b), (c, d) = A\n    det = a * d - b * c\n    if det == 0:\n        return None\n    return [[round(d / det, 4), round(-b / det, 4)], [round(-c / det, 4), round(a / det, 4)]]\n',
    test: 'assert invers2([[4, 7], [2, 6]]) == [[0.6, -0.7], [-0.2, 0.4]] and invers2([[1, 2], [2, 4]]) is None',
  }),

  'k6-m6-b5': A({
    judul: 'Eigenvalue, Eigenvector, dan PCA',
    tujuan: 'Kamu memahami eigenvalue dan eigenvector serta bagaimana PCA memakainya untuk reduksi dimensi.',
    isi: `<h3>Eigen</h3>
<p>Eigenvector v dari matriks A hanya diskalakan, tidak diputar: <code>A·v = λ·v</code>. λ adalah eigenvalue.</p>
<h3>PCA dari nol</h3>
<ol><li>Pusatkan data (kurangi rata-rata tiap kolom).</li><li>Hitung matriks kovarians.</li><li>Eigenvector kovarians adalah arah komponen utama; eigenvalue adalah variansnya.</li><li>Urutkan dari eigenvalue terbesar dan proyeksikan data ke beberapa komponen pertama.</li></ol>
<p>Rasio variansi = eigenvalue / jumlah semua eigenvalue.</p>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(0)
x = rng.normal(0, 1, 200)
X = np.c_[x, 2 * x + rng.normal(0, 0.3, 200)]       # dua fitur sangat berkorelasi
Xc = X - X.mean(axis=0)
nilai, vektor = np.linalg.eigh(np.cov(Xc.T))
urut = nilai.argsort()[::-1]
print("rasio variansi:", (nilai[urut] / nilai.sum()).round(3))
pc1 = Xc @ vektor[:, urut[0]]
print("data 2D diringkas ke 1D:", pc1[:3].round(2))</code></pre>`,
    ringkasan: ['Eigenvector hanya diskalakan oleh matriks; eigenvalue adalah faktor skalanya.', 'PCA memakai eigenvector matriks kovarians sebagai arah komponen utama.', 'Rasio variansi menunjukkan informasi yang dipertahankan tiap komponen.'],
    tugas: '<p>Tulis fungsi <code>rasio_pc1(X)</code> yang menghitung rasio eigenvalue terbesar dari matriks kovarians (<code>np.cov(X.T)</code>, <code>np.linalg.eigvalsh</code>) terhadap total, dibulatkan 3 desimal.</p>',
    starter: 'import numpy as np\n\ndef rasio_pc1(X):\n    return 0.0\n',
    solution: 'import numpy as np\n\ndef rasio_pc1(X):\n    v = np.linalg.eigvalsh(np.cov(np.array(X, dtype=float).T))\n    return round(float(v.max() / v.sum()), 3)\n',
    test: 'assert rasio_pc1([[1, 2], [2, 4], [3, 6], [4, 8]]) == 1.0 and rasio_pc1([[1, 0], [-1, 0], [0, 1], [0, -1]]) == 0.5',
  }),

  'k6-m6-b6': A({
    judul: 'Turunan, Turunan Parsial, dan Gradien',
    tujuan: 'Kamu memahami turunan sebagai laju perubahan, menaksirnya secara numerik, dan menghitung gradien fungsi banyak variabel.',
    isi: `<h3>Turunan</h3>
<p>f'(x) adalah kemiringan garis singgung: seberapa cepat f berubah saat x berubah sedikit. Taksiran numerik: <code>(f(x + h) - f(x - h)) / 2h</code>. Aturan dasar: (xⁿ)' = n·xⁿ⁻¹, (eˣ)' = eˣ, (ln x)' = 1/x.</p>
<h3>Gradien</h3>
<p>Untuk fungsi banyak variabel (loss terhadap banyak bobot), turunkan terhadap satu variabel dengan lainnya tetap: turunan parsial. Kumpulannya adalah <b>gradien</b> ∇f, menunjuk arah kenaikan tercuram.</p>
<pre class="run"><code>def turunan(f, x, h=1e-6):
    return (f(x + h) - f(x - h)) / (2 * h)
print(round(turunan(lambda x: x ** 3, 2), 4))            # 3x² = 12
def gradien(f, p, h=1e-6):
    g = []
    for i in range(len(p)):
        a = list(p); a[i] += h
        b = list(p); b[i] -= h
        g.append(round((f(a) - f(b)) / (2 * h), 4))
    return g
print(gradien(lambda w: w[0] ** 2 + 3 * w[0] * w[1], [1, 2]))  # [2w0 + 3w1, 3w0] = [8, 3]</code></pre>`,
    ringkasan: ['Turunan adalah laju perubahan sesaat.', 'Turunan parsial menurunkan terhadap satu variabel; gradien mengumpulkannya.', 'Gradien menunjuk arah kenaikan tercuram.'],
    tugas: '<p>Tulis fungsi <code>gradien(f, p, h=1e-6)</code> yang mengembalikan list gradien numerik dibulatkan 3 desimal.</p>',
    starter: 'def gradien(f, p, h=1e-6):\n    return []\n',
    solution: 'def gradien(f, p, h=1e-6):\n    g = []\n    for i in range(len(p)):\n        a = list(p); a[i] += h\n        b = list(p); b[i] -= h\n        g.append(round((f(a) - f(b)) / (2 * h), 3))\n    return g\n',
    test: 'assert gradien(lambda w: w[0] ** 2 + 3 * w[0] * w[1], [1, 2]) == [8.0, 3.0] and gradien(lambda w: w[0] * w[1], [3, 5]) == [5.0, 3.0]',
  }),

  'k6-m6-b7': A({
    judul: 'Gradient Descent: Cara Model Belajar',
    tujuan: 'Kamu bisa menjalankan gradient descent, memahami peran learning rate, dan variannya (batch, stochastic, mini-batch).',
    isi: `<h3>Aturan pembaruan</h3>
<p><code>θ ← θ - η·∇L(θ)</code>: melangkah berlawanan arah gradien loss. η (learning rate) terlalu kecil membuat lambat, terlalu besar membuat melompat dan menyimpang.</p>
<table><thead><tr><th>Varian</th><th>Gradien dihitung dari</th><th>Ciri</th></tr></thead><tbody>
<tr><td>Batch</td><td>seluruh data</td><td>stabil, lambat untuk data besar</td></tr>
<tr><td>Stochastic (SGD)</td><td>satu sampel</td><td>cepat, berisik</td></tr>
<tr><td>Mini-batch</td><td>sekelompok kecil sampel</td><td>standar deep learning</td></tr></tbody></table>
<pre class="run"><code>f_turunan = lambda x: 2 * (x - 3)          # f(x) = (x - 3)²
for lr in [0.01, 0.1, 1.05]:
    x = 0.0
    for _ in range(50):
        x -= lr * f_turunan(x)
    print(f"lr={lr}: x akhir = {x:.4f}")</code></pre>
<p>Dengan lr 1.05, x menyimpang jauh karena setiap langkah melewati minimum di x = 3 dan makin menjauh.</p>`,
    ringkasan: ['Gradient descent memperbarui parameter berlawanan arah gradien.', 'Learning rate menentukan ukuran langkah.', 'Batch, stochastic, dan mini-batch berbeda dalam sumber gradiennya.'],
    tugas: '<p>Tulis fungsi <code>gd(turunan, x0, lr, langkah)</code> yang mengembalikan x akhir dibulatkan 4 desimal.</p>',
    starter: 'def gd(turunan, x0, lr, langkah):\n    return x0\n',
    solution: 'def gd(turunan, x0, lr, langkah):\n    x = x0\n    for _ in range(langkah):\n        x -= lr * turunan(x)\n    return round(x, 4)\n',
    test: 'assert gd(lambda x: 2 * (x - 3), 0.0, 0.1, 100) == 3.0 and gd(lambda x: 2 * (x - 3), 0.0, 0.1, 1) == 0.6',
  }),

  'k6-m6-b8': A({
    judul: 'Regresi Linear dengan Gradient Descent dari Nol',
    tujuan: 'Kamu bisa menurunkan gradien MSE terhadap bobot dan melatih regresi linear dengan gradient descent versi vektor.',
    isi: `<h3>Gradien MSE</h3>
<p>Model <code>ŷ = Xw</code> (kolom 1 untuk intersep), loss <code>L = (1/n)‖Xw - y‖²</code>, gradien <code>∇L = (2/n)Xᵀ(Xw - y)</code>. Pembaruan: <code>w ← w - η∇L</code>. Bentuk vektor ini sama dengan yang dipakai library, hanya lebih sederhana.</p>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(1)
x = rng.uniform(0, 10, 100)
y = 4 + 2.5 * x + rng.normal(0, 1, 100)
X = np.c_[np.ones(100), x]
w = np.zeros(2)
for i in range(3000):
    grad = 2 / len(y) * X.T @ (X @ w - y)
    w -= 0.01 * grad
print("GD:", w.round(3))
print("solusi tertutup:", np.linalg.lstsq(X, y, rcond=None)[0].round(3))</code></pre>`,
    ringkasan: ['Gradien MSE dalam bentuk vektor: (2/n)Xᵀ(Xw - y).', 'Gradient descent mendekati solusi kuadrat terkecil.', 'Library ML memakai prinsip yang sama dengan model lebih besar.'],
    tugas: '<p>Tulis fungsi <code>latih_regresi(x, y, lr, iterasi)</code> yang memakai bentuk vektor NumPy di atas dan mengembalikan tuple <code>(intersep, kemiringan)</code> dibulatkan 2 desimal.</p>',
    starter: 'import numpy as np\n\ndef latih_regresi(x, y, lr, iterasi):\n    return (0.0, 0.0)\n',
    solution: 'import numpy as np\n\ndef latih_regresi(x, y, lr, iterasi):\n    X = np.c_[np.ones(len(x)), x]\n    y = np.array(y, dtype=float)\n    w = np.zeros(2)\n    for _ in range(iterasi):\n        w -= lr * 2 / len(y) * X.T @ (X @ w - y)\n    return (round(float(w[0]), 2), round(float(w[1]), 2))\n',
    test: 'assert latih_regresi([0, 1, 2, 3, 4], [1, 3, 5, 7, 9], 0.05, 3000) == (1.0, 2.0)',
  }),

  'k6-m6-b9': A({
    judul: 'Aturan Rantai dan Backpropagation',
    tujuan: 'Kamu memahami aturan rantai dan bagaimana backpropagation memakainya untuk menghitung gradien jaringan saraf.',
    isi: `<h3>Aturan rantai</h3>
<p>Bila <code>y = f(g(x))</code>, maka <code>dy/dx = f'(g(x)) · g'(x)</code>. Jaringan saraf adalah rangkaian fungsi berlapis: masukan → kombinasi linear → aktivasi → ... → loss. <b>Backpropagation</b> menghitung gradien loss terhadap setiap bobot dengan menerapkan aturan rantai dari belakang (loss) ke depan.</p>
<p>Contoh satu neuron: <code>z = wx + b</code>, <code>a = σ(z)</code>, <code>L = (a - y)²</code>. Maka <code>∂L/∂w = 2(a - y) · σ(z)(1 - σ(z)) · x</code>.</p>
<pre class="run"><code>import math
sig = lambda z: 1 / (1 + math.exp(-z))
w, b, x, y = 0.5, 0.1, 2.0, 1.0
def loss(w):
    return (sig(w * x + b) - y) ** 2
z = w * x + b; a = sig(z)
analitik = 2 * (a - y) * a * (1 - a) * x
h = 1e-6
numerik = (loss(w + h) - loss(w - h)) / (2 * h)
print(round(analitik, 6), round(numerik, 6))</code></pre>
<p>Kedua angka sama: gradien hasil aturan rantai cocok dengan taksiran numerik (gradient checking).</p>`,
    ringkasan: ['Aturan rantai: turunan luar dikali turunan dalam.', 'Backpropagation menerapkan aturan rantai dari loss ke setiap bobot.', 'Gradient checking membandingkan gradien analitik dengan numerik.'],
    tugas: '<p>Tulis fungsi <code>grad_neuron(w, b, x, y)</code> yang mengembalikan ∂L/∂w untuk neuron sigmoid dengan loss kuadrat seperti di atas, dibulatkan 6 desimal.</p>',
    starter: 'import math\n\ndef grad_neuron(w, b, x, y):\n    return 0.0\n',
    solution: 'import math\n\ndef grad_neuron(w, b, x, y):\n    a = 1 / (1 + math.exp(-(w * x + b)))\n    return round(2 * (a - y) * a * (1 - a) * x, 6)\n',
    test: 'import math\nsig = lambda z: 1 / (1 + math.exp(-z))\nL = lambda w: (sig(w * 2.0 + 0.1) - 1.0) ** 2\nnum = (L(0.5 + 1e-6) - L(0.5 - 1e-6)) / 2e-6\nassert abs(grad_neuron(0.5, 0.1, 2.0, 1.0) - num) < 1e-6',
  }),

  'k6-m6-b10': A({
    judul: 'Fungsi Aktivasi dan Fungsi Loss',
    tujuan: 'Kamu mengenal sigmoid, ReLU, tanh, softmax, serta loss MSE dan cross-entropy beserta kegunaannya.',
    isi: `<h3>Aktivasi</h3>
<table><thead><tr><th>Fungsi</th><th>Rumus</th><th>Dipakai</th></tr></thead><tbody>
<tr><td>Sigmoid</td><td>1 / (1 + e⁻ᶻ)</td><td>keluaran peluang biner</td></tr>
<tr><td>Tanh</td><td>(eᶻ - e⁻ᶻ)/(eᶻ + e⁻ᶻ)</td><td>layer tersembunyi (lama)</td></tr>
<tr><td>ReLU</td><td>max(0, z)</td><td>standar layer tersembunyi</td></tr>
<tr><td>Softmax</td><td>eᶻⁱ / Σ eᶻʲ</td><td>keluaran banyak kelas</td></tr></tbody></table>
<h3>Loss</h3>
<ul><li>MSE untuk regresi.</li><li>Cross-entropy biner: <code>-mean(y ln p + (1-y) ln(1-p))</code>; menghukum berat prediksi yakin tetapi salah.</li><li>Categorical cross-entropy untuk multikelas dengan softmax.</li></ul>
<pre class="run"><code>import numpy as np
z = np.array([2.0, 1.0, 0.1])
e = np.exp(z - z.max())
print("softmax:", (e / e.sum()).round(3), "| relu:", np.maximum(0, np.array([-2, 3])))
y, p = np.array([1, 0, 1]), np.array([0.9, 0.2, 0.7])
print("cross-entropy:", round(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)), 4))</code></pre>`,
    ringkasan: ['Aktivasi nonlinear membuat jaringan bisa memodelkan pola rumit.', 'Softmax mengubah skor menjadi peluang berjumlah 1.', 'MSE untuk regresi, cross-entropy untuk klasifikasi.'],
    tugas: '<p>Tulis fungsi <code>softmax(z)</code> tanpa NumPy yang mengembalikan list peluang dibulatkan 4 desimal, dengan mengurangkan nilai maksimum lebih dulu agar stabil.</p>',
    starter: 'import math\n\ndef softmax(z):\n    return z\n',
    solution: 'import math\n\ndef softmax(z):\n    m = max(z)\n    e = [math.exp(v - m) for v in z]\n    return [round(v / sum(e), 4) for v in e]\n',
    test: 'assert softmax([1, 2, 3]) == [0.09, 0.2447, 0.6652] and softmax([1000, 1000]) == [0.5, 0.5]',
  }),

  'k6-m6-b11': A({
    judul: 'Maximum Likelihood Estimation',
    tujuan: 'Kamu memahami prinsip MLE, log-likelihood, dan hubungannya dengan fungsi loss pada model ML.',
    isi: `<h3>Prinsip</h3>
<p><b>Likelihood</b> L(θ) adalah peluang data teramati bila parameternya θ. MLE memilih θ yang membuat data paling mungkin. Karena likelihood adalah hasil kali banyak peluang kecil, kita memaksimalkan <b>log-likelihood</b> (jumlah log).</p>
<ul><li>Bernoulli (data 0/1): MLE peluang p adalah rata-rata data.</li><li>Normal: MLE μ adalah rata-rata, σ² adalah varians populasi.</li>
<li>Meminimalkan cross-entropy sama dengan memaksimalkan log-likelihood Bernoulli; meminimalkan MSE sama dengan MLE di bawah galat normal.</li></ul>
<pre class="run"><code>import numpy as np
data = np.array([1, 1, 0, 1, 1, 0, 1, 1])
ps = np.linspace(0.05, 0.95, 19)
ll = [np.sum(data * np.log(p) + (1 - data) * np.log(1 - p)) for p in ps]
print("p terbaik dari grid:", round(ps[int(np.argmax(ll))], 2), "| rata-rata data:", data.mean())</code></pre>`,
    ringkasan: ['MLE memilih parameter yang membuat data paling mungkin.', 'Log-likelihood mengubah hasil kali menjadi jumlah.', 'Loss umum (cross-entropy, MSE) setara dengan MLE.'],
    tugas: '<p>Tulis fungsi <code>log_likelihood(data, p)</code> untuk data Bernoulli yang mengembalikan log-likelihood dibulatkan 4 desimal.</p>',
    starter: 'import math\n\ndef log_likelihood(data, p):\n    return 0.0\n',
    solution: 'import math\n\ndef log_likelihood(data, p):\n    return round(sum(y * math.log(p) + (1 - y) * math.log(1 - p) for y in data), 4)\n',
    test: 'assert log_likelihood([1, 1, 0, 1], 0.75) == -2.2493 and log_likelihood([1, 1, 0, 1], 0.75) > log_likelihood([1, 1, 0, 1], 0.5)',
  }),

  'k6-m6-b12': A({
    judul: 'Neuron Buatan dan Jaringan Saraf Sederhana',
    tujuan: 'Kamu bisa membangun dan melatih neuron sigmoid dari nol untuk klasifikasi biner.',
    isi: `<h3>Neuron</h3>
<p>Neuron menghitung <code>z = w·x + b</code> lalu <code>a = σ(z)</code>. Dilatih dengan cross-entropy, gradiennya sangat ringkas: <code>∂L/∂w = (1/n)Xᵀ(a - y)</code>, <code>∂L/∂b = mean(a - y)</code>. Satu neuron sigmoid setara regresi logistik. Jaringan saraf menumpuk banyak neuron dalam layer dengan aktivasi nonlinear.</p>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(0)
X = np.r_[rng.normal([1, 1], 0.6, (50, 2)), rng.normal([3, 3], 0.6, (50, 2))]
y = np.r_[np.zeros(50), np.ones(50)]
w, b = np.zeros(2), 0.0
for _ in range(2000):
    a = 1 / (1 + np.exp(-(X @ w + b)))
    w -= 0.1 * X.T @ (a - y) / len(y)
    b -= 0.1 * np.mean(a - y)
akurasi = np.mean((1 / (1 + np.exp(-(X @ w + b))) >= 0.5) == y)
print("bobot", w.round(2), "bias", round(b, 2), "akurasi", akurasi)</code></pre>`,
    ringkasan: ['Neuron = kombinasi linear + aktivasi.', 'Dengan cross-entropy, gradiennya Xᵀ(a - y)/n.', 'Satu neuron sigmoid setara regresi logistik; jaringan menumpuk banyak neuron.'],
    tugas: '<p>Tulis fungsi <code>prediksi_neuron(X, w, b)</code> yang mengembalikan list label 0/1 (1 bila sigmoid(w·x + b) ≥ 0.5) untuk setiap baris X.</p>',
    starter: 'import math\n\ndef prediksi_neuron(X, w, b):\n    return [0 for _ in X]\n',
    solution: 'import math\n\ndef prediksi_neuron(X, w, b):\n    return [1 if 1 / (1 + math.exp(-(sum(wi * xi for wi, xi in zip(w, x)) + b))) >= 0.5 else 0 for x in X]\n',
    test: 'assert prediksi_neuron([[1, 1], [3, 3]], [1.5, 1.5], -6) == [0, 1]',
  }),

  'k6-m6-b13': A({
    judul: 'Computer Vision: Citra sebagai Matriks Piksel',
    tujuan: 'Kamu memahami representasi citra digital sebagai matriks, kanal warna, dan operasi dasar seperti grayscale, normalisasi, dan thresholding.',
    isi: `<h3>Citra adalah angka</h3>
<ul><li>Citra grayscale tinggi × lebar adalah matriks; setiap piksel bernilai 0 (hitam) sampai 255 (putih).</li>
<li>Citra berwarna punya 3 kanal (R, G, B): array berukuran tinggi × lebar × 3.</li>
<li>Grayscale dari RGB: <code>0.299R + 0.587G + 0.114B</code> (bobot sesuai kepekaan mata).</li>
<li>Normalisasi: bagi 255 agar nilai 0 sampai 1 sebelum masuk model.</li>
<li>Thresholding: piksel di atas ambang menjadi 1, lainnya 0 (memisahkan objek dari latar).</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.datasets import load_digits
digit = load_digits().images[0]          # citra 8x8 angka tulisan tangan, nilai 0-16
print(digit.shape)
print((digit > 8).astype(int))           # thresholding memperlihatkan bentuk angka
rgb = np.array([[[255, 0, 0], [0, 255, 0]], [[0, 0, 255], [255, 255, 255]]])
abu = (rgb @ np.array([0.299, 0.587, 0.114])).round()
print(abu, (abu / 255).round(2))</code></pre>`,
    ringkasan: ['Citra adalah matriks piksel; citra berwarna punya 3 kanal.', 'Grayscale memakai bobot 0.299, 0.587, 0.114.', 'Normalisasi dan thresholding adalah praproses dasar citra.'],
    tugas: '<p>Tulis fungsi <code>ke_grayscale(rgb)</code> yang menerima list of list piksel [R, G, B] dan mengembalikan list of list nilai abu-abu dibulatkan ke bilangan bulat.</p>',
    starter: 'def ke_grayscale(rgb):\n    return rgb\n',
    solution: 'def ke_grayscale(rgb):\n    return [[round(0.299 * r + 0.587 * g + 0.114 * b) for r, g, b in baris] for baris in rgb]\n',
    test: 'assert ke_grayscale([[[255, 0, 0], [255, 255, 255]]]) == [[76, 255]] and ke_grayscale([[[0, 0, 0]]]) == [[0]]',
  }),

  'k6-m6-b14': A({
    judul: 'Konvolusi dan Filter: Dasar Convolutional Neural Network',
    tujuan: 'Kamu memahami operasi konvolusi 2D, filter deteksi tepi, dan perannya pada CNN.',
    isi: `<h3>Konvolusi</h3>
<p>Filter (kernel) kecil, misalnya 3×3, digeser di atas citra. Di setiap posisi, elemen filter dikalikan dengan piksel di bawahnya lalu dijumlahkan, menghasilkan satu piksel keluaran. Filter yang berbeda menangkap pola berbeda: tepi vertikal, tepi horizontal, blur.</p>
<p><b>CNN</b> (Convolutional Neural Network) mempelajari nilai filter sendiri dari data. Layer awal menangkap tepi, layer lebih dalam menangkap bentuk dan objek. Pooling (misalnya max pooling 2×2) memperkecil ukuran sambil mempertahankan fitur penting.</p>
<pre class="run"><code>import numpy as np
citra = np.zeros((6, 6)); citra[:, 3:] = 10          # setengah kanan terang
tepi_vertikal = np.array([[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]])
def konvolusi(x, k):
    h, w = x.shape[0] - k.shape[0] + 1, x.shape[1] - k.shape[1] + 1
    return np.array([[np.sum(x[i:i + 3, j:j + 3] * k) for j in range(w)] for i in range(h)])
print(konvolusi(citra, tepi_vertikal))</code></pre>
<p>Nilai besar muncul tepat di kolom tempat terang dan gelap bertemu: filter mendeteksi tepi vertikal.</p>`,
    ringkasan: ['Konvolusi menggeser filter dan menjumlahkan hasil kali elemen.', 'Filter berbeda menangkap pola berbeda seperti tepi.', 'CNN mempelajari filter dari data; pooling memperkecil ukuran.'],
    tugas: '<p>Tulis fungsi <code>konvolusi(citra, kernel)</code> tanpa NumPy (mode "valid", tanpa padding) untuk list of list, dan kembalikan list of list hasilnya.</p>',
    starter: 'def konvolusi(citra, kernel):\n    return citra\n',
    solution: 'def konvolusi(citra, kernel):\n    kh, kw = len(kernel), len(kernel[0])\n    h, w = len(citra) - kh + 1, len(citra[0]) - kw + 1\n    return [[sum(citra[i + a][j + b] * kernel[a][b] for a in range(kh) for b in range(kw)) for j in range(w)] for i in range(h)]\n',
    test: 'c = [[0, 0, 10, 10]] * 3\nassert konvolusi(c, [[-1, 0, 1]] * 3) == [[30, 30]]\nassert konvolusi([[1, 2], [3, 4]], [[1, 1], [1, 1]]) == [[10]]',
  }),

  'k6-m6-b15': A({
    judul: 'NLP: Representasi Teks sebagai Vektor',
    tujuan: 'Kamu memahami tokenisasi, bag of words, dan perhitungan TF-IDF sebagai dasar matematika pengolahan bahasa.',
    isi: `<h3>Dari teks ke angka</h3>
<ol><li><b>Tokenisasi</b>: memecah teks menjadi kata (token), mengubah huruf kecil, membuang tanda baca.</li>
<li><b>Bag of words</b>: vektor hitungan setiap kata kosakata dalam dokumen.</li>
<li><b>TF-IDF</b>: <code>tf(t, d) × idf(t)</code>, dengan <code>idf(t) = ln(N / df(t))</code>; kata yang muncul di semua dokumen mendapat bobot kecil.</li></ol>
<p>Setelah menjadi vektor, dokumen bisa dibandingkan dengan cosine similarity dan diklasifikasi dengan model ML.</p>
<pre class="run"><code>import math
dok = ["kopi enak murah", "kopi mahal", "teh enak"]
token = [d.split() for d in dok]
kosakata = sorted({t for d in token for t in d})
N = len(dok)
idf = {t: math.log(N / sum(t in d for d in token)) for t in kosakata}
for d in token:
    print([round(d.count(t) / len(d) * idf[t], 3) for t in kosakata])
print(kosakata)</code></pre>`,
    ringkasan: ['Teks diubah menjadi token lalu vektor.', 'Bag of words menghitung kata; TF-IDF memberi bobot pada kata khas.', 'Vektor teks bisa dibandingkan dengan cosine similarity.'],
    tugas: '<p>Tulis fungsi <code>idf(dokumen, kata)</code> yang mengembalikan <code>ln(N / df)</code> dibulatkan 4 desimal, dengan df jumlah dokumen yang memuat kata (setelah split spasi); bila df 0 kembalikan 0.0.</p>',
    starter: 'import math\n\ndef idf(dokumen, kata):\n    return 0.0\n',
    solution: 'import math\n\ndef idf(dokumen, kata):\n    df = sum(kata in d.split() for d in dokumen)\n    return round(math.log(len(dokumen) / df), 4) if df else 0.0\n',
    test: 'd = ["kopi enak murah", "kopi mahal", "teh enak"]\nassert idf(d, "kopi") == 0.4055 and idf(d, "teh") == 1.0986 and idf(d, "susu") == 0.0',
  }),

  'k6-m6-b16': A({
    judul: 'Word Embedding dan Kemiripan Makna',
    tujuan: 'Kamu memahami word embedding sebagai vektor padat yang menangkap makna dan cara membandingkannya dengan cosine similarity.',
    isi: `<h3>Kelemahan bag of words</h3>
<p>Vektor bag of words panjang, kebanyakan nol, dan tidak tahu bahwa "murah" dan "terjangkau" bermakna mirip.</p>
<h3>Embedding</h3>
<p>Word embedding (Word2Vec, GloVe, atau embedding dari model bahasa) memetakan setiap kata ke vektor padat berdimensi puluhan sampai ratusan, dipelajari dari konteks kemunculan kata. Kata yang sering muncul dalam konteks serupa memiliki vektor yang berdekatan. Sifat terkenal: hubungan bisa berupa arah, misalnya <code>raja - pria + wanita ≈ ratu</code>. Embedding kalimat dipakai untuk pencarian semantik dan chatbot.</p>
<pre class="run"><code>import numpy as np
emb = {   # vektor mainan 3 dimensi untuk ilustrasi
    "murah": np.array([0.9, 0.1, 0.0]), "terjangkau": np.array([0.85, 0.15, 0.05]),
    "mahal": np.array([-0.9, 0.1, 0.0]), "kopi": np.array([0.0, 0.2, 0.95]),
}
cos = lambda a, b: float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))
for kata in ["terjangkau", "mahal", "kopi"]:
    print(f"murah vs {kata:10}: {cos(emb['murah'], emb[kata]):+.3f}")</code></pre>`,
    ringkasan: ['Embedding adalah vektor padat yang menangkap makna kata.', 'Kata dengan konteks serupa memiliki vektor berdekatan.', 'Cosine similarity mengukur kemiripan makna antar embedding.'],
    tugas: '<p>Tulis fungsi <code>kata_termirip(emb, kata)</code> yang mengembalikan kata lain di dictionary embedding dengan cosine similarity tertinggi terhadap kata yang diberikan.</p>',
    starter: 'def kata_termirip(emb, kata):\n    return kata\n',
    solution: 'import numpy as np\n\ndef kata_termirip(emb, kata):\n    v = np.array(emb[kata], dtype=float)\n    cos = lambda b: float(v @ b / (np.linalg.norm(v) * np.linalg.norm(b)))\n    return max((k for k in emb if k != kata), key=lambda k: cos(np.array(emb[k], dtype=float)))\n',
    test: 'e = {"murah": [0.9, 0.1, 0.0], "terjangkau": [0.85, 0.15, 0.05], "mahal": [-0.9, 0.1, 0.0], "kopi": [0.0, 0.2, 0.95]}\nassert kata_termirip(e, "murah") == "terjangkau" and kata_termirip(e, "kopi") != "kopi"',
  }),

  'k6-m6-b17': A({
    judul: 'Time Series: Tren, Musiman, dan Autokorelasi',
    tujuan: 'Kamu bisa mengenali komponen deret waktu dan menghitung autokorelasi untuk melihat ketergantungan antar waktu.',
    isi: `<h3>Komponen deret waktu</h3>
<ul><li><b>Tren</b>: arah jangka panjang (penjualan naik terus).</li><li><b>Musiman</b>: pola berulang dengan periode tetap (ramai setiap akhir pekan, menjelang Lebaran).</li><li><b>Residual</b>: sisa acak.</li></ul>
<p>Model aditif: <code>y = tren + musiman + residual</code>. Tren bisa ditaksir dengan rata-rata bergerak.</p>
<h3>Autokorelasi</h3>
<p>Autokorelasi lag k adalah korelasi deret dengan dirinya sendiri yang digeser k langkah. Autokorelasi tinggi di lag 7 pada data harian menandakan pola mingguan. Data deret waktu tidak independen, jadi validasi model harus memakai urutan waktu.</p>
<pre class="run"><code>import numpy as np
import pandas as pd
rng = np.random.default_rng(3)
hari = np.arange(84)
y = pd.Series(100 + 0.5 * hari + 15 * (hari % 7 >= 5) + rng.normal(0, 3, 84))   # tren + akhir pekan ramai
tren = y.rolling(7, center=True).mean()
print("tren (beberapa titik):", tren.dropna().iloc[::14].round(1).tolist())
for lag in [1, 3, 7]:
    print(f"autokorelasi lag {lag}: {y.autocorr(lag):.3f}")</code></pre>`,
    ringkasan: ['Deret waktu terdiri dari tren, musiman, dan residual.', 'Rata-rata bergerak menaksir tren.', 'Autokorelasi menunjukkan ketergantungan antar waktu dan pola musiman.'],
    tugas: '<p>Tulis fungsi <code>autokorelasi(data, lag)</code> yang mengembalikan korelasi Pearson antara <code>data[:-lag]</code> dan <code>data[lag:]</code> dibulatkan 3 desimal, memakai NumPy.</p>',
    starter: 'import numpy as np\n\ndef autokorelasi(data, lag):\n    return 0.0\n',
    solution: 'import numpy as np\n\ndef autokorelasi(data, lag):\n    a = np.array(data, dtype=float)\n    return round(float(np.corrcoef(a[:-lag], a[lag:])[0, 1]), 3)\n',
    test: 'pola = [1, 5, 1, 5, 1, 5, 1, 5]\nassert autokorelasi(pola, 2) == 1.0 and autokorelasi(pola, 1) == -1.0',
  }),

  'k6-m6-b18': A({
    judul: 'Stasioneritas, Differencing, dan Model Autoregresif',
    tujuan: 'Kamu memahami stasioneritas, membuat deret stasioner dengan differencing, dan menaksir model AR(1) dengan kuadrat terkecil.',
    isi: `<h3>Stasioneritas</h3>
<p>Deret <b>stasioner</b> punya rata-rata dan varians yang tetap sepanjang waktu. Banyak model time series klasik mengasumsikan stasioneritas. Deret bertren tidak stasioner; <b>differencing</b> <code>y'ₜ = yₜ - yₜ₋₁</code> menghapus tren linear. Uji formal: Augmented Dickey-Fuller (<code>statsmodels.tsa.stattools.adfuller</code>).</p>
<h3>AR dan MA</h3>
<ul><li><b>AR(p)</b> (autoregresif): nilai sekarang bergantung pada p nilai sebelumnya: <code>yₜ = c + φ₁yₜ₋₁ + ... + εₜ</code>.</li>
<li><b>MA(q)</b> (moving average): bergantung pada q galat sebelumnya: <code>yₜ = μ + εₜ + θ₁εₜ₋₁ + ...</code>.</li></ul>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(0)
n = 300
y = np.zeros(n)
for t in range(1, n):
    y[t] = 2 + 0.7 * y[t - 1] + rng.normal()          # AR(1) dengan phi = 0.7
X = np.c_[np.ones(n - 1), y[:-1]]
c, phi = np.linalg.lstsq(X, y[1:], rcond=None)[0]
print("taksiran c = %.2f, phi = %.3f" % (c, phi))
tren = np.cumsum(rng.normal(1, 1, 50))
print("rata awal vs akhir sebelum differencing:", tren[:10].mean().round(1), tren[-10:].mean().round(1))
d = np.diff(tren)
print("setelah differencing:", d[:10].mean().round(2), d[-10:].mean().round(2))</code></pre>`,
    ringkasan: ['Deret stasioner memiliki rata-rata dan varians tetap.', 'Differencing menghapus tren.', 'AR memakai nilai lampau, MA memakai galat lampau.'],
    tugas: '<p>Tulis fungsi <code>taksir_ar1(y)</code> yang menaksir <code>(c, phi)</code> model AR(1) dengan <code>np.linalg.lstsq</code>, dibulatkan 2 desimal.</p>',
    starter: 'import numpy as np\n\ndef taksir_ar1(y):\n    return (0.0, 0.0)\n',
    solution: 'import numpy as np\n\ndef taksir_ar1(y):\n    y = np.array(y, dtype=float)\n    X = np.c_[np.ones(len(y) - 1), y[:-1]]\n    c, phi = np.linalg.lstsq(X, y[1:], rcond=None)[0]\n    return (round(float(c), 2), round(float(phi), 2))\n',
    test: 'y = [1.0]\nfor _ in range(30):\n    y.append(3 + 0.5 * y[-1])\nassert taksir_ar1(y) == (3.0, 0.5)',
  }),

  'k6-m6-b19': A({
    judul: 'ARIMA dan Forecasting Deret Waktu',
    tujuan: 'Kamu memahami komponen ARIMA(p, d, q), cara memilih ordenya, dan mengevaluasi forecast dengan pembagian berdasarkan waktu.',
    isi: `<h3>ARIMA(p, d, q)</h3>
<ul><li><b>AR(p)</b>: memakai p nilai lampau.</li><li><b>I(d)</b>: differencing d kali agar stasioner.</li><li><b>MA(q)</b>: memakai q galat lampau.</li></ul>
<p>Pemilihan orde: lihat plot ACF dan PACF, atau bandingkan kandidat dengan AIC (lebih kecil lebih baik). Untuk musiman dipakai SARIMA.</p>
<pre><code>from statsmodels.tsa.arima.model import ARIMA
model = ARIMA(latih, order=(1, 1, 1)).fit()
print(model.summary())
ramalan = model.forecast(steps=12)</code></pre>
<h3>Evaluasi forecast</h3>
<p>Latih pada masa lalu, uji pada masa depan (tanpa pengacakan). Bandingkan dengan baseline <b>naive</b> (ramalan = nilai terakhir) memakai MAE atau MAPE. Model rumit yang kalah dari naive tidak berguna.</p>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(1)
y = np.cumsum(rng.normal(0.5, 1, 120)) + 50
latih, uji = y[:100], y[100:]
d = np.diff(latih)                                       # I(1)
X = np.c_[np.ones(len(d) - 1), d[:-1]]
c, phi = np.linalg.lstsq(X, d[1:], rcond=None)[0]       # AR(1) pada selisih = ARIMA(1,1,0)
ramal, akhir, dlast = [], latih[-1], d[-1]
for _ in range(len(uji)):
    dlast = c + phi * dlast
    akhir += dlast
    ramal.append(akhir)
mae = lambda a, b: np.mean(np.abs(np.array(a) - np.array(b)))
print("MAE ARIMA(1,1,0):", round(mae(uji, ramal), 2), "| MAE naive:", round(mae(uji, [latih[-1]] * len(uji)), 2))</code></pre>`,
    ringkasan: ['ARIMA(p, d, q) menggabungkan autoregresi, differencing, dan moving average.', 'Pilih orde dengan ACF/PACF atau AIC.', 'Evaluasi forecast dengan pembagian waktu dan bandingkan dengan baseline naive.'],
    tugas: '<p>Tulis fungsi <code>mae_naive(latih, uji)</code> yang mengembalikan MAE bila semua nilai uji diramal sama dengan nilai terakhir data latih, dibulatkan 2 desimal.</p>',
    starter: 'def mae_naive(latih, uji):\n    return 0.0\n',
    solution: 'def mae_naive(latih, uji):\n    return round(sum(abs(v - latih[-1]) for v in uji) / len(uji), 2)\n',
    test: 'assert mae_naive([10, 12, 15], [16, 18, 14]) == 1.67 and mae_naive([5], [5, 5]) == 0.0',
  }),

  'k6-m6-b20': UJI('Matematika pada Algoritma AI', [
    ['Cosine similarity dua vektor yang searah tetapi panjangnya berbeda bernilai...', ['0', '1', '-1', 'Tergantung panjang'], 1, 'Cosine hanya mengukur arah.'],
    ['Matriks A 3×4 dapat dikalikan dengan B berukuran...', ['3×4', '4×2', '2×3', '3×3'], 1, 'Kolom A harus sama dengan baris B.'],
    ['Determinan nol pada matriks XᵀX regresi menandakan...', ['Model sempurna', 'Ada fitur yang bergantung linear (multikolinearitas sempurna)', 'Data kosong', 'Learning rate terlalu besar'], 1, 'Matriks singular tidak bisa dibalik sehingga koefisien tidak unik.'],
    ['Dalam PCA, eigenvalue terbesar matriks kovarians menunjukkan...', ['Jumlah sampel', 'Variansi pada komponen utama pertama', 'Rata-rata data', 'Jumlah cluster'], 1, 'Komponen pertama menangkap variasi terbesar.'],
    ['Gradient descent memperbarui bobot dengan...', ['Menambah gradien', 'Mengurangi learning rate dikali gradien', 'Membagi bobot', 'Mengacak bobot'], 1, 'Bergerak berlawanan arah gradien untuk menurunkan loss.'],
    ['Backpropagation menghitung gradien dengan memakai...', ['Aturan rantai', 'Teorema Bayes', 'Uji t', 'Konvolusi'], 0, 'Gradien diteruskan dari loss ke setiap layer dengan aturan rantai.'],
    ['Filter konvolusi pada CNN berfungsi untuk...', ['Mengurangi jumlah kelas', 'Menangkap pola lokal seperti tepi', 'Menghitung loss', 'Mengacak piksel'], 1, 'Filter digeser di atas citra untuk mendeteksi pola.'],
    ['Kata yang muncul di semua dokumen memiliki IDF...', ['Sangat besar', 'Nol', 'Negatif besar', 'Satu'], 1, 'ln(N/N) = 0, sehingga kata umum berbobot kecil.'],
    ['Autokorelasi tinggi di lag 7 pada data penjualan harian menandakan...', ['Tidak ada pola', 'Pola mingguan', 'Tren turun', 'Data hilang'], 1, 'Nilai sekarang mirip dengan tujuh hari sebelumnya.'],
    ['Huruf d pada ARIMA(p, d, q) berarti...', ['Jumlah data', 'Banyaknya differencing agar stasioner', 'Derajat polinomial', 'Jumlah lag galat'], 1, 'Integrated: differencing d kali.'],
  ]),
});
