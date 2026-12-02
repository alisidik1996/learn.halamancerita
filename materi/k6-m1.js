// Kelas 6 (Matematika), Modul 1: Data Univariat dan Multivariat (13 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k6-m1-b1': ART(
    'Kamu bisa membedakan data univariat dan multivariat dan memilih alat analisis yang sesuai.',
    `<h3>Berapa variabel yang dilihat?</h3>
<ul><li><b>Univariat</b>: satu variabel (distribusi umur). Alat: ringkasan statistik, histogram.</li><li><b>Bivariat</b>: dua variabel (umur dan gaji). Alat: scatter, korelasi, tabel silang.</li><li><b>Multivariat</b>: tiga atau lebih. Alat: matriks korelasi, regresi berganda, PCA.</li></ul>
<pre class="run"><code>def jenis(n_variabel):
    return {1: "univariat", 2: "bivariat"}.get(n_variabel, "multivariat")
print(jenis(1), jenis(2), jenis(5))</code></pre>`,
    ['Univariat satu variabel, bivariat dua, multivariat tiga atau lebih.', 'Alat analisis berbeda untuk tiap jenis.', 'Mulai dari univariat sebelum melihat hubungan antar variabel.'],
    '<p>Lengkapi <code>jenis(n_variabel)</code> seperti contoh.</p>',
    'def jenis(n_variabel):\n    return None\n\nprint(jenis(1))\n',
    'def jenis(n_variabel):\n    return {1: "univariat", 2: "bivariat"}.get(n_variabel, "multivariat")\n\nprint(jenis(1))\n',
    'assert [jenis(n) for n in [1, 2, 3, 10]] == ["univariat", "bivariat", "multivariat", "multivariat"]'),

  'k6-m1-b2': ART(
    'Kamu bisa menghitung ukuran pemusatan, termasuk rata-rata terpangkas yang tahan pencilan.',
    `<h3>Pemusatan</h3>
<p>Mean = jumlah / n. Median = nilai tengah terurut. Modus = nilai tersering. <b>Rata-rata terpangkas</b> membuang persentase tertentu data terkecil dan terbesar sebelum merata-rata, kompromi antara mean dan median.</p>
<pre class="run"><code>from scipy import stats
x = [1, 2, 3, 4, 100]
print(sum(x) / 5, sorted(x)[2], stats.trim_mean(x, 0.2))</code></pre>`,
    ['Mean, median, dan modus adalah ukuran pemusatan.', 'Rata-rata terpangkas membuang ekor data sebelum merata-rata.', 'Pilih ukuran sesuai ada atau tidaknya pencilan.'],
    '<p>Tulis <code>rata_terpangkas(x, p)</code> yang membuang <code>int(len(x) * p)</code> nilai terkecil dan sebanyak itu terbesar lalu mengembalikan rata-rata sisanya (float).</p>',
    'def rata_terpangkas(x, p):\n    return 0.0\n\nprint(rata_terpangkas([1, 2, 3], 0.0))\n',
    'def rata_terpangkas(x, p):\n    k = int(len(x) * p)\n    s = sorted(x)[k:len(x) - k]\n    return sum(s) / len(s)\n\nprint(rata_terpangkas([1, 2, 3], 0.0))\n',
    'assert rata_terpangkas([1, 2, 3, 4, 100], 0.2) == 3.0\nassert rata_terpangkas([5, 1, 9], 0.0) == 5.0\nassert rata_terpangkas([10, 20, 30, 40, 1000, -500, 25, 35, 15, 45], 0.1) == 27.5'),

  'k6-m1-b3': ART(
    'Kamu bisa menghitung varians dan simpangan baku dari rumusnya, membedakan populasi dan sampel.',
    `<h3>Varians</h3>
<p>Varians populasi = Σ(x - μ)² / n. Varians <b>sampel</b> = Σ(x - x̄)² / (n - 1); pembagi n-1 (koreksi Bessel) mengoreksi kecenderungan sampel meremehkan sebaran populasi. Simpangan baku adalah akar varians.</p>
<pre class="run"><code>import numpy as np
x = np.array([4, 8, 6, 5, 3, 7])
print(x.var(), x.var(ddof=1), x.std(ddof=1).round(3))</code></pre>`,
    ['Varians populasi dibagi n, varians sampel dibagi n-1.', 'Simpangan baku adalah akar varians.', 'Pakai varians sampel bila data hanya sampel populasi.'],
    '<p>Tulis <code>varians(x, sampel=True)</code> yang menghitung varians dengan rumus (tanpa <code>np.var</code>) dan mengembalikannya dibulatkan 4 desimal.</p>',
    'def varians(x, sampel=True):\n    return 0.0\n\nprint(varians([1, 2, 3]))\n',
    'def varians(x, sampel=True):\n    m = sum(x) / len(x)\n    pembagi = len(x) - 1 if sampel else len(x)\n    return round(sum((v - m) ** 2 for v in x) / pembagi, 4)\n\nprint(varians([1, 2, 3]))\n',
    'x = [4, 8, 6, 5, 3, 7]\nassert varians(x) == 3.5 and varians(x, False) == 2.9167\nassert varians([2, 2, 2]) == 0.0'),

  'k6-m1-b4': ART(
    'Kamu bisa menghitung persentil dengan interpolasi linear seperti NumPy.',
    `<h3>Persentil</h3>
<p>Untuk persentil p pada n data terurut, posisi = <code>(n - 1) x p/100</code>. Bila posisi pecahan, interpolasi antara dua nilai terdekat. Median adalah persentil ke-50 dan IQR = P75 - P25.</p>
<pre class="run"><code>import numpy as np
x = [10, 20, 30, 40, 50]
print(np.percentile(x, [25, 50, 90]))</code></pre>`,
    ['Posisi persentil p adalah (n - 1) x p/100 pada data terurut.', 'Posisi pecahan diinterpolasi linear.', 'Median adalah persentil ke-50 dan IQR = P75 - P25.'],
    '<p>Tulis <code>persentil(x, p)</code> yang menghitung persentil dengan interpolasi linear (tanpa <code>np.percentile</code>), dibulatkan 4 desimal.</p>',
    'def persentil(x, p):\n    return 0.0\n\nprint(persentil([1, 2, 3], 50))\n',
    'import math\n\ndef persentil(x, p):\n    s = sorted(x)\n    pos = (len(s) - 1) * p / 100\n    bawah, atas = math.floor(pos), math.ceil(pos)\n    return round(s[bawah] + (s[atas] - s[bawah]) * (pos - bawah), 4)\n\nprint(persentil([1, 2, 3], 50))\n',
    'x = [10, 20, 30, 40, 50]\nassert persentil(x, 25) == 20.0 and persentil(x, 50) == 30.0 and persentil(x, 90) == 46.0\nassert persentil([1, 2], 50) == 1.5 and persentil([7], 80) == 7.0'),

  'k6-m1-b5': ART(
    'Kamu bisa menghitung z-score untuk menyatakan posisi nilai dalam satuan simpangan baku.',
    `<h3>Z-score</h3>
<p><code>z = (x - μ) / σ</code> menyatakan berapa simpangan baku sebuah nilai dari rata-rata. Z-score membandingkan nilai dari skala berbeda (nilai 80 di ujian A vs 70 di ujian B) dan dipakai mendeteksi pencilan (|z| &gt; 3).</p>
<pre class="run"><code>import numpy as np
x = np.array([50, 60, 70, 80, 90])
print(((x - x.mean()) / x.std()).round(2))</code></pre>`,
    ['Z-score menyatakan jarak nilai dari rata-rata dalam satuan simpangan baku.', 'Memungkinkan perbandingan antar skala berbeda.', '|z| yang besar menandakan kandidat pencilan.'],
    '<p>Tulis <code>zscore(x)</code> yang mengembalikan list z-score memakai simpangan baku <b>populasi</b>, dibulatkan 3 desimal.</p>',
    'def zscore(x):\n    return []\n\nprint(zscore([1, 2, 3]))\n',
    'def zscore(x):\n    m = sum(x) / len(x)\n    sd = (sum((v - m) ** 2 for v in x) / len(x)) ** 0.5\n    return [round((v - m) / sd, 3) for v in x]\n\nprint(zscore([1, 2, 3]))\n',
    'assert zscore([50, 60, 70, 80, 90]) == [-1.414, -0.707, 0.0, 0.707, 1.414]\nassert zscore([1, 3]) == [-1.0, 1.0]'),

  'k6-m1-b6': ART(
    'Kamu bisa menghitung skewness untuk mengukur kemiringan distribusi.',
    `<h3>Skewness</h3>
<p>Skewness populasi = rata-rata dari ((x - μ)/σ)³. Positif: ekor kanan panjang; negatif: ekor kiri panjang; sekitar 0: simetris. Kurtosis mengukur keberatan ekor (kecenderungan pencilan).</p>
<pre class="run"><code>from scipy import stats
print(round(float(stats.skew([1, 2, 2, 3, 3, 3, 4, 4, 30])), 3))</code></pre>`,
    ['Skewness positif berarti ekor kanan panjang, negatif berarti ekor kiri panjang.', 'Skewness sekitar 0 menandakan distribusi simetris.', 'Kurtosis mengukur keberatan ekor.'],
    '<p>Tulis <code>skewness(x)</code> yang menghitung rata-rata <code>((x - mean) / std)^3</code> dengan std populasi, dibulatkan 3 desimal.</p>',
    'def skewness(x):\n    return 0.0\n\nprint(skewness([1, 2, 3]))\n',
    'def skewness(x):\n    m = sum(x) / len(x)\n    sd = (sum((v - m) ** 2 for v in x) / len(x)) ** 0.5\n    return round(sum(((v - m) / sd) ** 3 for v in x) / len(x), 3)\n\nprint(skewness([1, 2, 3]))\n',
    'assert skewness([1, 2, 3, 4, 5]) == 0.0\nassert skewness([1, 2, 2, 3, 3, 3, 4, 4, 30]) == 2.421\nassert skewness([1, 1, 1, 1, 10]) == 1.5'),

  'k6-m1-b7': ART(
    'Kamu bisa memilih jumlah bin histogram dengan aturan praktis seperti Sturges.',
    `<h3>Histogram</h3>
<p>Jumlah bin memengaruhi kesan: terlalu sedikit menyembunyikan bentuk, terlalu banyak menampakkan derau. Aturan Sturges: <code>k = ceil(log2(n)) + 1</code>. Aturan lain: Freedman-Diaconis (berbasis IQR) dan Scott. Coba beberapa nilai.</p>
<pre class="run"><code>import math
for n in [10, 100, 1000]:
    print(n, math.ceil(math.log2(n)) + 1)</code></pre>`,
    ['Jumlah bin memengaruhi kesan histogram.', 'Sturges: k = ceil(log2(n)) + 1.', 'Coba beberapa jumlah bin sebelum menyimpulkan.'],
    '<p>Tulis <code>bin_sturges(n)</code> yang mengembalikan <code>ceil(log2(n)) + 1</code> (int).</p>',
    'import math\n\ndef bin_sturges(n):\n    return 0\n\nprint(bin_sturges(100))\n',
    'import math\n\ndef bin_sturges(n):\n    return math.ceil(math.log2(n)) + 1\n\nprint(bin_sturges(100))\n',
    'assert [bin_sturges(n) for n in [10, 100, 1000, 64]] == [5, 8, 11, 7]'),

  'k6-m1-b8': ART(
    'Kamu bisa menghitung kovarians untuk mengukur arah hubungan dua variabel.',
    `<h3>Kovarians</h3>
<p>Kovarians sampel = Σ(x - x̄)(y - ȳ) / (n - 1). Positif: naik bersama; negatif: berlawanan; sekitar 0: tidak ada hubungan linear. Besarnya bergantung satuan, sehingga sulit dibandingkan; itu sebabnya dibakukan menjadi korelasi.</p>
<pre class="run"><code>import numpy as np
x, y = [1, 2, 3, 4], [2, 4, 5, 9]
print(np.cov(x, y)[0, 1])</code></pre>`,
    ['Kovarians menunjukkan arah hubungan: positif, negatif, atau sekitar nol.', 'Besarnya bergantung satuan sehingga sulit dibandingkan.', 'Korelasi adalah kovarians yang dibakukan.'],
    '<p>Tulis <code>kovarians(x, y)</code> (sampel, pembagi n - 1) dibulatkan 4 desimal.</p>',
    'def kovarians(x, y):\n    return 0.0\n\nprint(kovarians([1, 2], [1, 2]))\n',
    'def kovarians(x, y):\n    mx, my = sum(x) / len(x), sum(y) / len(y)\n    return round(sum((a - mx) * (b - my) for a, b in zip(x, y)) / (len(x) - 1), 4)\n\nprint(kovarians([1, 2], [1, 2]))\n',
    'assert kovarians([1, 2, 3, 4], [2, 4, 5, 9]) == 3.6667\nassert kovarians([1, 2, 3], [3, 2, 1]) == -1.0'),

  'k6-m1-b9': ART(
    'Kamu bisa menghitung korelasi Pearson dari kovarians dan simpangan baku.',
    `<h3>Korelasi Pearson</h3>
<p><code>r = cov(x, y) / (sd_x x sd_y)</code>, bernilai antara -1 dan 1 dan tidak bersatuan. Hanya menangkap hubungan <b>linear</b> dan peka pencilan. r² adalah proporsi variasi y yang dijelaskan hubungan linear dengan x.</p>
<pre class="run"><code>import numpy as np
x, y = [1, 2, 3, 4], [2, 4, 5, 9]
print(round(np.corrcoef(x, y)[0, 1], 3))</code></pre>`,
    ['r = kovarians dibagi hasil kali simpangan baku, antara -1 dan 1.', 'Hanya menangkap hubungan linear dan peka pencilan.', 'r kuadrat adalah proporsi variasi yang dijelaskan.'],
    '<p>Tulis <code>pearson(x, y)</code> dari rumus (tanpa <code>np.corrcoef</code>) dibulatkan 4 desimal.</p>',
    'def pearson(x, y):\n    return 0.0\n\nprint(pearson([1, 2], [1, 2]))\n',
    'def pearson(x, y):\n    mx, my = sum(x) / len(x), sum(y) / len(y)\n    cov = sum((a - mx) * (b - my) for a, b in zip(x, y))\n    sx = sum((a - mx) ** 2 for a in x) ** 0.5\n    sy = sum((b - my) ** 2 for b in y) ** 0.5\n    return round(cov / (sx * sy), 4)\n\nprint(pearson([1, 2], [1, 2]))\n',
    'assert pearson([1, 2, 3, 4], [2, 4, 5, 9]) == 0.9648\nassert pearson([1, 2, 3], [3, 2, 1]) == -1.0\nassert pearson([1, 2, 3], [2, 4, 6]) == 1.0'),

  'k6-m1-b10': ART(
    'Kamu bisa menghitung korelasi Spearman yang berbasis peringkat dan tahan terhadap hubungan monoton non-linear.',
    `<h3>Korelasi peringkat</h3>
<p>Spearman adalah korelasi Pearson pada <b>peringkat</b> data. Ia menangkap hubungan monoton (selalu naik atau selalu turun) walau tidak linear, dan lebih tahan pencilan. Nilai berulang diberi peringkat rata-rata.</p>
<pre class="run"><code>import pandas as pd
x = pd.Series([1, 2, 3, 4, 5]); y = pd.Series([1, 4, 9, 16, 100])
print(x.corr(y), x.corr(y, method="spearman"))</code></pre>`,
    ['Spearman adalah Pearson pada peringkat data.', 'Menangkap hubungan monoton non-linear dan tahan pencilan.', 'Nilai kembar mendapat peringkat rata-rata.'],
    '<p>Tulis <code>peringkat(x)</code> yang mengembalikan list peringkat (mulai 1; nilai kembar mendapat rata-rata peringkatnya) sebagai float.</p>',
    'def peringkat(x):\n    return []\n\nprint(peringkat([3, 1, 2]))\n',
    'def peringkat(x):\n    s = sorted(x)\n    hasil = []\n    for v in x:\n        pos = [i + 1 for i, a in enumerate(s) if a == v]\n        hasil.append(sum(pos) / len(pos))\n    return hasil\n\nprint(peringkat([3, 1, 2]))\n',
    'assert peringkat([3, 1, 2]) == [3.0, 1.0, 2.0]\nassert peringkat([10, 20, 20, 30]) == [1.0, 2.5, 2.5, 4.0]\nassert peringkat([]) == []'),

  'k6-m1-b11': ART(
    'Kamu bisa membaca matriks korelasi dan menghitungnya dengan NumPy.',
    `<h3>Matriks korelasi</h3>
<p>Untuk banyak variabel, matriks korelasi simetris dengan 1 di diagonal. Baca sebagai tabel: sel (i, j) adalah korelasi variabel i dan j. Cari pasangan kuat (redundansi atau hubungan menarik). Di NumPy: <code>np.corrcoef(X, rowvar=False)</code> bila variabel berada di kolom.</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 2, 9], [2, 4, 7], [3, 5, 8], [4, 9, 1]])
print(np.corrcoef(X, rowvar=False).round(2))</code></pre>`,
    ['Matriks korelasi simetris dengan diagonal 1.', 'Sel (i, j) adalah korelasi variabel i dan j.', 'rowvar=False bila variabel berada di kolom.'],
    '<p>Tulis <code>matriks_korelasi(X)</code> yang mengembalikan list bersarang korelasi antar kolom (<code>np.corrcoef</code>, <code>rowvar=False</code>) dibulatkan 2 desimal.</p>',
    'import numpy as np\n\ndef matriks_korelasi(X):\n    return []\n\nprint(matriks_korelasi([[1, 2], [2, 4]]))\n',
    'import numpy as np\n\ndef matriks_korelasi(X):\n    return np.corrcoef(np.array(X, dtype=float), rowvar=False).round(2).tolist()\n\nprint(matriks_korelasi([[1, 2], [2, 4]]))\n',
    'X = [[1, 2, 9], [2, 4, 7], [3, 5, 8], [4, 9, 1]]\nm = matriks_korelasi(X)\nassert len(m) == 3 and all(m[i][i] == 1.0 for i in range(3))\nassert m[0][1] == 0.96 and m[0][1] == m[1][0]'),

  'k6-m1-b12': ART(
    'Kamu bisa memakai garis regresi untuk memprediksi dan menafsirkan kemiringan serta R².',
    `<h3>Regresi linear sederhana</h3>
<p>Kemiringan b = cov(x, y) / var(x); titik potong a = ȳ - b x̄. Prediksi: ŷ = a + b x. R² = r² mengatakan seberapa banyak variasi y dijelaskan. Hati-hati mengekstrapolasi jauh di luar rentang data.</p>
<pre class="run"><code>import numpy as np
x, y = [1, 2, 3, 4, 5], [2.2, 4.1, 6.2, 7.9, 10.1]
b, a = np.polyfit(x, y, 1)
print(round(b, 3), round(a, 3), round(a + b * 6, 2))</code></pre>`,
    ['Kemiringan = kovarians / varians x, dan titik potong = rata y - b x rata x.', 'R² adalah proporsi variasi y yang dijelaskan.', 'Hati-hati mengekstrapolasi jauh di luar rentang data.'],
    '<p>Tulis <code>prediksi_garis(x, y, x_baru)</code> yang mencocokkan garis dengan rumus kovarians/varians dan mengembalikan prediksi untuk <code>x_baru</code> dibulatkan 3 desimal.</p>',
    'def prediksi_garis(x, y, x_baru):\n    return 0.0\n\nprint(prediksi_garis([1, 2], [2, 4], 3))\n',
    'def prediksi_garis(x, y, x_baru):\n    mx, my = sum(x) / len(x), sum(y) / len(y)\n    b = sum((a - mx) * (c - my) for a, c in zip(x, y)) / sum((a - mx) ** 2 for a in x)\n    return round(my + b * (x_baru - mx), 3)\n\nprint(prediksi_garis([1, 2], [2, 4], 3))\n',
    'assert prediksi_garis([1, 2, 3, 4, 5], [2.2, 4.1, 6.2, 7.9, 10.1], 6) == 11.98\nassert prediksi_garis([1, 2], [2, 4], 3) == 6.0'),

  'k6-m1-b13': ART(
    'Kamu memahami confounding dan paradoks Simpson: tren gabungan bisa berlawanan dengan tren tiap kelompok.',
    `<h3>Paradoks Simpson</h3>
<p>Sebuah tren di tiap kelompok bisa menghilang atau berbalik ketika kelompok digabung, bila ukuran kelompok sangat berbeda dan ada variabel pengganggu (confounder). Contoh: obat A lebih baik di kasus ringan maupun berat, tetapi karena A lebih sering diberikan pada kasus berat, tingkat sembuh gabungannya tampak lebih rendah. Selalu periksa data per kelompok.</p>
<pre class="run"><code>A = {"ringan": (81, 87), "berat": (192, 263)}
B = {"ringan": (234, 270), "berat": (55, 80)}
def tingkat(d): return round(sum(s for s, _ in d.values()) / sum(t for _, t in d.values()), 3)
print(tingkat(A), tingkat(B))</code></pre>`,
    ['Tren di tiap kelompok bisa berbalik setelah digabung.', 'Penyebabnya adalah variabel pengganggu dan ukuran kelompok yang berbeda.', 'Selalu periksa data per kelompok sebelum menyimpulkan.'],
    '<p>Tulis <code>tingkat_gabungan(d)</code> yang menerima dictionary kelompok ke <code>(sukses, total)</code> dan mengembalikan tingkat keberhasilan gabungan (jumlah sukses / jumlah total) dibulatkan 3 desimal.</p>',
    'def tingkat_gabungan(d):\n    return 0.0\n\nprint(tingkat_gabungan({"a": (1, 2)}))\n',
    'def tingkat_gabungan(d):\n    return round(sum(s for s, _ in d.values()) / sum(t for _, t in d.values()), 3)\n\nprint(tingkat_gabungan({"a": (1, 2)}))\n',
    'A = {"ringan": (81, 87), "berat": (192, 263)}\nB = {"ringan": (234, 270), "berat": (55, 80)}\nassert tingkat_gabungan(A) == 0.78 and tingkat_gabungan(B) == 0.826\nassert 81 / 87 > 234 / 270 and 192 / 263 > 55 / 80, "A lebih baik di tiap kelompok"\nassert tingkat_gabungan(A) < tingkat_gabungan(B), "tetapi gabungan berbalik"'),

  'k6-m1-b14': UJI('Data Univariat dan Multivariat', [
    ['Analisis hubungan antara umur dan gaji termasuk...', ['Univariat', 'Bivariat', 'Multivariat saja', 'Tidak ada'], 1, 'Dua variabel yang dihubungkan adalah bivariat.'],
    ['Varians sampel dibagi dengan...', ['n', 'n - 1', 'n + 1', '2n'], 1, 'Koreksi Bessel mengoreksi kecenderungan sampel meremehkan sebaran populasi.'],
    ['Persentil ke-50 sama dengan...', ['Rata-rata', 'Median', 'Modus', 'Rentang'], 1, 'Median membagi data menjadi dua bagian sama banyak.'],
    ['z-score 2 berarti nilai berada...', ['2 unit di atas rata-rata', '2 simpangan baku di atas rata-rata', '2 persen di atas rata-rata', 'Di rata-rata'], 1, 'z mengukur jarak dalam satuan simpangan baku.'],
    ['Skewness positif berarti...', ['Ekor kanan panjang', 'Ekor kiri panjang', 'Simetris', 'Tidak ada data'], 0, 'Nilai besar yang jarang menarik ekor ke kanan.'],
    ['Kovarians positif menandakan...', ['Variabel naik bersama', 'Variabel berlawanan', 'Tidak ada hubungan', 'Data salah'], 0, 'Tanda kovarians menunjukkan arah hubungan linear.'],
    ['Korelasi Pearson hanya menangkap hubungan...', ['Linear', 'Apa saja', 'Kategori', 'Waktu'], 0, 'Hubungan non-linear dapat memiliki r yang kecil.'],
    ['Spearman cocok ketika...', ['Hubungan monoton non-linear atau ada pencilan', 'Data kategori nominal', 'Hanya dua data', 'Tidak pernah'], 0, 'Berbasis peringkat sehingga tahan pencilan dan menangkap hubungan monoton.'],
    ['Paradoks Simpson terjadi karena...', ['Kesalahan hitung', 'Variabel pengganggu dan ukuran kelompok yang berbeda', 'Data terlalu sedikit selalu', 'Distribusi normal'], 1, 'Menggabungkan kelompok berukuran berbeda dapat membalik tren.'],
    ['Mengapa ekstrapolasi garis regresi berisiko?', ['Garis hanya terbukti pada rentang data', 'Garis selalu salah', 'Karena r negatif', 'Tidak berisiko'], 0, 'Hubungan di luar rentang data belum tentu sama.'],
  ]),
});
