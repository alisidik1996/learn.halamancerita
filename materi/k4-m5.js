// Kelas 4 Machine Learning, Modul 5: Unsupervised Learning - Clustering.
// Urutan: konsep -> cara kerja K-Means -> K-Means di sklearn -> elbow -> silhouette -> hierarchical -> DBSCAN -> K-Means vs DBSCAN
//         -> scaling -> profiling cluster -> PCA -> studi kasus -> ujian.
Object.assign(window.MATERI, {
  'k4-m5-b1': A({
    judul: 'Konsep Clustering dan Kegunaannya',
    tujuan: 'Kamu memahami clustering sebagai pengelompokan tanpa label, kegunaannya di industri, dan tantangannya.',
    isi: `<h3>Mencari kelompok alami</h3>
<p>Clustering mengelompokkan data sehingga anggota satu kelompok mirip satu sama lain dan berbeda dari kelompok lain, <b>tanpa label</b>. "Mirip" diukur dengan jarak atau kepadatan.</p>
<ul><li>Segmentasi pelanggan untuk pemasaran yang berbeda per kelompok.</li>
<li>Mengelompokkan dokumen atau produk serupa.</li>
<li>Deteksi anomali: titik yang tidak masuk kelompok mana pun.</li>
<li>Kompresi warna gambar.</li></ul>
<p>Tantangannya: tidak ada "jawaban benar" untuk menilai hasil, jumlah kelompok sering tidak diketahui, dan hasil sangat dipengaruhi skala serta pilihan fitur. Makna kelompok harus ditafsirkan manusia.</p>
<pre class="run"><code>from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
X, _ = make_blobs(n_samples=300, centers=3, cluster_std=0.8, random_state=4)
label = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X)
import collections
print(collections.Counter(label))</code></pre>`,
    ringkasan: ['Clustering mengelompokkan data tanpa label berdasarkan kemiripan.', 'Dipakai untuk segmentasi, pengelompokan dokumen, dan deteksi anomali.', 'Jumlah kelompok dan maknanya harus ditentukan dan ditafsirkan.'],
    tugas: '<p>Tulis fungsi <code>ukuran_cluster(label)</code> yang mengembalikan dictionary <code>{label: jumlah_anggota}</code>.</p>',
    starter: 'def ukuran_cluster(label):\n    return {}\n',
    solution: 'from collections import Counter\n\ndef ukuran_cluster(label):\n    return dict(Counter(int(l) for l in label))\n',
    test: 'assert ukuran_cluster([0, 1, 1, 2, 2, 2]) == {0: 1, 1: 2, 2: 3}',
  }),

  'k4-m5-b2': A({
    judul: 'Cara Kerja K-Means: Penugasan dan Pembaruan Centroid',
    tujuan: 'Kamu memahami dua langkah berulang K-Means dan bisa menjalankan satu iterasinya secara manual.',
    isi: `<h3>Algoritma</h3>
<ol><li>Pilih k titik awal sebagai <b>centroid</b> (pusat).</li>
<li><b>Penugasan</b>: setiap titik masuk ke centroid terdekat.</li>
<li><b>Pembaruan</b>: centroid dipindah ke rata-rata anggotanya.</li>
<li>Ulangi 2-3 sampai centroid tidak berubah.</li></ol>
<p>K-Means meminimalkan <b>inertia</b>: jumlah kuadrat jarak setiap titik ke centroidnya. Hasil bisa bergantung pada posisi awal, maka scikit-learn memakai inisialisasi <b>k-means++</b> dan menjalankan beberapa kali (<code>n_init</code>).</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 1], [1.5, 2], [1, 0.5], [8, 8], [9, 8.5], [8.5, 9.5]])
pusat = np.array([[1, 1], [1.5, 2]], dtype=float)       # awal yang buruk
for it in range(4):
    jarak = np.linalg.norm(X[:, None, :] - pusat[None, :, :], axis=2)
    label = jarak.argmin(axis=1)
    pusat = np.array([X[label == k].mean(axis=0) for k in range(2)])
    print(f"iterasi {it + 1}: label {label}, pusat {pusat.round(2).tolist()}")</code></pre>`,
    ringkasan: ['K-Means bergantian menugaskan titik ke centroid terdekat dan memperbarui centroid.', 'Tujuannya meminimalkan inertia.', 'k-means++ dan n_init mengurangi pengaruh posisi awal.'],
    tugas: '<p>Tulis fungsi <code>tugaskan(titik, pusat)</code> tanpa library yang mengembalikan list indeks centroid terdekat (jarak Euclidean) untuk setiap titik.</p>',
    starter: 'def tugaskan(titik, pusat):\n    return [0 for _ in titik]\n',
    solution: 'def tugaskan(titik, pusat):\n    def jarak(a, b):\n        return sum((x - y) ** 2 for x, y in zip(a, b))\n    return [min(range(len(pusat)), key=lambda k: jarak(t, pusat[k])) for t in titik]\n',
    test: 'assert tugaskan([[1, 1], [9, 9], [2, 1]], [[0, 0], [10, 10]]) == [0, 1, 0]',
  }),

  'k4-m5-b3': A({
    judul: 'K-Means dengan scikit-learn: Centroid, Inertia, dan Prediksi',
    tujuan: 'Kamu bisa melatih K-Means, membaca centroid dan inertia, serta menugaskan data baru ke cluster.',
    isi: `<h3>Atribut penting</h3>
<ul><li><code>labels_</code>: label cluster setiap titik latih.</li>
<li><code>cluster_centers_</code>: koordinat centroid.</li>
<li><code>inertia_</code>: jumlah kuadrat jarak ke centroid.</li>
<li><code>predict(X_baru)</code>: menugaskan data baru.</li></ul>
<p>Batasan K-Means: mengasumsikan cluster berbentuk bulat dengan ukuran mirip, harus menentukan k di awal, dan peka outlier.</p>
<pre class="run"><code>from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
X, _ = make_blobs(n_samples=200, centers=[[2, 2], [8, 3], [5, 8]], cluster_std=0.9, random_state=1)
km = KMeans(n_clusters=3, n_init=10, random_state=0).fit(X)
print("centroid:", km.cluster_centers_.round(2).tolist())
print("inertia:", round(km.inertia_, 1))
print("data baru:", km.predict([[2.5, 1.5], [5, 7.5]]))</code></pre>`,
    ringkasan: ['labels_, cluster_centers_, dan inertia_ merangkum hasil K-Means.', 'predict menugaskan data baru ke cluster terdekat.', 'K-Means cocok untuk cluster bulat berukuran mirip.'],
    tugas: '<p>Tulis fungsi <code>pusat_terurut(X, k)</code> yang melatih KMeans (n_init=10, random_state=0) dan mengembalikan list centroid (dibulatkan 1 desimal) diurutkan menurut koordinat pertama.</p>',
    starter: 'from sklearn.cluster import KMeans\n\ndef pusat_terurut(X, k):\n    return []\n',
    solution: 'from sklearn.cluster import KMeans\n\ndef pusat_terurut(X, k):\n    c = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).cluster_centers_\n    return sorted([[round(float(v), 1) for v in p] for p in c])\n',
    test: 'X = [[0, 0], [0, 2], [10, 0], [10, 2]]\nassert pusat_terurut(X, 2) == [[0.0, 1.0], [10.0, 1.0]]',
  }),

  'k4-m5-b4': A({
    judul: 'Memilih Jumlah Cluster dengan Metode Elbow',
    tujuan: 'Kamu bisa memakai kurva inertia terhadap k untuk memperkirakan jumlah cluster yang wajar.',
    isi: `<h3>Elbow</h3>
<p>Inertia selalu turun bila k bertambah (k = n membuat inertia 0). Yang dicari adalah titik <b>siku</b>: setelah k itu, penurunan inertia melandai, sehingga menambah cluster tidak memberi banyak manfaat.</p>
<p>Siku kadang tidak jelas. Lengkapi dengan silhouette (artikel berikutnya) dan pertimbangan bisnis: berapa segmen yang bisa ditindaklanjuti tim pemasaran?</p>
<pre class="run"><code>from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
X, _ = make_blobs(n_samples=400, centers=4, cluster_std=1.0, random_state=7)
sebelum = None
for k in range(1, 8):
    inertia = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_
    turun = "" if sebelum is None else f"turun {100 * (sebelum - inertia) / sebelum:5.1f}%"
    print(f"k={k} inertia={inertia:9.1f} {turun}")
    sebelum = inertia</code></pre>`,
    ringkasan: ['Inertia selalu turun saat k bertambah.', 'Siku adalah k setelah penurunan inertia melandai.', 'Lengkapi elbow dengan silhouette dan pertimbangan bisnis.'],
    tugas: '<p>Tulis fungsi <code>daftar_inertia(X, ks)</code> yang mengembalikan list inertia (dibulatkan 1 desimal) untuk setiap k di ks memakai KMeans(n_init=10, random_state=0).</p>',
    starter: 'from sklearn.cluster import KMeans\n\ndef daftar_inertia(X, ks):\n    return []\n',
    solution: 'from sklearn.cluster import KMeans\n\ndef daftar_inertia(X, ks):\n    return [round(float(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X).inertia_), 1) for k in ks]\n',
    test: 'X = [[0, 0], [0, 2], [10, 0], [10, 2]]\nh = daftar_inertia(X, [1, 2, 4])\nassert h[1] == 4.0 and h[2] == 0.0 and h[0] > h[1]',
  }),

  'k4-m5-b5': A({
    judul: 'Silhouette Score untuk Menilai Kualitas Cluster',
    tujuan: 'Kamu bisa menghitung dan menafsirkan silhouette score serta memakainya untuk memilih k.',
    isi: `<h3>Silhouette</h3>
<p>Untuk setiap titik: <code>a</code> = rata-rata jarak ke anggota cluster sendiri, <code>b</code> = rata-rata jarak ke cluster terdekat lain. Silhouette <code>s = (b - a) / max(a, b)</code>, bernilai -1 sampai 1.</p>
<ul><li>Mendekati 1: titik jauh dari cluster lain, cluster terpisah baik.</li><li>Sekitar 0: di perbatasan.</li><li>Negatif: mungkin salah cluster.</li></ul>
<p>Rata-rata silhouette seluruh titik (<code>silhouette_score</code>) bisa dibandingkan antar k.</p>
<pre class="run"><code>from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
X, _ = make_blobs(n_samples=400, centers=4, cluster_std=1.0, random_state=7)
for k in range(2, 8):
    label = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)
    print(f"k={k} silhouette={silhouette_score(X, label):.3f}")</code></pre>`,
    ringkasan: ['Silhouette membandingkan jarak ke cluster sendiri dan cluster terdekat lain.', 'Nilai mendekati 1 berarti cluster terpisah baik.', 'Pilih k dengan silhouette rata-rata tertinggi, lalu cek maknanya.'],
    tugas: '<p>Tulis fungsi <code>silhouette_titik(a, b)</code> yang mengembalikan silhouette satu titik <code>(b - a) / max(a, b)</code> dibulatkan 3 desimal.</p>',
    starter: 'def silhouette_titik(a, b):\n    return 0.0\n',
    solution: 'def silhouette_titik(a, b):\n    return round((b - a) / max(a, b), 3)\n',
    test: 'assert silhouette_titik(1, 4) == 0.75 and silhouette_titik(4, 1) == -0.75 and silhouette_titik(2, 2) == 0.0',
  }),

  'k4-m5-b6': A({
    judul: 'Hierarchical Clustering dan Dendrogram',
    tujuan: 'Kamu memahami agglomerative clustering, jenis linkage, dan cara membaca dendrogram.',
    isi: `<h3>Dari bawah ke atas</h3>
<p>Agglomerative clustering memulai dengan setiap titik sebagai cluster sendiri, lalu berulang menggabungkan dua cluster terdekat sampai tersisa satu. Riwayat penggabungan digambar sebagai <b>dendrogram</b>; memotong dendrogram pada ketinggian tertentu menghasilkan sejumlah cluster.</p>
<table><thead><tr><th>Linkage</th><th>Jarak antar cluster</th></tr></thead><tbody>
<tr><td>ward</td><td>kenaikan varians terkecil (bawaan, mirip K-Means)</td></tr>
<tr><td>complete</td><td>jarak terjauh antar anggota</td></tr>
<tr><td>average</td><td>rata-rata jarak antar anggota</td></tr>
<tr><td>single</td><td>jarak terdekat, bisa membentuk rantai panjang</td></tr></tbody></table>
<p>Kelebihan: tidak perlu menentukan k di awal dan hasilnya mudah divisualkan. Kekurangan: lambat untuk data besar (puluhan ribu titik).</p>
<pre class="run"><code>import numpy as np
from sklearn.cluster import AgglomerativeClustering
from scipy.cluster.hierarchy import linkage, fcluster
X = np.array([[1, 1], [1.2, 1.1], [5, 5], [5.1, 4.9], [9, 1], [9.2, 1.3]])
Z = linkage(X, method="ward")
print("tinggi gabungan:", Z[:, 2].round(2))
print("potong jadi 3:", fcluster(Z, t=3, criterion="maxclust"))
print("sklearn:", AgglomerativeClustering(n_clusters=3).fit_predict(X))</code></pre>`,
    ringkasan: ['Agglomerative menggabungkan cluster terdekat dari bawah ke atas.', 'Dendrogram dipotong untuk menentukan jumlah cluster.', 'Linkage ward, complete, average, single menghasilkan bentuk cluster berbeda.'],
    tugas: '<p>Tulis fungsi <code>agglo(X, k, linkage)</code> yang mengembalikan banyaknya anggota cluster terbesar dari AgglomerativeClustering.</p>',
    starter: 'from sklearn.cluster import AgglomerativeClustering\n\ndef agglo(X, k, linkage):\n    return 0\n',
    solution: 'from collections import Counter\nfrom sklearn.cluster import AgglomerativeClustering\n\ndef agglo(X, k, linkage):\n    label = AgglomerativeClustering(n_clusters=k, linkage=linkage).fit_predict(X)\n    return max(Counter(label).values())\n',
    test: 'X = [[1, 1], [1.2, 1.1], [1.1, 0.9], [5, 5], [9, 1]]\nassert agglo(X, 3, "ward") == 3 and agglo(X, 2, "average") == 4',
  }),

  'k4-m5-b7': A({
    judul: 'DBSCAN: Clustering Berbasis Kepadatan',
    tujuan: 'Kamu memahami cara kerja DBSCAN, parameter eps dan min_samples, serta label noise.',
    isi: `<h3>Kepadatan, bukan pusat</h3>
<p>DBSCAN mengelompokkan titik yang berada di wilayah padat. Sebuah titik adalah <b>core point</b> bila dalam radius <code>eps</code> terdapat minimal <code>min_samples</code> titik. Cluster tumbuh dari core point ke tetangganya. Titik yang tidak terjangkau cluster mana pun diberi label <b>-1 (noise)</b>.</p>
<ul><li>Tidak perlu menentukan jumlah cluster.</li><li>Bisa menemukan cluster berbentuk bebas.</li><li>Otomatis mendeteksi outlier.</li>
<li>Sulit bila kepadatan cluster sangat berbeda; eps harus dipilih hati-hati (bantu dengan plot jarak ke tetangga ke-k).</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.cluster import DBSCAN
X = np.array([[1, 1], [1.2, 1.1], [0.9, 1.0], [5, 5], [5.1, 5.2], [4.9, 5.0], [9, 9]])
for eps in [0.3, 1.0, 6.0]:
    label = DBSCAN(eps=eps, min_samples=2).fit_predict(X)
    print(f"eps={eps}: {label}")</code></pre>`,
    ringkasan: ['DBSCAN membentuk cluster dari wilayah padat di sekitar core point.', 'Titik yang tidak terjangkau diberi label -1 (noise).', 'eps dan min_samples menentukan apa yang dianggap padat.'],
    tugas: '<p>Tulis fungsi <code>jumlah_noise(X, eps, min_samples)</code> yang mengembalikan banyaknya titik berlabel -1 dari DBSCAN.</p>',
    starter: 'from sklearn.cluster import DBSCAN\n\ndef jumlah_noise(X, eps, min_samples):\n    return 0\n',
    solution: 'from sklearn.cluster import DBSCAN\n\ndef jumlah_noise(X, eps, min_samples):\n    return int((DBSCAN(eps=eps, min_samples=min_samples).fit_predict(X) == -1).sum())\n',
    test: 'X = [[1, 1], [1.2, 1.1], [0.9, 1.0], [5, 5], [5.1, 5.2], [9, 9]]\nassert jumlah_noise(X, 1.0, 2) == 1 and jumlah_noise(X, 1.0, 3) == 3',
  }),

  'k4-m5-b8': A({
    judul: 'K-Means atau DBSCAN: Bentuk Cluster Menentukan Pilihan',
    tujuan: 'Kamu bisa memilih algoritma clustering berdasarkan bentuk data, outlier, dan kebutuhan bisnis.',
    isi: `<h3>Perbandingan</h3>
<table><thead><tr><th>Aspek</th><th>K-Means</th><th>Hierarchical</th><th>DBSCAN</th></tr></thead><tbody>
<tr><td>Jumlah cluster</td><td>ditentukan</td><td>dipilih dari dendrogram</td><td>otomatis</td></tr>
<tr><td>Bentuk cluster</td><td>bulat</td><td>tergantung linkage</td><td>bebas</td></tr>
<tr><td>Outlier</td><td>ikut cluster, menggeser centroid</td><td>ikut cluster</td><td>dilabeli noise</td></tr>
<tr><td>Data besar</td><td>cepat</td><td>lambat</td><td>sedang</td></tr></tbody></table>
<pre class="run"><code>from sklearn.datasets import make_moons
from sklearn.cluster import KMeans, DBSCAN
from sklearn.metrics import adjusted_rand_score
X, y = make_moons(n_samples=300, noise=0.06, random_state=0)
km = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(X)
db = DBSCAN(eps=0.2, min_samples=5).fit_predict(X)
print("kecocokan dengan bentuk asli (ARI): K-Means", round(adjusted_rand_score(y, km), 3), "| DBSCAN", round(adjusted_rand_score(y, db), 3))</code></pre>
<p>Pada data berbentuk bulan sabit, K-Means memotong lurus di tengah, sedangkan DBSCAN mengikuti bentuknya.</p>`,
    ringkasan: ['K-Means cepat untuk cluster bulat, DBSCAN untuk bentuk bebas dan outlier.', 'Hierarchical cocok untuk data kecil dan eksplorasi struktur.', 'Pilih berdasarkan bentuk data, outlier, ukuran, dan kebutuhan.'],
    tugas: '<p>Tulis fungsi <code>saran_algoritma(bentuk_bebas, ada_outlier, data_besar)</code>: kembalikan <code>"DBSCAN"</code> bila bentuk bebas atau ada outlier; selain itu <code>"K-Means"</code> bila data besar, dan <code>"Hierarchical"</code> bila tidak.</p>',
    starter: 'def saran_algoritma(bentuk_bebas, ada_outlier, data_besar):\n    return "K-Means"\n',
    solution: 'def saran_algoritma(bentuk_bebas, ada_outlier, data_besar):\n    if bentuk_bebas or ada_outlier:\n        return "DBSCAN"\n    return "K-Means" if data_besar else "Hierarchical"\n',
    test: 'assert saran_algoritma(True, False, True) == "DBSCAN" and saran_algoritma(False, False, True) == "K-Means" and saran_algoritma(False, False, False) == "Hierarchical"',
  }),

  'k4-m5-b9': A({
    judul: 'Scaling dan Pemilihan Fitur untuk Clustering',
    tujuan: 'Kamu memahami kenapa clustering wajib memakai fitur berskala setara dan bagaimana memilih fitur yang bermakna.',
    isi: `<h3>Skala menentukan siapa yang berpengaruh</h3>
<p>Clustering berbasis jarak. Bila belanja dalam rupiah (ratusan ribu) dan frekuensi dalam kali (puluhan), jarak hampir sepenuhnya ditentukan belanja. Standarkan fitur dulu.</p>
<ul><li>Pilih fitur sesuai tujuan segmentasi (perilaku belanja, bukan nomor ID).</li>
<li>Fitur sangat miring (belanja) sering lebih baik di-log dulu.</li>
<li>Fitur kategori perlu encoding; untuk campuran numerik-kategori ada algoritma khusus (k-prototypes).</li></ul>
<pre class="run"><code>import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
# [belanja_rupiah, frekuensi_kunjungan]
X = np.array([[100_000, 2], [110_000, 30], [105_000, 3], [900_000, 2], [880_000, 28], [910_000, 31]])
tanpa = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(X)
dengan = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(StandardScaler().fit_transform(X))
print("tanpa scaling:", tanpa)
print("dengan scaling:", dengan)</code></pre>
<p>Dengan 2 cluster, keduanya sama-sama memisah menurut belanja. Coba ubah ke 4 cluster: hanya versi berskala yang juga memperhatikan frekuensi.</p>`,
    ringkasan: ['Clustering berbasis jarak sehingga fitur harus berskala setara.', 'Pilih fitur sesuai tujuan segmentasi dan transformasi fitur yang miring.', 'Kategori perlu encoding atau algoritma khusus.'],
    tugas: '<p>Tulis fungsi <code>cluster_berskala(X, k)</code> yang menstandarkan X dengan StandardScaler, lalu mengembalikan label KMeans(n_init=10, random_state=0) sebagai list int.</p>',
    starter: 'from sklearn.cluster import KMeans\n\ndef cluster_berskala(X, k):\n    return [int(l) for l in KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)]\n',
    solution: 'from sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\ndef cluster_berskala(X, k):\n    return [int(l) for l in KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(StandardScaler().fit_transform(X))]\n',
    test: 'X = [[100000, 1], [100100, 50], [100400, 2], [100500, 49]]\nl = cluster_berskala(X, 2)\nassert l[0] == l[2] and l[1] == l[3] and l[0] != l[1]',
  }),

  'k4-m5-b10': A({
    judul: 'Profiling dan Interpretasi Cluster',
    tujuan: 'Kamu bisa membuat profil setiap cluster, memberi nama yang bermakna, dan menghubungkannya dengan tindakan bisnis.',
    isi: `<h3>Dari nomor ke makna</h3>
<p>Label 0, 1, 2 tidak bermakna sendiri. Buat <b>profil</b>: rata-rata atau median setiap fitur per cluster, ukuran cluster, dan bandingkan dengan rata-rata keseluruhan. Lalu beri nama yang menggambarkan perilaku (misalnya "Pembeli Setia", "Pemburu Diskon") dan tindakan yang sesuai.</p>
<pre class="run"><code>import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
rng = np.random.default_rng(3)
df = pd.DataFrame({
    "frekuensi": np.r_[rng.normal(25, 3, 50), rng.normal(5, 2, 50), rng.normal(12, 3, 50)],
    "belanja_rata": np.r_[rng.normal(150, 20, 50), rng.normal(400, 50, 50), rng.normal(80, 15, 50)],
})
df["cluster"] = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(StandardScaler().fit_transform(df))
profil = df.groupby("cluster").agg(jumlah=("frekuensi", "size"), frekuensi=("frekuensi", "mean"), belanja=("belanja_rata", "mean")).round(1)
print(profil)
print((profil[["frekuensi", "belanja"]] / df[["frekuensi", "belanja_rata"]].mean().values).round(2))</code></pre>`,
    ringkasan: ['Buat profil rata-rata fitur dan ukuran setiap cluster.', 'Bandingkan dengan rata-rata keseluruhan untuk melihat ciri khas.', 'Beri nama bermakna dan tindakan bisnis per cluster.'],
    tugas: '<p>Tulis fungsi <code>profil_cluster(df, kolom_cluster)</code> yang mengembalikan DataFrame rata-rata setiap kolom numerik per cluster, dibulatkan 1 desimal.</p>',
    starter: 'def profil_cluster(df, kolom_cluster):\n    return df\n',
    solution: 'def profil_cluster(df, kolom_cluster):\n    return df.groupby(kolom_cluster).mean(numeric_only=True).round(1)\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"c": [0, 0, 1], "a": [1, 3, 10], "b": [2, 4, 6]})\np = profil_cluster(df, "c")\nassert p.loc[0, "a"] == 2.0 and p.loc[1, "b"] == 6.0 and len(p) == 2',
  }),

  'k4-m5-b11': A({
    judul: 'Reduksi Dimensi dengan PCA untuk Visualisasi Cluster',
    tujuan: 'Kamu memahami PCA, explained variance ratio, dan memakainya untuk memvisualkan data berdimensi tinggi.',
    isi: `<h3>PCA</h3>
<p>Principal Component Analysis mencari arah-arah (komponen utama) dengan variasi data terbesar, lalu memproyeksikan data ke sana. Dua komponen pertama sering cukup untuk menggambar data 30 fitur di bidang 2D.</p>
<ul><li><code>explained_variance_ratio_</code>: porsi variasi yang dipertahankan tiap komponen.</li>
<li>Standarkan fitur dulu.</li>
<li>PCA juga dipakai mengurangi fitur sebelum model; komponen sulit ditafsirkan secara bisnis.</li></ul>
<pre class="run"><code>from sklearn.datasets import load_wine
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans
X, y = load_wine(return_X_y=True)
Xs = StandardScaler().fit_transform(X)
pca = PCA(n_components=5).fit(Xs)
print("variasi per komponen:", pca.explained_variance_ratio_.round(3), "kumulatif 2:", pca.explained_variance_ratio_[:2].sum().round(3))
X2 = PCA(n_components=2).fit_transform(Xs)
label = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(X2)
print(X2[:3].round(2), label[:10])</code></pre>`,
    ringkasan: ['PCA memproyeksikan data ke arah variasi terbesar.', 'explained_variance_ratio_ menunjukkan informasi yang dipertahankan.', 'PCA dipakai untuk visualisasi dan mengurangi fitur setelah scaling.'],
    tugas: '<p>Tulis fungsi <code>komponen_cukup(X, ambang)</code> yang menstandarkan X, menjalankan PCA penuh, dan mengembalikan jumlah komponen minimal agar variasi kumulatif mencapai ambang.</p>',
    starter: 'from sklearn.decomposition import PCA\n\ndef komponen_cukup(X, ambang):\n    return 1\n',
    solution: 'import numpy as np\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\ndef komponen_cukup(X, ambang):\n    rasio = PCA().fit(StandardScaler().fit_transform(X)).explained_variance_ratio_\n    return int(np.searchsorted(np.cumsum(rasio), ambang) + 1)\n',
    test: 'from sklearn.datasets import load_wine\nX, _ = load_wine(return_X_y=True)\nn = komponen_cukup(X, 0.8)\nassert n == 5',
  }),

  'k4-m5-b12': A({
    judul: 'Studi Kasus: Segmentasi Pelanggan Toko Online',
    tujuan: 'Kamu bisa menjalankan segmentasi lengkap: fitur RFM, transformasi, pemilihan k, profiling, dan rekomendasi.',
    isi: `<h3>Kasus</h3>
<p>Toko online ingin membagi pelanggan berdasarkan <b>Recency</b> (hari sejak belanja terakhir), <b>Frequency</b> (jumlah transaksi), dan <b>Monetary</b> (total belanja).</p>
<pre class="run"><code>import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
rng = np.random.default_rng(11)
n = 300
df = pd.DataFrame({"recency": rng.exponential(40, n).round() + 1, "frequency": rng.poisson(6, n) + 1})
df["monetary"] = (df["frequency"] * rng.lognormal(11.5, 0.5, n)).round(-3)
fitur = np.log1p(df[["recency", "frequency", "monetary"]])
Xs = StandardScaler().fit_transform(fitur)
for k in range(2, 7):
    print(k, round(silhouette_score(Xs, KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(Xs)), 3))
df["segmen"] = KMeans(n_clusters=4, n_init=10, random_state=0).fit_predict(Xs)
print(df.groupby("segmen").agg(n=("recency", "size"), recency=("recency", "median"), frequency=("frequency", "median"), monetary=("monetary", "median")))</code></pre>
<p>Langkah berikutnya: beri nama segmen (misalnya "baru belanja dan sering" sebagai pelanggan setia, "lama tidak belanja" sebagai berisiko pergi), tentukan kampanye tiap segmen, dan ukur dampaknya.</p>`,
    ringkasan: ['RFM meringkas perilaku pelanggan: recency, frequency, monetary.', 'Transformasi log dan scaling sebelum K-Means.', 'Pilih k dengan silhouette dan pertimbangan bisnis, lalu profilkan segmen.'],
    tugas: '<p>Tulis fungsi <code>nama_segmen(recency, frequency, batas_r, batas_f)</code> yang mengembalikan <code>"Setia"</code> bila recency ≤ batas_r dan frequency ≥ batas_f, <code>"Berisiko"</code> bila recency &gt; batas_r dan frequency ≥ batas_f, <code>"Baru"</code> bila recency ≤ batas_r dan frequency &lt; batas_f, selain itu <code>"Pasif"</code>.</p>',
    starter: 'def nama_segmen(recency, frequency, batas_r, batas_f):\n    return "Pasif"\n',
    solution: 'def nama_segmen(recency, frequency, batas_r, batas_f):\n    baru = recency <= batas_r\n    sering = frequency >= batas_f\n    if baru and sering:\n        return "Setia"\n    if sering:\n        return "Berisiko"\n    if baru:\n        return "Baru"\n    return "Pasif"\n',
    test: 'assert nama_segmen(10, 8, 30, 5) == "Setia" and nama_segmen(90, 8, 30, 5) == "Berisiko"\nassert nama_segmen(10, 1, 30, 5) == "Baru" and nama_segmen(90, 1, 30, 5) == "Pasif"',
  }),

  'k4-m5-b13': UJI('Unsupervised Learning - Clustering', [
    ['Clustering termasuk...', ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'Regresi'], 1, 'Clustering bekerja tanpa label.'],
    ['Dua langkah berulang K-Means adalah...', ['Split dan merge', 'Penugasan ke centroid terdekat dan pembaruan centroid', 'Encoding dan scaling', 'Fit dan score'], 1, 'Titik ditugaskan, lalu centroid dipindah ke rata-rata anggotanya.'],
    ['Inertia K-Means akan... saat k bertambah', ['Selalu naik', 'Selalu turun atau tetap', 'Acak', 'Selalu nol'], 1, 'Lebih banyak centroid membuat jarak ke centroid terdekat mengecil.'],
    ['Silhouette mendekati 1 berarti...', ['Cluster tumpang tindih', 'Cluster terpisah dengan baik', 'Salah cluster', 'Data kosong'], 1, 'Titik jauh lebih dekat ke cluster sendiri dibanding cluster lain.'],
    ['Pada DBSCAN, label -1 berarti...', ['Cluster pertama', 'Noise atau outlier', 'Centroid', 'Error'], 1, 'Titik tidak terjangkau cluster padat mana pun.'],
    ['Algoritma yang cocok untuk cluster berbentuk bulan sabit adalah...', ['K-Means', 'DBSCAN', 'Linear regression', 'Naive Bayes'], 1, 'DBSCAN mengikuti kepadatan sehingga bentuknya bebas.'],
    ['Hierarchical clustering menghasilkan diagram bernama...', ['Histogram', 'Dendrogram', 'Confusion matrix', 'ROC'], 1, 'Dendrogram menunjukkan urutan penggabungan cluster.'],
    ['Kenapa fitur distandarkan sebelum K-Means?', ['Agar cepat', 'Agar fitur berskala besar tidak mendominasi jarak', 'Agar k otomatis', 'Tidak perlu'], 1, 'Jarak dipengaruhi skala setiap fitur.'],
    ['explained_variance_ratio_ pada PCA menunjukkan...', ['Akurasi', 'Porsi variasi data yang dipertahankan tiap komponen', 'Jumlah cluster', 'Jarak antar titik'], 1, 'Dipakai menentukan berapa komponen yang cukup.'],
    ['Langkah setelah memperoleh label cluster adalah...', ['Langsung selesai', 'Membuat profil dan memberi makna setiap cluster', 'Menghapus data', 'Melatih ulang tanpa scaling'], 1, 'Label nomor baru berguna setelah ditafsirkan dan ditindaklanjuti.'],
  ]),
});
