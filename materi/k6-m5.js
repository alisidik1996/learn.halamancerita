// Kelas 6 (Matematika), Modul 5: Studi Kasus A/B Testing dengan Python (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k6-m5-b1': ART(
    'Kamu memahami tujuan A/B testing dan bisa membagi pengguna ke dua kelompok secara acak.',
    `<h3>Apa itu A/B testing</h3>
<p>A/B testing adalah eksperimen terkontrol: sebagian pengguna melihat versi A (kontrol), sebagian lagi versi B (perlakuan), lalu metrik dibandingkan (misalnya tingkat klik). Karena pengguna dibagi <b>secara acak</b>, perbedaan rata-rata kedua kelompok selain versi tampilan hanya karena kebetulan, sehingga selisih metrik dapat dikaitkan ke perubahan itu (hubungan sebab-akibat), bukan sekadar korelasi.</p>
<p>Sebelum eksperimen, tetapkan: hipotesis (H0: tidak ada beda konversi), metrik utama, α, ukuran sampel, dan lama eksperimen.</p>
<pre class="run"><code>import random
ids = list(range(10))
rng = random.Random(1)
rng.shuffle(ids)
print(ids[:5], ids[5:])</code></pre>`,
    ['A/B testing membagi pengguna acak ke kontrol (A) dan perlakuan (B).', 'Pembagian acak membuat selisih metrik dapat dikaitkan ke perubahan.', 'Tetapkan hipotesis, metrik utama, α, dan ukuran sampel sebelum mulai.'],
    '<p>Tulis <code>bagi_acak(ids, seed)</code> yang mengacak <code>ids</code> dengan <code>random.Random(seed).shuffle</code> pada salinan, lalu mengembalikan tuple <code>(kelompok_a, kelompok_b)</code> dengan <code>kelompok_a</code> berisi separuh pertama.</p>',
    'import random\n\ndef bagi_acak(ids, seed):\n    return ([], [])\n\nprint(bagi_acak(list(range(10)), 1))\n',
    'import random\n\ndef bagi_acak(ids, seed):\n    salin = list(ids)\n    random.Random(seed).shuffle(salin)\n    separuh = len(salin) // 2\n    return (salin[:separuh], salin[separuh:])\n\nprint(bagi_acak(list(range(10)), 1))\n',
    'ids = list(range(100))\na, b = bagi_acak(ids, 3)\nassert len(a) == 50 and len(b) == 50\nassert set(a).isdisjoint(b) and set(a) | set(b) == set(ids)\nassert ids == list(range(100))'),

  'k6-m5-b2': ART(
    'Kamu bisa menghitung tingkat konversi tiap kelompok dan lift relatifnya.',
    `<h3>Konversi dan lift</h3>
<p>Metrik umum A/B testing adalah <b>konversi</b> = pengguna yang melakukan aksi / jumlah pengguna di kelompok. <b>Lift relatif</b> = <code>(konversi B - konversi A) / konversi A</code>. Konversi 20% menjadi 23% berarti kenaikan 3 poin persentase, dan lift relatif 15%. Laporkan keduanya, karena lift relatif terlihat besar bila basisnya kecil.</p>
<pre class="run"><code>a_x, a_n, b_x, b_n = 200, 1000, 230, 1000
ra, rb = a_x / a_n, b_x / b_n
print(ra, rb, (rb - ra) / ra)</code></pre>`,
    ['Konversi = jumlah aksi / jumlah pengguna kelompok.', 'Lift relatif = (B - A) / A, berbeda dari selisih poin persentase.', 'Laporkan selisih absolut dan lift relatif bersama-sama.'],
    '<p>Tulis <code>konversi_lift(a_x, a_n, b_x, b_n)</code> yang mengembalikan tuple <code>(konversi_a, konversi_b, lift_relatif)</code> masing-masing dibulatkan 4 desimal.</p>',
    'def konversi_lift(a_x, a_n, b_x, b_n):\n    return (0.0, 0.0, 0.0)\n\nprint(konversi_lift(200, 1000, 230, 1000))\n',
    'def konversi_lift(a_x, a_n, b_x, b_n):\n    ra, rb = a_x / a_n, b_x / b_n\n    return (round(ra, 4), round(rb, 4), round((rb - ra) / ra, 4))\n\nprint(konversi_lift(200, 1000, 230, 1000))\n',
    'assert konversi_lift(200, 1000, 230, 1000) == (0.2, 0.23, 0.15)\nassert konversi_lift(50, 500, 40, 500) == (0.1, 0.08, -0.2)'),

  'k6-m5-b3': ART(
    'Kamu bisa menghitung ukuran sampel per kelompok sebelum eksperimen dimulai.',
    `<h3>Menentukan ukuran sampel</h3>
<p>Eksperimen dengan sampel terlalu kecil gagal mendeteksi efek nyata (power rendah). Ukuran sampel per kelompok untuk membandingkan dua proporsi kira-kira:</p>
<p><code>n = (z_α/2 + z_β)² · (p1(1-p1) + p2(1-p2)) / (p2 - p1)²</code></p>
<p>Untuk α = 0.05 dua arah dan power 80%, <code>z_α/2 = 1.96</code> dan <code>z_β = 0.84</code>. Efek minimum yang ingin dideteksi (MDE) sangat menentukan: efek separuhnya membutuhkan sampel sekitar empat kali lebih banyak.</p>
<pre class="run"><code>import math
p1, p2 = 0.10, 0.12
print(math.ceil((1.96 + 0.84) ** 2 * (p1 * (1 - p1) + p2 * (1 - p2)) / (p2 - p1) ** 2))</code></pre>`,
    ['Ukuran sampel bergantung pada α, power, konversi dasar, dan efek minimum (MDE).', 'Efek yang lebih kecil butuh sampel jauh lebih banyak (kuadrat).', 'Bulatkan ke atas (ceil) agar power tidak kurang dari target.'],
    '<p>Tulis <code>ukuran_sampel(p1, p2)</code> yang mengembalikan ukuran sampel per kelompok (bilangan bulat, dibulatkan ke atas) dengan z = 1.96 dan 0.84.</p>',
    'import math\n\ndef ukuran_sampel(p1, p2):\n    return 0\n\nprint(ukuran_sampel(0.10, 0.12))\n',
    'import math\n\ndef ukuran_sampel(p1, p2):\n    z = 1.96 + 0.84\n    return math.ceil(z ** 2 * (p1 * (1 - p1) + p2 * (1 - p2)) / (p2 - p1) ** 2)\n\nprint(ukuran_sampel(0.10, 0.12))\n',
    'assert ukuran_sampel(0.10, 0.12) == 3834\nassert ukuran_sampel(0.10, 0.11) > 3 * ukuran_sampel(0.10, 0.12)'),

  'k6-m5-b4': ART(
    'Kamu bisa menguji perbedaan dua proporsi dengan statistik z.',
    `<h3>Uji z dua proporsi</h3>
<p>Setelah eksperimen selesai, uji apakah beda konversi A dan B signifikan. Dengan H0: p_A = p_B, gabungkan kedua kelompok untuk memperoleh proporsi gabungan <code>p_pool = (x_A + x_B) / (n_A + n_B)</code>:</p>
<p><code>z = (p_B - p_A) / √(p_pool (1 - p_pool) (1/n_A + 1/n_B))</code></p>
<p>Bila |z| &gt; 1.96, tolak H0 pada α = 0.05 dua arah. Di Python: <code>statsmodels.stats.proportion.proportions_ztest</code>.</p>
<pre class="run"><code>import math
xa, na, xb, nb = 200, 1000, 230, 1000
pp = (xa + xb) / (na + nb)
print((xb / nb - xa / na) / math.sqrt(pp * (1 - pp) * (1 / na + 1 / nb)))</code></pre>`,
    ['Uji dua proporsi memakai proporsi gabungan di bawah H0.', 'z = (p_B - p_A) / SE gabungan.', '|z| > 1.96 berarti signifikan pada α = 0.05 dua arah.'],
    '<p>Tulis <code>z_dua_proporsi(xa, na, xb, nb)</code> yang mengembalikan statistik z dibulatkan 4 desimal.</p>',
    'import math\n\ndef z_dua_proporsi(xa, na, xb, nb):\n    return 0.0\n\nprint(z_dua_proporsi(200, 1000, 230, 1000))\n',
    'import math\n\ndef z_dua_proporsi(xa, na, xb, nb):\n    pp = (xa + xb) / (na + nb)\n    se = math.sqrt(pp * (1 - pp) * (1 / na + 1 / nb))\n    return round((xb / nb - xa / na) / se, 4)\n\nprint(z_dua_proporsi(200, 1000, 230, 1000))\n',
    'assert z_dua_proporsi(200, 1000, 230, 1000) == 1.6329\nassert z_dua_proporsi(230, 1000, 200, 1000) == -1.6329\nassert z_dua_proporsi(100, 500, 100, 500) == 0.0'),

  'k6-m5-b5': ART(
    'Kamu bisa membedakan signifikan secara statistik dan bermakna secara bisnis memakai interval kepercayaan selisih.',
    `<h3>Interval kepercayaan selisih</h3>
<p>P-value hanya menjawab "apakah ada beda?". Keputusan bisnis butuh "seberapa besar bedanya?". Interval kepercayaan selisih proporsi: <code>(p_B - p_A) ± 1.96 · √(p_A(1-p_A)/n_A + p_B(1-p_B)/n_B)</code>.</p>
<p>Bila interval memuat 0, beda belum terbukti. Bila interval seluruhnya di atas 0 tetapi batas bawahnya lebih kecil daripada biaya penerapan, keputusan tetap perlu dipertimbangkan. Sampel sangat besar bisa membuat beda yang remeh pun "signifikan".</p>
<pre class="run"><code>import math
pa, pb, na, nb = 0.20, 0.23, 1000, 1000
se = math.sqrt(pa * (1 - pa) / na + pb * (1 - pb) / nb)
print(pb - pa - 1.96 * se, pb - pa + 1.96 * se)</code></pre>`,
    ['Interval selisih menunjukkan ukuran dan ketidakpastian efek, bukan hanya ada atau tidaknya.', 'Interval yang memuat 0 berarti beda belum terbukti.', 'Signifikan secara statistik belum tentu bermakna secara bisnis.'],
    '<p>Tulis <code>ci_selisih(xa, na, xb, nb)</code> yang mengembalikan tuple <code>(bawah, atas)</code> interval 95% untuk <code>p_B - p_A</code>, dibulatkan 4 desimal.</p>',
    'import math\n\ndef ci_selisih(xa, na, xb, nb):\n    return (0.0, 0.0)\n\nprint(ci_selisih(200, 1000, 230, 1000))\n',
    'import math\n\ndef ci_selisih(xa, na, xb, nb):\n    pa, pb = xa / na, xb / nb\n    se = math.sqrt(pa * (1 - pa) / na + pb * (1 - pb) / nb)\n    d = pb - pa\n    return (round(d - 1.96 * se, 4), round(d + 1.96 * se, 4))\n\nprint(ci_selisih(200, 1000, 230, 1000))\n',
    'assert ci_selisih(200, 1000, 230, 1000) == (-0.006, 0.066)'),

  'k6-m5-b6': ART(
    'Kamu mengenali jebakan umum A/B testing dan bisa mengoreksi pengujian berganda.',
    `<h3>Jebakan yang sering terjadi</h3>
<ul><li><b>Mengintip</b> (peeking): menghentikan eksperimen begitu p &lt; 0.05 menaikkan positif palsu. Tetapkan durasi atau gunakan metode sequential.</li>
<li><b>Banyak metrik atau varian</b>: dari 20 metrik, satu akan "signifikan" karena kebetulan. Koreksi Bonferroni memakai <code>α / m</code> per uji untuk m uji.</li>
<li><b>Sample Ratio Mismatch</b>: pembagian 50/50 yang terealisasi 55/45 menandakan bug penugasan; periksa dengan chi-square sebelum menafsirkan hasil.</li>
<li><b>Efek kebaruan</b> dan siklus mingguan: jalankan minimal satu sampai dua pekan penuh.</li></ul>
<pre class="run"><code>alpha, m = 0.05, 5
print(alpha / m, 1 - (1 - alpha) ** m)</code></pre>
<p>Angka kedua adalah peluang minimal satu positif palsu dari 5 uji tanpa koreksi, sekitar 23%.</p>`,
    ['Jangan menghentikan eksperimen hanya karena p-value sudah kecil di tengah jalan.', 'Banyak uji menaikkan peluang positif palsu; koreksi Bonferroni memakai α / m.', 'Periksa SRM dan jalankan eksperimen cukup lama untuk siklus mingguan.'],
    '<p>Tulis <code>alpha_bonferroni(alpha, m)</code> yang mengembalikan α terkoreksi dibulatkan 4 desimal, dan <code>peluang_positif_palsu(alpha, m)</code> yang mengembalikan peluang minimal satu positif palsu dari m uji independen tanpa koreksi, dibulatkan 4 desimal.</p>',
    'def alpha_bonferroni(alpha, m):\n    return 0.0\n\ndef peluang_positif_palsu(alpha, m):\n    return 0.0\n\nprint(alpha_bonferroni(0.05, 5), peluang_positif_palsu(0.05, 5))\n',
    'def alpha_bonferroni(alpha, m):\n    return round(alpha / m, 4)\n\ndef peluang_positif_palsu(alpha, m):\n    return round(1 - (1 - alpha) ** m, 4)\n\nprint(alpha_bonferroni(0.05, 5), peluang_positif_palsu(0.05, 5))\n',
    'assert alpha_bonferroni(0.05, 5) == 0.01\nassert alpha_bonferroni(0.05, 3) == 0.0167\nassert peluang_positif_palsu(0.05, 5) == 0.2262\nassert peluang_positif_palsu(0.05, 1) == 0.05'),

  'k6-m5-b7': UJI('A/B Testing', [
    ['Pembagian pengguna secara acak pada A/B testing penting karena...', ['Mempercepat eksperimen', 'Membuat selisih metrik dapat dikaitkan ke perubahan, bukan karakteristik pengguna', 'Menjamin hasil signifikan', 'Mengurangi biaya server'], 1, 'Pengacakan menyeimbangkan karakteristik pengguna di kedua kelompok sehingga selisih bisa dikaitkan ke perlakuan.'],
    ['Konversi naik dari 4% ke 5%. Lift relatifnya adalah...', ['1%', '20%', '25%', '5%'], 2, '(5 - 4) / 4 = 25%, sedangkan selisih absolutnya 1 poin persentase.'],
    ['Efek minimum yang ingin dideteksi dibuat separuhnya. Sampel yang dibutuhkan kira-kira...', ['Sama', 'Dua kali', 'Empat kali', 'Separuh'], 2, 'Ukuran sampel sebanding dengan 1 / efek kuadrat, jadi efek separuh butuh sekitar empat kali sampel.'],
    ['Kesimpulan paling tepat bila interval 95% selisih konversi adalah (-0.6%, 6.6%) adalah...', ['B pasti lebih baik', 'Beda belum terbukti karena interval memuat 0', 'A pasti lebih baik', 'Eksperimen salah'], 1, 'Interval memuat 0 sehingga data masih cocok dengan tidak ada beda.'],
    ['Menghentikan eksperimen begitu p-value pertama kali di bawah 0.05 dapat menyebabkan...', ['Power naik', 'Peluang positif palsu naik', 'Sampel acak', 'Lift negatif'], 1, 'Pemeriksaan berulang memberi banyak kesempatan melihat hasil kebetulan, sehingga error tipe I membengkak.'],
    ['Menguji 10 metrik sekaligus pada α = 0.05 dengan Bonferroni memakai α per uji sebesar...', ['0.05', '0.5', '0.005', '0.0005'], 2, 'α / m = 0.05 / 10 = 0.005 per uji.'],
    ['Pembagian terealisasi 55/45 padahal direncanakan 50/50 pada puluhan ribu pengguna menandakan...', ['Hal normal', 'Kemungkinan Sample Ratio Mismatch, periksa bug penugasan', 'Power tinggi', 'A lebih baik'], 1, 'Penyimpangan sebesar itu pada sampel besar tidak mungkin kebetulan dan merusak validitas hasil.'],
  ]),
});
