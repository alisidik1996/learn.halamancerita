// Kelas 7 (Penerapan Data Science), Modul 2: Keterampilan Teknis Data Scientist (8 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k7-m2-b1': ART(
    'Kamu bisa memakai SQL untuk mengagregasi data langsung dari basis data.',
    `<h3>SQL sebagai alat sehari-hari</h3>
<p>Sebagian besar data perusahaan tersimpan di basis data relasional. Menarik data yang sudah diagregasi dengan SQL lebih efisien daripada memuat semua baris ke pandas. Bentuk dasarnya: <code>SELECT kolom, AGG(kolom) FROM tabel WHERE kondisi GROUP BY kolom ORDER BY ...</code>. Python menyediakan <code>sqlite3</code> untuk berlatih tanpa server.</p>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (k TEXT, v INTEGER)")
con.executemany("INSERT INTO t VALUES (?, ?)", [("a", 1), ("a", 2), ("b", 5)])
print(con.execute("SELECT k, SUM(v) FROM t GROUP BY k ORDER BY k").fetchall())</code></pre>`,
    ['Agregasi di basis data lebih efisien daripada memuat semua baris.', 'SELECT, WHERE, GROUP BY, dan ORDER BY adalah kerangka dasar query.', 'Gunakan parameter ? agar aman dari SQL injection.'],
    '<p>Tulis <code>total_per_kategori(rows)</code> yang menerima list tuple <code>(kategori, jumlah)</code>, memasukkannya ke tabel SQLite di memori, lalu mengembalikan dict <code>{kategori: total}</code> hasil <code>GROUP BY</code>.</p>',
    'import sqlite3\n\ndef total_per_kategori(rows):\n    return {}\n\nprint(total_per_kategori([("a", 10), ("b", 5), ("a", 7)]))\n',
    'import sqlite3\n\ndef total_per_kategori(rows):\n    con = sqlite3.connect(":memory:")\n    con.execute("CREATE TABLE t (kategori TEXT, jumlah INTEGER)")\n    con.executemany("INSERT INTO t VALUES (?, ?)", rows)\n    hasil = dict(con.execute("SELECT kategori, SUM(jumlah) FROM t GROUP BY kategori").fetchall())\n    con.close()\n    return hasil\n\nprint(total_per_kategori([("a", 10), ("b", 5), ("a", 7)]))\n',
    'assert total_per_kategori([("a", 10), ("b", 5), ("a", 7)]) == {"a": 17, "b": 5}\nassert total_per_kategori([]) == {}'),

  'k7-m2-b2': ART(
    'Kamu bisa membersihkan data mentah dengan pandas secara berurutan dan terdokumentasi.',
    `<h3>Pembersihan data</h3>
<p>Data nyata penuh masalah: spasi berlebih, huruf besar-kecil tidak seragam, duplikat, dan nilai kosong. Urutan penting: <b>normalkan dulu</b> (strip, lowercase) baru <b>hapus duplikat</b>, karena " Jakarta" dan "jakarta" baru terdeteksi sama setelah dinormalkan. Isi nilai kosong setelah duplikat dihapus agar statistik pengisi (median) tidak dipengaruhi baris ganda.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kota": [" Jakarta", "jakarta"], "umur": [20, 20]})
df["kota"] = df["kota"].str.strip().str.lower()
print(df.drop_duplicates())</code></pre>`,
    ['Normalkan teks sebelum mendeteksi duplikat.', 'Isi nilai kosong setelah duplikat dihapus.', 'Pembersihan harus berurutan dan dapat diulang.'],
    '<p>Tulis <code>bersihkan(df)</code> dengan kolom <code>kota</code> dan <code>umur</code>: (1) <code>kota</code> di-strip dan huruf kecil, (2) <code>kota</code> kosong diisi <code>"tidak diketahui"</code>, (3) hapus baris duplikat, (4) <code>umur</code> kosong diisi median <code>umur</code> dari data yang tersisa, (5) <code>reset_index(drop=True)</code>. Kembalikan DataFrame baru tanpa mengubah masukan.</p>',
    'import pandas as pd\n\ndef bersihkan(df):\n    return df\n\ndf = pd.DataFrame({"kota": [" Jakarta", "jakarta", "Bandung", None], "umur": [20, 20, None, 30]})\nprint(bersihkan(df))\n',
    'import pandas as pd\n\ndef bersihkan(df):\n    d = df.copy()\n    d["kota"] = d["kota"].str.strip().str.lower().fillna("tidak diketahui")\n    d = d.drop_duplicates()\n    d["umur"] = d["umur"].fillna(d["umur"].median())\n    return d.reset_index(drop=True)\n\ndf = pd.DataFrame({"kota": [" Jakarta", "jakarta", "Bandung", None], "umur": [20, 20, None, 30]})\nprint(bersihkan(df))\n',
    'import pandas as pd\ndf = pd.DataFrame({"kota": [" Jakarta", "jakarta", "Bandung", None], "umur": [20, 20, None, 30]})\nh = bersihkan(df)\nassert h["kota"].tolist() == ["jakarta", "bandung", "tidak diketahui"]\nassert h["umur"].tolist() == [20.0, 25.0, 30.0]\nassert len(df) == 4 and df["umur"].isna().sum() == 1'),

  'k7-m2-b3': A({
    judul: 'Clean Code untuk Data Scientist',
    tujuan: 'Kamu bisa menulis kode analisis yang rapi: fungsi kecil, nama bermakna, tanpa angka ajaib, dan mudah diuji.',
    isi: `<h3>Dari notebook berantakan ke kode yang bisa dipakai ulang</h3>
<ul><li><b>Nama bermakna</b>: <code>df_pelanggan_aktif</code> lebih jelas daripada <code>df2</code>.</li>
<li><b>Fungsi kecil dengan satu tugas</b>: <code>muat_data</code>, <code>bersihkan</code>, <code>hitung_kpi</code>, <code>buat_grafik</code>.</li>
<li><b>Tanpa angka ajaib</b>: simpan konstanta bernama (<code>AMBANG_CHURN_HARI = 30</code>) atau di berkas konfigurasi.</li>
<li><b>DRY</b>: jangan menyalin blok kode yang sama ke banyak sel; jadikan fungsi.</li>
<li><b>Fungsi murni</b>: tidak mengubah DataFrame masukan; kembalikan salinan.</li>
<li><b>Alat</b>: black/ruff untuk gaya, type hint, pytest untuk fungsi penting.</li></ul>
<pre class="run"><code>import pandas as pd
AMBANG_CHURN_HARI = 30

def tandai_churn(df: pd.DataFrame, tanggal_acuan: str) -> pd.DataFrame:
    """Menambah kolom churn: 1 bila tidak bertransaksi lebih dari AMBANG_CHURN_HARI hari."""
    hasil = df.copy()
    selisih = (pd.Timestamp(tanggal_acuan) - pd.to_datetime(hasil["transaksi_terakhir"])).dt.days
    hasil["churn"] = (selisih > AMBANG_CHURN_HARI).astype(int)
    return hasil

data = pd.DataFrame({"id": [1, 2], "transaksi_terakhir": ["2024-05-30", "2024-03-01"]})
print(tandai_churn(data, "2024-06-01"))
print("data asli tidak berubah:", list(data.columns))</code></pre>`,
    ringkasan: ['Nama bermakna, fungsi kecil, dan tanpa angka ajaib.', 'Jangan menyalin kode; jadikan fungsi murni yang mengembalikan salinan.', 'Gunakan formatter, type hint, dan pytest.'],
    tugas: '<p>Tulis fungsi murni <code>tandai_churn(df, tanggal_acuan, ambang=30)</code> seperti contoh, yang mengembalikan salinan df dengan kolom <code>churn</code> dan tidak mengubah df asli.</p>',
    starter: 'import pandas as pd\n\ndef tandai_churn(df, tanggal_acuan, ambang=30):\n    df["churn"] = 0\n    return df\n',
    solution: 'import pandas as pd\n\ndef tandai_churn(df, tanggal_acuan, ambang=30):\n    hasil = df.copy()\n    selisih = (pd.Timestamp(tanggal_acuan) - pd.to_datetime(hasil["transaksi_terakhir"])).dt.days\n    hasil["churn"] = (selisih > ambang).astype(int)\n    return hasil\n',
    test: 'import pandas as pd\nd = pd.DataFrame({"transaksi_terakhir": ["2024-05-30", "2024-03-01"]})\nh = tandai_churn(d, "2024-06-01")\nassert h["churn"].tolist() == [0, 1] and "churn" not in d.columns',
  }),

  'k7-m2-b4': A({
    judul: 'Dasar Deep Learning: Jaringan Saraf untuk Data Tabel dan Citra',
    tujuan: 'Kamu memahami kapan deep learning dibutuhkan, komponen jaringan saraf, dan bisa melatih jaringan saraf sederhana.',
    isi: `<h3>Kapan deep learning</h3>
<p>Untuk data tabel berukuran kecil sampai menengah, model berbasis pohon (random forest, gradient boosting) sering sudah sangat baik. Deep learning unggul untuk data tidak terstruktur: <b>citra</b> (CNN), <b>teks</b> (transformer), <b>suara</b>, dan data yang sangat besar.</p>
<h3>Komponen</h3>
<ul><li><b>Layer</b>: masukan, tersembunyi, keluaran. Setiap neuron menghitung kombinasi linear lalu aktivasi (ReLU, sigmoid, softmax).</li>
<li><b>Loss</b> dan <b>optimizer</b> (SGD, Adam) untuk melatih bobot lewat backpropagation.</li>
<li><b>Epoch</b>, <b>batch size</b>, <b>early stopping</b>, dan <b>dropout</b> untuk mengendalikan pelatihan.</li>
<li>Framework: TensorFlow/Keras dan PyTorch; transfer learning memakai model yang sudah dilatih.</li></ul>
<pre><code># Referensi Keras
model = keras.Sequential([layers.Input((64,)), layers.Dense(32, activation="relu"), layers.Dense(10, activation="softmax")])
model.compile(optimizer="adam", loss="sparse_categorical_crossentropy", metrics=["accuracy"])
model.fit(X_latih, y_latih, epochs=20, batch_size=32, validation_split=0.2)</code></pre>
<pre class="run"><code>from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
X, y = load_digits(return_X_y=True)
X_l, X_u, y_l, y_u = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
nn = make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(64,), early_stopping=True, max_iter=300, random_state=0))
nn.fit(X_l, y_l)
print("akurasi uji pengenalan angka:", round(nn.score(X_u, y_u), 3))</code></pre>`,
    ringkasan: ['Deep learning unggul untuk citra, teks, suara, dan data sangat besar.', 'Jaringan terdiri dari layer, aktivasi, loss, dan optimizer.', 'Untuk data tabel, model pohon sering cukup dan lebih sederhana.'],
    tugas: '<p>Tulis fungsi <code>jumlah_parameter(layer)</code> yang menerima list ukuran layer, misalnya <code>[64, 32, 10]</code>, dan mengembalikan jumlah bobot dan bias jaringan dense: Σ (masukan × keluaran + keluaran).</p>',
    starter: 'def jumlah_parameter(layer):\n    return sum(layer)\n',
    solution: 'def jumlah_parameter(layer):\n    return sum(a * b + b for a, b in zip(layer, layer[1:]))\n',
    test: 'assert jumlah_parameter([64, 32, 10]) == 64 * 32 + 32 + 32 * 10 + 10 and jumlah_parameter([4, 1]) == 5',
  }),

  'k7-m2-b5': ART(
    'Kamu bisa menghitung precision, recall, dan F1 dari prediksi klasifikasi.',
    `<h3>Metrik klasifikasi</h3>
<ul><li><b>Precision</b> = TP / (TP + FP): dari yang diprediksi positif, berapa yang benar.</li><li><b>Recall</b> = TP / (TP + FN): dari yang sebenarnya positif, berapa yang tertangkap.</li><li><b>F1</b> = rata-rata harmonik precision dan recall.</li></ul>
<p>Pilih metrik sesuai biaya kesalahan: deteksi penipuan butuh recall tinggi, rekomendasi email promosi butuh precision tinggi. Akurasi menyesatkan pada data tidak seimbang.</p>
<pre class="run"><code>y, p = [1, 0, 0, 0], [1, 1, 1, 0]
tp = sum(a == 1 and b == 1 for a, b in zip(y, p))
print(tp)</code></pre>`,
    ['Precision menjawab seberapa tepat prediksi positif.', 'Recall menjawab seberapa banyak positif yang tertangkap.', 'Pilih metrik sesuai biaya kesalahan, dan hindari akurasi pada data tidak seimbang.'],
    '<p>Tulis <code>prf(y_true, y_pred)</code> yang mengembalikan tuple <code>(precision, recall, f1)</code> dibulatkan 4 desimal. Bila pembagi 0, nilai terkait 0.</p>',
    'def prf(y_true, y_pred):\n    return (0.0, 0.0, 0.0)\n\nprint(prf([1, 0, 0, 0], [1, 1, 1, 0]))\n',
    'def prf(y_true, y_pred):\n    tp = sum(1 for a, b in zip(y_true, y_pred) if a == 1 and b == 1)\n    fp = sum(1 for a, b in zip(y_true, y_pred) if a == 0 and b == 1)\n    fn = sum(1 for a, b in zip(y_true, y_pred) if a == 1 and b == 0)\n    p = tp / (tp + fp) if tp + fp else 0.0\n    r = tp / (tp + fn) if tp + fn else 0.0\n    f = 2 * p * r / (p + r) if p + r else 0.0\n    return (round(p, 4), round(r, 4), round(f, 4))\n\nprint(prf([1, 0, 0, 0], [1, 1, 1, 0]))\n',
    'assert prf([1, 1, 1, 0, 0, 0, 1, 0], [1, 0, 1, 0, 1, 0, 1, 0]) == (0.75, 0.75, 0.75)\nassert prf([1, 0, 0, 0], [1, 1, 1, 0]) == (0.3333, 1.0, 0.5)\nassert prf([0, 0], [0, 0]) == (0.0, 0.0, 0.0)'),

  'k7-m2-b6': ART(
    'Kamu bisa membangun pipeline scikit-learn yang menggabungkan praproses dan model.',
    `<h3>Pipeline</h3>
<p><code>Pipeline</code> menyatukan langkah praproses dan model dalam satu objek. Manfaatnya: tidak ada kebocoran data (praproses hanya dipelajari dari data latih saat cross-validation), kode ringkas, dan satu objek yang mudah disimpan serta dipasang ke produksi.</p>
<pre class="run"><code>from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
pipe = Pipeline([("skala", StandardScaler()), ("model", LogisticRegression())])
print(list(pipe.named_steps))</code></pre>`,
    ['Pipeline menyatukan praproses dan model dalam satu objek.', 'Pipeline mencegah kebocoran data saat validasi silang.', 'Satu objek pipeline mudah disimpan dan dipasang ke produksi.'],
    '<p>Tulis <code>buat_pipeline()</code> yang mengembalikan <code>Pipeline</code> dengan dua langkah bernama <code>"skala"</code> (<code>StandardScaler</code>) dan <code>"model"</code> (<code>LogisticRegression</code>).</p>',
    'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef buat_pipeline():\n    return None\n\nprint(buat_pipeline())\n',
    'from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\ndef buat_pipeline():\n    return Pipeline([("skala", StandardScaler()), ("model", LogisticRegression())])\n\nprint(buat_pipeline())\n',
    'p = buat_pipeline()\nassert list(p.named_steps) == ["skala", "model"]\nX = [[0], [1], [2], [3], [10], [11], [12], [13]]\ny = [0, 0, 0, 0, 1, 1, 1, 1]\np.fit(X, y)\nassert list(p.predict([[0], [12]])) == [0, 1]'),

  'k7-m2-b7': ART(
    'Kamu bisa menulis validasi data dan uji otomatis sederhana untuk menjaga kualitas pipeline.',
    `<h3>Menguji data dan kode</h3>
<p>Bug data lebih berbahaya daripada bug kode karena sering diam-diam. Validasi data di pintu masuk: jumlah tidak boleh negatif, email harus berformat benar, kolom wajib tidak boleh kosong. Kembalikan <b>daftar pesan kesalahan</b>, bukan berhenti pada kesalahan pertama, sehingga semua masalah terlihat sekaligus. Tulis juga uji kecil dengan <code>assert</code> atau <code>pytest</code> untuk fungsi transformasi penting.</p>
<pre class="run"><code>p = {"jumlah": 0, "harga": 5000, "email": "a@b.com"}
print([k for k, v in p.items() if k == "jumlah" and v <= 0])</code></pre>`,
    ['Validasi data di pintu masuk pipeline mencegah kesalahan menyebar.', 'Kumpulkan semua pesan kesalahan sekaligus.', 'Uji kecil pada fungsi transformasi menjaga kualitas jangka panjang.'],
    '<p>Tulis <code>validasi_pesanan(p)</code> untuk dict dengan kunci <code>jumlah</code>, <code>harga</code>, <code>email</code>. Kembalikan list pesan (urut): <code>"jumlah harus lebih dari 0"</code> bila <code>jumlah &lt;= 0</code>, <code>"harga tidak boleh negatif"</code> bila <code>harga &lt; 0</code>, <code>"email tidak valid"</code> bila email tidak mengandung <code>@</code>. List kosong bila semuanya valid.</p>',
    'def validasi_pesanan(p):\n    return ["belum"]\n\nprint(validasi_pesanan({"jumlah": 0, "harga": -1, "email": "x"}))\n',
    'def validasi_pesanan(p):\n    galat = []\n    if p["jumlah"] <= 0:\n        galat.append("jumlah harus lebih dari 0")\n    if p["harga"] < 0:\n        galat.append("harga tidak boleh negatif")\n    if "@" not in p["email"]:\n        galat.append("email tidak valid")\n    return galat\n\nprint(validasi_pesanan({"jumlah": 0, "harga": -1, "email": "x"}))\n',
    'assert validasi_pesanan({"jumlah": 2, "harga": 5000, "email": "a@b.com"}) == []\nassert validasi_pesanan({"jumlah": 0, "harga": -1, "email": "x"}) == ["jumlah harus lebih dari 0", "harga tidak boleh negatif", "email tidak valid"]\nassert validasi_pesanan({"jumlah": 1, "harga": 0, "email": "x"}) == ["email tidak valid"]'),

  'k7-m2-b8': ART(
    'Kamu bisa menyampaikan temuan data dengan kalimat yang jelas dan berangka (data storytelling).',
    `<h3>Menyampaikan temuan</h3>
<p>Analisis yang bagus tetapi tidak dipahami pemangku kepentingan tidak akan dipakai. Pola yang efektif: kesimpulan dulu, lalu bukti, lalu tindakan yang disarankan. Gunakan angka konkret dengan pembanding ("naik 25% dari 100 menjadi 125"), hindari jargon teknis, dan satu grafik untuk satu pesan. Sebutkan juga ketidakpastian dan batasan data agar keputusan tidak berlebihan.</p>
<pre class="run"><code>awal, akhir = 100, 125
print(f"naik {abs(akhir - awal) / awal * 100:.1f}%")</code></pre>`,
    ['Mulai dari kesimpulan, lalu bukti, lalu tindakan.', 'Pakai angka konkret dengan pembanding dan hindari jargon.', 'Sebutkan ketidakpastian dan batasan data.'],
    '<p>Tulis <code>ringkas_temuan(nama, awal, akhir)</code> yang mengembalikan kalimat: <code>"{nama} naik {p}% dari {awal} menjadi {akhir}."</code> bila akhir &gt; awal, <code>"{nama} turun {p}% dari ..."</code> bila lebih kecil, atau <code>"{nama} tetap di {awal}."</code> bila sama. <code>p</code> adalah persentase perubahan absolut dengan 1 desimal (<code>:.1f</code>).</p>',
    'def ringkas_temuan(nama, awal, akhir):\n    return ""\n\nprint(ringkas_temuan("Penjualan", 100, 125))\n',
    'def ringkas_temuan(nama, awal, akhir):\n    if akhir == awal:\n        return f"{nama} tetap di {awal}."\n    arah = "naik" if akhir > awal else "turun"\n    p = abs(akhir - awal) / awal * 100\n    return f"{nama} {arah} {p:.1f}% dari {awal} menjadi {akhir}."\n\nprint(ringkas_temuan("Penjualan", 100, 125))\n',
    'assert ringkas_temuan("Penjualan", 100, 125) == "Penjualan naik 25.0% dari 100 menjadi 125."\nassert ringkas_temuan("Biaya", 200, 150) == "Biaya turun 25.0% dari 200 menjadi 150."\nassert ringkas_temuan("Churn", 5, 5) == "Churn tetap di 5."'),

  'k7-m2-b9': UJI('Keterampilan Teknis Data Scientist', [
    ['Agregasi data besar sebaiknya dilakukan...', ['Dengan SQL di basis data sebelum memuat ke pandas', 'Setelah memuat semua baris ke memori', 'Secara manual di spreadsheet', 'Tidak perlu dilakukan'], 0, 'Basis data mengagregasi dengan efisien sehingga hanya hasil ringkas yang dipindahkan ke Python.'],
    ['Urutan pembersihan yang tepat untuk teks kota adalah...', ['Hapus duplikat lalu normalkan', 'Normalkan lalu hapus duplikat', 'Hapus kolom', 'Urutan tidak berpengaruh'], 1, 'Duplikat tersembunyi baru terdeteksi setelah penulisan dinormalkan.'],
    ['Deep learning paling unggul dibanding model pohon untuk data...', ['Tabel kecil', 'Citra, teks, dan suara', 'Satu kolom angka', 'Data tanpa label apa pun'], 1, 'Jaringan saraf mempelajari fitur langsung dari data tidak terstruktur.'],
    ['Praktik clean code yang tepat adalah...', ['Menyalin blok kode ke banyak sel', 'Memecah langkah menjadi fungsi kecil bernama jelas', 'Memakai nama df2, df3', 'Menulis angka ambang langsung di banyak tempat'], 1, 'Fungsi kecil mudah dibaca, dipakai ulang, dan diuji.'],
    ['Pada deteksi penipuan, metrik yang paling dijaga biasanya...', ['Recall', 'Jumlah fitur', 'Waktu latih', 'Warna grafik'], 0, 'Penipuan yang terlewat mahal, jadi kita ingin menangkap sebanyak mungkin kasus positif.'],
    ['Manfaat utama Pipeline scikit-learn adalah...', ['Menambah akurasi otomatis', 'Mencegah kebocoran data dan menyatukan langkah', 'Mengganti cross-validation', 'Menghapus pencilan'], 1, 'Praproses dipelajari hanya dari data latih dan seluruh langkah tersimpan sebagai satu objek.'],
    ['Pesan kesalahan validasi sebaiknya...', ['Berhenti pada kesalahan pertama', 'Mengumpulkan semua masalah sekaligus', 'Disembunyikan', 'Diabaikan di produksi'], 1, 'Semua masalah yang terlihat sekaligus mempercepat perbaikan data.'],
    ['Pola penyampaian temuan yang efektif adalah...', ['Detail teknis dulu, kesimpulan terakhir', 'Kesimpulan dulu, bukti, lalu tindakan', 'Hanya grafik tanpa teks', 'Hanya tabel mentah'], 1, 'Pemangku kepentingan butuh inti pesan lebih dulu, lalu dasar dan langkah selanjutnya.'],
  ]),
});
