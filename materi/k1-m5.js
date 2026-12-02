// Kelas 1 Belajar Dasar Data Science, Modul 5: Machine Learning untuk Data Science.
// Urutan: konsep ML -> jenis pembelajaran -> klasifikasi vs regresi -> fitur, label, train/test -> overfitting -> evaluasi & workflow -> ujian.
Object.assign(window.MATERI, {
  'k1-m5-b1': A({
    judul: 'Apa Itu Machine Learning',
    tujuan: 'Kamu bisa menjelaskan machine learning, perbedaannya dengan pemrograman berbasis aturan, dan contoh penerapannya.',
    isi: `<h3>Belajar dari contoh</h3>
<p>Pada pemrograman biasa, manusia menulis <b>aturan</b>: "jika total belanja di atas Rp500.000, beri diskon". Pada <b>machine learning</b>, komputer diberi <b>contoh data beserta jawabannya</b>, lalu menemukan sendiri pola yang menghubungkan keduanya. Pola itu disebut <b>model</b>, dan model dipakai untuk menebak jawaban data baru.</p>
<table><thead><tr><th></th><th>Pemrograman biasa</th><th>Machine learning</th></tr></thead><tbody>
<tr><td>Masukan</td><td>data + aturan</td><td>data + jawaban</td></tr>
<tr><td>Keluaran</td><td>jawaban</td><td>aturan (model)</td></tr>
<tr><td>Cocok untuk</td><td>aturan yang jelas dan stabil</td><td>pola rumit yang sulit ditulis manual</td></tr></tbody></table>
<h3>Contoh penerapan</h3>
<ul><li>Filter email spam dan deteksi penipuan kartu kredit.</li><li>Rekomendasi produk dan film.</li><li>Perkiraan harga rumah dan permintaan barang.</li><li>Pengenalan wajah dan teks (computer vision, NLP).</li></ul>
<h3>Contoh: model belajar hubungan jumlah dan omzet</h3>
<pre class="run"><code>from sklearn.linear_model import LinearRegression
X = [[1], [2], [3], [4], [5]]        # jumlah cangkir
y = [25000, 50000, 75000, 100000, 125000]   # omzet
model = LinearRegression().fit(X, y)
print("Perkiraan omzet 7 cangkir:", round(model.predict([[7]])[0]))</code></pre>
<p>Kita tidak menulis rumus "omzet = 25.000 × jumlah"; model menemukannya sendiri dari contoh.</p>`,
    ringkasan: ['Machine learning menemukan pola dari data beserta jawabannya.', 'Pola itu disebut model dan dipakai untuk menebak data baru.', 'ML cocok untuk pola rumit yang sulit ditulis sebagai aturan.'],
    tugas: '<p>Tulis fungsi <code>latih_dan_tebak(X, y, x_baru)</code> yang melatih <code>LinearRegression</code> pada X dan y lalu mengembalikan tebakan untuk <code>x_baru</code> (satu angka), dibulatkan ke bilangan bulat.</p>',
    starter: 'from sklearn.linear_model import LinearRegression\n\ndef latih_dan_tebak(X, y, x_baru):\n    return 0\n\nprint(latih_dan_tebak([[1], [2], [3]], [10, 20, 30], 5))\n',
    solution: 'from sklearn.linear_model import LinearRegression\n\ndef latih_dan_tebak(X, y, x_baru):\n    model = LinearRegression().fit(X, y)\n    return round(float(model.predict([[x_baru]])[0]))\n\nprint(latih_dan_tebak([[1], [2], [3]], [10, 20, 30], 5))\n',
    test: 'assert latih_dan_tebak([[1], [2], [3]], [10, 20, 30], 5) == 50\nassert latih_dan_tebak([[1], [2], [3], [4], [5]], [25000, 50000, 75000, 100000, 125000], 7) == 175000',
  }),

  'k1-m5-b2': A({
    judul: 'Supervised, Unsupervised, dan Reinforcement Learning',
    tujuan: 'Kamu bisa membedakan tiga jenis pembelajaran mesin dan memilih jenis yang tepat untuk sebuah masalah.',
    isi: `<h3>Tiga jenis</h3>
<table><thead><tr><th>Jenis</th><th>Data</th><th>Tujuan</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>Supervised</b></td><td>berlabel (ada jawaban)</td><td>menebak label data baru</td><td>prediksi harga, deteksi spam</td></tr>
<tr><td><b>Unsupervised</b></td><td>tanpa label</td><td>menemukan struktur atau kelompok</td><td>segmentasi pelanggan, deteksi anomali</td></tr>
<tr><td><b>Reinforcement</b></td><td>interaksi dan imbalan</td><td>belajar strategi lewat coba-coba</td><td>robot, permainan, pengaturan harga dinamis</td></tr></tbody></table>
<p>Pertanyaan penentu: <i>apakah saya punya contoh jawaban yang benar?</i> Bila ya, supervised. Bila tidak dan ingin menemukan pola, unsupervised. Bila sistem belajar dari umpan balik tindakan, reinforcement.</p>
<h3>Contoh unsupervised: mengelompokkan pelanggan</h3>
<pre class="run"><code>from sklearn.cluster import KMeans
# [jumlah kunjungan per bulan, rata-rata belanja dalam ribuan]
pelanggan = [[1, 20], [2, 25], [1, 30], [10, 150], [12, 160], [11, 140]]
kelompok = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(pelanggan)
print(kelompok)</code></pre>
<p>Tanpa label apa pun, algoritma memisahkan pelanggan jarang-berbelanja-sedikit dan pelanggan rutin-berbelanja-banyak.</p>`,
    ringkasan: ['Supervised belajar dari data berlabel untuk menebak label.', 'Unsupervised menemukan kelompok atau pola tanpa label.', 'Reinforcement belajar strategi dari imbalan atas tindakan.'],
    tugas: '<p>Tulis fungsi <code>jenis_ml(punya_label, ada_imbalan)</code> yang mengembalikan <code>"reinforcement"</code> bila <code>ada_imbalan</code> True, <code>"supervised"</code> bila punya label, selain itu <code>"unsupervised"</code>.</p>',
    starter: 'def jenis_ml(punya_label, ada_imbalan):\n    return ""\n\nprint(jenis_ml(True, False))\n',
    solution: 'def jenis_ml(punya_label, ada_imbalan):\n    if ada_imbalan:\n        return "reinforcement"\n    if punya_label:\n        return "supervised"\n    return "unsupervised"\n\nprint(jenis_ml(True, False))\n',
    test: 'assert jenis_ml(True, False) == "supervised"\nassert jenis_ml(False, False) == "unsupervised"\nassert jenis_ml(False, True) == "reinforcement"',
  }),

  'k1-m5-b3': A({
    judul: 'Klasifikasi dan Regresi',
    tujuan: 'Kamu bisa membedakan masalah klasifikasi dan regresi dari jenis targetnya, lalu melatih contoh keduanya.',
    isi: `<h3>Dibedakan oleh target</h3>
<ul><li><b>Klasifikasi</b>: target berupa kategori. Contoh: email spam atau bukan, pelanggan akan berhenti atau tidak, jenis bunga.</li>
<li><b>Regresi</b>: target berupa angka kontinu. Contoh: harga rumah, omzet minggu depan, waktu pengiriman.</li></ul>
<p>Algoritma umum klasifikasi: logistic regression, decision tree, KNN, random forest. Regresi: linear regression, decision tree regressor, random forest regressor.</p>
<pre class="run"><code>from sklearn.tree import DecisionTreeClassifier
from sklearn.linear_model import LinearRegression
# Klasifikasi: apakah pelanggan akan membeli lagi? [kunjungan, belanja ribuan]
X = [[1, 20], [2, 25], [10, 150], [12, 160]]
y_kelas = ["tidak", "tidak", "ya", "ya"]
klf = DecisionTreeClassifier(random_state=0).fit(X, y_kelas)
print("Klasifikasi:", klf.predict([[11, 140]])[0])
# Regresi: berapa belanja bulan depan?
y_angka = [22, 27, 155, 170]
reg = LinearRegression().fit(X, y_angka)
print("Regresi:", round(reg.predict([[11, 140]])[0], 1))</code></pre>`,
    ringkasan: ['Klasifikasi menebak kategori, regresi menebak angka.', 'Jenis target menentukan jenis masalah dan algoritmanya.', 'scikit-learn memakai pola fit lalu predict untuk keduanya.'],
    tugas: '<p>Tulis fungsi <code>jenis_masalah(target)</code> yang menerima list nilai target dan mengembalikan <code>"klasifikasi"</code> bila semua nilainya teks atau boolean, dan <code>"regresi"</code> bila semua nilainya angka (int atau float, bukan bool).</p>',
    starter: 'def jenis_masalah(target):\n    return ""\n\nprint(jenis_masalah(["ya", "tidak"]))\n',
    solution: 'def jenis_masalah(target):\n    if all(isinstance(v, (str, bool)) for v in target):\n        return "klasifikasi"\n    return "regresi"\n\nprint(jenis_masalah(["ya", "tidak"]))\n',
    test: 'assert jenis_masalah(["ya", "tidak"]) == "klasifikasi"\nassert jenis_masalah([True, False]) == "klasifikasi"\nassert jenis_masalah([12.5, 30, 41.2]) == "regresi"',
  }),

  'k1-m5-b4': A({
    judul: 'Fitur, Label, dan Pembagian Data Latih dan Uji',
    tujuan: 'Kamu bisa memisahkan fitur dan label lalu membagi data menjadi data latih dan data uji dengan train_test_split.',
    isi: `<h3>Istilah dasar</h3>
<ul><li><b>Fitur</b> (X): kolom masukan yang dipakai model, misalnya jumlah kunjungan dan rata-rata belanja.</li>
<li><b>Label / target</b> (y): kolom yang ingin ditebak, misalnya apakah pelanggan berhenti.</li>
<li><b>Data latih</b>: dipakai model untuk belajar.</li>
<li><b>Data uji</b>: disimpan, tidak dilihat model saat belajar, dipakai menilai kemampuan model pada data baru.</li></ul>
<p>Menilai model dengan data latihnya sendiri seperti menguji murid dengan soal yang kunci jawabannya sudah ia hafal. Umumnya 70 sampai 80 persen data untuk latih, sisanya uji. Gunakan <code>random_state</code> agar pembagian bisa diulang, dan <code>stratify</code> agar proporsi kelas terjaga.</p>
<pre class="run"><code>import pandas as pd
from sklearn.model_selection import train_test_split
df = pd.DataFrame({
    "kunjungan": [1, 2, 1, 10, 12, 11, 3, 9, 2, 13],
    "belanja": [20, 25, 30, 150, 160, 140, 35, 120, 22, 170],
    "loyal": [0, 0, 0, 1, 1, 1, 0, 1, 0, 1],
})
X = df[["kunjungan", "belanja"]]
y = df["loyal"]
X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
print(len(X_latih), "baris latih,", len(X_uji), "baris uji")</code></pre>`,
    ringkasan: ['Fitur adalah masukan model, label adalah yang ditebak.', 'Data uji tidak boleh dilihat model saat belajar.', 'train_test_split dengan random_state dan stratify membuat pembagian bisa diulang dan seimbang.'],
    tugas: '<p>Tulis fungsi <code>pisah(df, label, uji)</code> yang memisahkan fitur (semua kolom selain label) dan label, lalu membagi dengan <code>train_test_split(test_size=uji, random_state=0)</code>. Kembalikan tuple <code>(jumlah_baris_latih, jumlah_baris_uji, daftar_nama_fitur)</code>.</p>',
    starter: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef pisah(df, label, uji):\n    return (0, 0, [])\n\ndf = pd.DataFrame({"a": range(10), "b": range(10), "y": [0, 1] * 5})\nprint(pisah(df, "y", 0.2))\n',
    solution: 'import pandas as pd\nfrom sklearn.model_selection import train_test_split\n\ndef pisah(df, label, uji):\n    X = df.drop(columns=[label])\n    y = df[label]\n    X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=uji, random_state=0)\n    return (len(X_latih), len(X_uji), list(X.columns))\n\ndf = pd.DataFrame({"a": range(10), "b": range(10), "y": [0, 1] * 5})\nprint(pisah(df, "y", 0.2))\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"a": range(10), "b": range(10), "y": [0, 1] * 5})\nassert pisah(df, "y", 0.2) == (8, 2, ["a", "b"])\nassert pisah(df, "y", 0.3) == (7, 3, ["a", "b"])',
  }),

  'k1-m5-b5': A({
    judul: 'Overfitting dan Underfitting',
    tujuan: 'Kamu bisa mengenali overfitting dan underfitting dari perbandingan skor latih dan uji, serta tahu cara mengatasinya.',
    isi: `<h3>Dua kegagalan model</h3>
<ul><li><b>Underfitting</b>: model terlalu sederhana, gagal menangkap pola. Skor latih dan uji sama-sama rendah.</li>
<li><b>Overfitting</b>: model terlalu rumit, menghafal data latih termasuk deraunya. Skor latih sangat tinggi, skor uji jauh lebih rendah.</li>
<li><b>Pas (good fit)</b>: skor latih dan uji sama-sama baik dan berdekatan.</li></ul>
<h3>Cara mengatasi</h3>
<table><thead><tr><th>Masalah</th><th>Solusi</th></tr></thead><tbody>
<tr><td>Underfitting</td><td>model lebih kompleks, fitur lebih informatif, latih lebih lama</td></tr>
<tr><td>Overfitting</td><td>tambah data, sederhanakan model (misalnya batasi kedalaman pohon), regularisasi, validasi silang</td></tr></tbody></table>
<pre class="run"><code>from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
X, y = make_classification(n_samples=300, n_features=8, flip_y=0.2, random_state=0)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.3, random_state=0)
for kedalaman in [1, 3, None]:
    m = DecisionTreeClassifier(max_depth=kedalaman, random_state=0).fit(X_l, y_l)
    print(f"max_depth={kedalaman}: latih {m.score(X_l, y_l):.2f}, uji {m.score(X_u, y_u):.2f}")</code></pre>
<p>Pohon tanpa batas kedalaman mencapai skor latih 1.00 tetapi skor ujinya lebih rendah: tanda overfitting.</p>`,
    ringkasan: ['Underfitting: skor latih dan uji sama-sama rendah.', 'Overfitting: skor latih tinggi, skor uji jauh lebih rendah.', 'Atasi overfitting dengan data lebih banyak, model lebih sederhana, atau regularisasi.'],
    tugas: '<p>Tulis fungsi <code>diagnosis(skor_latih, skor_uji)</code> yang mengembalikan <code>"underfitting"</code> bila kedua skor di bawah 0.7, <code>"overfitting"</code> bila skor latih dikurangi skor uji lebih dari 0.1, selain itu <code>"pas"</code>.</p>',
    starter: 'def diagnosis(skor_latih, skor_uji):\n    return ""\n\nprint(diagnosis(1.0, 0.75))\n',
    solution: 'def diagnosis(skor_latih, skor_uji):\n    if skor_latih < 0.7 and skor_uji < 0.7:\n        return "underfitting"\n    if skor_latih - skor_uji > 0.1:\n        return "overfitting"\n    return "pas"\n\nprint(diagnosis(1.0, 0.75))\n',
    test: 'assert diagnosis(1.0, 0.75) == "overfitting"\nassert diagnosis(0.6, 0.58) == "underfitting"\nassert diagnosis(0.88, 0.85) == "pas"',
  }),

  'k1-m5-b6': A({
    judul: 'Mengevaluasi Model dan Alur Kerja Machine Learning',
    tujuan: 'Kamu bisa menjalankan alur ML lengkap dan menilai model dengan akurasi untuk klasifikasi dan MAE untuk regresi.',
    isi: `<h3>Alur kerja ML</h3>
<ol><li>Rumuskan masalah dan target.</li><li>Kumpulkan dan bersihkan data.</li><li>Pilih fitur dan bagi data latih dan uji.</li><li>Latih model (<code>fit</code>).</li><li>Prediksi data uji (<code>predict</code>) dan evaluasi.</li><li>Perbaiki, lalu pasang model bila sudah memadai.</li></ol>
<h3>Metrik dasar</h3>
<ul><li><b>Akurasi</b> (klasifikasi): persentase tebakan benar. Hati-hati pada data tidak seimbang: bila 95% transaksi normal, model yang selalu menjawab "normal" pun akurasinya 95%.</li>
<li><b>MAE</b> (regresi): rata-rata selisih absolut tebakan dan nilai sebenarnya, dalam satuan target. MAE Rp5.000 artinya rata-rata meleset Rp5.000.</li>
<li>Bandingkan selalu dengan <b>baseline</b> sederhana, misalnya menebak nilai rata-rata atau kelas terbanyak.</li></ul>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score
X, y = load_iris(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.3, random_state=1, stratify=y)
model = KNeighborsClassifier(n_neighbors=5).fit(X_l, y_l)
print("Akurasi uji:", round(accuracy_score(y_u, model.predict(X_u)), 3))</code></pre>`,
    ringkasan: ['Alur ML: masalah, data, pembagian, latih, evaluasi, perbaiki, pasang.', 'Akurasi untuk klasifikasi, MAE untuk regresi.', 'Bandingkan dengan baseline sederhana agar tahu model benar-benar berguna.'],
    tugas: '<p>Tulis fungsi <code>mae(asli, tebakan)</code> yang mengembalikan rata-rata selisih absolut dua list, dibulatkan 2 desimal, dan <code>akurasi(asli, tebakan)</code> yang mengembalikan proporsi tebakan benar dibulatkan 2 desimal.</p>',
    starter: 'def mae(asli, tebakan):\n    return 0.0\n\ndef akurasi(asli, tebakan):\n    return 0.0\n\nprint(mae([10, 20], [12, 17]), akurasi([1, 0, 1], [1, 1, 1]))\n',
    solution: 'def mae(asli, tebakan):\n    return round(sum(abs(a - b) for a, b in zip(asli, tebakan)) / len(asli), 2)\n\ndef akurasi(asli, tebakan):\n    return round(sum(a == b for a, b in zip(asli, tebakan)) / len(asli), 2)\n\nprint(mae([10, 20], [12, 17]), akurasi([1, 0, 1], [1, 1, 1]))\n',
    test: 'assert mae([10, 20], [12, 17]) == 2.5\nassert mae([5, 5, 5], [5, 5, 5]) == 0.0\nassert akurasi([1, 0, 1], [1, 1, 1]) == 0.67\nassert akurasi(["a", "b"], ["a", "b"]) == 1.0',
  }),

  'k1-m5-b7': UJI('Machine Learning untuk Data Science', [
    ['Perbedaan utama machine learning dengan pemrograman biasa adalah...', ['ML tidak memakai data', 'ML menemukan aturan dari contoh data beserta jawabannya', 'ML selalu lebih cepat', 'ML tidak butuh komputer'], 1, 'Pada ML, masukannya data dan jawaban, keluarannya aturan (model).'],
    ['Segmentasi pelanggan tanpa label termasuk...', ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'Regresi'], 1, 'Tidak ada jawaban benar yang diberikan; algoritma mencari kelompok sendiri.'],
    ['Memprediksi harga rumah adalah masalah...', ['Klasifikasi', 'Regresi', 'Clustering', 'Reinforcement'], 1, 'Targetnya angka kontinu.'],
    ['Data uji dipakai untuk...', ['Melatih model', 'Menilai kemampuan model pada data yang belum pernah dilihat', 'Membersihkan data', 'Menambah fitur'], 1, 'Data uji meniru data baru di dunia nyata.'],
    ['Skor latih 0.99 dan skor uji 0.70 menandakan...', ['Underfitting', 'Overfitting', 'Model sempurna', 'Data uji salah'], 1, 'Model menghafal data latih dan gagal menggeneralisasi.'],
    ['Salah satu cara mengatasi overfitting adalah...', ['Menambah data latih', 'Membuang data uji', 'Menambah kedalaman pohon tanpa batas', 'Menilai dengan data latih'], 0, 'Data lebih banyak membuat model sulit menghafal derau.'],
    ['Pada data dengan 95% transaksi normal, akurasi 95% bisa menyesatkan karena...', ['Akurasi selalu salah', 'Model yang selalu menjawab "normal" pun mendapat akurasi itu', 'Data terlalu sedikit', 'MAE lebih tinggi'], 1, 'Pada data tidak seimbang perlu metrik tambahan dan baseline.'],
    ['MAE sebesar 5.000 pada prediksi omzet berarti...', ['Model selalu benar', 'Rata-rata tebakan meleset sekitar Rp5.000', 'Akurasi 5.000%', 'Ada 5.000 data'], 1, 'MAE dinyatakan dalam satuan target.'],
  ]),
});
