// Kelas 6 (Matematika), Modul 2: Dasar-Dasar Probabilitas (9 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k6-m2-b1': ART(
    'Kamu memahami ruang sampel dan kejadian, serta bisa menghitung peluang dari hasil yang sama-sama mungkin.',
    `<h3>Ruang sampel dan kejadian</h3>
<p><b>Ruang sampel</b> adalah himpunan semua hasil yang mungkin (dua dadu: 36 pasangan). <b>Kejadian</b> adalah himpunan bagiannya (jumlah mata 7). Bila hasil sama-sama mungkin, <code>P(kejadian) = banyak hasil yang diinginkan / banyak seluruh hasil</code>. Peluang selalu antara 0 dan 1.</p>
<pre class="run"><code>from itertools import product
ruang = list(product(range(1, 7), repeat=2))
tujuh = [h for h in ruang if sum(h) == 7]
print(len(ruang), len(tujuh), len(tujuh) / len(ruang))</code></pre>`,
    ['Ruang sampel adalah semua hasil yang mungkin dan kejadian adalah himpunan bagiannya.', 'P(kejadian) = hasil yang diinginkan dibagi seluruh hasil (bila sama-sama mungkin).', 'Peluang selalu berada antara 0 dan 1.'],
    '<p>Tulis <code>peluang_jumlah(target)</code> yang mengembalikan peluang jumlah mata dua dadu sama dengan <code>target</code> dibulatkan 4 desimal.</p>',
    'def peluang_jumlah(target):\n    return 0.0\n\nprint(peluang_jumlah(7))\n',
    'from itertools import product\n\ndef peluang_jumlah(target):\n    ruang = list(product(range(1, 7), repeat=2))\n    return round(sum(1 for h in ruang if sum(h) == target) / len(ruang), 4)\n\nprint(peluang_jumlah(7))\n',
    'assert peluang_jumlah(7) == 0.1667 and peluang_jumlah(2) == 0.0278 and peluang_jumlah(13) == 0.0'),

  'k6-m2-b2': ART(
    'Kamu bisa memakai aturan penjumlahan dan komplemen untuk menghitung peluang gabungan kejadian.',
    `<h3>Aturan dasar</h3>
<ul><li><b>Komplemen</b>: P(bukan A) = 1 - P(A).</li><li><b>Penjumlahan</b>: P(A atau B) = P(A) + P(B) - P(A dan B). Bila saling lepas, P(A dan B) = 0.</li></ul>
<p>Menghitung komplemen sering lebih mudah: "setidaknya satu" = 1 - "tidak ada".</p>
<pre class="run"><code>pa, pb, pab = 0.5, 0.4, 0.2
print(pa + pb - pab, 1 - pa)</code></pre>`,
    ['Komplemen: P(bukan A) = 1 - P(A).', 'Penjumlahan: P(A atau B) = P(A) + P(B) - P(A dan B).', '"Setidaknya satu" sering dihitung lewat komplemen.'],
    '<p>Tulis <code>peluang_atau(pa, pb, pab)</code> yang mengembalikan P(A atau B) dibulatkan 4 desimal.</p>',
    'def peluang_atau(pa, pb, pab):\n    return 0.0\n\nprint(peluang_atau(0.5, 0.4, 0.2))\n',
    'def peluang_atau(pa, pb, pab):\n    return round(pa + pb - pab, 4)\n\nprint(peluang_atau(0.5, 0.4, 0.2))\n',
    'assert peluang_atau(0.5, 0.4, 0.2) == 0.7 and peluang_atau(0.3, 0.3, 0.0) == 0.6'),

  'k6-m2-b3': ART(
    'Kamu bisa menghitung peluang bersyarat P(A | B) dan menafsirkannya.',
    `<h3>Peluang bersyarat</h3>
<p><code>P(A | B) = P(A dan B) / P(B)</code>: peluang A bila kita tahu B terjadi. Informasi tambahan mengubah peluang. Contoh: peluang hujan hari ini berubah bila kita tahu langit mendung.</p>
<pre class="run"><code>p_mendung, p_hujan_dan_mendung = 0.3, 0.2
print(round(p_hujan_dan_mendung / p_mendung, 3))</code></pre>`,
    ['P(A | B) = P(A dan B) dibagi P(B).', 'Informasi tambahan mengubah peluang.', 'P(A | B) umumnya tidak sama dengan P(B | A).'],
    '<p>Tulis <code>bersyarat(pab, pb)</code> yang mengembalikan <code>P(A | B)</code> dibulatkan 4 desimal.</p>',
    'def bersyarat(pab, pb):\n    return 0.0\n\nprint(bersyarat(0.2, 0.3))\n',
    'def bersyarat(pab, pb):\n    return round(pab / pb, 4)\n\nprint(bersyarat(0.2, 0.3))\n',
    'assert bersyarat(0.2, 0.3) == 0.6667 and bersyarat(0.1, 0.5) == 0.2'),

  'k6-m2-b4': ART(
    'Kamu bisa menguji independensi dua kejadian dan memakai aturan perkalian.',
    `<h3>Independensi</h3>
<p>A dan B <b>independen</b> bila mengetahui satu tidak mengubah peluang yang lain: <code>P(A | B) = P(A)</code>, atau <code>P(A dan B) = P(A) x P(B)</code>. Lemparan koin berturut-turut independen. Hati-hati: "saling lepas" (tidak bisa terjadi bersamaan) berbeda dari "independen".</p>
<pre class="run"><code>print(0.5 * 0.5, 0.5 * 0.5 == 0.25)</code></pre>`,
    ['Independen berarti P(A dan B) = P(A) x P(B).', 'Mengetahui satu kejadian tidak mengubah peluang yang lain.', 'Saling lepas tidak sama dengan independen.'],
    '<p>Tulis <code>independen(pa, pb, pab, toleransi=1e-9)</code> yang bernilai <code>True</code> bila <code>|pab - pa x pb| &lt;= toleransi</code>.</p>',
    'def independen(pa, pb, pab, toleransi=1e-9):\n    return False\n\nprint(independen(0.5, 0.5, 0.25))\n',
    'def independen(pa, pb, pab, toleransi=1e-9):\n    return abs(pab - pa * pb) <= toleransi\n\nprint(independen(0.5, 0.5, 0.25))\n',
    'assert independen(0.5, 0.5, 0.25) is True\nassert independen(0.5, 0.4, 0.3) is False\nassert independen(0.3, 0.2, 0.06) is True'),

  'k6-m2-b5': ART(
    'Kamu bisa memakai teorema Bayes untuk memperbarui keyakinan, misalnya pada tes medis.',
    `<h3>Teorema Bayes</h3>
<p><code>P(A | B) = P(B | A) x P(A) / P(B)</code>. Contoh tes penyakit: prevalensi 1 persen, sensitivitas (P(positif | sakit)) 99 persen, spesifisitas (P(negatif | sehat)) 95 persen. Berapa peluang benar-benar sakit bila tes positif? Banyak orang mengira 99 persen, padahal hanya sekitar 17 persen, karena sehat jauh lebih banyak sehingga positif palsu mendominasi.</p>
<pre class="run"><code>prev, sens, spes = 0.01, 0.99, 0.95
p_positif = sens * prev + (1 - spes) * (1 - prev)
print(round(sens * prev / p_positif, 3))</code></pre>`,
    ['Bayes memperbarui peluang berdasarkan bukti baru.', 'Prevalensi yang rendah membuat positif palsu mendominasi.', 'Hasil tes positif belum berarti hampir pasti sakit.'],
    '<p>Tulis <code>peluang_sakit(prevalensi, sensitivitas, spesifisitas)</code> yang mengembalikan P(sakit | tes positif) dibulatkan 4 desimal.</p>',
    'def peluang_sakit(prevalensi, sensitivitas, spesifisitas):\n    return 0.0\n\nprint(peluang_sakit(0.01, 0.99, 0.95))\n',
    'def peluang_sakit(prevalensi, sensitivitas, spesifisitas):\n    positif = sensitivitas * prevalensi + (1 - spesifisitas) * (1 - prevalensi)\n    return round(sensitivitas * prevalensi / positif, 4)\n\nprint(peluang_sakit(0.01, 0.99, 0.95))\n',
    'assert peluang_sakit(0.01, 0.99, 0.95) == 0.1667\nassert peluang_sakit(0.5, 0.9, 0.9) == 0.9\nassert peluang_sakit(0.1, 0.9, 0.9) == 0.5'),

  'k6-m2-b6': ART(
    'Kamu bisa menghitung permutasi dan kombinasi untuk menghitung banyaknya kemungkinan.',
    `<h3>Menghitung kemungkinan</h3>
<ul><li><b>Permutasi</b> (urutan penting): P(n, k) = n! / (n - k)!</li><li><b>Kombinasi</b> (urutan tidak penting): C(n, k) = n! / (k! (n - k)!)</li></ul>
<p>Memilih 3 dari 10 orang untuk pengurus berjabatan berbeda adalah permutasi (720); memilih panitia tanpa jabatan adalah kombinasi (120).</p>
<pre class="run"><code>import math
print(math.perm(10, 3), math.comb(10, 3), math.factorial(5))</code></pre>`,
    ['Permutasi memperhitungkan urutan, kombinasi tidak.', 'P(n, k) = n!/(n-k)! dan C(n, k) = n!/(k!(n-k)!).', 'math.perm dan math.comb menghitungnya langsung.'],
    '<p>Tulis <code>peluang_jackpot(n, k)</code> yang mengembalikan peluang menebak tepat satu kombinasi dari <code>C(n, k)</code> kemungkinan, yaitu <code>1 / C(n, k)</code>, dibulatkan 8 desimal.</p>',
    'import math\n\ndef peluang_jackpot(n, k):\n    return 0.0\n\nprint(peluang_jackpot(10, 3))\n',
    'import math\n\ndef peluang_jackpot(n, k):\n    return round(1 / math.comb(n, k), 8)\n\nprint(peluang_jackpot(10, 3))\n',
    'assert peluang_jackpot(10, 3) == 0.00833333\nassert peluang_jackpot(49, 6) == 7e-08\nassert peluang_jackpot(5, 5) == 1.0'),

  'k6-m2-b7': ART(
    'Kamu bisa menghitung nilai harapan dan varians variabel acak diskret.',
    `<h3>Variabel acak</h3>
<p>Variabel acak memberi angka pada hasil acak. <b>Nilai harapan</b> E[X] = Σ x P(x) adalah rata-rata jangka panjang. <b>Varians</b> Var(X) = E[X²] - E[X]². Contoh: undian dengan hadiah 1 juta peluang 0,001 dan 0 selain itu bernilai harapan Rp 1.000 per tiket.</p>
<pre class="run"><code>nilai = [0, 1_000_000]
peluang = [0.999, 0.001]
e = sum(x * p for x, p in zip(nilai, peluang))
print(e)</code></pre>`,
    ['Nilai harapan E[X] = Σ x P(x) adalah rata-rata jangka panjang.', 'Varians = E[X²] - E[X]².', 'Nilai harapan membantu menilai kelayakan keputusan berisiko.'],
    '<p>Tulis <code>harapan_varians(nilai, peluang)</code> yang mengembalikan <code>(E, Var)</code> dibulatkan 4 desimal.</p>',
    'def harapan_varians(nilai, peluang):\n    return 0.0, 0.0\n\nprint(harapan_varians([1], [1.0]))\n',
    'def harapan_varians(nilai, peluang):\n    e = sum(x * p for x, p in zip(nilai, peluang))\n    e2 = sum(x * x * p for x, p in zip(nilai, peluang))\n    return round(e, 4), round(e2 - e * e, 4)\n\nprint(harapan_varians([1], [1.0]))\n',
    'assert harapan_varians([1, 2, 3, 4, 5, 6], [1 / 6] * 6) == (3.5, 2.9167)\nassert harapan_varians([0, 10], [0.5, 0.5]) == (5.0, 25.0)'),

  'k6-m2-b8': ART(
    'Kamu memahami hukum bilangan besar dan bisa memakai simulasi untuk memperkirakan peluang.',
    `<h3>Hukum bilangan besar dan simulasi</h3>
<p>Makin banyak percobaan, frekuensi relatif suatu kejadian makin mendekati peluang teoritisnya. Ini dasar <b>simulasi Monte Carlo</b>: menaksir peluang rumit dengan mengulang percobaan acak berkali-kali.</p>
<pre class="run"><code>import random
rng = random.Random(1)
n = 20000
hasil = sum(rng.randint(1, 6) + rng.randint(1, 6) == 7 for _ in range(n)) / n
print(round(hasil, 3), "teori:", round(6 / 36, 3))</code></pre>`,
    ['Frekuensi relatif mendekati peluang teori saat percobaan banyak.', 'Simulasi Monte Carlo menaksir peluang rumit dengan percobaan berulang.', 'Kunci seed agar hasil bisa diulang.'],
    '<p>Tulis <code>simulasi_tujuh(n, seed)</code> yang memakai <code>random.Random(seed)</code>, melempar dua dadu <code>n</code> kali dengan <code>randint(1, 6)</code>, dan mengembalikan proporsi lemparan berjumlah 7.</p>',
    'import random\n\ndef simulasi_tujuh(n, seed):\n    return 0.0\n\nprint(simulasi_tujuh(100, 0))\n',
    'import random\n\ndef simulasi_tujuh(n, seed):\n    rng = random.Random(seed)\n    return sum(rng.randint(1, 6) + rng.randint(1, 6) == 7 for _ in range(n)) / n\n\nprint(simulasi_tujuh(100, 0))\n',
    'a = simulasi_tujuh(30000, 5)\nassert abs(a - 1 / 6) < 0.01 and a == simulasi_tujuh(30000, 5)'),

  'k6-m2-b9': ART(
    'Kamu bisa menghitung peluang "setidaknya satu" lewat komplemen dan memakainya pada kasus nyata.',
    `<h3>Peluang setidaknya satu</h3>
<p>Peluang minimal satu kejadian dari n percobaan independen berpeluang p adalah <code>1 - (1 - p)^n</code>. Contoh: bila tiap pelanggan membeli dengan peluang 5 persen, peluang minimal satu pembelian dari 20 pengunjung adalah 64 persen. Berguna untuk risiko (minimal satu server mati) dan A/B testing.</p>
<pre class="run"><code>p, n = 0.05, 20
print(round(1 - (1 - p) ** n, 4))</code></pre>`,
    ['Peluang minimal satu dari n percobaan independen = 1 - (1 - p)^n.', 'Komplemen mengubah masalah "setidaknya satu" menjadi "tidak ada".', 'Dipakai untuk risiko dan eksperimen.'],
    '<p>Tulis <code>minimal_satu(p, n)</code> yang mengembalikan <code>1 - (1 - p) ** n</code> dibulatkan 4 desimal.</p>',
    'def minimal_satu(p, n):\n    return 0.0\n\nprint(minimal_satu(0.05, 20))\n',
    'def minimal_satu(p, n):\n    return round(1 - (1 - p) ** n, 4)\n\nprint(minimal_satu(0.05, 20))\n',
    'assert minimal_satu(0.05, 20) == 0.6415 and minimal_satu(0.5, 3) == 0.875 and minimal_satu(0.1, 0) == 0.0'),

  'k6-m2-b10': UJI('Dasar-Dasar Probabilitas', [
    ['Peluang jumlah mata dua dadu sama dengan 7 adalah...', ['1/36', '1/6', '1/12', '1/2'], 1, 'Ada 6 pasangan dari 36 hasil yang berjumlah 7.'],
    ['P(A atau B) sama dengan...', ['P(A) + P(B)', 'P(A) + P(B) - P(A dan B)', 'P(A) x P(B)', 'P(A) - P(B)'], 1, 'Irisan dihitung dua kali sehingga harus dikurangkan.'],
    ['P(A | B) dihitung dengan...', ['P(A dan B) / P(B)', 'P(A) x P(B)', 'P(A) + P(B)', 'P(B) / P(A)'], 0, 'Peluang A diberi syarat B terjadi.'],
    ['Dua kejadian independen bila...', ['P(A dan B) = P(A) x P(B)', 'Tidak bisa terjadi bersamaan', 'P(A) = 0', 'P(A) + P(B) = 1'], 0, 'Mengetahui satu kejadian tidak mengubah peluang yang lain.'],
    ['Pada tes dengan prevalensi 1 persen, positif palsu banyak karena...', ['Tes buruk selalu', 'Jumlah orang sehat jauh lebih banyak sehingga persentase kecil pun menghasilkan banyak', 'Sensitivitas rendah', 'Tidak ada alasan'], 1, 'Dasar prevalensi yang rendah mendominasi hasil positif.'],
    ['C(5, 2) sama dengan...', ['5', '10', '20', '25'], 1, 'Rumusnya 5! dibagi (2! kali 3!), hasilnya 10.'],
    ['Nilai harapan sebuah variabel acak adalah...', ['Nilai tersering', 'Rata-rata jangka panjang', 'Nilai terbesar', 'Selalu bilangan bulat'], 1, 'Nilai harapan E[X] adalah jumlah x kali P(x).'],
    ['Hukum bilangan besar menyatakan...', ['Peluang berubah saat percobaan banyak', 'Frekuensi relatif mendekati peluang teori saat percobaan banyak', 'Hasil acak selalu seimbang di 10 percobaan', 'Simulasi tidak berguna'], 1, 'Dasar penaksiran lewat simulasi.'],
    ['Peluang minimal satu keberhasilan dari 3 percobaan independen berpeluang 0.5 adalah...', ['0.125', '0.5', '0.875', '1.5'], 2, 'Komplemennya: 1 dikurangi 0.5 pangkat 3 sama dengan 0.875.'],
    ['Kejadian "saling lepas" berarti...', ['Independen', 'Tidak dapat terjadi bersamaan', 'Selalu terjadi bersamaan', 'Peluang 1'], 1, 'Irisan kosong, P(A dan B) = 0.'],
  ]),
});
