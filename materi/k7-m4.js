// Kelas 7 (Penerapan Data Science), Modul 4: Studi Kasus Customer Segmentation Analysis (7 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k7-m4-b1': ART(
    'Kamu memahami tujuan segmentasi pelanggan dan bisa membuat segmen sederhana berbasis aturan.',
    `<h3>Mengapa segmentasi</h3>
<p>Pelanggan tidak sama. Memperlakukan semuanya dengan promosi yang sama membuang anggaran: pelanggan setia tidak butuh diskon besar, pelanggan yang hampir pergi butuh pendekatan berbeda. <b>Segmentasi</b> membagi pelanggan ke kelompok dengan karakteristik mirip agar strategi bisa disesuaikan. Ada dua jalan: <b>berbasis aturan</b> (ambang yang ditetapkan bisnis, mudah dijelaskan) dan <b>berbasis data</b> (clustering, menemukan pola yang tidak terlihat). Mulai dari aturan sederhana sebagai pembanding.</p>
<pre class="run"><code>belanja = 450000
print("Reguler" if 300000 <= belanja < 1000000 else "lain")</code></pre>`,
    ['Segmentasi memungkinkan strategi berbeda untuk kelompok berbeda.', 'Aturan bisnis mudah dijelaskan, clustering menemukan pola tersembunyi.', 'Mulai dari aturan sederhana sebagai pembanding.'],
    '<p>Tulis <code>segmen_nilai(total_belanja)</code> yang mengembalikan <code>"Premium"</code> bila total ≥ 1.000.000, <code>"Reguler"</code> bila ≥ 300.000, selain itu <code>"Hemat"</code>.</p>',
    'def segmen_nilai(total_belanja):\n    return ""\n\nprint(segmen_nilai(450000))\n',
    'def segmen_nilai(total_belanja):\n    if total_belanja >= 1_000_000:\n        return "Premium"\n    if total_belanja >= 300_000:\n        return "Reguler"\n    return "Hemat"\n\nprint(segmen_nilai(450000))\n',
    'assert segmen_nilai(1_000_000) == "Premium"\nassert segmen_nilai(450_000) == "Reguler"\nassert segmen_nilai(300_000) == "Reguler"\nassert segmen_nilai(299_999) == "Hemat"'),

  'k7-m4-b2': ART(
    'Kamu bisa menghitung RFM (recency, frequency, monetary) dari data transaksi.',
    `<h3>RFM</h3>
<p>RFM meringkas perilaku pelanggan dengan tiga angka:</p>
<ul><li><b>Recency</b>: berapa hari sejak transaksi terakhir (kecil lebih baik).</li><li><b>Frequency</b>: berapa kali bertransaksi.</li><li><b>Monetary</b>: total nilai belanja.</li></ul>
<p>Hitung relatif terhadap <b>tanggal acuan</b> yang tetap (misalnya akhir periode data), bukan hari ini, agar hasil bisa diulang.</p>
<pre class="run"><code>from datetime import date
print((date(2024, 1, 15) - date(2024, 1, 10)).days)</code></pre>`,
    ['Recency, frequency, dan monetary meringkas perilaku pelanggan.', 'Recency kecil berarti pelanggan baru bertransaksi.', 'Gunakan tanggal acuan tetap agar hasil dapat diulang.'],
    '<p>Tulis <code>hitung_rfm(transaksi, acuan)</code>. <code>transaksi</code> adalah list tuple <code>(pelanggan, tanggal "YYYY-MM-DD", jumlah)</code>, <code>acuan</code> string tanggal. Kembalikan dict <code>{pelanggan: (recency_hari, frekuensi, total)}</code>.</p>',
    'from datetime import date\n\ndef hitung_rfm(transaksi, acuan):\n    return {}\n\nprint(hitung_rfm([("a", "2024-01-01", 100)], "2024-01-15"))\n',
    'from datetime import date\n\ndef hitung_rfm(transaksi, acuan):\n    ref = date.fromisoformat(acuan)\n    data = {}\n    for p, tgl, jml in transaksi:\n        t = date.fromisoformat(tgl)\n        if p not in data:\n            data[p] = [t, 0, 0]\n        data[p][0] = max(data[p][0], t)\n        data[p][1] += 1\n        data[p][2] += jml\n    return {p: ((ref - v[0]).days, v[1], v[2]) for p, v in data.items()}\n\nprint(hitung_rfm([("a", "2024-01-01", 100)], "2024-01-15"))\n',
    't = [("a", "2024-01-01", 100), ("a", "2024-01-10", 50), ("b", "2024-01-05", 200)]\nassert hitung_rfm(t, "2024-01-15") == {"a": (5, 2, 150), "b": (10, 1, 200)}'),

  'k7-m4-b3': ART(
    'Kamu bisa memberi skor RFM berbasis kuantil agar tiap dimensi punya skala yang sama.',
    `<h3>Skor kuantil</h3>
<p>Recency (hari) dan monetary (rupiah) berbeda skala dan sebaran. Skor kuantil mengubah tiap dimensi ke skala 1 sampai n berdasarkan peringkat: pelanggan di seperempat terbawah mendapat skor 1, di seperempat teratas skor 4. Gunakan peringkat dengan <code>method="first"</code> sebelum <code>pd.qcut</code> agar nilai kembar tidak membuat <code>qcut</code> gagal. Untuk recency, balik skornya karena nilai kecil justru baik.</p>
<pre class="run"><code>import pandas as pd
s = pd.Series([10, 20, 30, 40])
print((pd.qcut(s.rank(method="first"), 2, labels=False) + 1).tolist())</code></pre>`,
    ['Skor kuantil menyamakan skala dimensi RFM.', 'rank(method="first") sebelum qcut mengatasi nilai kembar.', 'Balik skor recency karena nilai kecil lebih baik.'],
    '<p>Tulis <code>skor_kuantil(nilai, n=4)</code> yang mengembalikan list skor 1 sampai n untuk tiap nilai, berdasarkan peringkat (<code>rank(method="first")</code>) dan <code>pd.qcut(..., n, labels=False) + 1</code>.</p>',
    'import pandas as pd\n\ndef skor_kuantil(nilai, n=4):\n    return []\n\nprint(skor_kuantil([10, 20, 30, 40, 50, 60, 70, 80]))\n',
    'import pandas as pd\n\ndef skor_kuantil(nilai, n=4):\n    s = pd.Series(nilai)\n    return (pd.qcut(s.rank(method="first"), n, labels=False) + 1).tolist()\n\nprint(skor_kuantil([10, 20, 30, 40, 50, 60, 70, 80]))\n',
    'assert skor_kuantil([10, 20, 30, 40, 50, 60, 70, 80]) == [1, 1, 2, 2, 3, 3, 4, 4]\nassert skor_kuantil([5, 5, 5, 5], n=2) == [1, 1, 2, 2]\nassert skor_kuantil([90, 10, 50, 70], n=2) == [2, 1, 1, 2]'),

  'k7-m4-b4': ART(
    'Kamu bisa menstandarkan fitur sebelum clustering agar semua dimensi berpengaruh seimbang.',
    `<h3>Standardisasi</h3>
<p>K-Means memakai jarak. Bila satu fitur bernilai jutaan (belanja) dan lainnya satuan (jumlah transaksi), jarak didominasi fitur besar dan fitur kecil diabaikan. Standardisasi mengubah tiap kolom menjadi rata-rata 0 dan simpangan baku 1: <code>z = (x - rata-rata) / simpangan baku</code>. Hitung parameter dari data latih lalu terapkan ke data baru (di scikit-learn: <code>StandardScaler</code>).</p>
<pre class="run"><code>import numpy as np
X = np.array([[1, 10], [2, 20], [3, 30]], dtype=float)
print((X - X.mean(axis=0)) / X.std(axis=0))</code></pre>`,
    ['K-Means berbasis jarak, jadi skala fitur sangat berpengaruh.', 'Standardisasi membuat tiap kolom berrata-rata 0 dan simpangan baku 1.', 'Hitung parameter dari data latih, lalu terapkan ke data baru.'],
    '<p>Tulis <code>standarisasi(X)</code> yang menerima list of list angka dan mengembalikan list of list hasil z-score per kolom (simpangan baku populasi, <code>ddof=0</code>) dengan tiap angka dibulatkan 4 desimal.</p>',
    'import numpy as np\n\ndef standarisasi(X):\n    return X\n\nprint(standarisasi([[1, 10], [2, 20], [3, 30]]))\n',
    'import numpy as np\n\ndef standarisasi(X):\n    a = np.array(X, dtype=float)\n    z = (a - a.mean(axis=0)) / a.std(axis=0)\n    return [[round(float(v), 4) for v in baris] for baris in z]\n\nprint(standarisasi([[1, 10], [2, 20], [3, 30]]))\n',
    'assert standarisasi([[1, 10], [2, 20], [3, 30]]) == [[-1.2247, -1.2247], [0.0, 0.0], [1.2247, 1.2247]]\nassert standarisasi([[1, 100], [3, 300]]) == [[-1.0, -1.0], [1.0, 1.0]]'),

  'k7-m4-b5': ART(
    'Kamu bisa mengelompokkan pelanggan dengan K-Means.',
    `<h3>K-Means</h3>
<p>K-Means mencari k pusat kelompok (centroid) dan menetapkan tiap titik ke centroid terdekat, lalu menggeser centroid ke rata-rata anggotanya, berulang sampai stabil. Karena hasil awal bergantung inisialisasi, gunakan <code>n_init</code> besar dan <code>random_state</code> tetap agar hasil dapat diulang. Label kelompok (0, 1, 2) hanya nama arbitrer, bukan urutan kualitas.</p>
<pre class="run"><code>from sklearn.cluster import KMeans
X = [[0, 0], [0, 1], [10, 10], [10, 11]]
print(KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(X).tolist())</code></pre>`,
    ['K-Means menetapkan titik ke centroid terdekat dan memperbarui centroid berulang.', 'Gunakan n_init dan random_state agar hasil stabil dan dapat diulang.', 'Nomor label kelompok hanyalah nama, bukan peringkat.'],
    '<p>Tulis <code>kelompokkan(X, k)</code> yang mengembalikan list label dari <code>KMeans(n_clusters=k, n_init=10, random_state=0)</code>.</p>',
    'from sklearn.cluster import KMeans\n\ndef kelompokkan(X, k):\n    return []\n\nprint(kelompokkan([[0, 0], [0, 1], [10, 10], [10, 11]], 2))\n',
    'from sklearn.cluster import KMeans\n\ndef kelompokkan(X, k):\n    return [int(v) for v in KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)]\n\nprint(kelompokkan([[0, 0], [0, 1], [10, 10], [10, 11]], 2))\n',
    'X = [[0, 0], [0, 1], [1, 0], [1, 1], [10, 10], [10, 11], [11, 10], [11, 11]]\nh = kelompokkan(X, 2)\nassert len(h) == 8\nassert len(set(h[:4])) == 1 and len(set(h[4:])) == 1 and h[0] != h[4]'),

  'k7-m4-b6': ART(
    'Kamu bisa memilih jumlah kelompok k yang masuk akal dengan silhouette score.',
    `<h3>Memilih k</h3>
<p>Tidak ada k yang "benar" secara mutlak, tetapi ada ukuran bantu. <b>Silhouette score</b> menilai seberapa dekat titik ke kelompoknya dibanding kelompok terdekat lain, bernilai -1 sampai 1; makin tinggi makin baik terpisah. <b>Metode siku</b> (inertia vs k) melihat titik di mana penurunan melandai. Pada akhirnya pilih k yang juga bisa dijelaskan dan ditindaklanjuti bisnis: lima segmen yang tidak bisa dibedakan strateginya kurang berguna daripada tiga yang jelas.</p>
<pre class="run"><code>from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
X = [[0, 0], [0, 1], [10, 10], [10, 11], [20, 0], [20, 1]]
for k in (2, 3):
    lab = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)
    print(k, round(silhouette_score(X, lab), 3))</code></pre>`,
    ['Silhouette score menilai keterpisahan kelompok, makin tinggi makin baik.', 'Metode siku melihat di mana penurunan inertia melandai.', 'Pilih k yang juga bisa dijelaskan dan ditindaklanjuti bisnis.'],
    '<p>Tulis <code>pilih_k(X, kandidat)</code> yang untuk tiap k pada <code>kandidat</code> menjalankan <code>KMeans(n_clusters=k, n_init=10, random_state=0)</code> dan mengembalikan k dengan <code>silhouette_score</code> tertinggi.</p>',
    'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\ndef pilih_k(X, kandidat):\n    return kandidat[0]\n\nprint(pilih_k([[0, 0], [0, 1], [10, 10], [10, 11]], [2, 3]))\n',
    'from sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\n\ndef pilih_k(X, kandidat):\n    skor = {}\n    for k in kandidat:\n        lab = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)\n        skor[k] = silhouette_score(X, lab)\n    return max(skor, key=skor.get)\n\nprint(pilih_k([[0, 0], [0, 1], [10, 10], [10, 11]], [2, 3]))\n',
    'X = [[0, 0], [0, 1], [1, 0], [10, 10], [10, 11], [11, 10], [20, 0], [20, 1], [21, 0]]\nassert pilih_k(X, [2, 3, 4, 5]) == 3\nY = [[0, 0], [0, 1], [1, 0], [1, 1], [30, 30], [30, 31], [31, 30], [31, 31]]\nassert pilih_k(Y, [2, 3, 4]) == 2'),

  'k7-m4-b7': ART(
    'Kamu bisa menafsirkan profil tiap segmen dan menerjemahkannya menjadi tindakan bisnis.',
    `<h3>Dari kelompok ke strategi</h3>
<p>Cluster baru berguna bila diberi arti. Hitung rata-rata RFM per segmen lalu beri nama yang menggambarkan perilakunya, misalnya: <b>Juara</b> (recency kecil, frequency dan monetary tinggi): beri program loyalitas; <b>Berisiko</b> (recency besar tetapi dulu bernilai): kirim kampanye aktivasi ulang; <b>Baru</b>: arahkan ke pembelian kedua. Sertakan ukuran segmen agar prioritas jelas. Validasi dengan bisnis: segmen harus bisa dibedakan dan ditindaklanjuti.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"segmen": [0, 0, 1], "monetary": [100, 200, 900]})
print(df.groupby("segmen")["monetary"].mean().to_dict())</code></pre>`,
    ['Beri nama segmen berdasarkan rata-rata profil RFM-nya.', 'Setiap segmen perlu tindakan yang berbeda dan terukur.', 'Validasi segmen dengan pihak bisnis dan laporkan ukuran tiap segmen.'],
    '<p>Tulis <code>profil_segmen(df)</code> yang menerima DataFrame berkolom <code>segmen</code>, <code>recency</code>, <code>frequency</code>, <code>monetary</code> dan mengembalikan DataFrame dengan indeks <code>segmen</code>, kolom rata-rata ketiga ukuran (dibulatkan 2 desimal) ditambah kolom <code>jumlah</code> (banyak pelanggan per segmen).</p>',
    'import pandas as pd\n\ndef profil_segmen(df):\n    return df\n\nprint(profil_segmen(pd.DataFrame({"segmen": [0], "recency": [1], "frequency": [1], "monetary": [1]})))\n',
    'import pandas as pd\n\ndef profil_segmen(df):\n    g = df.groupby("segmen")\n    h = g[["recency", "frequency", "monetary"]].mean().round(2)\n    h["jumlah"] = g.size()\n    return h\n\nprint(profil_segmen(pd.DataFrame({"segmen": [0], "recency": [1], "frequency": [1], "monetary": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"segmen": [0, 0, 1, 1, 1], "recency": [5, 15, 100, 120, 110], "frequency": [10, 6, 1, 1, 2], "monetary": [900, 700, 50, 60, 100]})\nh = profil_segmen(df)\nassert h.loc[0, "recency"] == 10.0 and h.loc[0, "monetary"] == 800.0 and h.loc[0, "jumlah"] == 2\nassert h.loc[1, "frequency"] == 1.33 and h.loc[1, "jumlah"] == 3\nassert list(h.columns) == ["recency", "frequency", "monetary", "jumlah"]'),

  'k7-m4-b8': UJI('Studi Kasus Customer Segmentation', [
    ['Tujuan utama segmentasi pelanggan adalah...', ['Memperbanyak kolom data', 'Menyesuaikan strategi untuk kelompok yang berbeda', 'Menghapus pelanggan', 'Mempercepat server'], 1, 'Kelompok berperilaku berbeda memerlukan pendekatan pemasaran dan layanan yang berbeda.'],
    ['Recency pada RFM menunjukkan...', ['Jumlah transaksi', 'Hari sejak transaksi terakhir', 'Total belanja', 'Jumlah produk'], 1, 'Recency diukur sebagai jarak hari dari transaksi terakhir ke tanggal acuan.'],
    ['Tanggal acuan RFM sebaiknya tetap karena...', ['Agar hasil dapat diulang dan dibandingkan', 'Agar grafik berwarna', 'Agar data lebih besar', 'Tidak penting'], 0, 'Memakai tanggal hari ini membuat hasil berubah setiap dijalankan.'],
    ['Standardisasi sebelum K-Means penting karena...', ['K-Means berbasis jarak sehingga fitur berskala besar mendominasi', 'K-Means hanya menerima angka bulat', 'Menambah jumlah cluster', 'Menghapus pencilan'], 0, 'Tanpa standardisasi fitur berskala besar menentukan hampir seluruh jarak.'],
    ['Nilai silhouette score yang mendekati 1 berarti...', ['Kelompok tumpang tindih', 'Kelompok terpisah dengan baik', 'Model gagal', 'Data kosong'], 1, 'Titik jauh lebih dekat ke kelompoknya daripada ke kelompok lain.'],
    ['Label cluster 0, 1, 2 dari K-Means...', ['Mengurutkan kualitas pelanggan', 'Hanyalah nama arbitrer', 'Selalu sama tiap run', 'Berarti usia'], 1, 'Nomor label tidak memiliki urutan makna; makna diperoleh dari profil rata-rata tiap segmen.'],
    ['Setelah clustering, langkah yang paling penting adalah...', ['Menyimpan label saja', 'Menafsirkan profil dan menghubungkannya ke tindakan bisnis', 'Menambah k terus-menerus', 'Menghapus data'], 1, 'Segmen yang tidak dapat ditindaklanjuti tidak memberi nilai bisnis.'],
    ['Memilih k hanya dengan silhouette tertinggi sebaiknya dilengkapi dengan...', ['Pertimbangan kebermaknaan dan keterlaksanaan bisnis', 'Mengabaikan data', 'Menambah warna', 'Memakai k = 1'], 0, 'Angka metrik hanyalah salah satu pertimbangan; segmen harus bisa dijelaskan dan ditindaklanjuti.'],
  ]),
});
