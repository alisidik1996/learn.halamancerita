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

  'k7-m2-b3': ART(
    'Kamu bisa membuat ringkasan eksplorasi data (EDA) otomatis untuk memulai analisis dengan cepat.',
    `<h3>EDA ringkas</h3>
<p>Sebelum memodelkan, pahami datamu: berapa baris dan kolom, kolom mana yang numerik, berapa nilai yang hilang, dan bagaimana sebarannya. Fungsi ringkasan yang kamu tulis sekali bisa dipakai di setiap proyek. Pandas menyediakan <code>df.shape</code>, <code>df.isna().sum()</code>, <code>df.select_dtypes("number")</code>, dan <code>df.describe()</code>.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"a": [1, None], "b": ["x", "y"]})
print(df.shape, int(df.isna().sum().sum()), list(df.select_dtypes("number").columns))</code></pre>`,
    ['EDA dimulai dari ukuran data, tipe kolom, dan nilai hilang.', 'Fungsi ringkasan yang reusable menghemat waktu tiap proyek.', 'df.describe() memberi gambaran sebaran kolom numerik.'],
    '<p>Tulis <code>ringkasan_eda(df)</code> yang mengembalikan dict dengan kunci <code>"baris"</code>, <code>"kolom"</code>, <code>"hilang"</code> (total sel kosong, int), dan <code>"numerik"</code> (list nama kolom numerik sesuai urutan).</p>',
    'import pandas as pd\n\ndef ringkasan_eda(df):\n    return {}\n\nprint(ringkasan_eda(pd.DataFrame({"a": [1, None], "b": ["x", "y"]})))\n',
    'import pandas as pd\n\ndef ringkasan_eda(df):\n    return {\n        "baris": int(df.shape[0]),\n        "kolom": int(df.shape[1]),\n        "hilang": int(df.isna().sum().sum()),\n        "numerik": list(df.select_dtypes("number").columns),\n    }\n\nprint(ringkasan_eda(pd.DataFrame({"a": [1, None], "b": ["x", "y"]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"a": [1, None, 3], "b": ["x", "y", None], "c": [1.5, 2.5, 3.5]})\nassert ringkasan_eda(df) == {"baris": 3, "kolom": 3, "hilang": 2, "numerik": ["a", "c"]}'),

  'k7-m2-b4': ART(
    'Kamu bisa membuat fitur waktu dari kolom tanggal untuk membantu analisis dan model.',
    `<h3>Rekayasa fitur dari tanggal</h3>
<p>Tanggal mentah jarang berguna langsung. Dari satu kolom tanggal kamu bisa menurunkan bulan, hari dalam pekan, dan penanda akhir pekan, yang sering berkaitan dengan perilaku pembelian. Ubah dulu ke tipe datetime dengan <code>pd.to_datetime</code>, lalu gunakan accessor <code>.dt</code>. Catatan: <code>dayofweek</code> menghitung Senin = 0 sampai Minggu = 6.</p>
<pre class="run"><code>import pandas as pd
t = pd.to_datetime(pd.Series(["2024-01-06", "2024-01-08"]))
print(t.dt.month.tolist(), t.dt.dayofweek.tolist())</code></pre>`,
    ['Ubah ke datetime lebih dulu, lalu gunakan accessor .dt.', 'Bulan, hari, dan akhir pekan sering menjadi fitur berguna.', 'dayofweek: Senin = 0 sampai Minggu = 6.'],
    '<p>Tulis <code>tambah_fitur(df)</code> yang menerima DataFrame berkolom <code>tanggal</code> (string) dan mengembalikan salinan dengan kolom tambahan <code>bulan</code>, <code>hari</code> (<code>dayofweek</code>), dan <code>weekend</code> (1 bila Sabtu atau Minggu, selain itu 0).</p>',
    'import pandas as pd\n\ndef tambah_fitur(df):\n    return df\n\nprint(tambah_fitur(pd.DataFrame({"tanggal": ["2024-01-06", "2024-01-08"]})))\n',
    'import pandas as pd\n\ndef tambah_fitur(df):\n    d = df.copy()\n    t = pd.to_datetime(d["tanggal"])\n    d["bulan"] = t.dt.month\n    d["hari"] = t.dt.dayofweek\n    d["weekend"] = (t.dt.dayofweek >= 5).astype(int)\n    return d\n\nprint(tambah_fitur(pd.DataFrame({"tanggal": ["2024-01-06", "2024-01-08"]})))\n',
    'import pandas as pd\nh = tambah_fitur(pd.DataFrame({"tanggal": ["2024-01-06", "2024-01-07", "2024-01-08", "2024-02-14"]}))\nassert h["bulan"].tolist() == [1, 1, 1, 2]\nassert h["hari"].tolist() == [5, 6, 0, 2]\nassert h["weekend"].tolist() == [1, 1, 0, 0]'),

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
    ['Pada pandas, dayofweek = 0 menunjukkan hari...', ['Senin', 'Minggu', 'Sabtu', 'Rabu'], 0, 'Penomoran dimulai dari Senin = 0 sampai Minggu = 6.'],
    ['Pada deteksi penipuan, metrik yang paling dijaga biasanya...', ['Recall', 'Jumlah fitur', 'Waktu latih', 'Warna grafik'], 0, 'Penipuan yang terlewat mahal, jadi kita ingin menangkap sebanyak mungkin kasus positif.'],
    ['Manfaat utama Pipeline scikit-learn adalah...', ['Menambah akurasi otomatis', 'Mencegah kebocoran data dan menyatukan langkah', 'Mengganti cross-validation', 'Menghapus pencilan'], 1, 'Praproses dipelajari hanya dari data latih dan seluruh langkah tersimpan sebagai satu objek.'],
    ['Pesan kesalahan validasi sebaiknya...', ['Berhenti pada kesalahan pertama', 'Mengumpulkan semua masalah sekaligus', 'Disembunyikan', 'Diabaikan di produksi'], 1, 'Semua masalah yang terlihat sekaligus mempercepat perbaikan data.'],
    ['Pola penyampaian temuan yang efektif adalah...', ['Detail teknis dulu, kesimpulan terakhir', 'Kesimpulan dulu, bukti, lalu tindakan', 'Hanya grafik tanpa teks', 'Hanya tabel mentah'], 1, 'Pemangku kepentingan butuh inti pesan lebih dulu, lalu dasar dan langkah selanjutnya.'],
  ]),
});
