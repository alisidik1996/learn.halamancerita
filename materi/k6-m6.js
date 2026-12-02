// Kelas 6 (Matematika), Modul 6: Matematika pada Algoritma AI (19 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k6-m6-b1': ART(
    'Kamu memahami vektor sebagai daftar angka dan bisa menjumlahkan serta mengalikannya dengan skalar.',
    `<h3>Vektor</h3>
<p>Vektor adalah daftar angka berurutan. Dalam data science, satu baris data (usia, gaji, jumlah belanja) adalah vektor fitur. Secara geometri vektor 2D adalah panah dari titik asal. Dua operasi dasar bekerja per elemen: penjumlahan <code>a + b</code> dan perkalian skalar <code>k·a</code>. Gabungan keduanya, <code>a + k·b</code>, disebut kombinasi linear dan muncul di hampir semua model (prediksi regresi adalah kombinasi linear fitur).</p>
<pre class="run"><code>a, b = [1, 2, 3], [4, 5, 6]
print([x + 2 * y for x, y in zip(a, b)])</code></pre>`,
    ['Vektor adalah daftar angka, dan satu baris data adalah vektor fitur.', 'Penjumlahan dan perkalian skalar bekerja per elemen.', 'Kombinasi linear a + k·b adalah dasar model linear.'],
    '<p>Tulis <code>kombinasi(a, b, k)</code> yang mengembalikan list hasil <code>a + k·b</code> elemen demi elemen.</p>',
    'def kombinasi(a, b, k):\n    return []\n\nprint(kombinasi([1, 2, 3], [4, 5, 6], 2))\n',
    'def kombinasi(a, b, k):\n    return [x + k * y for x, y in zip(a, b)]\n\nprint(kombinasi([1, 2, 3], [4, 5, 6], 2))\n',
    'assert kombinasi([1, 2, 3], [4, 5, 6], 2) == [9, 12, 15]\nassert kombinasi([1, 1], [2, 3], -1) == [-1, -2]'),

  'k6-m6-b2': ART(
    'Kamu bisa menghitung dot product dan memahami maknanya.',
    `<h3>Dot product</h3>
<p><code>a · b = a₁b₁ + a₂b₂ + ... + aₙbₙ</code>. Hasilnya satu angka. Secara geometri, <code>a · b = |a||b| cos θ</code>: positif bila arah keduanya searah, nol bila tegak lurus, negatif bila berlawanan. Prediksi regresi linear <code>w · x + b</code> dan keluaran sebuah neuron adalah dot product antara bobot dan masukan.</p>
<pre class="run"><code>a, b = [1, 2, 3], [4, 5, 6]
print(sum(x * y for x, y in zip(a, b)))</code></pre>`,
    ['Dot product menjumlahkan perkalian elemen yang berpasangan.', 'Nol berarti tegak lurus, positif searah, negatif berlawanan.', 'Prediksi model linear dan neuron memakai dot product bobot dan masukan.'],
    '<p>Tulis <code>dot(a, b)</code> yang mengembalikan dot product dua vektor.</p>',
    'def dot(a, b):\n    return 0\n\nprint(dot([1, 2, 3], [4, 5, 6]))\n',
    'def dot(a, b):\n    return sum(x * y for x, y in zip(a, b))\n\nprint(dot([1, 2, 3], [4, 5, 6]))\n',
    'assert dot([1, 2, 3], [4, 5, 6]) == 32\nassert dot([1, 0], [0, 1]) == 0\nassert dot([1, 1], [-1, -1]) == -2'),

  'k6-m6-b3': ART(
    'Kamu bisa menghitung norma vektor (L1 dan L2) sebagai ukuran panjang.',
    `<h3>Norma</h3>
<p>Norma mengukur "panjang" vektor. <b>L2</b> (Euclidean): <code>√(Σ xᵢ²)</code>, jarak lurus dari titik asal. <b>L1</b> (Manhattan): <code>Σ |xᵢ|</code>, jumlah langkah menyusuri sumbu. Jarak antar dua titik adalah norma dari selisihnya. Norma juga dipakai pada regularisasi: Ridge menghukum norma L2 bobot, Lasso norma L1.</p>
<pre class="run"><code>v = [3, -4]
print(sum(x * x for x in v) ** 0.5, sum(abs(x) for x in v))</code></pre>`,
    ['L2 = akar jumlah kuadrat, L1 = jumlah nilai mutlak.', 'Jarak dua titik adalah norma selisih vektornya.', 'Regularisasi Ridge dan Lasso memakai norma L2 dan L1.'],
    '<p>Tulis <code>norma(v, p=2)</code> yang mengembalikan norma L1 bila <code>p == 1</code> dan norma L2 bila <code>p == 2</code>, dibulatkan 4 desimal.</p>',
    'def norma(v, p=2):\n    return 0.0\n\nprint(norma([3, -4]))\n',
    'def norma(v, p=2):\n    if p == 1:\n        return round(sum(abs(x) for x in v), 4)\n    return round(sum(x * x for x in v) ** 0.5, 4)\n\nprint(norma([3, -4]))\n',
    'assert norma([3, -4]) == 5.0\nassert norma([3, -4], p=1) == 7.0\nassert norma([1, 1]) == 1.4142'),

  'k6-m6-b4': ART(
    'Kamu bisa menghitung cosine similarity untuk mengukur kemiripan arah dua vektor.',
    `<h3>Cosine similarity</h3>
<p><code>cos(a, b) = (a · b) / (|a| |b|)</code>, bernilai -1 sampai 1. Nilai 1 berarti arah sama, 0 tegak lurus, -1 berlawanan. Panjang vektor tidak berpengaruh, hanya arah. Itu sebabnya cosine dipakai untuk membandingkan dokumen teks (vektor frekuensi kata) dan embedding: dokumen panjang dan pendek bertopik sama tetap dianggap mirip.</p>
<pre class="run"><code>a, b = [1, 2, 3], [2, 4, 6]
dot = sum(x * y for x, y in zip(a, b))
print(dot / (sum(x * x for x in a) ** 0.5 * sum(y * y for y in b) ** 0.5))</code></pre>`,
    ['Cosine similarity = dot product dibagi hasil kali norma.', 'Nilainya -1 sampai 1 dan hanya mengukur arah, bukan panjang.', 'Dipakai untuk kemiripan dokumen dan embedding.'],
    '<p>Tulis <code>cosine(a, b)</code> yang mengembalikan cosine similarity dibulatkan 4 desimal.</p>',
    'def cosine(a, b):\n    return 0.0\n\nprint(cosine([1, 2, 3], [2, 4, 6]))\n',
    'def cosine(a, b):\n    d = sum(x * y for x, y in zip(a, b))\n    na = sum(x * x for x in a) ** 0.5\n    nb = sum(y * y for y in b) ** 0.5\n    return round(d / (na * nb), 4)\n\nprint(cosine([1, 2, 3], [2, 4, 6]))\n',
    'assert cosine([1, 2, 3], [2, 4, 6]) == 1.0\nassert cosine([1, 0], [0, 1]) == 0.0\nassert cosine([1, 1], [1, 0]) == 0.7071\nassert cosine([1, 0], [-1, 0]) == -1.0'),

  'k6-m6-b5': ART(
    'Kamu bisa mengalikan dua matriks dan tahu syarat ukurannya.',
    `<h3>Perkalian matriks</h3>
<p>Matriks adalah tabel angka. Hasil kali <code>A (m×n)</code> dan <code>B (n×p)</code> adalah matriks <code>m×p</code>; jumlah kolom A harus sama dengan jumlah baris B. Elemen hasil <code>C[i][j]</code> adalah dot product baris ke-i A dengan kolom ke-j B. Perkalian matriks tidak komutatif: <code>AB ≠ BA</code> pada umumnya. Satu layer jaringan saraf menghitung <code>X·W</code> untuk seluruh batch sekaligus.</p>
<pre class="run"><code>A = [[1, 2], [3, 4]]
B = [[5, 6], [7, 8]]
print([[sum(A[i][k] * B[k][j] for k in range(2)) for j in range(2)] for i in range(2)])</code></pre>`,
    ['C[i][j] adalah dot product baris i matriks A dengan kolom j matriks B.', 'Kolom A harus sama dengan baris B, dan hasilnya m×p.', 'AB umumnya tidak sama dengan BA.'],
    '<p>Tulis <code>kali_matriks(A, B)</code> untuk dua list of list (tanpa numpy) dan kembalikan list of list hasilnya.</p>',
    'def kali_matriks(A, B):\n    return []\n\nprint(kali_matriks([[1, 2], [3, 4]], [[5, 6], [7, 8]]))\n',
    'def kali_matriks(A, B):\n    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]\n\nprint(kali_matriks([[1, 2], [3, 4]], [[5, 6], [7, 8]]))\n',
    'assert kali_matriks([[1, 2], [3, 4]], [[5, 6], [7, 8]]) == [[19, 22], [43, 50]]\nassert kali_matriks([[1, 2, 3]], [[1], [1], [1]]) == [[6]]\nassert kali_matriks([[1, 2], [3, 4]], [[0, 1], [1, 0]]) == [[2, 1], [4, 3]]'),

  'k6-m6-b6': ART(
    'Kamu mengenal transpos dan matriks identitas, dua operasi yang muncul di rumus regresi.',
    `<h3>Transpos dan identitas</h3>
<p><b>Transpos</b> <code>Aᵀ</code> menukar baris dan kolom: elemen <code>A[i][j]</code> menjadi <code>Aᵀ[j][i]</code>. Matriks 2×3 menjadi 3×2. <b>Matriks identitas</b> <code>I</code> punya 1 di diagonal dan 0 di tempat lain, dan <code>A·I = A</code>. Keduanya muncul pada persamaan normal regresi linear: <code>w = (XᵀX)⁻¹ Xᵀ y</code>.</p>
<pre class="run"><code>A = [[1, 2, 3], [4, 5, 6]]
print([list(baris) for baris in zip(*A)])</code></pre>`,
    ['Transpos menukar baris dan kolom: A[i][j] menjadi Aᵀ[j][i].', 'Matriks identitas I memenuhi A·I = A.', 'Persamaan normal regresi memakai XᵀX dan invers.'],
    '<p>Tulis <code>transpos(A)</code> dan <code>identitas(n)</code>, keduanya mengembalikan list of list.</p>',
    'def transpos(A):\n    return []\n\ndef identitas(n):\n    return []\n\nprint(transpos([[1, 2, 3], [4, 5, 6]]), identitas(2))\n',
    'def transpos(A):\n    return [list(baris) for baris in zip(*A)]\n\ndef identitas(n):\n    return [[1 if i == j else 0 for j in range(n)] for i in range(n)]\n\nprint(transpos([[1, 2, 3], [4, 5, 6]]), identitas(2))\n',
    'assert transpos([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]\nassert transpos(transpos([[1, 2], [3, 4]])) == [[1, 2], [3, 4]]\nassert identitas(3) == [[1, 0, 0], [0, 1, 0], [0, 0, 1]]'),

  'k6-m6-b7': ART(
    'Kamu bisa menghitung determinan dan invers matriks 2×2.',
    `<h3>Determinan dan invers</h3>
<p>Untuk <code>A = [[a, b], [c, d]]</code>, determinan <code>det = ad - bc</code>. Bila det = 0 matriks <b>singular</b> dan tidak punya invers. Bila tidak:</p>
<p><code>A⁻¹ = (1/det) · [[d, -b], [-c, a]]</code>, dan <code>A·A⁻¹ = I</code>.</p>
<p>Determinan nol pada regresi berarti fitur saling bergantung penuh (multikolinearitas sempurna), sehingga bobot tidak bisa dihitung unik.</p>
<pre class="run"><code>a, b, c, d = 4, 7, 2, 6
print(a * d - b * c)</code></pre>`,
    ['det = ad - bc untuk matriks 2×2.', 'Det = 0 berarti singular dan tidak punya invers.', 'A⁻¹ = (1/det) [[d, -b], [-c, a]].'],
    '<p>Tulis <code>invers2(A)</code> untuk matriks 2×2 (list of list). Kembalikan <code>None</code> bila determinan 0, selain itu invers dengan tiap elemen dibulatkan 4 desimal.</p>',
    'def invers2(A):\n    return None\n\nprint(invers2([[4, 7], [2, 6]]))\n',
    'def invers2(A):\n    (a, b), (c, d) = A\n    det = a * d - b * c\n    if det == 0:\n        return None\n    return [[round(d / det, 4), round(-b / det, 4)], [round(-c / det, 4), round(a / det, 4)]]\n\nprint(invers2([[4, 7], [2, 6]]))\n',
    'assert invers2([[4, 7], [2, 6]]) == [[0.6, -0.7], [-0.2, 0.4]]\nassert invers2([[1, 2], [2, 4]]) is None\nassert invers2([[2, 0], [0, 2]]) == [[0.5, 0.0], [0.0, 0.5]]'),

  'k6-m6-b8': ART(
    'Kamu bisa menyelesaikan sistem persamaan linear dengan numpy.',
    `<h3>Sistem persamaan linear</h3>
<p>Sistem <code>2x + y = 5</code> dan <code>x + 3y = 10</code> ditulis <code>A·v = b</code> dengan <code>A = [[2, 1], [1, 3]]</code>, <code>b = [5, 10]</code>. Bila A punya invers, <code>v = A⁻¹ b</code>. Dalam praktik gunakan <code>numpy.linalg.solve(A, b)</code>, yang lebih stabil dan cepat daripada menghitung invers eksplisit. Regresi linear pada dasarnya menyelesaikan sistem seperti ini dalam arti kuadrat terkecil.</p>
<pre class="run"><code>import numpy as np
print(np.linalg.solve([[2, 1], [1, 3]], [5, 10]))</code></pre>`,
    ['Sistem linear ditulis sebagai A·v = b.', 'Gunakan numpy.linalg.solve, bukan invers eksplisit.', 'Regresi kuadrat terkecil adalah sistem linear versi pendekatan.'],
    '<p>Tulis <code>selesaikan(A, b)</code> yang memakai <code>numpy.linalg.solve</code> dan mengembalikan list solusi dengan tiap elemen dibulatkan 4 desimal.</p>',
    'import numpy as np\n\ndef selesaikan(A, b):\n    return []\n\nprint(selesaikan([[2, 1], [1, 3]], [5, 10]))\n',
    'import numpy as np\n\ndef selesaikan(A, b):\n    return [round(float(x), 4) for x in np.linalg.solve(np.array(A, dtype=float), np.array(b, dtype=float))]\n\nprint(selesaikan([[2, 1], [1, 3]], [5, 10]))\n',
    'assert selesaikan([[2, 1], [1, 3]], [5, 10]) == [1.0, 3.0]\nassert selesaikan([[1, 0], [0, 1]], [7, -2]) == [7.0, -2.0]'),

  'k6-m6-b9': ART(
    'Kamu memahami eigenvalue dan eigenvector serta bisa menghitung eigenvalue terbesar.',
    `<h3>Eigenvalue dan eigenvector</h3>
<p>Sebagian vektor hanya diperpanjang atau diperpendek, bukan diputar, oleh matriks A: <code>A·v = λ·v</code>. Vektor v disebut <b>eigenvector</b>, faktor skalanya λ adalah <b>eigenvalue</b>. Eigenvalue besar menunjukkan arah di mana transformasi paling kuat meregangkan ruang. Pada matriks kovarians, eigenvector adalah arah variasi utama data dan eigenvalue besar variansinya. Itulah dasar PCA.</p>
<pre class="run"><code>import numpy as np
print(np.linalg.eigvals([[4, 1], [2, 3]]))</code></pre>`,
    ['A·v = λ·v: v hanya diskalakan oleh A.', 'Eigenvalue besar menandakan arah regangan terkuat.', 'Eigen dari matriks kovarians adalah dasar PCA.'],
    '<p>Tulis <code>eigen_terbesar(A)</code> yang mengembalikan eigenvalue (bagian real) terbesar dibulatkan 4 desimal, memakai <code>numpy.linalg.eigvals</code>.</p>',
    'import numpy as np\n\ndef eigen_terbesar(A):\n    return 0.0\n\nprint(eigen_terbesar([[4, 1], [2, 3]]))\n',
    'import numpy as np\n\ndef eigen_terbesar(A):\n    nilai = np.linalg.eigvals(np.array(A, dtype=float))\n    return round(float(np.max(nilai.real)), 4)\n\nprint(eigen_terbesar([[4, 1], [2, 3]]))\n',
    'assert eigen_terbesar([[4, 1], [2, 3]]) == 5.0\nassert eigen_terbesar([[2, 0], [0, 3]]) == 3.0'),

  'k6-m6-b10': ART(
    'Kamu memahami intuisi PCA dan bisa menghitung rasio variansi komponen utama pertama.',
    `<h3>PCA</h3>
<p>PCA (Principal Component Analysis) mencari arah-arah dengan variansi terbesar dan memproyeksikan data ke sana, sehingga dimensi berkurang dengan kehilangan informasi sedikit. Langkahnya: pusatkan data, hitung matriks kovarians, ambil eigenvector (komponen utama) dan eigenvalue (variansi per komponen). <b>Rasio variansi terjelaskan</b> komponen ke-i = eigenvalue i / jumlah semua eigenvalue.</p>
<p>Bila dua fitur sangat berkorelasi, satu komponen utama sudah menangkap hampir semua variasi. Standardisasi fitur dulu bila skalanya berbeda jauh.</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 2], [2, 4], [3, 6], [4, 8]], dtype=float)
print(np.linalg.eigvalsh(np.cov(X.T)))</code></pre>`,
    ['PCA memproyeksikan data ke arah variansi terbesar (eigenvector kovarians).', 'Rasio variansi = eigenvalue / jumlah eigenvalue.', 'Standardisasi fitur lebih dulu bila skalanya berbeda.'],
    '<p>Tulis <code>rasio_pc1(X)</code> yang menerima list of list (baris = sampel), menghitung eigenvalue matriks kovarians (<code>numpy.cov(X.T)</code>, <code>numpy.linalg.eigvalsh</code>), lalu mengembalikan rasio eigenvalue terbesar terhadap totalnya, dibulatkan 4 desimal.</p>',
    'import numpy as np\n\ndef rasio_pc1(X):\n    return 0.0\n\nprint(rasio_pc1([[1, 2], [2, 4], [3, 6], [4, 8]]))\n',
    'import numpy as np\n\ndef rasio_pc1(X):\n    nilai = np.linalg.eigvalsh(np.cov(np.array(X, dtype=float).T))\n    return round(float(nilai.max() / nilai.sum()), 4)\n\nprint(rasio_pc1([[1, 2], [2, 4], [3, 6], [4, 8]]))\n',
    'assert rasio_pc1([[1, 2], [2, 4], [3, 6], [4, 8]]) == 1.0\nassert rasio_pc1([[1, 0], [-1, 0], [0, 1], [0, -1]]) == 0.5'),

  'k6-m6-b11': ART(
    'Kamu memahami turunan sebagai laju perubahan dan bisa menaksirnya secara numerik.',
    `<h3>Turunan</h3>
<p>Turunan <code>f'(x)</code> adalah laju perubahan sesaat f di x, yaitu kemiringan garis singgung. Secara numerik dihampiri dengan <b>selisih terpusat</b>: <code>(f(x + h) - f(x - h)) / (2h)</code> untuk h sangat kecil (misalnya 1e-6). Turunan menjawab: bila x naik sedikit, seberapa besar f berubah? Untuk model, f adalah loss dan x adalah bobot.</p>
<p>Aturan dasar: <code>(x²)' = 2x</code>, <code>(x³)' = 3x²</code>, <code>(c·f)' = c·f'</code>, <code>(f + g)' = f' + g'</code>.</p>
<pre class="run"><code>f = lambda x: x ** 2
h = 1e-6
print((f(3 + h) - f(3 - h)) / (2 * h))</code></pre>`,
    ['Turunan adalah laju perubahan sesaat, yaitu kemiringan garis singgung.', 'Selisih terpusat (f(x+h) - f(x-h)) / 2h menaksir turunan.', 'Dalam model, turunan loss terhadap bobot menunjukkan arah perbaikan.'],
    '<p>Tulis <code>turunan(f, x, h=1e-6)</code> yang mengembalikan taksiran turunan dengan selisih terpusat, dibulatkan 4 desimal.</p>',
    'def turunan(f, x, h=1e-6):\n    return 0.0\n\nprint(turunan(lambda x: x ** 2, 3))\n',
    'def turunan(f, x, h=1e-6):\n    return round((f(x + h) - f(x - h)) / (2 * h), 4)\n\nprint(turunan(lambda x: x ** 2, 3))\n',
    'assert turunan(lambda x: x ** 2, 3) == 6.0\nassert turunan(lambda x: x ** 3, 2) == 12.0\nassert turunan(lambda x: 5, 10) == 0.0'),

  'k6-m6-b12': ART(
    'Kamu bisa menghitung gradien fungsi multivariabel lewat turunan parsial.',
    `<h3>Turunan parsial dan gradien</h3>
<p>Fungsi dengan banyak masukan, misalnya loss yang bergantung pada beberapa bobot, diturunkan <b>per variabel</b> dengan variabel lain dianggap tetap: itulah <b>turunan parsial</b>. Kumpulan semua turunan parsial disebut <b>gradien</b> <code>∇f</code>. Gradien menunjuk arah kenaikan tercuram f; arah sebaliknya adalah arah penurunan tercuram, yang dipakai gradient descent.</p>
<p>Contoh: <code>f(x, y) = x² + 3y</code>, maka <code>∇f = [2x, 3]</code>.</p>
<pre class="run"><code>f = lambda p: p[0] ** 2 + 3 * p[1]
h = 1e-6
p = [1, 2]
print([(f([p[0] + h, p[1]]) - f([p[0] - h, p[1]])) / (2 * h), (f([p[0], p[1] + h]) - f([p[0], p[1] - h])) / (2 * h)])</code></pre>`,
    ['Turunan parsial menurunkan terhadap satu variabel dengan lainnya tetap.', 'Gradien adalah vektor semua turunan parsial.', 'Gradien menunjuk arah naik tercuram, lawannya arah turun tercuram.'],
    '<p>Tulis <code>gradien(f, titik, h=1e-6)</code> yang menerima fungsi <code>f(list)</code> dan <code>titik</code> berupa list, lalu mengembalikan list gradien numerik dengan tiap elemen dibulatkan 3 desimal.</p>',
    'def gradien(f, titik, h=1e-6):\n    return []\n\nprint(gradien(lambda p: p[0] ** 2 + 3 * p[1], [1, 2]))\n',
    'def gradien(f, titik, h=1e-6):\n    hasil = []\n    for i in range(len(titik)):\n        atas = list(titik); atas[i] += h\n        bawah = list(titik); bawah[i] -= h\n        hasil.append(round((f(atas) - f(bawah)) / (2 * h), 3))\n    return hasil\n\nprint(gradien(lambda p: p[0] ** 2 + 3 * p[1], [1, 2]))\n',
    'f = lambda p: p[0] ** 2 + 3 * p[1]\nassert gradien(f, [1, 2]) == [2.0, 3.0]\nassert gradien(f, [-2, 0]) == [-4.0, 3.0]\nassert gradien(lambda p: p[0] * p[1], [3, 5]) == [5.0, 3.0]'),

  'k6-m6-b13': ART(
    'Kamu bisa menjalankan gradient descent satu dimensi untuk meminimalkan sebuah fungsi.',
    `<h3>Gradient descent</h3>
<p>Gradient descent mencari minimum dengan melangkah berulang berlawanan arah gradien: <code>x ← x - η · f'(x)</code>, dengan η (<b>learning rate</b>) menentukan ukuran langkah. Bila η terlalu kecil, konvergensi lambat; terlalu besar, langkah melompati minimum dan bisa menyimpang. Untuk <code>f(x) = (x - 3)²</code>, turunannya <code>2(x - 3)</code> dan minimum di x = 3.</p>
<pre class="run"><code>x, lr = 0.0, 0.1
for _ in range(50):
    x -= lr * 2 * (x - 3)
print(round(x, 4))</code></pre>`,
    ['Aturan perbarui: x ← x - η · f\'(x).', 'Learning rate terlalu kecil lambat, terlalu besar bisa menyimpang.', 'Pada fungsi cembung, gradient descent mendekati minimum global.'],
    '<p>Tulis <code>gd_1d(turun, x0, lr, langkah)</code> yang menerima fungsi turunan <code>turun(x)</code>, menjalankan <code>langkah</code> kali pembaruan dari <code>x0</code>, lalu mengembalikan x akhir dibulatkan 4 desimal.</p>',
    'def gd_1d(turun, x0, lr, langkah):\n    return x0\n\nprint(gd_1d(lambda x: 2 * (x - 3), 0.0, 0.1, 100))\n',
    'def gd_1d(turun, x0, lr, langkah):\n    x = x0\n    for _ in range(langkah):\n        x -= lr * turun(x)\n    return round(x, 4)\n\nprint(gd_1d(lambda x: 2 * (x - 3), 0.0, 0.1, 100))\n',
    'assert gd_1d(lambda x: 2 * (x - 3), 0.0, 0.1, 100) == 3.0\nassert gd_1d(lambda x: 2 * (x + 1), 5.0, 0.2, 100) == -1.0\nassert gd_1d(lambda x: 2 * (x - 3), 0.0, 0.1, 1) == 0.6'),

  'k6-m6-b14': ART(
    'Kamu bisa melatih regresi linear sederhana dengan gradient descent dari nol.',
    `<h3>Regresi linear dengan gradient descent</h3>
<p>Model: <code>ŷ = w·x + b</code>. Loss: MSE, <code>L = rata-rata (ŷ - y)²</code>. Gradiennya: <code>∂L/∂w = 2 · rata-rata((ŷ - y)·x)</code> dan <code>∂L/∂b = 2 · rata-rata(ŷ - y)</code>. Pada tiap epoch hitung prediksi, hitung gradien, lalu perbarui <code>w</code> dan <code>b</code>. Beginilah scikit-learn dan jaringan saraf belajar, hanya dengan model lebih besar.</p>
<pre class="run"><code>x = [0, 1, 2, 3, 4]; y = [1, 3, 5, 7, 9]
w = b = 0.0
for _ in range(1000):
    e = [w * xi + b - yi for xi, yi in zip(x, y)]
    w -= 0.05 * 2 * sum(ei * xi for ei, xi in zip(e, x)) / len(x)
    b -= 0.05 * 2 * sum(e) / len(x)
print(round(w, 2), round(b, 2))</code></pre>`,
    ['Loss MSE dengan gradien terhadap w dan b dapat diturunkan sendiri.', 'Pada tiap epoch: prediksi, gradien, perbarui bobot.', 'Jaringan saraf memakai prinsip yang sama dengan lebih banyak parameter.'],
    '<p>Tulis <code>fit_garis(x, y, lr, epoch)</code> yang mengembalikan tuple <code>(w, b)</code> hasil gradient descent dari w = b = 0, masing-masing dibulatkan 2 desimal.</p>',
    'def fit_garis(x, y, lr, epoch):\n    return (0.0, 0.0)\n\nprint(fit_garis([0, 1, 2, 3, 4], [1, 3, 5, 7, 9], 0.05, 2000))\n',
    'def fit_garis(x, y, lr, epoch):\n    w = b = 0.0\n    n = len(x)\n    for _ in range(epoch):\n        e = [w * xi + b - yi for xi, yi in zip(x, y)]\n        w -= lr * 2 * sum(ei * xi for ei, xi in zip(e, x)) / n\n        b -= lr * 2 * sum(e) / n\n    return (round(w, 2), round(b, 2))\n\nprint(fit_garis([0, 1, 2, 3, 4], [1, 3, 5, 7, 9], 0.05, 2000))\n',
    'assert fit_garis([0, 1, 2, 3, 4], [1, 3, 5, 7, 9], 0.05, 2000) == (2.0, 1.0)\nassert fit_garis([0, 1, 2, 3], [5, 4, 3, 2], 0.05, 3000) == (-1.0, 5.0)'),

  'k6-m6-b15': ART(
    'Kamu memahami aturan rantai (chain rule) dan bisa memeriksa turunan analitik dengan taksiran numerik.',
    `<h3>Aturan rantai</h3>
<p>Bila <code>y = f(g(x))</code>, maka <code>dy/dx = f'(g(x)) · g'(x)</code>: turunan fungsi luar di titik dalam, dikali turunan fungsi dalam. Contoh <code>y = sin(x²)</code>: luar sin, dalam x², sehingga <code>y' = cos(x²) · 2x</code>. Backpropagation pada jaringan saraf adalah penerapan aturan rantai berulang dari output ke input.</p>
<p>Kebiasaan baik: periksa turunan analitikmu dengan taksiran numerik (gradient checking).</p>
<pre class="run"><code>import math
x, h = 1.3, 1e-6
print(2 * x * math.cos(x ** 2), (math.sin((x + h) ** 2) - math.sin((x - h) ** 2)) / (2 * h))</code></pre>`,
    ['Aturan rantai: (f∘g)\' = f\'(g(x)) · g\'(x).', 'Backpropagation menerapkan aturan rantai berulang.', 'Periksa turunan analitik dengan taksiran numerik.'],
    '<p>Tulis <code>turunan_sin_kuadrat(x)</code> yang mengembalikan turunan analitik dari <code>sin(x²)</code> di titik x, dibulatkan 4 desimal.</p>',
    'import math\n\ndef turunan_sin_kuadrat(x):\n    return 0.0\n\nprint(turunan_sin_kuadrat(1))\n',
    'import math\n\ndef turunan_sin_kuadrat(x):\n    return round(2 * x * math.cos(x ** 2), 4)\n\nprint(turunan_sin_kuadrat(1))\n',
    'import math\nassert turunan_sin_kuadrat(0) == 0.0\nassert turunan_sin_kuadrat(1) == 1.0806\nh = 1e-6\nnum = (math.sin((1.3 + h) ** 2) - math.sin((1.3 - h) ** 2)) / (2 * h)\nassert abs(turunan_sin_kuadrat(1.3) - num) < 1e-3'),

  'k6-m6-b16': ART(
    'Kamu mengenal fungsi aktivasi umum dan bisa menghitung softmax.',
    `<h3>Fungsi aktivasi</h3>
<p>Tanpa aktivasi nonlinear, tumpukan layer tetap hanya satu transformasi linear. Aktivasi umum:</p>
<ul><li><b>ReLU</b>: <code>max(0, x)</code>, sederhana dan cepat, standar pada layer tersembunyi.</li><li><b>Sigmoid</b>: <code>1/(1+e^-x)</code>, keluaran 0 sampai 1, dipakai untuk peluang biner.</li><li><b>Tanh</b>: keluaran -1 sampai 1.</li><li><b>Softmax</b>: mengubah vektor skor menjadi peluang yang berjumlah 1, untuk klasifikasi banyak kelas: <code>e^zᵢ / Σ e^zⱼ</code>.</li></ul>
<p>Untuk kestabilan numerik, kurangkan nilai maksimum dari z sebelum menghitung eksponen (hasilnya tidak berubah).</p>
<pre class="run"><code>import math
z = [1, 2, 3]
e = [math.exp(v - max(z)) for v in z]
print([round(v / sum(e), 4) for v in e])</code></pre>`,
    ['Aktivasi nonlinear membuat jaringan berlapis lebih ekspresif dari satu transformasi linear.', 'ReLU untuk layer tersembunyi, sigmoid untuk peluang biner, softmax untuk banyak kelas.', 'Kurangi nilai maksimum sebelum eksponen agar softmax stabil.'],
    '<p>Tulis <code>softmax(z)</code> yang mengembalikan list peluang dibulatkan 4 desimal, dan <code>relu(x)</code> yang mengembalikan <code>max(0, x)</code>.</p>',
    'import math\n\ndef softmax(z):\n    return []\n\ndef relu(x):\n    return x\n\nprint(softmax([1, 2, 3]), relu(-2))\n',
    'import math\n\ndef softmax(z):\n    m = max(z)\n    e = [math.exp(v - m) for v in z]\n    return [round(v / sum(e), 4) for v in e]\n\ndef relu(x):\n    return max(0, x)\n\nprint(softmax([1, 2, 3]), relu(-2))\n',
    'assert softmax([1, 2, 3]) == [0.09, 0.2447, 0.6652]\nassert abs(sum(softmax([5, 1, 0, 2])) - 1) < 1e-3\nassert softmax([1000, 1000]) == [0.5, 0.5]\nassert relu(-2) == 0 and relu(3) == 3'),

  'k6-m6-b17': ART(
    'Kamu bisa menghitung loss MSE dan cross-entropy biner yang dipakai melatih model.',
    `<h3>Fungsi loss</h3>
<p>Loss mengukur seberapa buruk prediksi; pelatihan berarti meminimalkannya.</p>
<ul><li><b>MSE</b> untuk regresi: rata-rata <code>(ŷ - y)²</code>.</li><li><b>Cross-entropy biner</b> untuk klasifikasi: <code>-rata-rata[ y·ln(p) + (1-y)·ln(1-p) ]</code>. Prediksi yakin tetapi salah dihukum sangat berat.</li></ul>
<pre class="run"><code>import math
y, p = [1, 0, 1], [0.9, 0.2, 0.7]
print(-sum(a * math.log(b) + (1 - a) * math.log(1 - b) for a, b in zip(y, p)) / len(y))</code></pre>`,
    ['MSE dipakai untuk regresi, cross-entropy untuk klasifikasi.', 'Cross-entropy menghukum berat prediksi yang yakin tetapi salah.', 'Pelatihan model berarti meminimalkan loss.'],
    '<p>Tulis <code>cross_entropy(y, p)</code> yang mengembalikan cross-entropy biner rata-rata dibulatkan 4 desimal.</p>',
    'import math\n\ndef cross_entropy(y, p):\n    return 0.0\n\nprint(cross_entropy([1, 0, 1], [0.9, 0.2, 0.7]))\n',
    'import math\n\ndef cross_entropy(y, p):\n    total = sum(a * math.log(b) + (1 - a) * math.log(1 - b) for a, b in zip(y, p))\n    return round(-total / len(y), 4)\n\nprint(cross_entropy([1, 0, 1], [0.9, 0.2, 0.7]))\n',
    'assert cross_entropy([1, 0, 1], [0.9, 0.2, 0.7]) == 0.2284\nassert cross_entropy([1], [0.5]) == 0.6931\nassert cross_entropy([1], [0.01]) > cross_entropy([1], [0.5])'),

  'k6-m6-b18': ART(
    'Kamu memahami maximum likelihood (MLE) dan bisa menghitung log-likelihood data biner.',
    `<h3>Maximum likelihood</h3>
<p><b>Likelihood</b> adalah peluang data teramati sebagai fungsi parameter model. MLE memilih parameter yang membuat data paling mungkin. Karena likelihood adalah hasil kali peluang yang sangat kecil, kita memakai <b>log-likelihood</b> (jumlah log) agar stabil dan mudah diturunkan. Untuk data Bernoulli dengan peluang p: <code>LL(p) = Σ [ y·ln p + (1-y)·ln(1-p) ]</code>, dan MLE-nya adalah rata-rata data. Regresi logistik dilatih dengan memaksimalkan LL, yang setara meminimalkan cross-entropy.</p>
<pre class="run"><code>import math
data = [1, 1, 0, 1]
print(sum(y * math.log(0.75) + (1 - y) * math.log(0.25) for y in data))</code></pre>`,
    ['MLE memilih parameter yang membuat data paling mungkin.', 'Log-likelihood mengubah hasil kali menjadi jumlah dan stabil secara numerik.', 'Memaksimalkan LL Bernoulli setara meminimalkan cross-entropy.'],
    '<p>Tulis <code>log_likelihood(data, p)</code> yang mengembalikan log-likelihood Bernoulli dibulatkan 4 desimal.</p>',
    'import math\n\ndef log_likelihood(data, p):\n    return 0.0\n\nprint(log_likelihood([1, 1, 0, 1], 0.75))\n',
    'import math\n\ndef log_likelihood(data, p):\n    return round(sum(y * math.log(p) + (1 - y) * math.log(1 - p) for y in data), 4)\n\nprint(log_likelihood([1, 1, 0, 1], 0.75))\n',
    'assert log_likelihood([1, 1, 0, 1], 0.75) == -2.2493\nassert log_likelihood([1, 1, 0, 1], 0.5) == -2.7726\nassert log_likelihood([1, 1, 0, 1], 0.75) > log_likelihood([1, 1, 0, 1], 0.5)'),

  'k6-m6-b19': ART(
    'Kamu bisa membuat satu neuron buatan dari nol: dot product, bias, lalu aktivasi sigmoid.',
    `<h3>Satu neuron</h3>
<p>Neuron menghitung <code>z = w · x + b</code>, lalu melewatkannya pada aktivasi: <code>a = sigmoid(z)</code>. Dengan sigmoid, keluaran adalah peluang 0 sampai 1, sehingga satu neuron identik dengan regresi logistik. Jaringan saraf menyusun banyak neuron dalam layer dan melatih bobot lewat gradient descent dengan gradien dari aturan rantai (backpropagation). Kamu sudah memiliki semua bahannya: dot product, turunan, loss, gradient descent.</p>
<pre class="run"><code>import math
x, w, b = [1, 2], [0.5, -0.25], 0.1
z = sum(wi * xi for wi, xi in zip(w, x)) + b
print(1 / (1 + math.exp(-z)))</code></pre>`,
    ['Neuron = dot product bobot dan masukan, ditambah bias, lalu aktivasi.', 'Satu neuron sigmoid sama dengan regresi logistik.', 'Jaringan saraf menumpuk neuron dan melatihnya dengan backpropagation.'],
    '<p>Tulis <code>neuron(x, w, b)</code> yang mengembalikan keluaran neuron dengan aktivasi sigmoid, dibulatkan 4 desimal.</p>',
    'import math\n\ndef neuron(x, w, b):\n    return 0.0\n\nprint(neuron([1, 2], [0.5, -0.25], 0.1))\n',
    'import math\n\ndef neuron(x, w, b):\n    z = sum(wi * xi for wi, xi in zip(w, x)) + b\n    return round(1 / (1 + math.exp(-z)), 4)\n\nprint(neuron([1, 2], [0.5, -0.25], 0.1))\n',
    'assert neuron([1, 2], [0.5, -0.25], 0.1) == 0.525\nassert neuron([0, 0], [1, 1], 0) == 0.5\nassert neuron([10], [1], 0) > 0.999'),

  'k6-m6-b20': UJI('Matematika pada Algoritma AI', [
    ['Dot product dua vektor yang tegak lurus bernilai...', ['1', '-1', '0', 'Tak terhingga'], 2, 'a·b = |a||b|cos θ, dan cos 90° = 0.'],
    ['Cosine similarity cocok untuk membandingkan dokumen karena...', ['Hanya memperhatikan arah, bukan panjang vektor', 'Selalu bernilai besar', 'Tidak butuh angka', 'Mengurutkan abjad'], 0, 'Dokumen panjang dan pendek dengan topik sama tetap mirip karena panjang tidak berpengaruh.'],
    ['Matriks A berukuran 3×4 bisa dikali B bila B berukuran...', ['3×4', '4×2', '2×3', '3×3'], 1, 'Kolom A (4) harus sama dengan baris B, jadi B 4×p dan hasilnya 3×p.'],
    ['Matriks 2×2 dengan determinan 0...', ['Punya invers', 'Singular dan tidak punya invers', 'Matriks identitas', 'Selalu simetris'], 1, 'Determinan nol berarti baris atau kolomnya bergantung linear sehingga tidak bisa dibalik.'],
    ['Pada PCA, eigenvector matriks kovarians menunjukkan...', ['Arah variasi utama data', 'Jumlah baris', 'Nilai kosong', 'Label kelas'], 0, 'Eigenvalue terbesar bersesuaian dengan arah variansi terbesar.'],
    ['Gradien fungsi menunjuk ke arah...', ['Kenaikan fungsi tercuram', 'Penurunan tercuram', 'Tegak lurus sumbu', 'Selalu nol'], 0, 'Karena itu gradient descent bergerak berlawanan arah gradien.'],
    ['Learning rate yang terlalu besar pada gradient descent dapat menyebabkan...', ['Konvergensi lebih cepat selalu', 'Langkah melompati minimum dan loss menyimpang', 'Loss otomatis nol', 'Tidak ada pengaruh'], 1, 'Langkah terlalu besar melewati minimum, bahkan dapat membuat loss naik.'],
    ['Aturan rantai untuk y = f(g(x)) adalah...', ['f\'(x) + g\'(x)', 'f\'(g(x)) · g\'(x)', 'f(x) · g(x)', 'f\'(x) / g\'(x)'], 1, 'Turunan luar di titik dalam dikali turunan dalam; dasar backpropagation.'],
    ['Softmax mengubah vektor skor menjadi...', ['Peluang yang berjumlah 1', 'Bilangan bulat', 'Vektor nol', 'Nilai negatif'], 0, 'Keluarannya positif dan berjumlah 1, cocok untuk klasifikasi banyak kelas.'],
    ['Cross-entropy menghukum paling berat prediksi yang...', ['Ragu-ragu dan benar', 'Yakin tetapi salah', 'Yakin dan benar', 'Mendekati 0.5 dan benar'], 1, 'ln(p) menuju minus tak hingga saat p kecil untuk kelas yang sebenarnya.'],
  ]),
});
