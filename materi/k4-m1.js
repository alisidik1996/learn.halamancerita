// Kelas 4 Machine Learning, Modul 1: Hi, Machine Learning!
// Urutan: definisi -> AI/ML/DL -> ML di industri -> jenis pembelajaran -> istilah dasar -> klasifikasi/regresi/clustering -> model pertama KNN
//         -> data latih & uji -> pola fit/predict/score -> keterbatasan ML -> etika -> ujian.
Object.assign(window.MATERI, {
  'k4-m1-b1': A({
    judul: 'Apa Itu Machine Learning',
    tujuan: 'Kamu bisa menjelaskan machine learning, perbedaannya dengan pemrograman berbasis aturan, dan kapan ML layak dipakai.',
    isi: `<h3>Definisi</h3>
<p>Machine learning adalah cabang AI yang membuat komputer <b>belajar pola dari data</b> sehingga bisa membuat prediksi atau keputusan tanpa diprogram aturan satu per satu. Definisi klasik Tom Mitchell: program dikatakan belajar dari pengalaman E untuk tugas T dengan ukuran kinerja P bila kinerjanya pada T, diukur dengan P, meningkat dengan E.</p>
<h3>Kapan memakai ML</h3>
<ul><li>Aturannya terlalu rumit untuk ditulis manual (mengenali tulisan tangan, mendeteksi spam).</li>
<li>Polanya berubah seiring waktu (perilaku penipuan).</li>
<li>Ada cukup data historis beserta jawabannya.</li></ul>
<p>Bila aturannya sederhana dan stabil ("diskon 10% untuk belanja di atas Rp500.000"), aturan biasa lebih murah, jelas, dan mudah dijelaskan.</p>
<pre class="run"><code>from sklearn.tree import DecisionTreeClassifier
# fitur: [panjang_email, jumlah_tautan, ada_kata_hadiah]
X = [[120, 0, 0], [80, 1, 0], [300, 8, 1], [250, 6, 1], [100, 0, 0], [400, 10, 1]]
y = ["bukan spam", "bukan spam", "spam", "spam", "bukan spam", "spam"]
model = DecisionTreeClassifier(random_state=0).fit(X, y)
print(model.predict([[280, 7, 1], [90, 0, 0]]))</code></pre>`,
    ringkasan: ['ML membuat komputer belajar pola dari data untuk memprediksi.', 'ML cocok bila aturan rumit, berubah, dan data historis tersedia.', 'Aturan sederhana dan stabil lebih baik ditulis manual.'],
    tugas: '<p>Tulis fungsi <code>pakai_ml(aturan_rumit, ada_data, pola_berubah)</code> yang mengembalikan <code>True</code> bila ada data dan (aturannya rumit atau polanya berubah).</p>',
    starter: 'def pakai_ml(aturan_rumit, ada_data, pola_berubah):\n    return True\n\nprint(pakai_ml(False, True, False))\n',
    solution: 'def pakai_ml(aturan_rumit, ada_data, pola_berubah):\n    return ada_data and (aturan_rumit or pola_berubah)\n\nprint(pakai_ml(False, True, False))\n',
    test: 'assert pakai_ml(True, True, False) is True and pakai_ml(False, True, True) is True\nassert pakai_ml(False, True, False) is False and pakai_ml(True, False, True) is False',
  }),

  'k4-m1-b2': A({
    judul: 'AI, Machine Learning, dan Deep Learning',
    tujuan: 'Kamu bisa membedakan AI, machine learning, dan deep learning serta contoh masing-masing.',
    isi: `<h3>Lingkaran di dalam lingkaran</h3>
<ul><li><b>Artificial Intelligence (AI)</b>: bidang luas untuk membuat sistem yang berperilaku cerdas, termasuk sistem berbasis aturan.</li>
<li><b>Machine Learning</b>: bagian dari AI yang belajar dari data.</li>
<li><b>Deep Learning</b>: bagian dari ML yang memakai jaringan saraf berlapis banyak; unggul untuk gambar, suara, dan teks, tetapi butuh banyak data dan komputasi.</li></ul>
<table><thead><tr><th>Aspek</th><th>ML klasik</th><th>Deep learning</th></tr></thead><tbody>
<tr><td>Data</td><td>tabel, ratusan sampai jutaan baris</td><td>gambar, teks, suara; biasanya sangat banyak</td></tr>
<tr><td>Fitur</td><td>dirancang manusia (feature engineering)</td><td>dipelajari otomatis</td></tr>
<tr><td>Komputasi</td><td>CPU cukup</td><td>sering butuh GPU</td></tr>
<tr><td>Contoh</td><td>skor kredit, prediksi churn</td><td>pengenalan wajah, penerjemahan, chatbot</td></tr></tbody></table>
<pre class="run"><code>from sklearn.neural_network import MLPClassifier
from sklearn.datasets import load_digits
X, y = load_digits(return_X_y=True)
nn = MLPClassifier(hidden_layer_sizes=(32,), max_iter=300, random_state=0).fit(X[:1500], y[:1500])
print("akurasi jaringan saraf kecil:", round(nn.score(X[1500:], y[1500:]), 3))</code></pre>`,
    ringkasan: ['AI paling luas, ML bagian dari AI, deep learning bagian dari ML.', 'ML klasik unggul di data tabel dengan fitur rancangan manusia.', 'Deep learning unggul di gambar, teks, suara dan butuh banyak data.'],
    tugas: '<p>Tulis fungsi <code>pilih_pendekatan(jenis_data, jumlah_data)</code> yang mengembalikan <code>"deep learning"</code> bila jenis data <code>"gambar"</code>, <code>"teks"</code>, atau <code>"suara"</code> dan jumlah data minimal 10000; selain itu <code>"ml klasik"</code>.</p>',
    starter: 'def pilih_pendekatan(jenis_data, jumlah_data):\n    return "deep learning"\n\nprint(pilih_pendekatan("tabel", 5000))\n',
    solution: 'def pilih_pendekatan(jenis_data, jumlah_data):\n    if jenis_data in ("gambar", "teks", "suara") and jumlah_data >= 10000:\n        return "deep learning"\n    return "ml klasik"\n\nprint(pilih_pendekatan("tabel", 5000))\n',
    test: 'assert pilih_pendekatan("tabel", 5000) == "ml klasik" and pilih_pendekatan("gambar", 50000) == "deep learning"\nassert pilih_pendekatan("teks", 100) == "ml klasik"',
  }),

  'k4-m1-b3': A({
    judul: 'Peran Machine Learning di Industri',
    tujuan: 'Kamu mengenal penerapan ML di berbagai industri dan metrik bisnis yang dipengaruhinya.',
    isi: `<h3>Penerapan per industri</h3>
<table><thead><tr><th>Industri</th><th>Penerapan</th><th>Jenis masalah</th></tr></thead><tbody>
<tr><td>E-commerce</td><td>rekomendasi produk, prediksi permintaan</td><td>rekomendasi, regresi</td></tr>
<tr><td>Perbankan dan fintech</td><td>skor kredit, deteksi penipuan</td><td>klasifikasi, deteksi anomali</td></tr>
<tr><td>Telekomunikasi</td><td>prediksi pelanggan berhenti (churn)</td><td>klasifikasi</td></tr>
<tr><td>Transportasi</td><td>estimasi waktu tiba, tarif dinamis</td><td>regresi</td></tr>
<tr><td>Kesehatan</td><td>deteksi penyakit dari citra medis</td><td>klasifikasi gambar</td></tr>
<tr><td>Pertanian</td><td>prediksi hasil panen dari cuaca</td><td>regresi</td></tr>
<tr><td>Pemasaran</td><td>segmentasi pelanggan</td><td>clustering</td></tr></tbody></table>
<p>Nilai ML diukur dari dampak bisnis: churn turun berapa persen, kerugian penipuan berkurang berapa rupiah, stok terbuang berkurang berapa ton. Model dengan akurasi tinggi tetapi tidak dipakai tidak memberi nilai.</p>
<pre class="run"><code>pelanggan, churn_awal, churn_sesudah, nilai_per_pelanggan = 100_000, 0.05, 0.04, 1_200_000
selamat = pelanggan * (churn_awal - churn_sesudah)
print(f"{selamat:.0f} pelanggan bertahan, nilai Rp{selamat * nilai_per_pelanggan:,.0f}")</code></pre>`,
    ringkasan: ['ML dipakai di e-commerce, perbankan, telekomunikasi, transportasi, kesehatan, dan lainnya.', 'Jenis masalahnya: klasifikasi, regresi, clustering, rekomendasi, anomali.', 'Nilai ML diukur dari dampak bisnis, bukan akurasi saja.'],
    tugas: '<p>Tulis fungsi <code>nilai_pengurangan_churn(pelanggan, churn_awal, churn_baru, nilai)</code> yang mengembalikan nilai rupiah dari pelanggan yang berhasil dipertahankan, dibulatkan ke bilangan bulat.</p>',
    starter: 'def nilai_pengurangan_churn(pelanggan, churn_awal, churn_baru, nilai):\n    return 0\n\nprint(nilai_pengurangan_churn(100000, 0.05, 0.04, 1200000))\n',
    solution: 'def nilai_pengurangan_churn(pelanggan, churn_awal, churn_baru, nilai):\n    return round(pelanggan * (churn_awal - churn_baru) * nilai)\n\nprint(nilai_pengurangan_churn(100000, 0.05, 0.04, 1200000))\n',
    test: 'assert nilai_pengurangan_churn(100000, 0.05, 0.04, 1200000) == 1200000000\nassert nilai_pengurangan_churn(10, 0.1, 0.1, 5) == 0',
  }),

  'k4-m1-b4': A({
    judul: 'Jenis Pembelajaran: Supervised, Unsupervised, Semi-Supervised, dan Reinforcement',
    tujuan: 'Kamu bisa menggolongkan masalah ke jenis pembelajaran yang tepat.',
    isi: `<h3>Empat jenis</h3>
<table><thead><tr><th>Jenis</th><th>Data</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>Supervised</b></td><td>berlabel</td><td>prediksi harga rumah, deteksi spam</td></tr>
<tr><td><b>Unsupervised</b></td><td>tanpa label</td><td>segmentasi pelanggan, reduksi dimensi</td></tr>
<tr><td><b>Semi-supervised</b></td><td>sedikit berlabel, banyak tanpa label</td><td>klasifikasi dokumen saat pelabelan mahal</td></tr>
<tr><td><b>Reinforcement</b></td><td>interaksi lingkungan dan imbalan</td><td>robot, game, sistem rekomendasi adaptif</td></tr></tbody></table>
<p>Supervised paling banyak dipakai di industri. Pelabelan sering menjadi biaya terbesar: label bisa berasal dari riwayat (pelanggan benar-benar berhenti atau tidak) atau dari anotasi manusia.</p>
<pre class="run"><code>from sklearn.cluster import KMeans
from sklearn.linear_model import LogisticRegression
X = [[1, 2], [1, 4], [2, 3], [8, 8], [9, 7], [8, 9]]
print("unsupervised:", KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(X))
y = [0, 0, 0, 1, 1, 1]
print("supervised:", LogisticRegression().fit(X, y).predict([[2, 2], [9, 9]]))</code></pre>`,
    ringkasan: ['Supervised memakai label, unsupervised tidak.', 'Semi-supervised memakai sedikit label dan banyak data tanpa label.', 'Reinforcement belajar dari imbalan atas tindakan.'],
    tugas: '<p>Tulis fungsi <code>jenis_pembelajaran(persen_berlabel, ada_imbalan)</code>: <code>"reinforcement"</code> bila ada imbalan; <code>"supervised"</code> bila persen berlabel 100; <code>"unsupervised"</code> bila 0; selain itu <code>"semi-supervised"</code>.</p>',
    starter: 'def jenis_pembelajaran(persen_berlabel, ada_imbalan):\n    return "supervised"\n\nprint(jenis_pembelajaran(0, False))\n',
    solution: 'def jenis_pembelajaran(persen_berlabel, ada_imbalan):\n    if ada_imbalan:\n        return "reinforcement"\n    if persen_berlabel == 100:\n        return "supervised"\n    if persen_berlabel == 0:\n        return "unsupervised"\n    return "semi-supervised"\n\nprint(jenis_pembelajaran(0, False))\n',
    test: 'assert jenis_pembelajaran(100, False) == "supervised" and jenis_pembelajaran(0, False) == "unsupervised"\nassert jenis_pembelajaran(5, False) == "semi-supervised" and jenis_pembelajaran(0, True) == "reinforcement"',
  }),

  'k4-m1-b5': A({
    judul: 'Istilah Dasar: Sampel, Fitur, Label, Model, Parameter, dan Hyperparameter',
    tujuan: 'Kamu memahami kosakata dasar ML yang dipakai di seluruh kelas.',
    isi: `<h3>Kosakata</h3>
<table><thead><tr><th>Istilah</th><th>Arti</th><th>Contoh (prediksi harga rumah)</th></tr></thead><tbody>
<tr><td>Sampel / observasi</td><td>satu baris data</td><td>satu rumah</td></tr>
<tr><td>Fitur (X)</td><td>kolom masukan</td><td>luas, jumlah kamar, lokasi</td></tr>
<tr><td>Label / target (y)</td><td>yang diprediksi</td><td>harga</td></tr>
<tr><td>Model</td><td>fungsi hasil belajar yang memetakan X ke y</td><td>harga ≈ 8 × luas + 50</td></tr>
<tr><td>Parameter</td><td>nilai yang dipelajari dari data</td><td>angka 8 dan 50</td></tr>
<tr><td>Hyperparameter</td><td>pengaturan yang dipilih sebelum belajar</td><td>kedalaman pohon, jumlah tetangga</td></tr>
<tr><td>Pelatihan (training)</td><td>proses mencari parameter terbaik</td><td><code>fit</code></td></tr>
<tr><td>Inferensi</td><td>memakai model untuk data baru</td><td><code>predict</code></td></tr></tbody></table>
<pre class="run"><code>from sklearn.linear_model import LinearRegression
from sklearn.neighbors import KNeighborsRegressor
X = [[36], [45], [60], [72]]; y = [338, 410, 530, 626]
lin = LinearRegression().fit(X, y)
print("parameter dipelajari:", round(lin.coef_[0], 2), round(lin.intercept_, 2))
knn = KNeighborsRegressor(n_neighbors=2)          # hyperparameter dipilih manusia
print("hyperparameter:", knn.get_params()["n_neighbors"])</code></pre>`,
    ringkasan: ['Sampel adalah baris, fitur adalah masukan, label adalah yang diprediksi.', 'Parameter dipelajari dari data, hyperparameter dipilih sebelum belajar.', 'fit melatih, predict melakukan inferensi.'],
    tugas: '<p>Tulis fungsi <code>jenis_nilai(nama)</code> yang mengembalikan <code>"hyperparameter"</code> untuk <code>"n_neighbors"</code>, <code>"max_depth"</code>, <code>"C"</code>, <code>"learning_rate"</code>, dan <code>"parameter"</code> untuk <code>"coef_"</code>, <code>"intercept_"</code>, <code>"cluster_centers_"</code>. Lainnya <code>None</code>.</p>',
    starter: 'def jenis_nilai(nama):\n    return None\n\nprint(jenis_nilai("coef_"))\n',
    solution: 'def jenis_nilai(nama):\n    if nama in ("n_neighbors", "max_depth", "C", "learning_rate"):\n        return "hyperparameter"\n    if nama in ("coef_", "intercept_", "cluster_centers_"):\n        return "parameter"\n    return None\n\nprint(jenis_nilai("coef_"))\n',
    test: 'assert jenis_nilai("coef_") == "parameter" and jenis_nilai("max_depth") == "hyperparameter"\nassert jenis_nilai("C") == "hyperparameter" and jenis_nilai("x") is None',
  }),

  'k4-m1-b6': A({
    judul: 'Tiga Tugas Utama: Klasifikasi, Regresi, dan Clustering',
    tujuan: 'Kamu bisa mengenali tugas ML dari pertanyaan bisnisnya.',
    isi: `<h3>Mengenali tugas dari pertanyaan</h3>
<table><thead><tr><th>Pertanyaan</th><th>Tugas</th><th>Keluaran</th></tr></thead><tbody>
<tr><td>Apakah transaksi ini penipuan?</td><td>klasifikasi biner</td><td>ya/tidak</td></tr>
<tr><td>Jenis bunga apa ini?</td><td>klasifikasi multikelas</td><td>satu dari beberapa kelas</td></tr>
<tr><td>Berapa harga rumah ini?</td><td>regresi</td><td>angka kontinu</td></tr>
<tr><td>Berapa permintaan minggu depan?</td><td>regresi (time series)</td><td>angka</td></tr>
<tr><td>Kelompok pelanggan apa saja yang ada?</td><td>clustering</td><td>nomor kelompok</td></tr></tbody></table>
<p>Satu masalah bisa dirumuskan beberapa cara. "Berapa hari pelanggan akan bertahan?" adalah regresi, sedangkan "apakah pelanggan berhenti dalam 30 hari?" adalah klasifikasi. Pilih rumusan yang paling mudah ditindaklanjuti bisnis.</p>
<pre class="run"><code>from sklearn.datasets import load_iris, load_diabetes
from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor
Xi, yi = load_iris(return_X_y=True)
Xd, yd = load_diabetes(return_X_y=True)
print("klasifikasi:", DecisionTreeClassifier(max_depth=3, random_state=0).fit(Xi, yi).predict(Xi[:3]))
print("regresi:", DecisionTreeRegressor(max_depth=3, random_state=0).fit(Xd, yd).predict(Xd[:3]).round(1))</code></pre>`,
    ringkasan: ['Klasifikasi memprediksi kategori, regresi memprediksi angka.', 'Clustering menemukan kelompok tanpa label.', 'Rumusan masalah menentukan tugasnya; pilih yang mudah ditindaklanjuti.'],
    tugas: '<p>Tulis fungsi <code>tugas_ml(punya_label, target_angka)</code> yang mengembalikan <code>"clustering"</code> bila tidak punya label, <code>"regresi"</code> bila target berupa angka, selain itu <code>"klasifikasi"</code>.</p>',
    starter: 'def tugas_ml(punya_label, target_angka):\n    return "klasifikasi"\n\nprint(tugas_ml(False, False))\n',
    solution: 'def tugas_ml(punya_label, target_angka):\n    if not punya_label:\n        return "clustering"\n    return "regresi" if target_angka else "klasifikasi"\n\nprint(tugas_ml(False, False))\n',
    test: 'assert tugas_ml(False, False) == "clustering" and tugas_ml(True, True) == "regresi" and tugas_ml(True, False) == "klasifikasi"',
  }),

  'k4-m1-b7': A({
    judul: 'Model Pertama: K-Nearest Neighbors',
    tujuan: 'Kamu memahami cara kerja KNN dan bisa melatih serta memakai KNN dengan scikit-learn.',
    isi: `<h3>Cara kerja KNN</h3>
<p>K-Nearest Neighbors memprediksi data baru dengan melihat <b>k tetangga terdekat</b> di data latih. Klasifikasi memakai suara terbanyak, regresi memakai rata-rata tetangga. KNN tidak benar-benar "belajar" parameter; ia menyimpan data latih (lazy learner), sehingga prediksi melambat bila data sangat besar.</p>
<ul><li>k kecil: peka derau (overfitting). k besar: terlalu halus (underfitting).</li>
<li>Jarak dipengaruhi skala fitur, jadi standarkan fitur lebih dulu (Modul 6).</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.neighbors import KNeighborsClassifier
X = np.array([[1, 1], [1, 2], [2, 1], [6, 6], [6, 7], [7, 6]])
y = np.array(["A", "A", "A", "B", "B", "B"])
baru = np.array([2, 2])
jarak = np.linalg.norm(X - baru, axis=1)
terdekat = np.argsort(jarak)[:3]
print("tetangga:", y[terdekat], "jarak:", jarak[terdekat].round(2))
knn = KNeighborsClassifier(n_neighbors=3).fit(X, y)
print(knn.predict([[2, 2], [5, 5]]), knn.predict_proba([[4, 4]]))</code></pre>`,
    ringkasan: ['KNN memprediksi dari k tetangga terdekat: suara terbanyak atau rata-rata.', 'k kecil peka derau, k besar terlalu halus.', 'KNN berbasis jarak sehingga skala fitur sangat berpengaruh.'],
    tugas: '<p>Tulis fungsi <code>knn_manual(X, y, titik, k)</code> tanpa scikit-learn yang mengembalikan kelas terbanyak di antara k tetangga terdekat (jarak Euclidean).</p>',
    starter: 'def knn_manual(X, y, titik, k):\n    return y[0]\n\nprint(knn_manual([[1, 1], [6, 6], [7, 6]], ["A", "B", "B"], [6, 5], 1))\n',
    solution: 'from collections import Counter\n\ndef knn_manual(X, y, titik, k):\n    jarak = sorted((sum((a - b) ** 2 for a, b in zip(x, titik)) ** 0.5, label) for x, label in zip(X, y))\n    return Counter(label for _, label in jarak[:k]).most_common(1)[0][0]\n\nprint(knn_manual([[1, 1], [6, 6], [7, 6]], ["A", "B", "B"], [6, 5], 1))\n',
    test: 'X = [[1, 1], [1, 2], [2, 1], [6, 6], [6, 7], [7, 6]]\ny = ["A", "A", "A", "B", "B", "B"]\nassert knn_manual(X, y, [2, 2], 3) == "A" and knn_manual(X, y, [6, 5], 3) == "B"',
  }),

  'k4-m1-b8': A({
    judul: 'Data Latih dan Data Uji: Menilai Model dengan Jujur',
    tujuan: 'Kamu bisa membagi data latih dan uji dengan train_test_split dan memahami kenapa menilai di data latih menyesatkan.',
    isi: `<h3>Generalisasi</h3>
<p>Tujuan model adalah bekerja baik pada <b>data baru</b>, bukan menghafal data latih. Karena itu sebagian data disisihkan sebagai <b>data uji</b> yang tidak pernah dilihat saat pelatihan. Skor di data uji memperkirakan kinerja di dunia nyata.</p>
<ul><li><code>test_size=0.2</code>: 20% untuk uji (umumnya 20 sampai 30%).</li>
<li><code>random_state</code>: pembagian bisa diulang.</li>
<li><code>stratify=y</code>: proporsi kelas sama di latih dan uji, penting untuk kelas tidak seimbang.</li></ul>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
X, y = load_breast_cancer(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
m = KNeighborsClassifier(n_neighbors=1).fit(X_l, y_l)
print("skor latih:", round(m.score(X_l, y_l), 3), "skor uji:", round(m.score(X_u, y_u), 3))
print("proporsi kelas 1 latih/uji:", round(y_l.mean(), 3), round(y_u.mean(), 3))</code></pre>
<p>Dengan k = 1, skor latih pasti 1.0 karena setiap titik adalah tetangga terdekat dirinya sendiri. Skor uji yang lebih rendah adalah gambaran yang jujur.</p>`,
    ringkasan: ['Model dinilai di data uji yang tidak dilihat saat pelatihan.', 'train_test_split dengan test_size, random_state, dan stratify.', 'Skor latih yang sempurna bukan bukti model bagus.'],
    tugas: '<p>Tulis fungsi <code>skor_uji(X, y, k)</code> yang membagi data (test_size=0.25, random_state=0, stratify=y), melatih KNN dengan k tetangga, dan mengembalikan akurasi uji dibulatkan 3 desimal.</p>',
    starter: 'from sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef skor_uji(X, y, k):\n    return 0.0\n',
    solution: 'from sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef skor_uji(X, y, k):\n    X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    return round(KNeighborsClassifier(n_neighbors=k).fit(X_l, y_l).score(X_u, y_u), 3)\n',
    test: 'from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\ns = skor_uji(X, y, 5)\nassert 0.85 <= s <= 1.0',
  }),

  'k4-m1-b9': A({
    judul: 'Pola Kerja scikit-learn: fit, predict, dan score',
    tujuan: 'Kamu bisa memakai pola yang sama untuk berbagai model dan menukar model dengan mudah.',
    isi: `<h3>Tiga langkah yang sama</h3>
<ol><li><b>Buat</b> objek model dengan hyperparameternya.</li><li><b>fit(X_latih, y_latih)</b> untuk melatih.</li><li><b>predict(X_baru)</b> untuk memprediksi, <b>score(X_uji, y_uji)</b> untuk menilai (akurasi untuk klasifikasi, R² untuk regresi).</li></ol>
<p>Karena semua model punya API yang sama (polimorfisme), membandingkan banyak model cukup dengan loop.</p>
<pre class="run"><code>from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.naive_bayes import GaussianNB
X, y = load_wine(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.3, random_state=1, stratify=y)
for model in [KNeighborsClassifier(), DecisionTreeClassifier(random_state=1), RandomForestClassifier(random_state=1), GaussianNB()]:
    model.fit(X_l, y_l)
    print(f"{type(model).__name__:25} {model.score(X_u, y_u):.3f}")</code></pre>`,
    ringkasan: ['Semua model scikit-learn memakai pola buat, fit, predict, score.', 'score memberi akurasi (klasifikasi) atau R² (regresi).', 'API seragam memudahkan membandingkan banyak model.'],
    tugas: '<p>Tulis fungsi <code>model_terbaik(models, X_l, y_l, X_u, y_u)</code> yang melatih setiap model di dictionary <code>{nama: model}</code> dan mengembalikan nama model dengan skor uji tertinggi.</p>',
    starter: 'def model_terbaik(models, X_l, y_l, X_u, y_u):\n    return list(models)[0]\n',
    solution: 'def model_terbaik(models, X_l, y_l, X_u, y_u):\n    skor = {nama: m.fit(X_l, y_l).score(X_u, y_u) for nama, m in models.items()}\n    return max(skor, key=skor.get)\n',
    test: 'from sklearn.datasets import load_iris\nfrom sklearn.dummy import DummyClassifier\nfrom sklearn.neighbors import KNeighborsClassifier\nX, y = load_iris(return_X_y=True)\nm = {"dummy": DummyClassifier(), "knn": KNeighborsClassifier()}\nassert model_terbaik(m, X[::2], y[::2], X[1::2], y[1::2]) == "knn"',
  }),

  'k4-m1-b10': A({
    judul: 'Keterbatasan Machine Learning',
    tujuan: 'Kamu memahami batasan ML: kebutuhan data, korelasi bukan sebab-akibat, pergeseran data, dan ketidakpastian prediksi.',
    isi: `<h3>ML bukan sihir</h3>
<ul><li><b>Butuh data yang cukup dan relevan</b>: model tidak bisa belajar pola yang tidak ada di data.</li>
<li><b>Garbage in, garbage out</b>: data kotor atau bias menghasilkan model buruk.</li>
<li><b>Korelasi bukan sebab-akibat</b>: model menemukan asosiasi; ia tidak tahu apakah fitur menyebabkan target.</li>
<li><b>Pergeseran data (drift)</b>: perilaku dunia berubah, model lama memburuk dan perlu dilatih ulang.</li>
<li><b>Ekstrapolasi</b>: di luar rentang data latih, prediksi bisa sangat keliru.</li>
<li><b>Interpretasi</b>: model kompleks sulit dijelaskan.</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.tree import DecisionTreeRegressor
from sklearn.linear_model import LinearRegression
X = np.arange(0, 10).reshape(-1, 1); y = 3 * X.ravel() + 5
pohon = DecisionTreeRegressor().fit(X, y)
garis = LinearRegression().fit(X, y)
print("di dalam rentang (x=5):", pohon.predict([[5]]), garis.predict([[5]]))
print("di luar rentang (x=50):", pohon.predict([[50]]), garis.predict([[50]]))</code></pre>
<p>Pohon keputusan tidak bisa memprediksi di atas nilai tertinggi yang pernah ia lihat: untuk x = 50 ia tetap menjawab 32, padahal polanya 155.</p>`,
    ringkasan: ['ML butuh data cukup, bersih, dan relevan.', 'Model menemukan korelasi, bukan sebab-akibat.', 'Waspadai drift dan prediksi di luar rentang data latih.'],
    tugas: '<p>Tulis fungsi <code>di_luar_rentang(X_latih, x_baru)</code> yang mengembalikan <code>True</code> bila nilai satu fitur <code>x_baru</code> lebih kecil dari minimum atau lebih besar dari maksimum list <code>X_latih</code>.</p>',
    starter: 'def di_luar_rentang(X_latih, x_baru):\n    return False\n\nprint(di_luar_rentang([0, 9], 50))\n',
    solution: 'def di_luar_rentang(X_latih, x_baru):\n    return x_baru < min(X_latih) or x_baru > max(X_latih)\n\nprint(di_luar_rentang([0, 9], 50))\n',
    test: 'assert di_luar_rentang([0, 9], 50) is True and di_luar_rentang([0, 9], 5) is False and di_luar_rentang([0, 9], -1) is True',
  }),

  'k4-m1-b11': A({
    judul: 'Etika dan Dampak Model Machine Learning',
    tujuan: 'Kamu memahami risiko bias, privasi, dan transparansi pada model ML serta cara dasar memeriksanya.',
    isi: `<h3>Model memengaruhi manusia</h3>
<p>Model menentukan siapa yang mendapat pinjaman, iklan apa yang muncul, atau lamaran mana yang dibaca. Kesalahan model bisa merugikan kelompok tertentu.</p>
<ul><li><b>Bias data</b>: model rekrutmen yang belajar dari data lama bisa meniru diskriminasi.</li>
<li><b>Fitur sensitif</b>: jenis kelamin, agama, suku, atau proksinya (misalnya kode pos) perlu diperiksa.</li>
<li><b>Privasi</b>: patuhi UU Pelindungan Data Pribadi; minimalkan data pribadi.</li>
<li><b>Transparansi</b>: jelaskan alasan keputusan dan sediakan jalur keberatan.</li></ul>
<h3>Memeriksa keadilan sederhana</h3>
<p>Bandingkan tingkat keputusan positif antar kelompok. Rasio yang jauh dari 1 (aturan 80%: di bawah 0.8) menandakan perlu ditinjau.</p>
<pre class="run"><code>import pandas as pd
hasil = pd.DataFrame({"kelompok": ["A"] * 5 + ["B"] * 5, "disetujui": [1, 1, 1, 0, 1, 1, 0, 0, 1, 0]})
tingkat = hasil.groupby("kelompok")["disetujui"].mean()
print(tingkat)
print("rasio dampak:", round(tingkat.min() / tingkat.max(), 2))</code></pre>`,
    ringkasan: ['Model bisa meniru bias dari data historis.', 'Periksa fitur sensitif dan proksinya, jaga privasi, jelaskan keputusan.', 'Bandingkan tingkat keputusan positif antar kelompok (aturan 80%).'],
    tugas: '<p>Tulis fungsi <code>rasio_dampak(kelompok, keputusan)</code> yang menerima dua list sejajar dan mengembalikan rasio tingkat keputusan positif terendah dibagi tertinggi antar kelompok, dibulatkan 2 desimal.</p>',
    starter: 'def rasio_dampak(kelompok, keputusan):\n    return 1.0\n',
    solution: 'def rasio_dampak(kelompok, keputusan):\n    kumpul = {}\n    for g, k in zip(kelompok, keputusan):\n        kumpul.setdefault(g, []).append(k)\n    tingkat = [sum(v) / len(v) for v in kumpul.values()]\n    return round(min(tingkat) / max(tingkat), 2)\n',
    test: 'assert rasio_dampak(["A"] * 5 + ["B"] * 5, [1, 1, 1, 0, 1, 1, 0, 0, 1, 0]) == 0.5\nassert rasio_dampak(["A", "B"], [1, 1]) == 1.0',
  }),

  'k4-m1-b12': UJI('Hi, Machine Learning!', [
    ['Machine learning paling tepat dipakai bila...', ['Aturannya sederhana dan tetap', 'Polanya rumit dan ada data historis', 'Tidak ada data', 'Hanya butuh satu perhitungan'], 1, 'ML belajar pola rumit dari contoh data.'],
    ['Deep learning adalah...', ['Lebih luas dari AI', 'Bagian dari ML yang memakai jaringan saraf berlapis', 'Sinonim statistik', 'Sistem aturan'], 1, 'AI mencakup ML, dan ML mencakup deep learning.'],
    ['Segmentasi pelanggan tanpa label adalah contoh...', ['Supervised', 'Unsupervised', 'Reinforcement', 'Regresi'], 1, 'Tidak ada label; algoritma menemukan kelompok sendiri.'],
    ['Nilai yang dipilih sebelum pelatihan, seperti jumlah tetangga KNN, disebut...', ['Parameter', 'Hyperparameter', 'Label', 'Fitur'], 1, 'Parameter dipelajari dari data, hyperparameter dipilih manusia.'],
    ['Memprediksi waktu tiba pengemudi adalah tugas...', ['Klasifikasi', 'Regresi', 'Clustering', 'Reinforcement'], 1, 'Targetnya angka kontinu.'],
    ['KNN dengan k = 1 cenderung...', ['Underfitting', 'Overfitting karena peka derau', 'Selalu terbaik', 'Tidak bisa dipakai'], 1, 'Satu tetangga membuat prediksi sangat dipengaruhi titik individual.'],
    ['Kenapa model dinilai pada data uji?', ['Lebih cepat', 'Memperkirakan kinerja pada data baru secara jujur', 'Data latih rusak', 'Aturan scikit-learn'], 1, 'Data uji tidak pernah dilihat model saat pelatihan.'],
    ['stratify=y pada train_test_split bertujuan...', ['Mengacak fitur', 'Menjaga proporsi kelas di data latih dan uji', 'Menambah data', 'Menghapus duplikat'], 1, 'Penting terutama untuk kelas tidak seimbang.'],
    ['Pernyataan yang benar tentang hasil model ML adalah...', ['Model membuktikan sebab-akibat', 'Model menemukan asosiasi, bukan otomatis sebab-akibat', 'Model selalu benar di luar rentang data', 'Model tidak perlu dilatih ulang'], 1, 'Kausalitas butuh desain eksperimen atau analisis khusus.'],
    ['Aturan 80% dalam pemeriksaan keadilan membandingkan...', ['Akurasi latih dan uji', 'Tingkat keputusan positif antar kelompok', 'Jumlah fitur', 'Ukuran data'], 1, 'Rasio di bawah 0.8 menandakan perlu ditinjau.'],
  ]),
});
