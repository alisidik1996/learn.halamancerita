// Kelas 7 (Penerapan Data Science), Modul 6: Studi Kasus Credit Scoring Analytics (8 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k7-m6-b1': ART(
    'Kamu memahami masalah credit scoring dan bisa menghitung rasio utang terhadap pendapatan (DTI).',
    `<h3>Credit scoring</h3>
<p>Bank dan fintech harus memutuskan apakah suatu pinjaman layak diberikan. <b>Credit scoring</b> memperkirakan peluang gagal bayar (<b>PD</b>, probability of default) dari data peminjam. Keputusan salah punya dua wajah: menyetujui peminjam buruk menimbulkan kerugian kredit, menolak peminjam baik berarti kehilangan pendapatan bunga.</p>
<p>Salah satu ukuran dasar adalah <b>DTI</b> (debt-to-income) = cicilan bulanan / pendapatan bulanan. Makin tinggi DTI, makin sedikit ruang bernapas peminjam.</p>
<pre class="run"><code>print(3 / 10)</code></pre>`,
    ['Credit scoring memperkirakan peluang gagal bayar (PD).', 'Menyetujui peminjam buruk dan menolak peminjam baik sama-sama merugikan.', 'DTI = cicilan / pendapatan, indikator kemampuan membayar.'],
    '<p>Tulis <code>dti(cicilan, pendapatan)</code> yang mengembalikan tuple <code>(rasio dibulatkan 2 desimal, kategori)</code>. Kategori: <code>"Rendah"</code> bila rasio &lt; 0.3, <code>"Sedang"</code> bila &lt; 0.4, selain itu <code>"Tinggi"</code>.</p>',
    'def dti(cicilan, pendapatan):\n    return (0.0, "")\n\nprint(dti(3, 10))\n',
    'def dti(cicilan, pendapatan):\n    r = cicilan / pendapatan\n    if r < 0.3:\n        kat = "Rendah"\n    elif r < 0.4:\n        kat = "Sedang"\n    else:\n        kat = "Tinggi"\n    return (round(r, 2), kat)\n\nprint(dti(3, 10))\n',
    'assert dti(2, 10) == (0.2, "Rendah")\nassert dti(3, 10) == (0.3, "Sedang")\nassert dti(5, 10) == (0.5, "Tinggi")'),

  'k7-m6-b2': ART(
    'Kamu bisa mendefinisikan target default dan mengenali ketidakseimbangan kelas.',
    `<h3>Target dan ketidakseimbangan</h3>
<p>Target biasanya biner: 1 bila peminjam gagal bayar dalam jangka tertentu (misalnya menunggak lebih dari 90 hari dalam 12 bulan), 0 bila tidak. Definisi ini harus jelas dan konsisten, karena mengubahnya mengubah masalahnya.</p>
<p>Gagal bayar umumnya jarang (misalnya 2 sampai 10%). Model yang selalu menjawab "tidak gagal" mendapat akurasi tinggi tetapi tidak berguna. Karena itu gunakan metrik seperti AUC, precision, dan recall; pertimbangkan pembobotan kelas (<code>class_weight="balanced"</code>) atau pengambilan sampel ulang, dan pisahkan data dengan <b>stratifikasi</b> agar proporsi kelas terjaga.</p>
<pre class="run"><code>y = [0] * 90 + [1] * 10
print(sum(y) / len(y))</code></pre>`,
    ['Definisi target default harus jelas: jangka waktu dan batas tunggakan.', 'Akurasi menyesatkan pada kelas yang tidak seimbang.', 'Gunakan AUC, pembobotan kelas, dan pembagian data berstratifikasi.'],
    '<p>Tulis <code>ringkas_target(y)</code> yang mengembalikan tuple <code>(persen_default, rasio_ketidakseimbangan)</code>. Persen default dibulatkan 1 desimal; rasio adalah jumlah kelas 0 dibagi jumlah kelas 1, dibulatkan 1 desimal.</p>',
    'def ringkas_target(y):\n    return (0.0, 0.0)\n\nprint(ringkas_target([0] * 90 + [1] * 10))\n',
    'def ringkas_target(y):\n    n1 = sum(y)\n    n0 = len(y) - n1\n    return (round(100 * n1 / len(y), 1), round(n0 / n1, 1))\n\nprint(ringkas_target([0] * 90 + [1] * 10))\n',
    'assert ringkas_target([0] * 90 + [1] * 10) == (10.0, 9.0)\nassert ringkas_target([0] * 95 + [1] * 5) == (5.0, 19.0)\nassert ringkas_target([0, 1]) == (50.0, 1.0)'),

  'k7-m6-b3': ART(
    'Kamu bisa menghitung Weight of Evidence (WoE) dan Information Value (IV) untuk menilai kekuatan sebuah fitur.',
    `<h3>WoE dan IV</h3>
<p>Pada scorecard klasik, fitur numerik dibagi ke bin (misalnya rentang usia). Untuk tiap bin:</p>
<p><code>WoE = ln( (% peminjam baik di bin) / (% peminjam buruk di bin) )</code>. WoE positif berarti bin itu lebih banyak berisi peminjam baik. <b>IV</b> menjumlahkan kekuatan pemisah seluruh bin: <code>IV = Σ (%baik - %buruk) × WoE</code>.</p>
<p>Pedoman kasar: IV &lt; 0.02 hampir tidak berguna, 0.02 sampai 0.1 lemah, 0.1 sampai 0.3 sedang, 0.3 sampai 0.5 kuat, di atas 0.5 sangat kuat (waspadai kebocoran data).</p>
<pre class="run"><code>import math
print(math.log((80 / 120) / (20 / 80)))</code></pre>`,
    ['WoE membandingkan persentase peminjam baik dan buruk di tiap bin.', 'IV menjumlahkan daya pisah semua bin dan dipakai menyaring fitur.', 'IV yang terlalu tinggi patut dicurigai sebagai kebocoran data.'],
    '<p>Tulis <code>woe_iv(bins)</code> dengan <code>bins</code> berupa list tuple <code>(baik, buruk)</code> per bin. Kembalikan tuple <code>(list_woe, iv)</code> dengan tiap WoE dan IV dibulatkan 4 desimal.</p>',
    'import math\n\ndef woe_iv(bins):\n    return ([], 0.0)\n\nprint(woe_iv([(80, 20), (40, 60)]))\n',
    'import math\n\ndef woe_iv(bins):\n    G = sum(b[0] for b in bins)\n    B = sum(b[1] for b in bins)\n    woe, iv = [], 0.0\n    for baik, buruk in bins:\n        pg, pb = baik / G, buruk / B\n        w = math.log(pg / pb)\n        woe.append(round(w, 4))\n        iv += (pg - pb) * w\n    return (woe, round(iv, 4))\n\nprint(woe_iv([(80, 20), (40, 60)]))\n',
    'assert woe_iv([(80, 20), (40, 60)]) == ([0.9808, -0.8109], 0.7466)\nassert woe_iv([(50, 50), (50, 50)]) == ([0.0, 0.0], 0.0)'),

  'k7-m6-b4': ART(
    'Kamu bisa melatih regresi logistik untuk memperkirakan peluang gagal bayar.',
    `<h3>Regresi logistik untuk PD</h3>
<p>Regresi logistik memodelkan peluang dengan <code>PD = sigmoid(w·x + b)</code>. Ia populer di credit scoring karena koefisiennya bisa dijelaskan kepada regulator dan nasabah (fitur apa menaikkan atau menurunkan risiko), serta keluarannya langsung berupa peluang. Gunakan <code>predict_proba</code> untuk mendapat peluang kelas 1 (default); <code>predict</code> hanya memakai ambang 0.5.</p>
<pre class="run"><code>from sklearn.linear_model import LogisticRegression
m = LogisticRegression().fit([[1], [2], [5], [6]], [0, 0, 1, 1])
print(round(m.predict_proba([[6]])[0][1], 3))</code></pre>`,
    ['Regresi logistik memodelkan PD dengan sigmoid dari kombinasi linear fitur.', 'Koefisien yang dapat dijelaskan penting dalam keputusan kredit.', 'Gunakan predict_proba untuk mendapat peluang, bukan hanya label.'],
    '<p>Tulis <code>prob_default(X, y, x_baru)</code> yang melatih <code>LogisticRegression()</code> pada <code>X, y</code> lalu mengembalikan peluang kelas 1 untuk satu baris <code>x_baru</code> (list), dibulatkan 4 desimal.</p>',
    'from sklearn.linear_model import LogisticRegression\n\ndef prob_default(X, y, x_baru):\n    return 0.5\n\nprint(prob_default([[1], [2], [5], [6]], [0, 0, 1, 1], [6]))\n',
    'from sklearn.linear_model import LogisticRegression\n\ndef prob_default(X, y, x_baru):\n    m = LogisticRegression().fit(X, y)\n    return round(float(m.predict_proba([x_baru])[0][1]), 4)\n\nprint(prob_default([[1], [2], [5], [6]], [0, 0, 1, 1], [6]))\n',
    'X = [[1], [2], [3], [4], [5], [6]]\ny = [0, 0, 0, 1, 1, 1]\nrendah = prob_default(X, y, [1])\ntinggi = prob_default(X, y, [6])\nassert 0 <= rendah < 0.5 < tinggi <= 1\nassert 0.4 < prob_default(X, y, [3.5]) < 0.6'),

  'k7-m6-b5': ART(
    'Kamu bisa mengubah odds menjadi skor kredit pada skala scorecard.',
    `<h3>Scorecard</h3>
<p>Skor kredit mengubah peluang menjadi angka yang akrab, mirip skor 300 sampai 850. Dengan <b>odds</b> = peminjam baik / peminjam buruk, skor dihitung linear terhadap log-odds:</p>
<p><code>skor = skor_dasar + (PDO / ln 2) × ln(odds / odds_dasar)</code></p>
<p><b>PDO</b> (points to double the odds) adalah tambahan poin saat odds berlipat dua. Contoh: skor dasar 600 pada odds 50:1, PDO 20. Odds 100:1 menghasilkan skor 620, odds 25:1 menghasilkan 580. Skor lebih tinggi berarti risiko lebih rendah.</p>
<pre class="run"><code>import math
print(600 + 20 / math.log(2) * math.log(100 / 50))</code></pre>`,
    ['Skor adalah fungsi linear dari log-odds.', 'PDO menentukan berapa poin untuk setiap penggandaan odds.', 'Skor lebih tinggi berarti risiko default lebih rendah.'],
    '<p>Tulis <code>skor_kredit(odds, skor_dasar=600, odds_dasar=50, pdo=20)</code> yang mengembalikan skor sebagai bilangan bulat (dibulatkan dengan <code>round</code>).</p>',
    'import math\n\ndef skor_kredit(odds, skor_dasar=600, odds_dasar=50, pdo=20):\n    return 0\n\nprint(skor_kredit(100))\n',
    'import math\n\ndef skor_kredit(odds, skor_dasar=600, odds_dasar=50, pdo=20):\n    return round(skor_dasar + pdo / math.log(2) * math.log(odds / odds_dasar))\n\nprint(skor_kredit(100))\n',
    'assert skor_kredit(50) == 600\nassert skor_kredit(100) == 620\nassert skor_kredit(25) == 580\nassert skor_kredit(10) == 554'),

  'k7-m6-b6': ART(
    'Kamu bisa menghitung AUC untuk menilai kemampuan model memisahkan peminjam baik dan buruk.',
    `<h3>AUC</h3>
<p><b>AUC</b> (area under ROC curve) menjawab: bila kita ambil satu peminjam buruk dan satu peminjam baik secara acak, berapa peluang model memberi skor risiko lebih tinggi kepada yang buruk? 0.5 berarti sama dengan menebak, 1.0 sempurna. AUC tidak bergantung pada ambang, cocok untuk data tidak seimbang. Pasangan skor yang sama dihitung setengah.</p>
<p>Di perbankan sering dipakai juga <b>Gini = 2·AUC - 1</b> dan <b>KS</b> (selisih maksimum kumulatif).</p>
<pre class="run"><code>y, s = [0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]
pasangan = [(a, b) for a, ya in zip(s, y) if ya == 1 for b, yb in zip(s, y) if yb == 0]
print(sum(a > b for a, b in pasangan), len(pasangan))</code></pre>`,
    ['AUC adalah peluang skor kelas positif lebih tinggi daripada kelas negatif.', '0.5 sama dengan menebak, 1.0 sempurna.', 'Gini = 2·AUC - 1 sering dipakai di perbankan.'],
    '<p>Tulis <code>auc(y_true, skor)</code> yang menghitung AUC dengan membandingkan semua pasangan (satu positif, satu negatif): menang = 1, seri = 0.5, kalah = 0. Kembalikan rata-ratanya dibulatkan 4 desimal.</p>',
    'def auc(y_true, skor):\n    return 0.0\n\nprint(auc([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]))\n',
    'def auc(y_true, skor):\n    pos = [s for s, y in zip(skor, y_true) if y == 1]\n    neg = [s for s, y in zip(skor, y_true) if y == 0]\n    total = 0.0\n    for a in pos:\n        for b in neg:\n            total += 1 if a > b else 0.5 if a == b else 0\n    return round(total / (len(pos) * len(neg)), 4)\n\nprint(auc([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]))\n',
    'assert auc([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]) == 0.75\nassert auc([0, 0, 1, 1], [0.1, 0.2, 0.8, 0.9]) == 1.0\nassert auc([0, 1, 0, 1], [0.5, 0.5, 0.5, 0.5]) == 0.5\nassert auc([1, 1, 0, 0], [0.1, 0.2, 0.8, 0.9]) == 0.0'),

  'k7-m6-b7': ART(
    'Kamu bisa memilih ambang keputusan berdasarkan biaya kesalahan, bukan sekadar 0.5.',
    `<h3>Ambang keputusan</h3>
<p>Model memberi skor risiko; keputusan setuju atau tolak butuh <b>ambang</b>. Ambang 0.5 jarang optimal karena kedua jenis kesalahan berbiaya berbeda. Biasanya meloloskan peminjam yang akhirnya gagal bayar (FN, kerugian pokok pinjaman) jauh lebih mahal daripada menolak peminjam baik (FP, hilangnya bunga). Cari ambang yang meminimalkan total biaya <code>FN × biaya_FN + FP × biaya_FP</code> pada data validasi. Di sini skor adalah peluang default: skor ≥ ambang berarti ditolak (diprediksi default).</p>
<pre class="run"><code>y, s, t = [0, 1], [0.2, 0.9], 0.5
print([1 if v >= t else 0 for v in s])</code></pre>`,
    ['Ambang optimal bergantung pada biaya FN dan FP.', 'Ambil ambang yang meminimalkan total biaya di data validasi.', 'Skor ≥ ambang berarti ditolak karena diprediksi default.'],
    '<p>Tulis <code>ambang_terbaik(y, skor, biaya_fn, biaya_fp, kandidat)</code> yang untuk tiap ambang pada <code>kandidat</code> menghitung total biaya (prediksi 1 bila <code>skor &gt;= ambang</code>) dan mengembalikan ambang berbiaya terkecil.</p>',
    'def ambang_terbaik(y, skor, biaya_fn, biaya_fp, kandidat):\n    return kandidat[0]\n\nprint(ambang_terbaik([0, 1], [0.2, 0.9], 5, 1, [0.5]))\n',
    'def ambang_terbaik(y, skor, biaya_fn, biaya_fp, kandidat):\n    def biaya(t):\n        total = 0\n        for yi, s in zip(y, skor):\n            pred = 1 if s >= t else 0\n            if yi == 1 and pred == 0:\n                total += biaya_fn\n            elif yi == 0 and pred == 1:\n                total += biaya_fp\n        return total\n    return min(kandidat, key=biaya)\n\nprint(ambang_terbaik([0, 1], [0.2, 0.9], 5, 1, [0.5]))\n',
    'y = [0, 0, 0, 1, 1]\ns = [0.1, 0.2, 0.6, 0.5, 0.9]\nassert ambang_terbaik(y, s, 5, 1, [0.3, 0.55, 0.7]) == 0.3\nassert ambang_terbaik(y, s, 1, 5, [0.3, 0.55, 0.7]) == 0.7'),

  'k7-m6-b8': ART(
    'Kamu bisa memantau pergeseran populasi model kredit dengan PSI dan memahami isu keadilan.',
    `<h3>Pemantauan dan keadilan</h3>
<p>Model kredit dilatih pada masa lalu, tetapi dipakai pada pemohon masa kini. Bila komposisi pemohon bergeser (misalnya jauh lebih banyak peminjam muda), kinerja bisa turun tanpa terlihat. <b>PSI</b> (population stability index) membandingkan sebaran skor atau fitur antara data acuan (E) dan data baru (A) per bin:</p>
<p><code>PSI = Σ (A - E) × ln(A / E)</code>. Pedoman umum: &lt; 0.1 stabil, 0.1 sampai 0.25 perlu diperhatikan, &gt; 0.25 pergeseran besar dan model perlu ditinjau ulang.</p>
<p>Periksa juga <b>keadilan</b>: apakah tingkat persetujuan atau tingkat kesalahan berbeda mencolok antar kelompok yang dilindungi? Keputusan kredit juga harus dapat dijelaskan kepada pemohon dan memenuhi regulasi, jadi catat fitur, data latih, dan alasan penolakan.</p>
<pre class="run"><code>import math
print((0.4 - 0.5) * math.log(0.4 / 0.5))</code></pre>`,
    ['PSI membandingkan sebaran acuan dan sebaran baru per bin.', 'PSI di atas 0.25 menandakan pergeseran besar yang perlu ditinjau.', 'Periksa keadilan antar kelompok dan sediakan penjelasan keputusan.'],
    '<p>Tulis <code>psi(acuan, baru)</code> yang menerima dua list proporsi per bin (masing-masing berjumlah 1) dan mengembalikan PSI dibulatkan 4 desimal, serta <code>status_psi(nilai)</code> yang mengembalikan <code>"Stabil"</code> bila &lt; 0.1, <code>"Perhatikan"</code> bila &lt; 0.25, selain itu <code>"Pergeseran besar"</code>.</p>',
    'import math\n\ndef psi(acuan, baru):\n    return 0.0\n\ndef status_psi(nilai):\n    return ""\n\nprint(psi([0.5, 0.3, 0.2], [0.4, 0.3, 0.3]))\n',
    'import math\n\ndef psi(acuan, baru):\n    return round(sum((a - e) * math.log(a / e) for e, a in zip(acuan, baru)), 4)\n\ndef status_psi(nilai):\n    if nilai < 0.1:\n        return "Stabil"\n    if nilai < 0.25:\n        return "Perhatikan"\n    return "Pergeseran besar"\n\nprint(psi([0.5, 0.3, 0.2], [0.4, 0.3, 0.3]))\n',
    'assert psi([0.5, 0.3, 0.2], [0.4, 0.3, 0.3]) == 0.0629\nassert psi([0.5, 0.5], [0.5, 0.5]) == 0.0\nassert status_psi(0.05) == "Stabil"\nassert status_psi(0.15) == "Perhatikan"\nassert status_psi(0.4) == "Pergeseran besar"'),

  'k7-m6-b9': UJI('Studi Kasus Credit Scoring', [
    ['PD pada credit scoring adalah...', ['Harga produk', 'Peluang peminjam gagal bayar', 'Jumlah pinjaman', 'Suku bunga'], 1, 'PD (probability of default) adalah peluang gagal bayar dalam jangka tertentu.'],
    ['Pada data default yang hanya 3%, metrik yang menyesatkan adalah...', ['AUC', 'Akurasi', 'Recall', 'Precision'], 1, 'Model yang selalu menjawab tidak gagal akan mendapat akurasi 97% tanpa guna.'],
    ['WoE positif pada sebuah bin berarti...', ['Bin berisi lebih banyak peminjam baik secara relatif', 'Bin berisi lebih banyak peminjam buruk', 'Bin kosong', 'Fitur tidak berguna'], 0, 'WoE = ln(%baik / %buruk), positif bila persentase baik lebih besar.'],
    ['AUC 0.5 menunjukkan model...', ['Sempurna', 'Setara dengan menebak', 'Selalu salah', 'Overfit'], 1, 'Model tidak mampu memisahkan peminjam baik dan buruk lebih baik daripada acak.'],
    ['Ambang keputusan sebaiknya dipilih berdasarkan...', ['Selalu 0.5', 'Biaya kesalahan FN dan FP', 'Warna grafik', 'Jumlah fitur'], 1, 'Biaya meloloskan peminjam buruk dan menolak peminjam baik biasanya tidak sama.'],
    ['Pada scorecard, PDO adalah...', ['Poin tambahan saat odds berlipat dua', 'Jumlah pinjaman', 'Peluang default observasi', 'Pendapatan per orang'], 0, 'PDO (points to double the odds) menentukan skala skor.'],
    ['PSI 0.4 menunjukkan...', ['Populasi stabil', 'Pergeseran besar yang perlu ditinjau', 'Model sempurna', 'Data hilang'], 1, 'Di atas 0.25 biasanya dianggap pergeseran besar.'],
    ['Alasan regresi logistik populer di kredit adalah...', ['Selalu paling akurat', 'Mudah dijelaskan dan menghasilkan peluang', 'Tidak butuh data', 'Tidak bisa overfit'], 1, 'Regulator dan nasabah perlu penjelasan keputusan, dan keluarannya langsung peluang.'],
  ]),
});
