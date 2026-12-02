// Kelas 6 (Matematika), Modul 4: Statistik Inferensial (13 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k6-m4-b1': ART(
    'Kamu bisa membedakan populasi dan sampel, serta mengambil sampel acak sederhana.',
    `<h3>Populasi dan sampel</h3>
<p><b>Populasi</b> adalah seluruh objek yang ingin kita pelajari (semua pelanggan). <b>Sampel</b> adalah sebagian yang benar-benar kita ukur. Ukuran dari populasi disebut <b>parameter</b> (μ, σ), ukuran dari sampel disebut <b>statistik</b> (x̄, s). Statistik inferensial memakai statistik untuk menyimpulkan parameter.</p>
<p>Agar kesimpulan sah, sampel harus mewakili populasi. Cara paling dasar adalah <b>sampel acak sederhana</b>: tiap anggota punya peluang sama untuk terpilih. Sampel yang dipilih berdasarkan kemudahan (hanya pelanggan yang membalas survei) rawan bias.</p>
<pre class="run"><code>import random
populasi = list(range(1, 101))
print(random.Random(3).sample(populasi, 5))</code></pre>`,
    ['Parameter menggambarkan populasi, statistik menggambarkan sampel.', 'Sampel acak sederhana memberi peluang sama pada tiap anggota.', 'Sampel yang bias menghasilkan kesimpulan yang menyesatkan walau besar.'],
    '<p>Tulis <code>ambil_sampel(populasi, n, seed)</code> yang mengembalikan list berisi <code>n</code> anggota berbeda yang dipilih acak dengan <code>random.Random(seed)</code>.</p>',
    'import random\n\ndef ambil_sampel(populasi, n, seed):\n    return []\n\nprint(ambil_sampel(list(range(10)), 3, 1))\n',
    'import random\n\ndef ambil_sampel(populasi, n, seed):\n    return random.Random(seed).sample(populasi, n)\n\nprint(ambil_sampel(list(range(10)), 3, 1))\n',
    'p = list(range(100))\ns = ambil_sampel(p, 10, 5)\nassert len(s) == 10 and len(set(s)) == 10 and set(s) <= set(p)\nassert ambil_sampel(p, 10, 5) == s'),

  'k6-m4-b2': ART(
    'Kamu bisa menghitung standard error rata-rata untuk mengukur ketelitian taksiran.',
    `<h3>Standard error</h3>
<p>Rata-rata sampel berbeda-beda dari satu sampel ke sampel lain. Sebaran rata-rata itu diukur oleh <b>standard error</b> (SE): <code>SE = s / √n</code>, dengan s simpangan baku sampel (pembagi n - 1). Semakin besar n, semakin kecil SE, tetapi untuk mengecilkan SE separuhnya kita butuh sampel empat kali lebih banyak.</p>
<p>SE berbeda dari simpangan baku: simpangan baku menggambarkan sebaran data, SE menggambarkan ketidakpastian rata-rata.</p>
<pre class="run"><code>import statistics
d = [2, 4, 4, 4, 5, 5, 7, 9]
print(statistics.stdev(d) / len(d) ** 0.5)</code></pre>`,
    ['SE = s / √n mengukur ketidakpastian rata-rata sampel.', 'SE mengecil bila n membesar, tetapi lambat (akar n).', 'SE tidak sama dengan simpangan baku data.'],
    '<p>Tulis <code>standard_error(data)</code> yang mengembalikan SE rata-rata (simpangan baku sampel dibagi akar n), dibulatkan 4 desimal.</p>',
    'import statistics\n\ndef standard_error(data):\n    return 0.0\n\nprint(standard_error([2, 4, 4, 4, 5, 5, 7, 9]))\n',
    'import statistics\n\ndef standard_error(data):\n    return round(statistics.stdev(data) / len(data) ** 0.5, 4)\n\nprint(standard_error([2, 4, 4, 4, 5, 5, 7, 9]))\n',
    'assert standard_error([2, 4, 4, 4, 5, 5, 7, 9]) == 0.7559\nassert standard_error([1, 2, 3]) == 0.5774'),

  'k6-m4-b3': ART(
    'Kamu bisa menyusun interval kepercayaan 95% untuk rata-rata dan menafsirkannya dengan benar.',
    `<h3>Interval kepercayaan</h3>
<p>Interval kepercayaan (CI) memberi rentang taksiran parameter: <code>x̄ ± z · SE</code>. Untuk 95%, z ≈ 1.96 (untuk sampel kecil gunakan nilai t yang sedikit lebih besar).</p>
<p><b>Tafsiran yang benar</b>: bila prosedur ini diulang pada banyak sampel, sekitar 95% interval yang terbentuk akan memuat nilai μ sebenarnya. Tafsiran yang salah: "peluang μ di dalam interval ini 95%", karena μ tetap, bukan acak. Interval yang lebih sempit berarti taksiran lebih presisi.</p>
<pre class="run"><code>import statistics
d = [2, 4, 4, 4, 5, 5, 7, 9]
m = statistics.mean(d); se = statistics.stdev(d) / len(d) ** 0.5
print(m - 1.96 * se, m + 1.96 * se)</code></pre>`,
    ['CI = x̄ ± z · SE; untuk 95% z ≈ 1.96.', 'Tafsir: 95% dari interval hasil pengulangan prosedur memuat μ.', 'Sampel lebih besar atau data lebih seragam menghasilkan interval lebih sempit.'],
    '<p>Tulis <code>ci_95(data)</code> yang mengembalikan tuple <code>(batas_bawah, batas_atas)</code> dibulatkan 4 desimal, memakai z = 1.96.</p>',
    'import statistics\n\ndef ci_95(data):\n    return (0.0, 0.0)\n\nprint(ci_95([2, 4, 4, 4, 5, 5, 7, 9]))\n',
    'import statistics\n\ndef ci_95(data):\n    m = statistics.mean(data)\n    se = statistics.stdev(data) / len(data) ** 0.5\n    return (round(m - 1.96 * se, 4), round(m + 1.96 * se, 4))\n\nprint(ci_95([2, 4, 4, 4, 5, 5, 7, 9]))\n',
    'assert ci_95([2, 4, 4, 4, 5, 5, 7, 9]) == (3.5184, 6.4816)'),

  'k6-m4-b4': ART(
    'Kamu memahami kerangka uji hipotesis: H0, H1, dan taraf signifikansi.',
    `<h3>Kerangka uji hipotesis</h3>
<ol><li>Rumuskan <b>H0</b> (hipotesis nol: tidak ada efek/perbedaan) dan <b>H1</b> (ada efek).</li><li>Tentukan taraf signifikansi <b>α</b> (umumnya 0.05) sebelum melihat data.</li><li>Hitung statistik uji dan <b>p-value</b> dari data.</li><li>Putuskan: bila p ≤ α, tolak H0; bila tidak, gagal menolak H0.</li></ol>
<p>"Gagal menolak H0" tidak membuktikan H0 benar, hanya berarti bukti belum cukup. Uji bisa <b>dua arah</b> (H1: berbeda) atau <b>satu arah</b> (H1: lebih besar/kecil), yang dipilih berdasarkan pertanyaan bisnis sebelum data dilihat.</p>
<pre class="run"><code>p, alpha = 0.03, 0.05
print("tolak H0" if p <= alpha else "gagal tolak H0")</code></pre>`,
    ['Rumuskan H0 dan H1 dan tentukan α sebelum melihat data.', 'Tolak H0 bila p-value ≤ α.', 'Gagal menolak H0 bukan bukti bahwa H0 benar.'],
    '<p>Tulis <code>keputusan(p, alpha)</code> yang mengembalikan string <code>"tolak H0"</code> bila <code>p &lt;= alpha</code>, selain itu <code>"gagal tolak H0"</code>.</p>',
    'def keputusan(p, alpha):\n    return ""\n\nprint(keputusan(0.03, 0.05))\n',
    'def keputusan(p, alpha):\n    return "tolak H0" if p <= alpha else "gagal tolak H0"\n\nprint(keputusan(0.03, 0.05))\n',
    'assert keputusan(0.03, 0.05) == "tolak H0"\nassert keputusan(0.05, 0.05) == "tolak H0"\nassert keputusan(0.2, 0.05) == "gagal tolak H0"'),

  'k6-m4-b5': ART(
    'Kamu memahami arti p-value dan bisa menghitungnya pada uji z dua arah.',
    `<h3>P-value</h3>
<p>P-value adalah peluang mendapatkan hasil sekstrem yang teramati (atau lebih ekstrem) <b>bila H0 benar</b>. P-value kecil berarti data sulit dijelaskan oleh H0. P-value <b>bukan</b> peluang H0 benar, dan bukan besar efek.</p>
<p>Uji z satu sampel (σ diketahui): <code>z = (x̄ - μ0) / (σ / √n)</code>, p-value dua arah <code>= 2 · (1 - Φ(|z|))</code> dengan Φ adalah CDF normal baku.</p>
<pre class="run"><code>import math
Phi = lambda z: 0.5 * (1 + math.erf(z / math.sqrt(2)))
z = (105 - 100) / (15 / math.sqrt(36))
print(z, 2 * (1 - Phi(abs(z))))</code></pre>`,
    ['P-value = peluang hasil sekstrem itu bila H0 benar.', 'P-value bukan peluang bahwa H0 benar.', 'Uji z dua arah: p = 2 · (1 - Φ(|z|)).'],
    '<p>Tulis <code>p_uji_z(rata, mu0, sigma, n)</code> yang mengembalikan p-value dua arah uji z, dibulatkan 4 desimal.</p>',
    'import math\n\ndef p_uji_z(rata, mu0, sigma, n):\n    return 1.0\n\nprint(p_uji_z(105, 100, 15, 36))\n',
    'import math\n\ndef p_uji_z(rata, mu0, sigma, n):\n    z = (rata - mu0) / (sigma / math.sqrt(n))\n    phi = 0.5 * (1 + math.erf(abs(z) / math.sqrt(2)))\n    return round(2 * (1 - phi), 4)\n\nprint(p_uji_z(105, 100, 15, 36))\n',
    'assert p_uji_z(105, 100, 15, 36) == 0.0455\nassert p_uji_z(100, 100, 15, 36) == 1.0\nassert p_uji_z(95, 100, 15, 36) == 0.0455'),

  'k6-m4-b6': ART(
    'Kamu bisa membedakan error tipe I dan tipe II serta memahami kaitannya dengan power.',
    `<h3>Dua jenis kesalahan</h3>
<table><thead><tr><th></th><th>Tolak H0</th><th>Gagal tolak H0</th></tr></thead><tbody>
<tr><td><b>H0 benar</b></td><td>Error tipe I (positif palsu), peluang α</td><td>Keputusan benar</td></tr>
<tr><td><b>H0 salah</b></td><td>Keputusan benar (power = 1 - β)</td><td>Error tipe II (negatif palsu), peluang β</td></tr></tbody></table>
<p>Menurunkan α mengurangi error tipe I tetapi menaikkan error tipe II. <b>Power</b> adalah peluang menemukan efek yang memang ada; menaikkannya bisa dengan sampel lebih besar, efek lebih besar, atau variasi lebih kecil. Praktisnya, power 80% sering jadi target saat merencanakan eksperimen.</p>
<pre class="run"><code>h0_benar, tolak = True, True
print("Tipe I" if h0_benar and tolak else "lainnya")</code></pre>`,
    ['Error tipe I = menolak H0 yang benar (peluang α).', 'Error tipe II = gagal menolak H0 yang salah (peluang β), power = 1 - β.', 'Sampel lebih besar menaikkan power tanpa menaikkan α.'],
    '<p>Tulis <code>jenis_error(h0_benar, tolak)</code> yang mengembalikan <code>"Tipe I"</code>, <code>"Tipe II"</code>, atau <code>"Benar"</code> sesuai tabel di atas.</p>',
    'def jenis_error(h0_benar, tolak):\n    return ""\n\nprint(jenis_error(True, True))\n',
    'def jenis_error(h0_benar, tolak):\n    if h0_benar and tolak:\n        return "Tipe I"\n    if (not h0_benar) and (not tolak):\n        return "Tipe II"\n    return "Benar"\n\nprint(jenis_error(True, True))\n',
    'assert jenis_error(True, True) == "Tipe I"\nassert jenis_error(False, False) == "Tipe II"\nassert jenis_error(True, False) == "Benar"\nassert jenis_error(False, True) == "Benar"'),

  'k6-m4-b7': ART(
    'Kamu bisa menghitung statistik uji t untuk satu sampel.',
    `<h3>Uji t satu sampel</h3>
<p>Saat σ populasi tidak diketahui (hampir selalu), kita memakai simpangan baku sampel dan distribusi t dengan <code>n - 1</code> derajat bebas. Statistiknya: <code>t = (x̄ - μ0) / (s / √n)</code>. Contoh: apakah rata-rata waktu pengiriman berbeda dari target 4 hari?</p>
<p>Di scipy: <code>scipy.stats.ttest_1samp(data, mu0)</code> memberi t dan p-value sekaligus. Di sini kita menghitung t sendiri untuk memahami rumusnya.</p>
<pre class="run"><code>import statistics
d = [2, 4, 4, 4, 5, 5, 7, 9]
print((statistics.mean(d) - 4) / (statistics.stdev(d) / len(d) ** 0.5))</code></pre>`,
    ['Uji t memakai s sampel dan distribusi t dengan n - 1 derajat bebas.', 't = (x̄ - μ0) / (s / √n).', 'Nilai |t| besar berarti rata-rata sampel jauh dari μ0 relatif terhadap ketidakpastiannya.'],
    '<p>Tulis <code>t_satu_sampel(data, mu0)</code> yang mengembalikan statistik t dibulatkan 4 desimal.</p>',
    'import statistics\n\ndef t_satu_sampel(data, mu0):\n    return 0.0\n\nprint(t_satu_sampel([2, 4, 4, 4, 5, 5, 7, 9], 4))\n',
    'import statistics\n\ndef t_satu_sampel(data, mu0):\n    se = statistics.stdev(data) / len(data) ** 0.5\n    return round((statistics.mean(data) - mu0) / se, 4)\n\nprint(t_satu_sampel([2, 4, 4, 4, 5, 5, 7, 9], 4))\n',
    'assert t_satu_sampel([2, 4, 4, 4, 5, 5, 7, 9], 4) == 1.3229\nassert t_satu_sampel([2, 4, 4, 4, 5, 5, 7, 9], 5) == 0.0'),

  'k6-m4-b8': ART(
    'Kamu bisa menghitung statistik uji t Welch untuk membandingkan dua kelompok independen.',
    `<h3>Uji t dua sampel (Welch)</h3>
<p>Untuk membandingkan rata-rata dua kelompok independen (misalnya pembelian pengguna aplikasi lama dan baru), uji Welch tidak mengandaikan variansi sama:</p>
<p><code>t = (x̄₁ - x̄₂) / √(s₁²/n₁ + s₂²/n₂)</code></p>
<p>Asumsi: sampel independen dan datanya tidak terlalu menyimpang dari normal (atau n cukup besar). Di scipy: <code>ttest_ind(a, b, equal_var=False)</code>.</p>
<pre class="run"><code>import statistics as s
a, b = [5, 6, 7, 8, 9], [3, 4, 5, 6, 7]
print((s.mean(a) - s.mean(b)) / (s.variance(a) / 5 + s.variance(b) / 5) ** 0.5)</code></pre>`,
    ['Uji Welch membandingkan dua rata-rata tanpa asumsi variansi sama.', 't = selisih rata-rata dibagi akar dari jumlah s²/n tiap kelompok.', 'Asumsi: sampel independen dan data tidak terlalu menyimpang dari normal.'],
    '<p>Tulis <code>t_welch(a, b)</code> yang mengembalikan statistik t Welch dibulatkan 4 desimal.</p>',
    'import statistics\n\ndef t_welch(a, b):\n    return 0.0\n\nprint(t_welch([5, 6, 7, 8, 9], [3, 4, 5, 6, 7]))\n',
    'import statistics\n\ndef t_welch(a, b):\n    se = (statistics.variance(a) / len(a) + statistics.variance(b) / len(b)) ** 0.5\n    return round((statistics.mean(a) - statistics.mean(b)) / se, 4)\n\nprint(t_welch([5, 6, 7, 8, 9], [3, 4, 5, 6, 7]))\n',
    'assert t_welch([5, 6, 7, 8, 9], [3, 4, 5, 6, 7]) == 2.0\nassert t_welch([10, 12, 14], [10, 12, 14]) == 0.0\nassert t_welch([3, 4, 5, 6, 7], [5, 6, 7, 8, 9]) == -2.0'),

  'k6-m4-b9': ART(
    'Kamu bisa memakai uji t berpasangan untuk data sebelum-sesudah pada subjek yang sama.',
    `<h3>Uji t berpasangan</h3>
<p>Bila tiap subjek diukur dua kali (sebelum dan sesudah pelatihan), kedua ukuran tidak independen. Hitung selisih per subjek, lalu lakukan uji t satu sampel pada selisih dengan μ0 = 0: <code>t = d̄ / (s_d / √n)</code>. Memasangkan menghilangkan variasi antar-subjek sehingga uji lebih sensitif dibanding uji dua sampel independen.</p>
<pre class="run"><code>import statistics as s
sebelum, sesudah = [10, 12, 9, 11, 13], [12, 14, 10, 13, 14]
d = [y - x for x, y in zip(sebelum, sesudah)]
print(d, s.mean(d) / (s.stdev(d) / len(d) ** 0.5))</code></pre>`,
    ['Data berpasangan dianalisis lewat selisih per subjek.', 't = rata-rata selisih / (s selisih / √n).', 'Memasangkan menaikkan sensitivitas karena variasi antar-subjek hilang.'],
    '<p>Tulis <code>t_berpasangan(sebelum, sesudah)</code> yang mengembalikan statistik t atas selisih <code>sesudah - sebelum</code>, dibulatkan 4 desimal.</p>',
    'import statistics\n\ndef t_berpasangan(sebelum, sesudah):\n    return 0.0\n\nprint(t_berpasangan([10, 12, 9, 11, 13], [12, 14, 10, 13, 14]))\n',
    'import statistics\n\ndef t_berpasangan(sebelum, sesudah):\n    d = [y - x for x, y in zip(sebelum, sesudah)]\n    return round(statistics.mean(d) / (statistics.stdev(d) / len(d) ** 0.5), 4)\n\nprint(t_berpasangan([10, 12, 9, 11, 13], [12, 14, 10, 13, 14]))\n',
    'assert t_berpasangan([10, 12, 9, 11, 13], [12, 14, 10, 13, 14]) == 6.532\nassert t_berpasangan([12, 14, 10, 13, 14], [10, 12, 9, 11, 13]) == -6.532'),

  'k6-m4-b10': A({
    judul: 'Regresi Linear dan Uji Signifikansi Koefisien',
    tujuan: 'Kamu bisa menaksir koefisien regresi linear, menghitung standard error dan statistik t koefisien, serta menafsirkan R².',
    isi: `<h3>Regresi sebagai inferensi</h3>
<p>Regresi linear <code>y = β₀ + β₁x + ε</code> tidak hanya untuk prediksi; ia juga menjawab "apakah x benar-benar berhubungan dengan y, atau kebetulan?". Hipotesisnya H0: β₁ = 0.</p>
<ul><li>Taksiran kemiringan: <code>b₁ = Σ(x - x̄)(y - ȳ) / Σ(x - x̄)²</code>.</li>
<li>Galat baku: <code>SE(b₁) = √(s² / Σ(x - x̄)²)</code>, dengan <code>s² = Σ residual² / (n - 2)</code>.</li>
<li>Statistik <code>t = b₁ / SE(b₁)</code> dengan derajat bebas n - 2; p-value dari distribusi t.</li>
<li><b>R²</b>: proporsi variasi y yang dijelaskan x.</li></ul>
<p>Di Python: <code>scipy.stats.linregress</code> (satu variabel) atau <code>statsmodels.OLS</code> (banyak variabel, tabel ringkasan lengkap).</p>
<pre class="run"><code>import numpy as np
from scipy import stats
iklan = np.array([1, 2, 3, 4, 5, 6, 7, 8])
omzet = np.array([22, 25, 31, 33, 37, 42, 44, 50])
r = stats.linregress(iklan, omzet)
print(f"omzet = {r.intercept:.2f} + {r.slope:.2f} × iklan")
print(f"SE kemiringan {r.stderr:.3f}, t = {r.slope / r.stderr:.2f}, p = {r.pvalue:.2e}, R² = {r.rvalue ** 2:.3f}")</code></pre>`,
    ringkasan: ['Regresi menguji apakah koefisien berbeda dari nol (H0: β₁ = 0).', 't = koefisien / standard error, dengan derajat bebas n - 2.', 'R² mengukur proporsi variasi yang dijelaskan model.'],
    tugas: '<p>Tulis fungsi <code>t_kemiringan(x, y)</code> tanpa SciPy yang menghitung statistik t untuk kemiringan regresi linear sederhana, dibulatkan 3 desimal.</p>',
    starter: 'def t_kemiringan(x, y):\n    return 0.0\n',
    solution: 'def t_kemiringan(x, y):\n    n = len(x)\n    mx, my = sum(x) / n, sum(y) / n\n    sxx = sum((a - mx) ** 2 for a in x)\n    b1 = sum((a - mx) * (b - my) for a, b in zip(x, y)) / sxx\n    b0 = my - b1 * mx\n    s2 = sum((b - (b0 + b1 * a)) ** 2 for a, b in zip(x, y)) / (n - 2)\n    return round(b1 / (s2 / sxx) ** 0.5, 3)\n',
    test: 'from scipy import stats\nx = [1, 2, 3, 4, 5, 6, 7, 8]\ny = [22, 25, 31, 33, 37, 42, 44, 50]\nr = stats.linregress(x, y)\nassert t_kemiringan(x, y) == round(r.slope / r.stderr, 3)',
  }),

  'k6-m4-b11': ART(
    'Kamu bisa menghitung statistik chi-square untuk membandingkan frekuensi teramati dan harapan.',
    `<h3>Uji chi-square</h3>
<p>Untuk data kategori, uji chi-square membandingkan frekuensi teramati (O) dengan frekuensi yang diharapkan di bawah H0 (E): <code>χ² = Σ (O - E)² / E</code>. Nilai besar berarti pola data jauh dari harapan. Dua penggunaan umum: <b>goodness of fit</b> (apakah sebaran sesuai proporsi tertentu) dan <b>independensi</b> (apakah dua variabel kategori berkaitan, memakai tabel kontingensi).</p>
<p>Syarat umum: tiap E minimal sekitar 5. Di scipy: <code>chisquare</code> dan <code>chi2_contingency</code>.</p>
<pre class="run"><code>obs, exp = [20, 30, 50], [25, 25, 50]
print(sum((o - e) ** 2 / e for o, e in zip(obs, exp)))</code></pre>`,
    ['χ² = Σ (O - E)² / E.', 'Dipakai untuk kecocokan sebaran dan independensi dua variabel kategori.', 'Tiap frekuensi harapan sebaiknya minimal sekitar 5.'],
    '<p>Tulis <code>chi2_stat(obs, exp)</code> yang mengembalikan statistik chi-square dibulatkan 4 desimal.</p>',
    'def chi2_stat(obs, exp):\n    return 0.0\n\nprint(chi2_stat([20, 30, 50], [25, 25, 50]))\n',
    'def chi2_stat(obs, exp):\n    return round(sum((o - e) ** 2 / e for o, e in zip(obs, exp)), 4)\n\nprint(chi2_stat([20, 30, 50], [25, 25, 50]))\n',
    'assert chi2_stat([20, 30, 50], [25, 25, 50]) == 2.0\nassert chi2_stat([18, 22, 20, 40], [25, 25, 25, 25]) == 12.32'),

  'k6-m4-b12': ART(
    'Kamu bisa menghitung statistik F pada ANOVA satu arah untuk membandingkan lebih dari dua kelompok.',
    `<h3>ANOVA satu arah</h3>
<p>Membandingkan tiga kelompok atau lebih dengan banyak uji t menaikkan peluang positif palsu. ANOVA menguji sekaligus H0: semua rata-rata kelompok sama. Idenya membandingkan variasi <b>antar</b> kelompok dengan variasi <b>dalam</b> kelompok:</p>
<p><code>F = (SSB / (k - 1)) / (SSW / (N - k))</code>, dengan SSB jumlah kuadrat antar kelompok dan SSW jumlah kuadrat dalam kelompok.</p>
<p>F besar berarti perbedaan antar kelompok jauh melebihi derau dalam kelompok. Bila signifikan, lanjutkan dengan uji post-hoc (misalnya Tukey) untuk tahu kelompok mana yang berbeda.</p>
<pre class="run"><code>grup = [[1, 2, 3], [2, 3, 4], [5, 6, 7]]
semua = [x for g in grup for x in g]
print(len(semua), sum(semua) / len(semua))</code></pre>`,
    ['ANOVA menguji kesamaan rata-rata beberapa kelompok sekaligus.', 'F = (SSB/(k-1)) / (SSW/(N-k)), variasi antar kelompok dibanding dalam kelompok.', 'Bila signifikan, lanjutkan dengan uji post-hoc.'],
    '<p>Tulis <code>f_anova(grup)</code> yang menerima list of list dan mengembalikan statistik F dibulatkan 4 desimal.</p>',
    'def f_anova(grup):\n    return 0.0\n\nprint(f_anova([[1, 2, 3], [2, 3, 4], [5, 6, 7]]))\n',
    'def f_anova(grup):\n    semua = [x for g in grup for x in g]\n    n, k = len(semua), len(grup)\n    rata = sum(semua) / n\n    ssb = sum(len(g) * (sum(g) / len(g) - rata) ** 2 for g in grup)\n    ssw = sum((x - sum(g) / len(g)) ** 2 for g in grup for x in g)\n    return round((ssb / (k - 1)) / (ssw / (n - k)), 4)\n\nprint(f_anova([[1, 2, 3], [2, 3, 4], [5, 6, 7]]))\n',
    'assert f_anova([[1, 2, 3], [2, 3, 4], [5, 6, 7]]) == 13.0\nassert f_anova([[1, 2, 3], [1, 2, 3]]) == 0.0'),

  'k6-m4-b13': ART(
    'Kamu bisa memakai bootstrap untuk membuat interval kepercayaan tanpa asumsi distribusi.',
    `<h3>Bootstrap</h3>
<p>Bootstrap menaksir ketidakpastian dengan <b>pengambilan ulang dengan pengembalian</b> dari sampel yang kita punya. Ulangi ribuan kali, hitung statistik (misalnya rata-rata) tiap kali, lalu ambil persentil ke-2.5 dan ke-97.5 dari hasilnya sebagai interval 95%. Cocok untuk statistik yang rumus SE-nya rumit, seperti median atau rasio.</p>
<p>Keterbatasannya: bootstrap tidak memperbaiki sampel yang bias atau terlalu kecil.</p>
<pre class="run"><code>import random, statistics
d = [2, 4, 4, 4, 5, 5, 7, 9]
rng = random.Random(0)
rata = sorted(statistics.mean(rng.choices(d, k=len(d))) for _ in range(1000))
print(rata[25], rata[974])</code></pre>`,
    ['Bootstrap mengambil sampel ulang dengan pengembalian dari data yang ada.', 'Interval 95% diambil dari persentil 2.5 dan 97.5 statistik hasil ulangan.', 'Bootstrap tidak menyelamatkan sampel yang bias.'],
    '<p>Tulis <code>bootstrap_ci(data, n_boot, seed)</code> yang mengulang <code>n_boot</code> kali pengambilan ulang (<code>random.Random(seed).choices</code>, ukuran sama dengan data), lalu mengembalikan tuple <code>(persentil 2.5, persentil 97.5)</code> dari rata-rata hasil ulangan setelah diurutkan: elemen dengan indeks <code>int(0.025 * n_boot)</code> dan <code>int(0.975 * n_boot)</code>.</p>',
    'import random, statistics\n\ndef bootstrap_ci(data, n_boot, seed):\n    return (0.0, 0.0)\n\nprint(bootstrap_ci([2, 4, 4, 4, 5, 5, 7, 9], 1000, 0))\n',
    'import random, statistics\n\ndef bootstrap_ci(data, n_boot, seed):\n    rng = random.Random(seed)\n    rata = sorted(statistics.mean(rng.choices(data, k=len(data))) for _ in range(n_boot))\n    return (rata[int(0.025 * n_boot)], rata[int(0.975 * n_boot)])\n\nprint(bootstrap_ci([2, 4, 4, 4, 5, 5, 7, 9], 1000, 0))\n',
    'import statistics\nd = [2, 4, 4, 4, 5, 5, 7, 9]\nlo, hi = bootstrap_ci(d, 1000, 0)\nassert lo < statistics.mean(d) < hi\nassert min(d) < lo and hi < max(d)\nassert hi - lo < 4\nassert bootstrap_ci(d, 1000, 0) == (lo, hi)'),

  'k6-m4-b14': UJI('Statistik Inferensial', [
    ['Parameter berbeda dari statistik karena parameter...', ['Dihitung dari sampel', 'Menggambarkan populasi', 'Selalu bernilai nol', 'Berubah tiap sampel'], 1, 'Parameter menggambarkan populasi, sedangkan statistik dihitung dari sampel.'],
    ['Standard error rata-rata menurun bila...', ['Ukuran sampel bertambah', 'Nilai α dinaikkan', 'Median digunakan', 'Data diurutkan'], 0, 'SE = s / √n, jadi n yang lebih besar memberi SE lebih kecil.'],
    ['Tafsiran benar interval kepercayaan 95% adalah...', ['Peluang μ di dalam interval ini 95%', '95% data berada dalam interval', 'Prosedur ini menangkap μ pada sekitar 95% pengulangan', 'μ pasti dalam interval'], 2, 'Keyakinan 95% melekat pada prosedur yang diulang, bukan pada satu interval.'],
    ['P-value 0.03 dengan α = 0.05 berarti...', ['Gagal menolak H0', 'Tolak H0', 'H0 benar dengan peluang 97%', 'Efek pasti besar'], 1, 'p ≤ α sehingga H0 ditolak. P-value bukan peluang H0 benar dan tidak menunjukkan besar efek.'],
    ['Menolak H0 yang sebenarnya benar disebut...', ['Error tipe I', 'Error tipe II', 'Power', 'Bias sampel'], 0, 'Positif palsu: menyimpulkan ada efek padahal tidak ada. Peluangnya adalah α.'],
    ['Cara menaikkan power tanpa menaikkan α adalah...', ['Memperkecil sampel', 'Memperbesar ukuran sampel', 'Mengganti H0', 'Mengubah α setelah melihat data'], 1, 'Sampel lebih besar menurunkan SE sehingga efek sama lebih mudah terdeteksi.'],
    ['Data sebelum-sesudah dari subjek yang sama dianalisis dengan...', ['Uji t berpasangan', 'Uji t independen', 'Chi-square', 'ANOVA satu arah'], 0, 'Pengukuran berpasangan tidak independen, jadi analisis dilakukan pada selisih per subjek.'],
    ['Membandingkan empat kelompok sekaligus paling tepat dengan...', ['Empat uji t terpisah', 'ANOVA satu arah', 'Uji proporsi', 'Rata-rata saja'], 1, 'ANOVA menguji semua kelompok sekaligus dan menghindari inflasi peluang positif palsu.'],
    ['Bootstrap bekerja dengan cara...', ['Menambah data sintetis dari distribusi normal', 'Mengambil ulang dengan pengembalian dari sampel', 'Menghapus pencilan', 'Membagi data menjadi dua'], 1, 'Pengambilan ulang berulang meniru variasi antar-sampel tanpa asumsi distribusi.'],
  ]),
});
