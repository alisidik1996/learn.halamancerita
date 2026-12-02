// Kelas 4 (ML), Modul 6: Teknik Feature Engineering (12 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m6-b1': ART(
    'Kamu memahami bahwa kualitas fitur sering lebih menentukan daripada pilihan algoritma, dan bisa membuat fitur rasio.',
    `<h3>Fitur adalah bahan baku model</h3>
<p>Feature engineering adalah membuat, mengubah, dan memilih fitur agar pola lebih mudah ditangkap model. Seringkali fitur baru yang cerdas (misalnya rasio) mengalahkan penggantian algoritma. Contoh: harga per meter persegi lebih informatif daripada harga dan luas terpisah. Selalu buat fitur dari informasi yang tersedia saat prediksi nanti dibuat.</p>
<pre class="run"><code>harga = [600, 900, 450]
luas = [50, 90, 0]
print([h / l if l else None for h, l in zip(harga, luas)])</code></pre>`,
    ['Fitur yang baik sering lebih berpengaruh daripada algoritma baru.', 'Rasio dan gabungan fitur dapat mengungkap pola yang tersembunyi.', 'Buat fitur hanya dari informasi yang tersedia saat prediksi.'],
    '<p>Tulis <code>rasio(a, b)</code> yang mengembalikan list <code>a[i] / b[i]</code> dibulatkan 2 desimal, dan <code>0.0</code> bila <code>b[i]</code> nol.</p>',
    'def rasio(a, b):\n    return []\n\nprint(rasio([1], [2]))\n',
    'def rasio(a, b):\n    return [round(x / y, 2) if y else 0.0 for x, y in zip(a, b)]\n\nprint(rasio([1], [2]))\n',
    'assert rasio([600, 900, 450], [50, 90, 0]) == [12.0, 10.0, 0.0]\nassert rasio([1, 2], [3, 3]) == [0.33, 0.67]'),

  'k4-m6-b2': ART(
    'Kamu bisa menangani nilai kosong dengan imputasi sekaligus menambahkan indikator bahwa nilai itu semula kosong.',
    `<h3>Kekosongan bisa menjadi informasi</h3>
<p>Bahwa sebuah nilai kosong kadang bermakna: pelanggan yang tidak mengisi pendapatan mungkin berbeda dari yang mengisi. Teknik umum: isi nilai kosong (median atau modus) <b>dan</b> tambahkan kolom indikator 0/1 "dulunya kosong".</p>
<pre class="run"><code>import numpy as np
x = [5000, None, 7000, None, 6000]
med = float(np.median([v for v in x if v is not None]))
print([med if v is None else v for v in x], [int(v is None) for v in x])</code></pre>`,
    ['Kekosongan bisa mengandung informasi.', 'Isi nilai kosong dan tambahkan indikator 0/1.', 'Hitung nilai pengisi dari data latih.'],
    '<p>Tulis <code>imputasi_indikator(x)</code> yang mengembalikan <code>(terisi, indikator)</code>: <code>terisi</code> mengganti <code>None</code> dengan median nilai yang ada (float), <code>indikator</code> berisi 1 di posisi yang semula kosong.</p>',
    'def imputasi_indikator(x):\n    return x, []\n\nprint(imputasi_indikator([1, None]))\n',
    'import numpy as np\n\ndef imputasi_indikator(x):\n    med = float(np.median([v for v in x if v is not None]))\n    return [med if v is None else v for v in x], [int(v is None) for v in x]\n\nprint(imputasi_indikator([1, None]))\n',
    'assert imputasi_indikator([5000, None, 7000, None, 6000]) == ([5000, 6000.0, 7000, 6000.0, 6000], [0, 1, 0, 1, 0])\nassert imputasi_indikator([1, 2]) == ([1, 2], [0, 0])'),

  'k4-m6-b3': ART(
    'Kamu bisa memilih antara one-hot dan ordinal encoding sesuai sifat kategorinya.',
    `<h3>Kategori berurutan atau tidak?</h3>
<p><b>Ordinal encoding</b> cocok untuk kategori yang berurutan (SD &lt; SMP &lt; SMA &lt; S1) karena urutan angkanya bermakna. <b>One-hot</b> cocok untuk kategori tanpa urutan (kota). Kategori dengan ratusan nilai membuat one-hot sangat lebar; pertimbangkan pengelompokan nilai langka.</p>
<pre class="run"><code>urutan = ["SD", "SMP", "SMA", "S1"]
print([urutan.index(p) for p in ["SMA", "SD", "S1"]])</code></pre>`,
    ['Ordinal untuk kategori berurutan, one-hot untuk kategori tanpa urutan.', 'Kategori dengan banyak nilai membuat one-hot sangat lebar.', 'Kelompokkan nilai langka sebelum encoding.'],
    '<p>Tulis <code>ordinal(nilai, urutan)</code> yang mengubah tiap nilai menjadi indeksnya di <code>urutan</code>; nilai yang tidak ada di urutan menjadi <code>-1</code>.</p>',
    'def ordinal(nilai, urutan):\n    return []\n\nprint(ordinal(["a"], ["a", "b"]))\n',
    'def ordinal(nilai, urutan):\n    return [urutan.index(v) if v in urutan else -1 for v in nilai]\n\nprint(ordinal(["a"], ["a", "b"]))\n',
    'u = ["SD", "SMP", "SMA", "S1"]\nassert ordinal(["SMA", "SD", "S1", "S2"], u) == [2, 0, 3, -1]\nassert ordinal([], u) == []'),

  'k4-m6-b4': ART(
    'Kamu mengenal frequency encoding untuk kategori dengan banyak nilai.',
    `<h3>Mengganti kategori dengan frekuensinya</h3>
<p>Untuk kategori berkardinalitas tinggi (kode pos, id produk), one-hot terlalu lebar. <b>Frequency encoding</b> mengganti kategori dengan seberapa sering ia muncul. Ada juga <b>target encoding</b> (rata-rata target per kategori), yang kuat tetapi rawan kebocoran dan harus dihitung hanya dari data latih (idealnya dengan cross-validation).</p>
<pre class="run"><code>from collections import Counter
kota = ["A", "B", "A", "C", "A", "B"]
f = Counter(kota)
print([f[k] / len(kota) for k in kota])</code></pre>`,
    ['Frequency encoding mengganti kategori dengan kemunculannya.', 'Cocok untuk kategori berkardinalitas tinggi.', 'Target encoding kuat tetapi rawan kebocoran; hitung dari data latih.'],
    '<p>Tulis <code>frequency_encode(nilai)</code> yang mengembalikan list proporsi kemunculan tiap nilai (dibulatkan 3 desimal).</p>',
    'def frequency_encode(nilai):\n    return []\n\nprint(frequency_encode(["a"]))\n',
    'from collections import Counter\n\ndef frequency_encode(nilai):\n    f = Counter(nilai)\n    return [round(f[v] / len(nilai), 3) for v in nilai]\n\nprint(frequency_encode(["a"]))\n',
    'assert frequency_encode(["A", "B", "A", "C", "A", "B"]) == [0.5, 0.333, 0.5, 0.167, 0.5, 0.333]\nassert frequency_encode(["x"]) == [1.0]'),

  'k4-m6-b5': ART(
    'Kamu bisa memilih metode scaling yang sesuai, termasuk robust scaling yang tahan pencilan.',
    `<h3>Tiga pilihan scaling</h3>
<ul><li><b>StandardScaler</b>: (x - rata) / simpangan baku. Bawaan yang baik, peka pencilan.</li><li><b>MinMaxScaler</b>: ke rentang 0 sampai 1. Berguna untuk jaringan saraf, peka pencilan.</li><li><b>RobustScaler</b>: (x - median) / IQR. Tahan pencilan.</li></ul>
<p>Model berbasis pohon tidak butuh scaling, sedangkan k-NN, SVM, regresi dengan regularisasi, dan clustering membutuhkannya.</p>
<pre class="run"><code>import numpy as np
x = np.array([10, 12, 11, 13, 500])
q1, q3 = np.percentile(x, [25, 75])
print((x - np.median(x)) / (q3 - q1))</code></pre>`,
    ['Standard, MinMax, dan Robust scaler punya kegunaan masing-masing.', 'Robust scaler memakai median dan IQR sehingga tahan pencilan.', 'Model berbasis pohon tidak butuh scaling.'],
    '<p>Tulis <code>robust_scale(x)</code> yang mengembalikan <code>(x - median) / IQR</code> (IQR = Q3 - Q1 dari <code>np.percentile</code>), dibulatkan 3 desimal.</p>',
    'import numpy as np\n\ndef robust_scale(x):\n    return []\n\nprint(robust_scale([1, 2, 3]))\n',
    'import numpy as np\n\ndef robust_scale(x):\n    a = np.array(x, dtype=float)\n    q1, q3 = np.percentile(a, [25, 75])\n    return [round(float(v), 3) for v in (a - np.median(a)) / (q3 - q1)]\n\nprint(robust_scale([1, 2, 3]))\n',
    'assert robust_scale([1, 2, 3, 4, 5]) == [-1.0, -0.5, 0.0, 0.5, 1.0]\nassert robust_scale([10, 12, 11, 13, 500])[1] == 0.0'),

  'k4-m6-b6': ART(
    'Kamu bisa memperbaiki distribusi miring dengan transformasi logaritma.',
    `<h3>Data miring ke kanan</h3>
<p>Gaji, harga, dan jumlah kunjungan sering <b>miring ke kanan</b>: banyak nilai kecil dan sedikit nilai sangat besar. Transformasi <code>log(1 + x)</code> memampatkan nilai besar sehingga distribusi lebih simetris dan model linear bekerja lebih baik. Gunakan <code>log1p</code> agar nilai 0 aman, dan ingat membalikkan transformasi (<code>expm1</code>) pada hasil prediksi.</p>
<pre class="run"><code>import numpy as np
gaji = np.array([3e6, 4e6, 5e6, 6e6, 100e6])
print(np.log1p(gaji).round(2))</code></pre>`,
    ['Distribusi miring ke kanan dapat disimetriskan dengan log(1 + x).', 'log1p aman untuk nilai 0.', 'Balikkan dengan expm1 pada hasil prediksi.'],
    '<p>Tulis <code>log_transform(x)</code> yang mengembalikan <code>np.log1p</code> tiap nilai dibulatkan 3 desimal, dan <code>balik_log(y)</code> yang membalikkannya (<code>np.expm1</code>) dibulatkan 3 desimal.</p>',
    'import numpy as np\n\ndef log_transform(x):\n    return []\n\ndef balik_log(y):\n    return []\n\nprint(log_transform([0, 1]))\n',
    'import numpy as np\n\ndef log_transform(x):\n    return [round(float(v), 3) for v in np.log1p(np.array(x, dtype=float))]\n\ndef balik_log(y):\n    return [round(float(v), 3) for v in np.expm1(np.array(y, dtype=float))]\n\nprint(log_transform([0, 1]))\n',
    'assert log_transform([0, 1, 9]) == [0.0, 0.693, 2.303]\nassert balik_log([0.0, 0.693147, 2.302585]) == [0.0, 1.0, 9.0]'),

  'k4-m6-b7': ART(
    'Kamu bisa mengelompokkan nilai numerik menjadi rentang (binning).',
    `<h3>Binning</h3>
<p>Mengubah angka menjadi kelompok (misalnya umur menjadi anak, remaja, dewasa, lansia) bisa menangkap hubungan non-linear, mengurangi pengaruh pencilan, dan lebih mudah dijelaskan. Kekurangannya: kehilangan detail dan batas rentang yang dipilih sembarangan bisa menyesatkan.</p>
<pre class="run"><code>import numpy as np
umur = [5, 15, 30, 70]
print(np.digitize(umur, [13, 18, 60]))</code></pre>`,
    ['Binning mengubah angka menjadi kelompok rentang.', 'Dapat menangkap non-linearitas dan mengurangi pengaruh pencilan.', 'Kehilangan detail dan batas harus dipilih dengan hati-hati.'],
    '<p>Tulis <code>kelompok_umur(umur)</code> yang mengembalikan <code>"anak"</code> (&lt; 13), <code>"remaja"</code> (13 sampai 17), <code>"dewasa"</code> (18 sampai 59), atau <code>"lansia"</code> (&gt;= 60).</p>',
    'def kelompok_umur(umur):\n    return None\n\nprint(kelompok_umur(30))\n',
    'def kelompok_umur(umur):\n    if umur < 13:\n        return "anak"\n    if umur < 18:\n        return "remaja"\n    if umur < 60:\n        return "dewasa"\n    return "lansia"\n\nprint(kelompok_umur(30))\n',
    'assert [kelompok_umur(u) for u in [5, 13, 17, 18, 59, 60]] == ["anak", "remaja", "remaja", "dewasa", "dewasa", "lansia"]'),

  'k4-m6-b8': ART(
    'Kamu bisa membuat fitur interaksi untuk menangkap efek gabungan dua fitur.',
    `<h3>Efek gabungan</h3>
<p>Kadang dua fitur bekerja bersama: harga baju bergantung pada kombinasi merek dan bahan. Fitur interaksi (hasil kali, hasil bagi, selisih) memberi model akses ke hubungan itu, terutama untuk model linear. Pohon dapat menangkap interaksi sendiri. <code>PolynomialFeatures</code> membuat semua interaksi dan pangkat sekaligus, tetapi jumlah fiturnya cepat meledak.</p>
<pre class="run"><code>from sklearn.preprocessing import PolynomialFeatures
print(PolynomialFeatures(degree=2, include_bias=False).fit_transform([[2, 3]]))</code></pre>`,
    ['Fitur interaksi menangkap efek gabungan dua fitur.', 'Penting terutama untuk model linear; pohon menangkapnya sendiri.', 'PolynomialFeatures membuatnya otomatis tetapi jumlah fitur cepat membengkak.'],
    '<p>Tulis <code>tambah_interaksi(X)</code> yang menambahkan satu kolom di akhir tiap baris: hasil kali dua kolom pertama baris itu.</p>',
    'def tambah_interaksi(X):\n    return X\n\nprint(tambah_interaksi([[2, 3]]))\n',
    'def tambah_interaksi(X):\n    return [list(b) + [b[0] * b[1]] for b in X]\n\nprint(tambah_interaksi([[2, 3]]))\n',
    'assert tambah_interaksi([[2, 3], [4, 5, 9]]) == [[2, 3, 6], [4, 5, 9, 20]]\nassert tambah_interaksi([]) == []'),

  'k4-m6-b9': ART(
    'Kamu bisa mengekstrak fitur dari tanggal dan waktu seperti hari dalam seminggu dan akhir pekan.',
    `<h3>Waktu punya pola</h3>
<p>Tanggal mentah jarang berguna bagi model. Ekstrak komponennya: tahun, bulan, hari dalam minggu, akhir pekan, hari libur, jam, kuartal, dan selisih dengan peristiwa tertentu. Fitur siklik (jam 23 dekat dengan jam 0) dapat diwakili dengan sin dan cos.</p>
<pre class="run"><code>from datetime import date
d = date(2024, 5, 18)
print(d.weekday(), d.month, d.weekday() &gt;= 5)</code></pre>`,
    ['Ekstrak komponen tanggal: bulan, hari dalam minggu, akhir pekan, dan sebagainya.', 'Fitur siklik dapat diwakili sin dan cos.', 'Selisih waktu dari peristiwa penting sering berguna.'],
    '<p>Tulis <code>fitur_tanggal(teks)</code> untuk teks berformat <code>YYYY-MM-DD</code> yang mengembalikan dictionary <code>{"bulan": ..., "hari_minggu": ..., "akhir_pekan": ...}</code> (<code>hari_minggu</code> Senin = 0; <code>akhir_pekan</code> boolean).</p>',
    'from datetime import date\n\ndef fitur_tanggal(teks):\n    return {}\n\nprint(fitur_tanggal("2024-05-18"))\n',
    'from datetime import date\n\ndef fitur_tanggal(teks):\n    d = date.fromisoformat(teks)\n    return {"bulan": d.month, "hari_minggu": d.weekday(), "akhir_pekan": d.weekday() >= 5}\n\nprint(fitur_tanggal("2024-05-18"))\n',
    'assert fitur_tanggal("2024-05-18") == {"bulan": 5, "hari_minggu": 5, "akhir_pekan": True}\nassert fitur_tanggal("2024-05-20") == {"bulan": 5, "hari_minggu": 0, "akhir_pekan": False}'),

  'k4-m6-b10': ART(
    'Kamu bisa mengubah teks menjadi fitur numerik dengan bag-of-words.',
    `<h3>Teks menjadi angka</h3>
<p>Model butuh angka. <b>Bag-of-words</b> membuat satu kolom untuk tiap kata dalam kosakata dan mengisinya dengan jumlah kemunculan kata itu di dokumen. Urutan kata hilang, tetapi sering cukup untuk klasifikasi seperti spam. <b>TF-IDF</b> memberi bobot lebih pada kata yang khas dan mengurangi kata umum.</p>
<pre class="run"><code>from sklearn.feature_extraction.text import CountVectorizer
v = CountVectorizer()
print(v.fit_transform(["kopi enak", "kopi pahit pahit"]).toarray(), v.get_feature_names_out())</code></pre>`,
    ['Bag-of-words menghitung kemunculan tiap kata kosakata per dokumen.', 'Urutan kata hilang tetapi sering cukup untuk klasifikasi.', 'TF-IDF memberi bobot lebih pada kata khas.'],
    '<p>Tulis <code>bag_of_words(dokumen)</code> yang mengembalikan <code>(kosakata, matriks)</code>: kosakata kata unik terurut abjad (huruf kecil, dipisah spasi), matriks berisi jumlah kemunculan tiap kata per dokumen.</p>',
    'def bag_of_words(dokumen):\n    return [], []\n\nprint(bag_of_words(["a b"]))\n',
    'def bag_of_words(dokumen):\n    token = [d.lower().split() for d in dokumen]\n    kosakata = sorted({k for t in token for k in t})\n    return kosakata, [[t.count(k) for k in kosakata] for t in token]\n\nprint(bag_of_words(["a b"]))\n',
    'k, m = bag_of_words(["Kopi enak", "kopi pahit pahit"])\nassert k == ["enak", "kopi", "pahit"]\nassert m == [[1, 1, 0], [0, 1, 2]]\nassert bag_of_words([]) == ([], [])'),

  'k4-m6-b11': ART(
    'Kamu bisa menyeleksi fitur dengan membuang fitur bervarians rendah dan memilih k fitur terbaik.',
    `<h3>Mengurangi fitur</h3>
<p>Fitur yang hampir konstan tidak informatif; buang dengan <code>VarianceThreshold</code>. <code>SelectKBest</code> memilih k fitur dengan skor statistik tertinggi terhadap target. Seleksi fitur mengurangi overfitting, mempercepat pelatihan, dan memudahkan interpretasi. Lakukan di dalam validasi silang/pipeline agar tidak bocor.</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 5, 0], [1, 7, 0], [1, 9, 1]])
print(X.var(axis=0))</code></pre>`,
    ['Fitur bervarians sangat rendah tidak informatif.', 'SelectKBest memilih k fitur terbaik menurut skor statistik.', 'Lakukan seleksi di dalam pipeline agar tidak bocor.'],
    '<p>Tulis <code>kolom_bervarians(X, batas)</code> yang mengembalikan list indeks kolom yang variansnya (populasi) <b>lebih besar</b> dari <code>batas</code>.</p>',
    'def kolom_bervarians(X, batas):\n    return []\n\nprint(kolom_bervarians([[1, 2]], 0))\n',
    'import numpy as np\n\ndef kolom_bervarians(X, batas):\n    v = np.array(X, dtype=float).var(axis=0)\n    return [int(i) for i in range(len(v)) if v[i] > batas]\n\nprint(kolom_bervarians([[1, 2]], 0))\n',
    'X = [[1, 5, 0], [1, 7, 0], [1, 9, 1]]\nassert kolom_bervarians(X, 0) == [1, 2]\nassert kolom_bervarians(X, 1) == [1]\nassert kolom_bervarians(X, 100) == []'),

  'k4-m6-b12': ART(
    'Kamu memahami kebocoran data (data leakage) dan bisa menskalakan data uji memakai statistik data latih.',
    `<h3>Kebocoran data</h3>
<p>Kebocoran terjadi ketika informasi dari data uji (atau dari masa depan) ikut memengaruhi pelatihan, sehingga skor tampak lebih baik daripada kenyataan. Contoh umum: menskalakan seluruh data sebelum membagi, mengisi nilai kosong dengan median seluruh data, atau memakai fitur yang baru diketahui setelah target terjadi. Pencegahan: bagi data dulu, pelajari semua transformasi dari data latih saja, dan gunakan Pipeline/ColumnTransformer.</p>
<pre class="run"><code>import numpy as np
latih = np.array([10.0, 20.0, 30.0])
uji = np.array([40.0])
rata, sd = latih.mean(), latih.std()
print((uji - rata) / sd)        # pakai statistik data latih, bukan data uji</code></pre>`,
    ['Kebocoran data membuat skor tampak terlalu bagus.', 'Pelajari semua transformasi dari data latih saja.', 'Pipeline dan ColumnTransformer membantu mencegahnya.'],
    '<p>Tulis <code>skala_tanpa_bocor(latih, uji)</code> yang menstandarkan <code>uji</code> memakai rata-rata dan simpangan baku populasi dari <code>latih</code>, dan mengembalikan list dibulatkan 3 desimal.</p>',
    'import numpy as np\n\ndef skala_tanpa_bocor(latih, uji):\n    return []\n\nprint(skala_tanpa_bocor([10, 20, 30], [40]))\n',
    'import numpy as np\n\ndef skala_tanpa_bocor(latih, uji):\n    l = np.array(latih, dtype=float)\n    return [round(float(v), 3) for v in (np.array(uji, dtype=float) - l.mean()) / l.std()]\n\nprint(skala_tanpa_bocor([10, 20, 30], [40]))\n',
    'assert skala_tanpa_bocor([10, 20, 30], [40]) == [2.449]\nassert skala_tanpa_bocor([10, 20, 30], [20, 10]) == [0.0, -1.225]'),

  'k4-m6-b13': UJI('Teknik Feature Engineering', [
    ['Tujuan feature engineering adalah...', ['Mengganti algoritma', 'Membuat atau mengubah fitur agar pola lebih mudah ditangkap model', 'Menghapus target', 'Mengurangi data uji'], 1, 'Fitur yang baik sering lebih berpengaruh daripada algoritma.'],
    ['Untuk kategori berurutan (SD, SMP, SMA, S1) yang cocok adalah...', ['One-hot', 'Ordinal encoding', 'Frequency encoding saja', 'Menghapusnya'], 1, 'Urutan angka pada ordinal mencerminkan urutan kategori.'],
    ['Kolom indikator pada imputasi berguna karena...', ['Menambah jumlah baris', 'Kekosongan bisa mengandung informasi', 'Menghapus pencilan', 'Mempercepat internet'], 1, 'Bahwa nilai semula kosong dapat berhubungan dengan target.'],
    ['Scaling yang tahan pencilan adalah...', ['StandardScaler', 'MinMaxScaler', 'RobustScaler', 'Tidak ada'], 2, 'RobustScaler memakai median dan IQR yang tidak mudah terpengaruh pencilan.'],
    ['Transformasi log1p berguna untuk...', ['Distribusi miring ke kanan', 'Data kategori', 'Menghapus nol', 'Mengacak data'], 0, 'Log memampatkan nilai besar sehingga distribusi lebih simetris.'],
    ['Model yang TIDAK butuh scaling adalah...', ['k-NN', 'SVM', 'Pohon keputusan', 'K-means'], 2, 'Pohon membuat pemisahan berdasarkan urutan nilai sehingga tidak peka skala.'],
    ['Bag-of-words mengubah teks menjadi...', ['Gambar', 'Vektor jumlah kemunculan kata', 'Satu angka acak', 'Label'], 1, 'Setiap kata kosakata menjadi satu kolom berisi jumlah kemunculannya.'],
    ['Contoh kebocoran data adalah...', ['Menskalakan seluruh data sebelum dibagi latih dan uji', 'Membagi data lebih dulu', 'Memakai Pipeline', 'Mengunci seed'], 0, 'Statistik data uji ikut memengaruhi pelatihan, sehingga skor terlalu optimistis.'],
    ['Fitur dari tanggal yang bermanfaat antara lain...', ['Hanya teks tanggal mentah', 'Bulan, hari dalam minggu, dan akhir pekan', 'Tidak ada', 'Nama berkas'], 1, 'Komponen tanggal menangkap pola musiman dan mingguan.'],
    ['Seleksi fitur sebaiknya dilakukan...', ['Pada seluruh data sebelum validasi', 'Di dalam pipeline atau validasi silang', 'Setelah evaluasi akhir', 'Tidak boleh'], 1, 'Agar informasi data uji tidak bocor ke proses seleksi.'],
  ]),
});
