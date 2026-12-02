// Kelas 4 (ML), Modul 5: Unsupervised Learning - Clustering (12 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m5-b1': ART(
    'Kamu memahami clustering sebagai pengelompokan data tanpa label dan bisa mengelompokkan indeks berdasarkan hasilnya.',
    `<h3>Mencari kelompok alami</h3>
<p>Clustering mengelompokkan sampel yang mirip tanpa memakai label. Hasilnya berupa nomor cluster per sampel. Kegunaannya: segmentasi pelanggan, pengelompokan dokumen, kompresi gambar, dan eksplorasi data. Karena tidak ada jawaban benar, kualitas dinilai dari kemiripan di dalam kelompok, keterpisahan antar kelompok, dan kebermaknaan bagi bisnis.</p>
<pre class="run"><code>label = [0, 1, 0, 2, 1, 0]
kelompok = {}
for i, c in enumerate(label):
    kelompok.setdefault(c, []).append(i)
print(kelompok)</code></pre>`,
    ['Clustering mengelompokkan data mirip tanpa label.', 'Hasilnya nomor cluster untuk setiap sampel.', 'Kualitas dinilai dari kemiripan dalam kelompok, keterpisahan antar kelompok, dan makna bisnis.'],
    '<p>Tulis <code>kelompok_dari_label(label)</code> yang mengembalikan dictionary nomor cluster ke list indeks sampel (urutan naik).</p>',
    'def kelompok_dari_label(label):\n    return {}\n\nprint(kelompok_dari_label([0, 1, 0]))\n',
    'def kelompok_dari_label(label):\n    hasil = {}\n    for i, c in enumerate(label):\n        hasil.setdefault(c, []).append(i)\n    return hasil\n\nprint(kelompok_dari_label([0, 1, 0]))\n',
    'assert kelompok_dari_label([0, 1, 0, 2, 1, 0]) == {0: [0, 2, 5], 1: [1, 4], 2: [3]}\nassert kelompok_dari_label([]) == {}'),

  'k4-m5-b2': ART(
    'Kamu memahami gagasan k-means dan bisa menetapkan tiap titik ke pusat cluster terdekat.',
    `<h3>K-means: pusat dan tetangga</h3>
<p>K-means membagi data menjadi <b>k</b> cluster. Setiap cluster diwakili <b>centroid</b> (titik pusat). Langkah: (1) pilih k centroid awal, (2) <b>tetapkan</b> tiap titik ke centroid terdekat, (3) <b>perbarui</b> centroid menjadi rata-rata anggotanya, (4) ulangi sampai tidak berubah. Langkah penetapan ini yang kita latih dulu.</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 1], [2, 1], [8, 8], [9, 9]])
pusat = np.array([[0, 0], [10, 10]])
jarak = np.linalg.norm(X[:, None, :] - pusat[None, :, :], axis=2)
print(jarak.argmin(axis=1))</code></pre>`,
    ['K-means membagi data menjadi k cluster dengan centroid sebagai pusat.', 'Langkah berulang: tetapkan titik ke centroid terdekat, lalu perbarui centroid.', 'Berhenti ketika penetapan tidak berubah.'],
    '<p>Tulis <code>tetapkan(X, pusat)</code> yang mengembalikan list indeks pusat terdekat (jarak Euclid) untuk tiap titik di <code>X</code>.</p>',
    'import numpy as np\n\ndef tetapkan(X, pusat):\n    return []\n\nprint(tetapkan([[1, 1]], [[0, 0], [9, 9]]))\n',
    'import numpy as np\n\ndef tetapkan(X, pusat):\n    X, pusat = np.array(X, dtype=float), np.array(pusat, dtype=float)\n    jarak = np.linalg.norm(X[:, None, :] - pusat[None, :, :], axis=2)\n    return [int(i) for i in jarak.argmin(axis=1)]\n\nprint(tetapkan([[1, 1]], [[0, 0], [9, 9]]))\n',
    'assert tetapkan([[1, 1], [2, 1], [8, 8], [9, 9]], [[0, 0], [10, 10]]) == [0, 0, 1, 1]\nassert tetapkan([[5, 5]], [[0, 0], [10, 10], [5, 6]]) == [2]'),

  'k4-m5-b3': ART(
    'Kamu bisa memperbarui centroid sebagai rata-rata anggota tiap cluster.',
    `<h3>Langkah pembaruan</h3>
<p>Setelah titik ditetapkan, centroid baru adalah <b>rata-rata</b> koordinat semua anggotanya. Cluster yang kosong perlu penanganan khusus (misalnya centroid dibiarkan atau diinisialisasi ulang).</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 1], [2, 1], [8, 8], [9, 9]])
label = np.array([0, 0, 1, 1])
print([X[label == c].mean(axis=0) for c in [0, 1]])</code></pre>`,
    ['Centroid baru adalah rata-rata koordinat anggota cluster.', 'Cluster kosong perlu penanganan khusus.', 'Pembaruan dan penetapan dilakukan bergantian.'],
    '<p>Tulis <code>hitung_pusat(X, label, k)</code> yang mengembalikan list k centroid (tiap centroid list float dibulatkan 2 desimal). Bila sebuah cluster kosong, centroid-nya <code>None</code>.</p>',
    'def hitung_pusat(X, label, k):\n    return []\n\nprint(hitung_pusat([[1, 1]], [0], 1))\n',
    'import numpy as np\n\ndef hitung_pusat(X, label, k):\n    X, label = np.array(X, dtype=float), np.array(label)\n    hasil = []\n    for c in range(k):\n        anggota = X[label == c]\n        hasil.append(None if len(anggota) == 0 else [round(float(v), 2) for v in anggota.mean(axis=0)])\n    return hasil\n\nprint(hitung_pusat([[1, 1]], [0], 1))\n',
    'assert hitung_pusat([[1, 1], [2, 1], [8, 8], [9, 9]], [0, 0, 1, 1], 2) == [[1.5, 1.0], [8.5, 8.5]]\nassert hitung_pusat([[1, 2]], [0], 2) == [[1.0, 2.0], None]'),

  'k4-m5-b4': ART(
    'Kamu bisa menjalankan k-means lengkap dan memahami bahwa hasilnya bergantung pada inisialisasi.',
    `<h3>K-means penuh</h3>
<p>Ulangi penetapan dan pembaruan sampai centroid stabil. Hasil bergantung pada centroid awal, dan bisa terjebak pada solusi kurang baik (optimum lokal). Karena itu scikit-learn menjalankannya berkali-kali (<code>n_init</code>) dan memakai inisialisasi pintar <code>k-means++</code>.</p>
<pre class="run"><code>from sklearn.cluster import KMeans
import numpy as np
X = np.array([[1, 1], [2, 1], [1, 2], [8, 8], [9, 9], [8, 9]])
m = KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)
print(sorted(m.cluster_centers_.round(2).tolist()))</code></pre>`,
    ['K-means mengulang penetapan dan pembaruan sampai stabil.', 'Hasil bergantung pada inisialisasi dan bisa terjebak optimum lokal.', 'scikit-learn memakai k-means++ dan beberapa percobaan (n_init).'],
    '<p>Tulis <code>kmeans(X, pusat_awal, maks_iter)</code> yang menjalankan penetapan lalu pembaruan berulang (berhenti bila penetapan tak berubah atau mencapai <code>maks_iter</code>). Kembalikan list centroid akhir (list float, 2 desimal). Cluster kosong mempertahankan centroid lamanya.</p>',
    'import numpy as np\n\ndef kmeans(X, pusat_awal, maks_iter=100):\n    return pusat_awal\n\nprint(kmeans([[1, 1], [9, 9]], [[0, 0], [10, 10]]))\n',
    'import numpy as np\n\ndef kmeans(X, pusat_awal, maks_iter=100):\n    X = np.array(X, dtype=float)\n    pusat = np.array(pusat_awal, dtype=float)\n    label = None\n    for _ in range(maks_iter):\n        baru = np.linalg.norm(X[:, None, :] - pusat[None, :, :], axis=2).argmin(axis=1)\n        if label is not None and (baru == label).all():\n            break\n        label = baru\n        for c in range(len(pusat)):\n            if (label == c).any():\n                pusat[c] = X[label == c].mean(axis=0)\n    return [[round(float(v), 2) for v in p] for p in pusat]\n\nprint(kmeans([[1, 1], [9, 9]], [[0, 0], [10, 10]]))\n',
    'X = [[1, 1], [2, 1], [1, 2], [8, 8], [9, 9], [8, 9]]\nassert kmeans(X, [[0, 0], [10, 10]]) == [[1.33, 1.33], [8.33, 8.67]]\nassert kmeans(X, [[0, 0], [10, 10]], 0) == [[0.0, 0.0], [10.0, 10.0]]\nassert kmeans([[1, 1]], [[0, 0], [50, 50]]) == [[1.0, 1.0], [50.0, 50.0]]'),

  'k4-m5-b5': ART(
    'Kamu bisa menghitung inersia dan memakai metode elbow untuk memilih jumlah cluster.',
    `<h3>Memilih k</h3>
<p><b>Inersia</b> adalah jumlah kuadrat jarak tiap titik ke centroid clusternya. Makin besar k, inersia makin kecil (k = jumlah sampel memberi inersia 0), jadi kita tidak mencari inersia terkecil. <b>Metode elbow</b>: plot inersia terhadap k dan pilih titik "siku" tempat penurunan mulai melandai.</p>
<pre class="run"><code>from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
X, _ = make_blobs(n_samples=150, centers=3, random_state=0)
for k in range(1, 6):
    print(k, round(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_))</code></pre>`,
    ['Inersia adalah jumlah kuadrat jarak titik ke centroid-nya.', 'Inersia selalu turun saat k naik, jadi cari "siku" kurvanya.', 'Pilihan k juga harus masuk akal bagi bisnis.'],
    '<p>Tulis <code>inersia(X, label, pusat)</code> yang mengembalikan jumlah kuadrat jarak Euclid tiap titik ke pusat clusternya (<code>pusat[label[i]]</code>), dibulatkan 3 desimal.</p>',
    'def inersia(X, label, pusat):\n    return 0.0\n\nprint(inersia([[0, 0]], [0], [[1, 1]]))\n',
    'import numpy as np\n\ndef inersia(X, label, pusat):\n    X, pusat = np.array(X, dtype=float), np.array(pusat, dtype=float)\n    return round(float(sum(((X[i] - pusat[l]) ** 2).sum() for i, l in enumerate(label))), 3)\n\nprint(inersia([[0, 0]], [0], [[1, 1]]))\n',
    'assert inersia([[1, 1], [2, 1], [8, 8], [9, 9]], [0, 0, 1, 1], [[1.5, 1.0], [8.5, 8.5]]) == 1.5\nassert inersia([[3, 4]], [0], [[0, 0]]) == 25.0'),

  'k4-m5-b6': ART(
    'Kamu memahami silhouette score untuk menilai kualitas cluster tanpa label.',
    `<h3>Silhouette</h3>
<p>Untuk tiap titik: <code>a</code> = rata-rata jarak ke anggota clusternya sendiri, <code>b</code> = rata-rata jarak ke cluster terdekat lainnya. Silhouette = <code>(b - a) / max(a, b)</code>. Nilai dekat 1 berarti titik cocok di clusternya, dekat 0 berarti di perbatasan, negatif berarti mungkin salah cluster. Rata-rata seluruh titik menilai kualitas clustering dan membantu memilih k.</p>
<pre class="run"><code>from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score
X, _ = make_blobs(n_samples=150, centers=3, random_state=0)
for k in [2, 3, 4]:
    lab = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)
    print(k, round(silhouette_score(X, lab), 3))</code></pre>`,
    ['Silhouette = (b - a) / max(a, b) dengan a jarak dalam cluster dan b jarak ke cluster terdekat lain.', 'Mendekati 1 bagus, dekat 0 di perbatasan, negatif mungkin salah cluster.', 'Rata-rata silhouette membantu memilih k.'],
    '<p>Tulis <code>silhouette_titik(a, b)</code> yang mengembalikan <code>(b - a) / max(a, b)</code> dibulatkan 4 desimal (0.0 bila keduanya 0).</p>',
    'def silhouette_titik(a, b):\n    return 0.0\n\nprint(silhouette_titik(1, 3))\n',
    'def silhouette_titik(a, b):\n    m = max(a, b)\n    return 0.0 if m == 0 else round((b - a) / m, 4)\n\nprint(silhouette_titik(1, 3))\n',
    'assert silhouette_titik(1, 3) == 0.6667\nassert silhouette_titik(2, 2) == 0.0\nassert silhouette_titik(4, 2) == -0.5\nassert silhouette_titik(0, 0) == 0.0'),

  'k4-m5-b7': ART(
    'Kamu memahami hierarchical clustering dan ukuran jarak antar cluster (linkage).',
    `<h3>Dari bawah ke atas</h3>
<p>Hierarchical (agglomerative) clustering memulai dengan tiap titik sebagai cluster sendiri, lalu berulang menggabungkan dua cluster terdekat sampai tersisa satu. Hasilnya <b>dendrogram</b>; dengan memotongnya pada ketinggian tertentu kita mendapat jumlah cluster. Jarak antar cluster ditentukan <b>linkage</b>: <i>single</i> (jarak terdekat antar anggota), <i>complete</i> (terjauh), <i>average</i>, atau <i>ward</i>. Tidak perlu menentukan k di awal, tetapi lambat untuk data besar.</p>
<pre class="run"><code>from sklearn.cluster import AgglomerativeClustering
import numpy as np
X = np.array([[1, 1], [1.2, 1], [5, 5], [5.1, 5.2], [9, 9]])
print(AgglomerativeClustering(n_clusters=3).fit_predict(X))</code></pre>`,
    ['Agglomerative memulai dari tiap titik sendiri lalu menggabungkan cluster terdekat.', 'Dendrogram dipotong untuk mendapatkan jumlah cluster.', 'Linkage (single, complete, average, ward) menentukan jarak antar cluster.'],
    '<p>Tulis <code>jarak_single(A, B)</code> yang mengembalikan jarak terkecil antara sembarang titik di cluster <code>A</code> dan sembarang titik di cluster <code>B</code> (Euclid), dibulatkan 3 desimal, dan <code>jarak_complete(A, B)</code> untuk yang terjauh.</p>',
    'def jarak_single(A, B):\n    return 0.0\n\ndef jarak_complete(A, B):\n    return 0.0\n\nprint(jarak_single([[0, 0]], [[3, 4]]))\n',
    'import math\n\ndef _semua(A, B):\n    return [math.dist(a, b) for a in A for b in B]\n\ndef jarak_single(A, B):\n    return round(min(_semua(A, B)), 3)\n\ndef jarak_complete(A, B):\n    return round(max(_semua(A, B)), 3)\n\nprint(jarak_single([[0, 0]], [[3, 4]]))\n',
    'A = [[0, 0], [1, 0]]\nB = [[4, 0], [6, 0]]\nassert jarak_single(A, B) == 3.0\nassert jarak_complete(A, B) == 6.0\nassert jarak_single([[0, 0]], [[3, 4]]) == 5.0'),

  'k4-m5-b8': ART(
    'Kamu memahami DBSCAN yang mengelompokkan berdasarkan kepadatan dan menandai derau.',
    `<h3>Kepadatan, bukan pusat</h3>
<p>DBSCAN mengelompokkan titik yang rapat dan menandai titik terpencil sebagai <b>derau</b> (label -1). Dua parameter: <code>eps</code> (radius tetangga) dan <code>min_samples</code> (minimal tetangga agar sebuah titik menjadi titik inti). Keunggulan: bentuk cluster bebas (bukan hanya bulat), tak perlu menentukan k, dan tahan pencilan. Kelemahan: sulit bila kepadatan cluster berbeda-beda.</p>
<pre class="run"><code>from sklearn.cluster import DBSCAN
import numpy as np
X = np.array([[1, 1], [1.1, 1], [1, 1.1], [5, 5], [5.1, 5], [20, 20]])
print(DBSCAN(eps=0.5, min_samples=2).fit_predict(X))</code></pre>`,
    ['DBSCAN mengelompokkan titik rapat dan menandai titik terpencil sebagai derau (-1).', 'Parameter utama: eps (radius) dan min_samples.', 'Cluster boleh berbentuk bebas dan k tidak perlu ditentukan.'],
    '<p>Tulis <code>titik_inti(X, eps, min_samples)</code> yang mengembalikan list indeks titik inti: titik yang punya setidaknya <code>min_samples</code> titik (termasuk dirinya sendiri) dalam jarak <code>&lt;= eps</code>.</p>',
    'def titik_inti(X, eps, min_samples):\n    return []\n\nprint(titik_inti([[0, 0]], 1, 1))\n',
    'import math\n\ndef titik_inti(X, eps, min_samples):\n    return [i for i, p in enumerate(X) if sum(math.dist(p, q) <= eps for q in X) >= min_samples]\n\nprint(titik_inti([[0, 0]], 1, 1))\n',
    'X = [[1, 1], [1.1, 1], [1, 1.1], [5, 5], [5.1, 5], [20, 20]]\nassert titik_inti(X, 0.5, 3) == [0, 1, 2]\nassert titik_inti(X, 0.5, 2) == [0, 1, 2, 3, 4]\nassert titik_inti(X, 0.5, 1) == [0, 1, 2, 3, 4, 5]'),

  'k4-m5-b9': ART(
    'Kamu memahami mengapa fitur harus diskalakan sebelum clustering berbasis jarak.',
    `<h3>Skala menentukan siapa yang berpengaruh</h3>
<p>Bila satu fitur bernilai ribuan (gaji) dan yang lain puluhan (umur), jarak Euclid hampir seluruhnya ditentukan gaji. Standarisasi menyamakan skala sehingga setiap fitur berperan. Tanpa scaling, cluster sering hanya mencerminkan satu fitur.</p>
<pre class="run"><code>import numpy as np
a, b = np.array([30, 5_000_000]), np.array([55, 5_100_000])
print(np.linalg.norm(a - b))     # didominasi selisih gaji</code></pre>`,
    ['Fitur berskala besar mendominasi jarak Euclid.', 'Standarisasi menyamakan peran setiap fitur.', 'Tanpa scaling, cluster sering hanya mencerminkan satu fitur.'],
    '<p>Tulis <code>standarisasi_kolom(X)</code> yang menstandarkan tiap kolom matriks (rata-rata 0, simpangan baku populasi 1) dan mengembalikan list bersarang dibulatkan 3 desimal. Kolom konstan menjadi 0.0.</p>',
    'import numpy as np\n\ndef standarisasi_kolom(X):\n    return X\n\nprint(standarisasi_kolom([[1, 2], [3, 4]]))\n',
    'import numpy as np\n\ndef standarisasi_kolom(X):\n    A = np.array(X, dtype=float)\n    sd = A.std(axis=0)\n    sd[sd == 0] = 1.0\n    Z = (A - A.mean(axis=0)) / sd\n    return [[round(float(v), 3) for v in baris] for baris in Z]\n\nprint(standarisasi_kolom([[1, 2], [3, 4]]))\n',
    'assert standarisasi_kolom([[1, 10], [3, 30]]) == [[-1.0, -1.0], [1.0, 1.0]]\nassert standarisasi_kolom([[5, 1], [5, 3]]) == [[0.0, -1.0], [0.0, 1.0]]'),

  'k4-m5-b10': ART(
    'Kamu bisa menafsirkan cluster dengan membuat profil rata-rata fitur tiap cluster.',
    `<h3>Memberi makna pada cluster</h3>
<p>Nomor cluster tidak bermakna sendiri. Bermaknalah dengan <b>profil</b>: rata-rata tiap fitur per cluster, lalu beri nama yang masuk akal secara bisnis ("pembeli hemat", "pelanggan setia bernilai tinggi"). Sertakan ukuran tiap cluster dan periksa kestabilan hasil dengan seed berbeda.</p>
<pre class="run"><code>import numpy as np
X = np.array([[20, 100], [22, 120], [60, 900], [58, 880]])
label = np.array([0, 0, 1, 1])
for c in [0, 1]:
    print(c, X[label == c].mean(axis=0))</code></pre>`,
    ['Cluster bermakna lewat profil rata-rata fitur.', 'Beri nama yang masuk akal secara bisnis.', 'Periksa ukuran dan kestabilan cluster.'],
    '<p>Tulis <code>profil_cluster(X, label)</code> yang mengembalikan dictionary cluster ke <code>(jumlah, [rata fitur 1 desimal])</code>.</p>',
    'def profil_cluster(X, label):\n    return {}\n\nprint(profil_cluster([[1, 2]], [0]))\n',
    'import numpy as np\n\ndef profil_cluster(X, label):\n    X, label = np.array(X, dtype=float), np.array(label)\n    return {int(c): (int((label == c).sum()), [round(float(v), 1) for v in X[label == c].mean(axis=0)]) for c in sorted(set(label.tolist()))}\n\nprint(profil_cluster([[1, 2]], [0]))\n',
    'X = [[20, 100], [22, 120], [60, 900], [58, 880]]\nassert profil_cluster(X, [0, 0, 1, 1]) == {0: (2, [21.0, 110.0]), 1: (2, [59.0, 890.0])}\nassert profil_cluster([[1, 1]], [3]) == {3: (1, [1.0, 1.0])}'),

  'k4-m5-b11': ART(
    'Kamu bisa memakai PCA untuk meringkas banyak fitur menjadi sedikit komponen dan memvisualisasikan cluster.',
    `<h3>Reduksi dimensi</h3>
<p>PCA (principal component analysis) menemukan arah-arah baru (komponen) yang menangkap variasi data terbanyak. Dengan 2 komponen pertama, data berdimensi tinggi bisa digambar dua dimensi. <code>explained_variance_ratio_</code> menunjukkan porsi variasi tiap komponen. Skalakan fitur sebelum PCA.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
X = load_iris().data
p = PCA(n_components=2).fit(X)
print(p.explained_variance_ratio_.round(3), p.explained_variance_ratio_.sum().round(3))</code></pre>`,
    ['PCA meringkas fitur menjadi komponen yang menangkap variasi terbanyak.', 'explained_variance_ratio_ menunjukkan porsi variasi tiap komponen.', 'Skalakan fitur sebelum PCA dan pakai dua komponen untuk visualisasi.'],
    '<p>Tulis <code>variasi_dijelaskan(X, n)</code> yang mengembalikan total <code>explained_variance_ratio_</code> dari <code>PCA(n_components=n)</code> dibulatkan 3 desimal (float).</p>',
    'from sklearn.decomposition import PCA\n\ndef variasi_dijelaskan(X, n):\n    return 0.0\n\nprint(variasi_dijelaskan([[1, 2], [3, 4], [5, 7]], 1))\n',
    'from sklearn.decomposition import PCA\n\ndef variasi_dijelaskan(X, n):\n    return round(float(PCA(n_components=n).fit(X).explained_variance_ratio_.sum()), 3)\n\nprint(variasi_dijelaskan([[1, 2], [3, 4], [5, 7]], 1))\n',
    'from sklearn.datasets import load_iris\nX = load_iris().data\nassert variasi_dijelaskan(X, 2) == 0.978\nassert variasi_dijelaskan(X, 4) == 1.0\nassert variasi_dijelaskan(X, 1) == 0.925'),

  'k4-m5-b12': ART(
    'Kamu bisa mengerjakan studi kasus segmentasi pelanggan dari data hingga profil segmen.',
    `<h3>Segmentasi pelanggan</h3>
<p>Toko ingin mengelompokkan pelanggan berdasarkan frekuensi belanja per bulan dan rata-rata nilai belanja agar promosi tepat sasaran. Alur: buat atau muat data, standarisasi, pilih k lewat elbow dan silhouette, jalankan k-means, buat profil, dan beri nama tiap segmen.</p>
<pre class="run"><code>import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(1)
hemat = rng.normal([2, 50], [0.5, 8], (60, 2))
reguler = rng.normal([6, 150], [1, 20], (60, 2))
loyal = rng.normal([12, 400], [1.5, 40], (30, 2))
X = StandardScaler().fit_transform(np.vstack([hemat, reguler, loyal]))
lab = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)
print(sorted(np.bincount(lab).tolist()))</code></pre>`,
    ['Segmentasi memakai fitur perilaku seperti frekuensi dan nilai belanja.', 'Alur: standarisasi, pilih k, k-means, profil, beri nama segmen.', 'Segmen harus bermakna dan bisa ditindaklanjuti.'],
    '<p>Tulis <code>ukuran_segmen(seed)</code> yang membangkitkan tiga kelompok pelanggan seperti contoh (rng seed <code>seed</code>), menstandarkan, menjalankan <code>KMeans(n_clusters=3, n_init=10, random_state=0)</code>, dan mengembalikan list ukuran cluster terurut naik.</p>',
    'import numpy as np\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\ndef ukuran_segmen(seed):\n    return []\n\nprint(ukuran_segmen(1))\n',
    'import numpy as np\nfrom sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\ndef ukuran_segmen(seed):\n    rng = np.random.default_rng(seed)\n    hemat = rng.normal([2, 50], [0.5, 8], (60, 2))\n    reguler = rng.normal([6, 150], [1, 20], (60, 2))\n    loyal = rng.normal([12, 400], [1.5, 40], (30, 2))\n    X = StandardScaler().fit_transform(np.vstack([hemat, reguler, loyal]))\n    lab = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)\n    return sorted(int(v) for v in np.bincount(lab))\n\nprint(ukuran_segmen(1))\n',
    'u = ukuran_segmen(1)\nassert len(u) == 3 and sum(u) == 150 and u[0] >= 25 and u == sorted(u)'),

  'k4-m5-b13': UJI('Clustering', [
    ['Clustering termasuk jenis pembelajaran...', ['Supervised', 'Unsupervised', 'Reinforcement', 'Semi-statistik'], 1, 'Clustering bekerja tanpa label sehingga termasuk unsupervised learning.'],
    ['Langkah k-means yang berulang adalah...', ['Hapus pencilan dan latih', 'Tetapkan titik ke centroid terdekat lalu perbarui centroid', 'Bagi data latih dan uji', 'Hitung korelasi'], 1, 'K-means bergantian antara penetapan titik ke centroid terdekat dan pembaruan centroid menjadi rata-rata anggota.'],
    ['Inersia pada k-means adalah...', ['Jumlah cluster', 'Jumlah kuadrat jarak titik ke centroid clusternya', 'Akurasi', 'Jumlah fitur'], 1, 'Inersia mengukur seberapa rapat titik di sekitar centroid-nya.'],
    ['Metode elbow dipakai untuk...', ['Menghapus pencilan', 'Memilih jumlah cluster', 'Menskalakan fitur', 'Membagi data'], 1, 'Titik siku pada kurva inersia terhadap k menunjukkan k yang masuk akal.'],
    ['Silhouette mendekati 1 berarti...', ['Titik cocok di clusternya dan terpisah dari yang lain', 'Titik pencilan', 'Cluster kosong', 'Fitur tidak diskalakan'], 0, 'Nilai tinggi berarti jarak ke cluster sendiri jauh lebih kecil daripada ke cluster lain.'],
    ['Kelebihan DBSCAN dibanding k-means adalah...', ['Wajib menentukan k', 'Dapat menemukan cluster berbentuk bebas dan menandai derau', 'Selalu lebih cepat', 'Tidak memakai jarak'], 1, 'DBSCAN berbasis kepadatan sehingga bentuk cluster bebas dan titik terpencil menjadi derau.'],
    ['Mengapa fitur perlu distandarkan sebelum k-means?', ['Agar fitur berskala besar tidak mendominasi jarak', 'Agar label muncul', 'Agar k otomatis', 'Tidak perlu'], 0, 'Jarak Euclid dipengaruhi skala sehingga fitur besar mendominasi bila tidak diskalakan.'],
    ['Hierarchical clustering menghasilkan...', ['Satu centroid', 'Dendrogram yang bisa dipotong menjadi k cluster', 'Probabilitas kelas', 'Koefisien regresi'], 1, 'Penggabungan bertahap menghasilkan dendrogram yang dipotong pada ketinggian tertentu.'],
    ['PCA dengan 2 komponen sering dipakai untuk...', ['Menambah fitur', 'Memvisualisasikan data berdimensi tinggi dalam 2D', 'Menghapus label', 'Menaikkan akurasi pasti'], 1, 'Dua komponen pertama menangkap variasi terbanyak sehingga cocok untuk plot dua dimensi.'],
    ['Cara memberi makna pada hasil cluster adalah...', ['Menamai dengan nomor saja', 'Membuat profil rata-rata fitur tiap cluster dan menamainya secara bisnis', 'Mengabaikan hasil', 'Mengganti algoritma tiap kali'], 1, 'Profil fitur membuat cluster dapat ditafsirkan dan ditindaklanjuti.'],
  ]),
});
