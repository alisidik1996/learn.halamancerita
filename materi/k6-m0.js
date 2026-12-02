// Kelas 6 Belajar Matematika untuk Data Science, Modul 0: Persiapan Belajar.
// Urutan: tentang kelas -> peran matematika di data science -> alat hitung -> notasi -> fungsi -> eksponen & logaritma -> pembulatan & presisi -> strategi belajar.
Object.assign(window.MATERI, {
  'k6-m0-b1': A({
    judul: 'Tentang Kelas Matematika untuk Data Science',
    tujuan: 'Kamu tahu isi kelas, urutan modulnya, dan bagaimana setiap topik matematika dipakai dalam pekerjaan data.',
    isi: `<h3>Peta kelas</h3>
<table><thead><tr><th>Modul</th><th>Isi</th><th>Dipakai untuk</th></tr></thead><tbody>
<tr><td>1. Data Univariat dan Multivariat</td><td>pemusatan, sebaran, korelasi, regresi sederhana</td><td>meringkas dan memahami data</td></tr>
<tr><td>2. Probabilitas</td><td>aturan peluang, peluang bersyarat, Teorema Bayes</td><td>menalar ketidakpastian, Naive Bayes</td></tr>
<tr><td>3. Distribusi Statistik</td><td>binomial, Poisson, normal, Monte Carlo, CLT</td><td>memodelkan kejadian acak, simulasi</td></tr>
<tr><td>4. Statistik Inferensial</td><td>interval kepercayaan, uji hipotesis, uji t/z, chi-square, ANOVA, regresi</td><td>menarik kesimpulan dari sampel</td></tr>
<tr><td>5. A/B Testing</td><td>desain eksperimen, ukuran sampel, uji dua proporsi</td><td>keputusan produk berbasis bukti</td></tr>
<tr><td>6. Matematika Algoritma AI</td><td>aljabar linear, kalkulus, gradient descent, computer vision, NLP, time series, ARIMA</td><td>memahami cara kerja model</td></tr>
<tr><td>7-8. Penutup dan Proyek</td><td>analisis statistik ujung ke ujung</td><td>portofolio</td></tr></tbody></table>
<pre class="run"><code>import statistics as st
nilai = [72, 85, 90, 64, 78]
print("rata-rata", st.mean(nilai), "simpangan baku", round(st.stdev(nilai), 2))</code></pre>`,
    ringkasan: ['Kelas ini mencakup statistik deskriptif, probabilitas, distribusi, inferensi, A/B testing, dan matematika AI.', 'Setiap topik langsung dihubungkan dengan pekerjaan data.', 'Semua konsep dipraktikkan dengan Python.'],
    tugas: '<p>Tulis fungsi <code>modul_untuk(topik)</code> yang mengembalikan nomor modul: <code>"korelasi"</code> → 1, <code>"bayes"</code> → 2, <code>"normal"</code> → 3, <code>"uji t"</code> → 4, <code>"ab testing"</code> → 5, <code>"gradient descent"</code> → 6; lainnya <code>None</code>.</p>',
    starter: 'def modul_untuk(topik):\n    return None\n',
    solution: 'def modul_untuk(topik):\n    return {"korelasi": 1, "bayes": 2, "normal": 3, "uji t": 4, "ab testing": 5, "gradient descent": 6}.get(topik)\n',
    test: 'assert modul_untuk("bayes") == 2 and modul_untuk("gradient descent") == 6 and modul_untuk("sql") is None',
  }),

  'k6-m0-b2': A({
    judul: 'Peran Matematika dalam Pekerjaan Data',
    tujuan: 'Kamu memahami di mana statistik, probabilitas, aljabar linear, dan kalkulus muncul dalam alur data science.',
    isi: `<h3>Empat cabang</h3>
<table><thead><tr><th>Cabang</th><th>Pertanyaan yang dijawab</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Statistik deskriptif</td><td>Seperti apa datanya?</td><td>rata-rata belanja, sebaran umur pelanggan</td></tr>
<tr><td>Probabilitas dan inferensi</td><td>Seberapa yakin kesimpulannya?</td><td>apakah fitur baru benar menaikkan konversi?</td></tr>
<tr><td>Aljabar linear</td><td>Bagaimana data dan model direpresentasikan?</td><td>tabel sebagai matriks, rekomendasi dengan cosine similarity</td></tr>
<tr><td>Kalkulus</td><td>Bagaimana model belajar?</td><td>gradient descent meminimalkan loss</td></tr></tbody></table>
<p>Kamu tidak harus menurunkan rumus dari nol, tetapi perlu memahami maknanya agar bisa memilih metode, membaca hasil, dan mendeteksi kesalahan.</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 36], [1, 45], [1, 60], [1, 72]])      # matriks data (kolom 1 untuk intersep)
y = np.array([340, 410, 530, 620])
w = np.linalg.lstsq(X, y, rcond=None)[0]                 # aljabar linear
print("harga ≈ %.1f + %.2f × luas" % (w[0], w[1]))</code></pre>`,
    ringkasan: ['Statistik meringkas data, probabilitas mengukur keyakinan.', 'Aljabar linear merepresentasikan data dan model, kalkulus melatih model.', 'Pahami makna rumus untuk memilih metode dan membaca hasil.'],
    tugas: '<p>Tulis fungsi <code>cabang_matematika(kegiatan)</code> yang mengembalikan <code>"statistik"</code> untuk <code>"meringkas data"</code>, <code>"probabilitas"</code> untuk <code>"uji hipotesis"</code>, <code>"aljabar linear"</code> untuk <code>"perkalian matriks"</code>, dan <code>"kalkulus"</code> untuk <code>"gradient descent"</code>.</p>',
    starter: 'def cabang_matematika(kegiatan):\n    return ""\n',
    solution: 'def cabang_matematika(kegiatan):\n    return {"meringkas data": "statistik", "uji hipotesis": "probabilitas", "perkalian matriks": "aljabar linear", "gradient descent": "kalkulus"}.get(kegiatan, "")\n',
    test: 'assert cabang_matematika("uji hipotesis") == "probabilitas" and cabang_matematika("gradient descent") == "kalkulus"',
  }),

  'k6-m0-b3': A({
    judul: 'Alat Hitung: Python, NumPy, SciPy, dan statistics',
    tujuan: 'Kamu bisa memakai modul statistics, NumPy, dan SciPy untuk perhitungan matematika dan statistik.',
    isi: `<h3>Alat</h3>
<table><thead><tr><th>Alat</th><th>Kegunaan</th></tr></thead><tbody>
<tr><td><code>math</code>, <code>statistics</code></td><td>perhitungan ringan tanpa instalasi</td></tr>
<tr><td>NumPy</td><td>array, aljabar linear (<code>np.linalg</code>), bilangan acak</td></tr>
<tr><td>SciPy (<code>scipy.stats</code>)</td><td>distribusi peluang dan uji statistik</td></tr>
<tr><td>pandas</td><td>statistik pada tabel</td></tr>
<tr><td>statsmodels</td><td>regresi dan time series (ARIMA) dengan ringkasan statistik lengkap</td></tr></tbody></table>
<pre class="run"><code>import math, statistics
import numpy as np
from scipy import stats
data = [12, 15, 11, 18, 14, 16]
print(statistics.mean(data), np.mean(data), round(np.std(data, ddof=1), 3))
print("C(10,3) =", math.comb(10, 3))
print("P(Z <= 1.96) =", round(stats.norm.cdf(1.96), 4))
print("inverse matriks:\\n", np.linalg.inv([[2, 1], [1, 3]]).round(3))</code></pre>`,
    ringkasan: ['statistics dan math untuk perhitungan ringan.', 'NumPy untuk array dan aljabar linear, SciPy untuk distribusi dan uji.', 'statsmodels untuk regresi dan time series.'],
    tugas: '<p>Tulis fungsi <code>peluang_normal_kurang(x)</code> yang memakai <code>scipy.stats.norm.cdf</code> untuk mengembalikan P(Z ≤ x) dibulatkan 4 desimal.</p>',
    starter: 'def peluang_normal_kurang(x):\n    return 0.0\n',
    solution: 'from scipy import stats\n\ndef peluang_normal_kurang(x):\n    return round(float(stats.norm.cdf(x)), 4)\n',
    test: 'assert peluang_normal_kurang(0) == 0.5 and peluang_normal_kurang(1.96) == 0.975',
  }),

  'k6-m0-b4': A({
    judul: 'Notasi Matematika: Sigma, Indeks, dan Himpunan',
    tujuan: 'Kamu bisa membaca notasi penjumlahan Σ, perkalian Π, indeks, dan himpunan, lalu menerjemahkannya ke kode.',
    isi: `<h3>Notasi yang sering muncul</h3>
<table><thead><tr><th>Notasi</th><th>Arti</th><th>Python</th></tr></thead><tbody>
<tr><td>xᵢ</td><td>elemen ke-i</td><td><code>x[i]</code></td></tr>
<tr><td>Σᵢ₌₁ⁿ xᵢ</td><td>jumlah semua x</td><td><code>sum(x)</code></td></tr>
<tr><td>Πᵢ xᵢ</td><td>hasil kali</td><td><code>math.prod(x)</code></td></tr>
<tr><td>x̄</td><td>rata-rata</td><td><code>sum(x) / len(x)</code></td></tr>
<tr><td>|x|</td><td>nilai mutlak</td><td><code>abs(x)</code></td></tr>
<tr><td>A ∩ B, A ∪ B</td><td>irisan, gabungan</td><td><code>a &amp; b</code>, <code>a | b</code></td></tr>
<tr><td>x ∈ A</td><td>x anggota A</td><td><code>x in A</code></td></tr></tbody></table>
<p>Rumus varians sampel <code>s² = Σ(xᵢ - x̄)² / (n - 1)</code> dibaca: kurangi setiap nilai dengan rata-rata, kuadratkan, jumlahkan, bagi n - 1.</p>
<pre class="run"><code>import math
x = [4, 8, 6, 2]
rata = sum(x) / len(x)
s2 = sum((xi - rata) ** 2 for xi in x) / (len(x) - 1)
print(rata, s2, math.prod(x))
A, B = {1, 2, 3}, {2, 3, 4}
print(A & B, A | B, 2 in A)</code></pre>`,
    ringkasan: ['Σ adalah penjumlahan, Π perkalian, xᵢ elemen ke-i.', 'Notasi himpunan sesuai dengan operasi set di Python.', 'Baca rumus langkah demi langkah lalu terjemahkan ke kode.'],
    tugas: '<p>Tulis fungsi <code>varians_sampel(x)</code> yang menerjemahkan rumus <code>Σ(xᵢ - x̄)² / (n - 1)</code> tanpa library, dibulatkan 3 desimal.</p>',
    starter: 'def varians_sampel(x):\n    return 0.0\n',
    solution: 'def varians_sampel(x):\n    r = sum(x) / len(x)\n    return round(sum((v - r) ** 2 for v in x) / (len(x) - 1), 3)\n',
    test: 'assert varians_sampel([4, 8, 6, 2]) == 6.667 and varians_sampel([1, 1]) == 0.0',
  }),

  'k6-m0-b5': A({
    judul: 'Fungsi dan Grafik Fungsi',
    tujuan: 'Kamu memahami fungsi sebagai pemetaan masukan ke keluaran, mengenal fungsi linear, kuadrat, dan sigmoid, serta menggambarnya.',
    isi: `<h3>Fungsi</h3>
<p>Fungsi f memetakan setiap masukan x ke satu keluaran f(x). Model ML pada dasarnya fungsi yang memetakan fitur ke prediksi.</p>
<table><thead><tr><th>Fungsi</th><th>Rumus</th><th>Contoh pemakaian</th></tr></thead><tbody>
<tr><td>Linear</td><td>f(x) = a + bx</td><td>regresi linear</td></tr>
<tr><td>Kuadrat</td><td>f(x) = (x - c)²</td><td>fungsi loss MSE</td></tr>
<tr><td>Eksponensial</td><td>f(x) = eˣ</td><td>pertumbuhan, softmax</td></tr>
<tr><td>Sigmoid</td><td>f(x) = 1 / (1 + e⁻ˣ)</td><td>regresi logistik, peluang</td></tr></tbody></table>
<pre class="run"><code>import math
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
sigmoid = lambda x: 1 / (1 + math.exp(-x))
xs = [i / 2 for i in range(-12, 13)]
fig, ax = plt.subplots()
ax.plot(xs, [sigmoid(x) for x in xs], label="sigmoid")
ax.plot(xs, [(x / 6) ** 2 for x in xs], label="kuadrat")
ax.legend()
print([round(sigmoid(x), 3) for x in (-4, 0, 4)])
plt.close(fig)</code></pre>`,
    ringkasan: ['Fungsi memetakan masukan ke satu keluaran.', 'Linear, kuadrat, eksponensial, dan sigmoid sering muncul di data science.', 'Model ML adalah fungsi dari fitur ke prediksi.'],
    tugas: '<p>Tulis fungsi <code>evaluasi_fungsi(f, xs)</code> yang menerima fungsi dan list masukan, lalu mengembalikan list keluaran dibulatkan 3 desimal.</p>',
    starter: 'def evaluasi_fungsi(f, xs):\n    return xs\n',
    solution: 'def evaluasi_fungsi(f, xs):\n    return [round(f(x), 3) for x in xs]\n',
    test: 'import math\nassert evaluasi_fungsi(lambda x: 1 / (1 + math.exp(-x)), [0, 2]) == [0.5, 0.881]\nassert evaluasi_fungsi(lambda x: 2 * x + 1, [1, 2]) == [3, 5]',
  }),

  'k6-m0-b6': A({
    judul: 'Eksponen dan Logaritma',
    tujuan: 'Kamu memahami aturan eksponen dan logaritma serta kegunaannya: bunga majemuk, transformasi log, dan log-likelihood.',
    isi: `<h3>Aturan</h3>
<ul><li><code>aᵐ × aⁿ = aᵐ⁺ⁿ</code>, <code>(aᵐ)ⁿ = aᵐⁿ</code>, <code>a⁰ = 1</code>.</li>
<li>Logaritma kebalikan eksponen: <code>log_b(y) = x</code> berarti <code>bˣ = y</code>.</li>
<li><code>log(ab) = log a + log b</code>: mengubah perkalian menjadi penjumlahan.</li>
<li>ln adalah log berbasis e ≈ 2.718.</li></ul>
<h3>Kegunaan</h3>
<ul><li>Pertumbuhan majemuk: <code>nilai × (1 + r)ⁿ</code>; waktu ganda <code>ln 2 / ln(1 + r)</code>.</li>
<li>Transformasi log membuat data miring (pendapatan) lebih simetris.</li>
<li>Log-likelihood menjumlahkan log peluang agar tidak terjadi underflow.</li></ul>
<pre class="run"><code>import math
print("2^10 =", 2 ** 10, "| log2(1024) =", math.log2(1024))
r = 0.07
print("tahun sampai investasi berlipat dua:", round(math.log(2) / math.log(1 + r), 2))
peluang = [0.001] * 200
print("perkalian:", math.prod(peluang), "| jumlah log:", round(sum(math.log(p) for p in peluang), 2))</code></pre>`,
    ringkasan: ['Logaritma adalah kebalikan eksponen.', 'log mengubah perkalian menjadi penjumlahan.', 'Dipakai untuk pertumbuhan majemuk, transformasi data, dan log-likelihood.'],
    tugas: '<p>Tulis fungsi <code>tahun_berlipat(r, kali)</code> yang mengembalikan jumlah tahun (dibulatkan 2 desimal) agar nilai menjadi <code>kali</code> lipat dengan pertumbuhan majemuk r per tahun.</p>',
    starter: 'import math\n\ndef tahun_berlipat(r, kali):\n    return 0.0\n',
    solution: 'import math\n\ndef tahun_berlipat(r, kali):\n    return round(math.log(kali) / math.log(1 + r), 2)\n',
    test: 'assert tahun_berlipat(0.07, 2) == 10.24 and tahun_berlipat(1.0, 8) == 3.0',
  }),

  'k6-m0-b7': A({
    judul: 'Presisi Angka, Pembulatan, dan Galat Floating Point',
    tujuan: 'Kamu memahami keterbatasan float, cara membandingkan angka desimal, dan kapan memakai Decimal.',
    isi: `<h3>Float tidak selalu tepat</h3>
<p>Komputer menyimpan desimal dalam biner sehingga <code>0.1 + 0.2</code> menjadi <code>0.30000000000000004</code>. Akibatnya:</p>
<ul><li>Bandingkan float dengan toleransi: <code>math.isclose(a, b)</code> atau <code>np.isclose</code>.</li>
<li>Untuk uang, gunakan bilangan bulat (rupiah) atau <code>decimal.Decimal</code>.</li>
<li><code>round</code> di Python memakai pembulatan ke genap terdekat: <code>round(2.5) = 2</code>.</li>
<li>Menjumlahkan banyak angka kecil dan besar bisa kehilangan presisi; <code>math.fsum</code> lebih teliti.</li></ul>
<pre class="run"><code>import math
from decimal import Decimal
print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.1") + Decimal("0.2"))
print(round(2.5), round(3.5))
data = [1e16, 1.0, -1e16]
print(sum(data), math.fsum(data))</code></pre>`,
    ringkasan: ['Float punya galat pembulatan kecil.', 'Bandingkan dengan isclose; gunakan bilangan bulat atau Decimal untuk uang.', 'round memakai pembulatan ke genap; fsum menjumlahkan lebih teliti.'],
    tugas: '<p>Tulis fungsi <code>hampir_sama(a, b, toleransi=1e-9)</code> yang mengembalikan <code>True</code> bila selisih absolut a dan b tidak lebih dari toleransi.</p>',
    starter: 'def hampir_sama(a, b, toleransi=1e-9):\n    return a == b\n',
    solution: 'def hampir_sama(a, b, toleransi=1e-9):\n    return abs(a - b) <= toleransi\n',
    test: 'assert hampir_sama(0.1 + 0.2, 0.3) is True and hampir_sama(1.0, 1.1) is False and hampir_sama(1.0, 1.05, 0.1) is True',
  }),

  'k6-m0-b8': A({
    judul: 'Strategi Belajar Matematika untuk Data Science',
    tujuan: 'Kamu bisa menyusun cara belajar matematika yang efektif: intuisi, rumus, kode, dan penerapan.',
    isi: `<h3>Empat langkah untuk setiap konsep</h3>
<ol><li><b>Intuisi</b>: pahami apa yang diukur atau dihitung dengan contoh sehari-hari.</li>
<li><b>Rumus</b>: baca notasinya langkah demi langkah.</li>
<li><b>Kode</b>: hitung manual dengan Python murni, lalu bandingkan dengan library.</li>
<li><b>Penerapan</b>: pakai pada data nyata dan tafsirkan hasilnya.</li></ol>
<p>Simulasi adalah cara ampuh memahami konsep peluang dan statistik: bila ragu dengan rumus, simulasikan ribuan kali dan lihat hasilnya.</p>
<pre class="run"><code>import random, statistics
rng = random.Random(0)
# intuisi: rata-rata dadu 3.5? cek dengan simulasi
lempar = [rng.randint(1, 6) for _ in range(100_000)]
print("simulasi:", round(statistics.mean(lempar), 3), "| rumus:", sum(range(1, 7)) / 6)</code></pre>`,
    ringkasan: ['Pelajari setiap konsep lewat intuisi, rumus, kode, dan penerapan.', 'Bandingkan perhitungan manual dengan library.', 'Simulasi membantu memeriksa pemahaman peluang dan statistik.'],
    tugas: '<p>Tulis fungsi <code>simulasi_rata_dadu(n, seed)</code> yang melempar dadu n kali dengan <code>random.Random(seed)</code> dan mengembalikan rata-ratanya dibulatkan 2 desimal.</p>',
    starter: 'import random\n\ndef simulasi_rata_dadu(n, seed):\n    return 0.0\n',
    solution: 'import random\n\ndef simulasi_rata_dadu(n, seed):\n    rng = random.Random(seed)\n    return round(sum(rng.randint(1, 6) for _ in range(n)) / n, 2)\n',
    test: 'r = simulasi_rata_dadu(50000, 1)\nassert 3.45 <= r <= 3.55 and simulasi_rata_dadu(100, 2) == simulasi_rata_dadu(100, 2)',
  }),
});
