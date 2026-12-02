// Kelas 6 (Matematika), Modul 3: Distribusi Statistik (10 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k6-m3-b1': ART(
    'Kamu memahami variabel acak diskret, fungsi massa peluang (PMF), dan cara menghitung nilai harapan darinya.',
    `<h3>Variabel acak diskret</h3>
<p><b>Variabel acak</b> memetakan hasil percobaan ke angka, misalnya jumlah mata dadu atau banyak pelanggan yang membeli. Pada variabel <b>diskret</b>, nilainya bisa dihitung satu per satu. <b>PMF</b> (probability mass function) memberi peluang tiap nilai. Dua syarat: tiap peluang antara 0 dan 1, dan jumlah seluruhnya 1.</p>
<p>Nilai harapan adalah rata-rata jangka panjang: <code>E[X] = Σ x · P(x)</code>.</p>
<pre class="run"><code>pmf = {0: 0.2, 1: 0.5, 2: 0.3}
print(sum(pmf.values()))
print(sum(x * p for x, p in pmf.items()))</code></pre>`,
    ['PMF memberi peluang untuk tiap nilai diskret, dan jumlahnya harus 1.', 'Nilai harapan E[X] adalah jumlah x dikali P(x).', 'Nilai harapan tidak harus berupa nilai yang mungkin muncul.'],
    '<p>Tulis <code>nilai_harapan(pmf)</code> yang menerima dict <code>{nilai: peluang}</code> dan mengembalikan nilai harapannya dibulatkan 4 desimal.</p>',
    'def nilai_harapan(pmf):\n    return 0.0\n\nprint(nilai_harapan({0: 0.2, 1: 0.5, 2: 0.3}))\n',
    'def nilai_harapan(pmf):\n    return round(sum(x * p for x, p in pmf.items()), 4)\n\nprint(nilai_harapan({0: 0.2, 1: 0.5, 2: 0.3}))\n',
    'assert nilai_harapan({0: 0.2, 1: 0.5, 2: 0.3}) == 1.1\nassert nilai_harapan({1: 0.5, 2: 0.25, 3: 0.25}) == 1.75'),

  'k6-m3-b2': ART(
    'Kamu bisa memakai distribusi binomial untuk menghitung peluang jumlah keberhasilan dari n percobaan independen.',
    `<h3>Distribusi binomial</h3>
<p>Syaratnya: n percobaan tetap, tiap percobaan hanya dua hasil (berhasil atau gagal), peluang berhasil p sama, dan percobaan saling independen. Peluang tepat k keberhasilan:</p>
<p><code>P(k) = C(n, k) · p^k · (1 - p)^(n - k)</code></p>
<p>Rata-ratanya <code>n·p</code> dan variansinya <code>n·p·(1-p)</code>. Contoh: berapa peluang 3 dari 10 email yang dibuka bila tiap email dibuka dengan peluang 0.5?</p>
<pre class="run"><code>import math
n, k, p = 10, 3, 0.5
print(math.comb(n, k) * p**k * (1 - p)**(n - k))</code></pre>`,
    ['Binomial memodelkan jumlah keberhasilan dari n percobaan independen berpeluang sama.', 'P(k) = C(n, k) p^k (1-p)^(n-k).', 'Rata-rata n·p, variansi n·p·(1-p).'],
    '<p>Tulis <code>binom_pmf(n, k, p)</code> yang mengembalikan peluang tepat k keberhasilan, dibulatkan 4 desimal.</p>',
    'import math\n\ndef binom_pmf(n, k, p):\n    return 0.0\n\nprint(binom_pmf(10, 3, 0.5))\n',
    'import math\n\ndef binom_pmf(n, k, p):\n    return round(math.comb(n, k) * p**k * (1 - p)**(n - k), 4)\n\nprint(binom_pmf(10, 3, 0.5))\n',
    'assert binom_pmf(10, 3, 0.5) == 0.1172\nassert binom_pmf(4, 2, 0.5) == 0.375\nassert binom_pmf(3, 3, 0.5) == 0.125'),

  'k6-m3-b3': ART(
    'Kamu bisa memakai distribusi Poisson untuk memodelkan banyak kejadian dalam satu interval waktu atau ruang.',
    `<h3>Distribusi Poisson</h3>
<p>Poisson cocok untuk menghitung kejadian yang jarang dan independen dalam satu interval, misalnya jumlah tiket bantuan per jam atau cacat per meter kain. Parameter tunggalnya adalah laju rata-rata λ (lambda).</p>
<p><code>P(k) = e^(-λ) · λ^k / k!</code>. Rata-rata dan variansinya sama-sama λ, ciri khas yang bisa dipakai untuk memeriksa apakah data cocok dengan Poisson.</p>
<pre class="run"><code>import math
lam, k = 2, 2
print(math.exp(-lam) * lam**k / math.factorial(k))</code></pre>`,
    ['Poisson memodelkan jumlah kejadian per interval dengan laju rata-rata λ.', 'P(k) = e^(-λ) λ^k / k!.', 'Rata-rata dan variansi Poisson sama dengan λ.'],
    '<p>Tulis <code>poisson_pmf(k, lam)</code> yang mengembalikan peluang tepat k kejadian, dibulatkan 4 desimal.</p>',
    'import math\n\ndef poisson_pmf(k, lam):\n    return 0.0\n\nprint(poisson_pmf(2, 2))\n',
    'import math\n\ndef poisson_pmf(k, lam):\n    return round(math.exp(-lam) * lam**k / math.factorial(k), 4)\n\nprint(poisson_pmf(2, 2))\n',
    'assert poisson_pmf(0, 2) == 0.1353\nassert poisson_pmf(2, 2) == 0.2707\nassert poisson_pmf(3, 1) == 0.0613'),

  'k6-m3-b4': ART(
    'Kamu memahami variabel acak kontinu, fungsi kepadatan peluang (PDF), dan bahwa peluang adalah luas di bawah kurva.',
    `<h3>PDF dan luas di bawah kurva</h3>
<p>Variabel kontinu (tinggi badan, waktu muat halaman) bisa bernilai apa saja dalam rentang. Peluang satu nilai persis adalah 0, jadi kita bicara peluang <b>rentang</b>: <code>P(a ≤ X ≤ b)</code> sama dengan luas di bawah PDF dari a ke b. Total luas selalu 1.</p>
<p>Luas dapat dihampiri dengan aturan trapesium: bagi rentang menjadi n potongan, jumlahkan luas trapesium kecilnya.</p>
<pre class="run"><code>f = lambda x: 2 * x          # PDF pada [0, 1]
n, a, b = 1000, 0, 1
h = (b - a) / n
luas = sum((f(a + i*h) + f(a + (i+1)*h)) / 2 * h for i in range(n))
print(round(luas, 4))</code></pre>`,
    ['Pada variabel kontinu, peluang adalah luas di bawah PDF pada suatu rentang.', 'Peluang satu nilai tunggal sama dengan 0.', 'Total luas di bawah PDF adalah 1.'],
    '<p>Tulis <code>luas_densitas(f, a, b, n=1000)</code> yang menghampiri luas di bawah <code>f</code> dari a ke b dengan aturan trapesium, dibulatkan 4 desimal.</p>',
    'def luas_densitas(f, a, b, n=1000):\n    return 0.0\n\nprint(luas_densitas(lambda x: 2 * x, 0, 1))\n',
    'def luas_densitas(f, a, b, n=1000):\n    h = (b - a) / n\n    total = sum((f(a + i * h) + f(a + (i + 1) * h)) / 2 * h for i in range(n))\n    return round(total, 4)\n\nprint(luas_densitas(lambda x: 2 * x, 0, 1))\n',
    'f = lambda x: 2 * x\nassert luas_densitas(f, 0, 1) == 1.0\nassert luas_densitas(f, 0, 0.5) == 0.25\nassert luas_densitas(lambda x: 1.0, 2, 5) == 3.0'),

  'k6-m3-b5': A({
    judul: 'Distribusi Seragam dan Simulasi Monte Carlo',
    tujuan: 'Kamu memahami distribusi seragam dan bisa memakai simulasi Monte Carlo untuk menaksir peluang dan nilai yang sulit dihitung dengan rumus.',
    isi: `<h3>Distribusi seragam</h3>
<p>Pada distribusi seragam kontinu di [a, b], semua nilai sama mungkin; peluang rentang [lo, hi] adalah panjang irisannya dibagi (b - a). Bilangan acak seragam adalah bahan dasar semua simulasi.</p>
<h3>Monte Carlo</h3>
<p>Simulasi Monte Carlo menaksir besaran dengan mengulang percobaan acak ribuan kali lalu menghitung proporsi atau rata-rata hasilnya. Cocok bila rumusnya rumit: risiko proyek terlambat, peluang stok habis, nilai π. Galat taksiran mengecil sebanding 1/√n, jadi 4 kali lebih banyak simulasi membuat galat kira-kira separuhnya.</p>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(0)
n = 100_000
x, y = rng.uniform(0, 1, n), rng.uniform(0, 1, n)
print("taksiran pi:", round(4 * np.mean(x ** 2 + y ** 2 <= 1), 4))
# proyek 3 tahap, durasi tiap tahap seragam (hari); peluang selesai lebih dari 30 hari?
durasi = rng.uniform(5, 12, n) + rng.uniform(8, 14, n) + rng.uniform(4, 9, n)
print("P(durasi > 30 hari):", round(np.mean(durasi > 30), 3), "| rata-rata:", round(durasi.mean(), 1))</code></pre>`,
    ringkasan: ['Distribusi seragam memberi kepadatan sama pada rentang [a, b].', 'Monte Carlo menaksir peluang atau nilai dengan banyak percobaan acak.', 'Galat taksiran mengecil sebanding 1/√n.'],
    tugas: '<p>Tulis fungsi <code>peluang_jumlah_lebih(batas, n, seed)</code> yang mensimulasikan n kali pelemparan dua dadu dengan <code>numpy.random.default_rng(seed)</code> (<code>integers(1, 7)</code>) dan mengembalikan proporsi jumlah mata yang lebih dari batas, dibulatkan 3 desimal.</p>',
    starter: 'import numpy as np\n\ndef peluang_jumlah_lebih(batas, n, seed):\n    return 0.0\n',
    solution: 'import numpy as np\n\ndef peluang_jumlah_lebih(batas, n, seed):\n    rng = np.random.default_rng(seed)\n    jumlah = rng.integers(1, 7, n) + rng.integers(1, 7, n)\n    return round(float(np.mean(jumlah > batas)), 3)\n',
    test: 'p = peluang_jumlah_lebih(9, 200000, 0)\nassert abs(p - 6 / 36) < 0.01\nassert peluang_jumlah_lebih(12, 1000, 1) == 0.0',
  }),

  'k6-m3-b6': ART(
    'Kamu mengenal distribusi normal dan bisa menghitung nilai PDF-nya.',
    `<h3>Distribusi normal</h3>
<p>Distribusi normal berbentuk lonceng simetris, ditentukan oleh rata-rata μ (pusat) dan simpangan baku σ (lebar). Banyak ukuran alami (tinggi badan, galat pengukuran) mendekati bentuk ini, dan teorema limit pusat menjelaskan alasannya.</p>
<p><code>f(x) = 1 / (σ √(2π)) · exp(-(x - μ)² / (2σ²))</code></p>
<pre class="run"><code>import math
x, mu, sigma = 0, 0, 1
print(1 / (sigma * math.sqrt(2 * math.pi)) * math.exp(-((x - mu) ** 2) / (2 * sigma ** 2)))</code></pre>`,
    ['Distribusi normal berbentuk lonceng simetris dengan parameter μ dan σ.', 'Puncak kurva ada di x = μ.', 'σ yang lebih besar membuat kurva lebih lebar dan lebih rendah.'],
    '<p>Tulis <code>pdf_normal(x, mu, sigma)</code> yang mengembalikan nilai kepadatan, dibulatkan 4 desimal.</p>',
    'import math\n\ndef pdf_normal(x, mu, sigma):\n    return 0.0\n\nprint(pdf_normal(0, 0, 1))\n',
    'import math\n\ndef pdf_normal(x, mu, sigma):\n    return round(1 / (sigma * math.sqrt(2 * math.pi)) * math.exp(-((x - mu) ** 2) / (2 * sigma ** 2)), 4)\n\nprint(pdf_normal(0, 0, 1))\n',
    'assert pdf_normal(0, 0, 1) == 0.3989\nassert pdf_normal(1, 0, 1) == 0.242\nassert pdf_normal(110, 100, 10) == 0.0242'),

  'k6-m3-b7': ART(
    'Kamu bisa menghitung z-score dan peluang kumulatif (CDF) distribusi normal.',
    `<h3>Z-score dan CDF</h3>
<p><b>Z-score</b> mengukur berapa simpangan baku sebuah nilai dari rata-ratanya: <code>z = (x - μ) / σ</code>. Z-score membuat nilai dari skala berbeda bisa dibandingkan.</p>
<p><b>CDF</b> memberi <code>P(X ≤ x)</code>. Untuk normal, <code>CDF(x) = 0.5 · (1 + erf((x - μ) / (σ √2)))</code>. Fungsi <code>math.erf</code> sudah tersedia di Python.</p>
<pre class="run"><code>import math
x, mu, sigma = 1, 0, 1
print(0.5 * (1 + math.erf((x - mu) / (sigma * math.sqrt(2)))))</code></pre>`,
    ['Z-score = (x - μ) / σ, jarak dalam satuan simpangan baku.', 'CDF memberi P(X ≤ x).', 'Normal CDF dapat dihitung dengan math.erf.'],
    '<p>Tulis <code>cdf_normal(x, mu, sigma)</code> yang mengembalikan <code>P(X ≤ x)</code> dibulatkan 4 desimal.</p>',
    'import math\n\ndef cdf_normal(x, mu, sigma):\n    return 0.0\n\nprint(cdf_normal(1, 0, 1))\n',
    'import math\n\ndef cdf_normal(x, mu, sigma):\n    return round(0.5 * (1 + math.erf((x - mu) / (sigma * math.sqrt(2)))), 4)\n\nprint(cdf_normal(1, 0, 1))\n',
    'assert cdf_normal(0, 0, 1) == 0.5\nassert cdf_normal(1, 0, 1) == 0.8413\nassert cdf_normal(1.96, 0, 1) == 0.975\nassert cdf_normal(110, 100, 10) == 0.8413'),

  'k6-m3-b8': ART(
    'Kamu bisa memakai aturan 68-95-99.7 untuk memperkirakan sebaran data normal.',
    `<h3>Aturan empiris</h3>
<p>Pada data berdistribusi normal, sekitar 68% nilai berada dalam 1σ dari rata-rata, 95% dalam 2σ, dan 99.7% dalam 3σ. Nilai di luar 3σ sangat jarang, sehingga sering dijadikan petunjuk pencilan.</p>
<p>Peluang berada dalam k simpangan baku dari rata-rata adalah <code>erf(k / √2)</code>.</p>
<pre class="run"><code>import math
for k in (1, 2, 3):
    print(k, round(math.erf(k / math.sqrt(2)), 4))</code></pre>`,
    ['Sekitar 68%, 95%, dan 99.7% data normal berada dalam 1, 2, dan 3 simpangan baku.', 'Peluang dalam k σ adalah erf(k / √2).', 'Nilai di luar 3σ jarang dan layak dicurigai sebagai pencilan.'],
    '<p>Tulis <code>peluang_dalam_sd(k)</code> yang mengembalikan peluang nilai normal berada dalam k simpangan baku dari rata-rata, dibulatkan 4 desimal.</p>',
    'import math\n\ndef peluang_dalam_sd(k):\n    return 0.0\n\nprint(peluang_dalam_sd(1))\n',
    'import math\n\ndef peluang_dalam_sd(k):\n    return round(math.erf(k / math.sqrt(2)), 4)\n\nprint(peluang_dalam_sd(1))\n',
    'assert peluang_dalam_sd(1) == 0.6827\nassert peluang_dalam_sd(2) == 0.9545\nassert peluang_dalam_sd(3) == 0.9973'),

  'k6-m3-b9': ART(
    'Kamu mengenal distribusi eksponensial untuk memodelkan waktu tunggu antar kejadian.',
    `<h3>Distribusi eksponensial</h3>
<p>Bila kejadian muncul mengikuti Poisson dengan laju λ per satuan waktu, maka waktu tunggu antar kejadian berdistribusi eksponensial. CDF-nya: <code>P(T ≤ t) = 1 - e^(-λ t)</code>. Rata-rata waktu tunggu adalah <code>1/λ</code>. Sifat khasnya adalah "tanpa ingatan": lamanya menunggu sejauh ini tidak mengubah peluang menunggu selanjutnya.</p>
<pre class="run"><code>import math
lam, t = 1, 1
print(1 - math.exp(-lam * t))</code></pre>`,
    ['Eksponensial memodelkan waktu tunggu antar kejadian Poisson.', 'CDF: P(T ≤ t) = 1 - e^(-λ t), rata-rata 1/λ.', 'Eksponensial tidak punya ingatan.'],
    '<p>Tulis <code>cdf_eksp(t, lam)</code> yang mengembalikan <code>P(T ≤ t)</code> dibulatkan 4 desimal.</p>',
    'import math\n\ndef cdf_eksp(t, lam):\n    return 0.0\n\nprint(cdf_eksp(1, 1))\n',
    'import math\n\ndef cdf_eksp(t, lam):\n    return round(1 - math.exp(-lam * t), 4)\n\nprint(cdf_eksp(1, 1))\n',
    'assert cdf_eksp(1, 1) == 0.6321\nassert cdf_eksp(2, 0.5) == 0.6321\nassert cdf_eksp(0, 3) == 0.0'),

  'k6-m3-b10': ART(
    'Kamu memahami teorema limit pusat (CLT) lewat simulasi dan tahu cara memeriksa kenormalan data.',
    `<h3>Teorema limit pusat</h3>
<p>Rata-rata dari sampel besar cenderung berdistribusi normal, apa pun bentuk distribusi asalnya (asalkan variansinya hingga). Simpangan baku rata-rata sampel (<b>standard error</b>) adalah <code>σ / √n</code>. Karena itu banyak uji statistik memakai pendekatan normal.</p>
<h3>Memeriksa kenormalan</h3>
<p>Cara cepat: histogram dan Q-Q plot. Cara formal: uji Shapiro-Wilk (<code>scipy.stats.shapiro</code>), p-value kecil menandakan data menyimpang dari normal. Pada sampel besar uji ini terlalu sensitif, jadi gabungkan dengan grafik.</p>
<pre class="run"><code>import random, statistics
rng = random.Random(1)
rata = [statistics.mean(rng.expovariate(1) for _ in range(50)) for _ in range(300)]
print(round(statistics.mean(rata), 2), round(statistics.stdev(rata), 2))</code></pre>`,
    ['Rata-rata sampel besar mendekati normal, apa pun distribusi asalnya.', 'Standard error = σ / √n, mengecil bila n membesar.', 'Periksa kenormalan dengan grafik (histogram, Q-Q plot) dan uji Shapiro-Wilk.'],
    '<p>Tulis <code>rata_sampel(n_sampel, ukuran, seed)</code> yang mengambil <code>n_sampel</code> sampel masing-masing berukuran <code>ukuran</code> dari distribusi seragam(0, 1) memakai <code>random.Random(seed)</code>, lalu mengembalikan list rata-rata tiap sampel.</p>',
    'import random\n\ndef rata_sampel(n_sampel, ukuran, seed):\n    return []\n\nprint(len(rata_sampel(5, 10, 1)))\n',
    'import random\n\ndef rata_sampel(n_sampel, ukuran, seed):\n    rng = random.Random(seed)\n    return [sum(rng.random() for _ in range(ukuran)) / ukuran for _ in range(n_sampel)]\n\nprint(len(rata_sampel(5, 10, 1)))\n',
    'import statistics\nm = rata_sampel(500, 30, 7)\nassert len(m) == 500\nassert abs(statistics.mean(m) - 0.5) < 0.02\nassert 0.04 < statistics.stdev(m) < 0.065'),

  'k6-m3-b11': UJI('Distribusi Statistik', [
    ['Nilai harapan variabel acak diskret dihitung dengan...', ['Jumlah semua nilai', 'Jumlah x dikali P(x)', 'Nilai dengan peluang terbesar', 'Nilai tengah'], 1, 'E[X] adalah rata-rata tertimbang oleh peluang masing-masing nilai.'],
    ['Distribusi binomial cocok untuk...', ['Jumlah keberhasilan dari n percobaan independen berpeluang sama', 'Waktu tunggu antar kejadian', 'Tinggi badan populasi', 'Data yang selalu simetris'], 0, 'Binomial menghitung keberhasilan dari n percobaan ya/tidak yang independen.'],
    ['Pada Poisson dengan λ = 4, variansinya adalah...', ['2', '4', '16', '0.25'], 1, 'Pada Poisson rata-rata dan variansi sama dengan λ.'],
    ['Pada variabel kontinu, P(X = 5) persis bernilai...', ['0.5', '1', '0', 'Tergantung PDF'], 2, 'Luas di bawah kurva pada satu titik adalah nol, jadi yang bermakna adalah peluang rentang.'],
    ['Sekitar berapa persen data normal berada dalam 2 simpangan baku dari rata-rata?', ['68%', '95%', '99.7%', '50%'], 1, 'Aturan 68-95-99.7: 95% berada dalam dua simpangan baku.'],
    ['Z-score sebuah nilai 130 pada data dengan rata-rata 100 dan simpangan baku 15 adalah...', ['0.5', '1', '2', '30'], 2, '(130 - 100) / 15 = 2, artinya dua simpangan baku di atas rata-rata.'],
    ['Teorema limit pusat menyatakan bahwa...', ['Semua data berdistribusi normal', 'Rata-rata sampel besar mendekati distribusi normal', 'Sampel kecil selalu lebih akurat', 'Variansi sampel selalu nol'], 1, 'Distribusi rata-rata sampel mendekati normal saat ukuran sampel membesar.'],
    ['Standard error rata-rata sampel menjadi setengahnya bila ukuran sampel dikali...', ['2', '4', '8', '0.5'], 1, 'SE = σ / √n, jadi n harus empat kali lipat supaya SE separuhnya.'],
  ]),
});
