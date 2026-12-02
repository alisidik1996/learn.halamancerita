// Kelas 5 (Analisis Data), Modul 2: Penerapan Dasar-Dasar Descriptive Statistics (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k5-m2-b1': ART(
    'Kamu bisa menghitung ukuran pemusatan (mean, median, modus) dengan pandas dan memilih yang tepat.',
    `<h3>Pemusatan</h3>
<p>Mean peka pencilan, median tahan pencilan, modus untuk kategori atau nilai tersering. Bila mean dan median berjauhan, data miring atau berpencilan.</p>
<pre class="run"><code>import pandas as pd
gaji = pd.Series([5, 5.5, 6, 6, 7, 40])
print(gaji.mean(), gaji.median(), gaji.mode().tolist())</code></pre>`,
    ['Mean peka pencilan, median tahan pencilan, modus untuk nilai tersering.', 'Mean dan median yang berjauhan menandakan data miring atau berpencilan.', 'pandas menyediakan mean(), median(), dan mode().'],
    '<p>Tulis <code>pemusatan(s)</code> yang menerima Series dan mengembalikan <code>(mean, median, modus_pertama)</code> dengan mean dibulatkan 2 desimal.</p>',
    'import pandas as pd\n\ndef pemusatan(s):\n    return None\n\nprint(pemusatan(pd.Series([1, 2, 2])))\n',
    'import pandas as pd\n\ndef pemusatan(s):\n    return round(float(s.mean()), 2), float(s.median()), s.mode().iloc[0]\n\nprint(pemusatan(pd.Series([1, 2, 2])))\n',
    'import pandas as pd\nassert pemusatan(pd.Series([5, 5.5, 6, 6, 7, 40])) == (11.58, 6.0, 6.0)\nassert pemusatan(pd.Series([1, 2, 2])) == (1.67, 2.0, 2)'),

  'k5-m2-b2': ART(
    'Kamu bisa mengukur sebaran data dengan rentang, varians, simpangan baku, dan IQR.',
    `<h3>Sebaran</h3>
<p>Rata-rata sama belum berarti data sama. Sebaran: <b>rentang</b> (maks - min), <b>varians</b> dan <b>simpangan baku</b> (jarak tipikal dari rata-rata), serta <b>IQR</b> (Q3 - Q1, tahan pencilan). Perhatikan pandas memakai simpangan baku <b>sampel</b> (ddof=1) secara bawaan, sedangkan NumPy memakai populasi.</p>
<pre class="run"><code>import pandas as pd
x = pd.Series([4, 8, 6, 5, 3, 7])
print(x.max() - x.min(), round(x.std(), 3), round(x.std(ddof=0), 3), x.quantile(.75) - x.quantile(.25))</code></pre>`,
    ['Sebaran: rentang, varians, simpangan baku, dan IQR.', 'pandas std() memakai ddof=1 (sampel), NumPy memakai populasi.', 'IQR tahan terhadap pencilan.'],
    '<p>Tulis <code>sebaran(s)</code> yang mengembalikan dictionary <code>rentang</code>, <code>std_sampel</code>, <code>std_populasi</code> (3 desimal), dan <code>iqr</code>.</p>',
    'import pandas as pd\n\ndef sebaran(s):\n    return {}\n\nprint(sebaran(pd.Series([1, 2])))\n',
    'import pandas as pd\n\ndef sebaran(s):\n    return {"rentang": float(s.max() - s.min()), "std_sampel": round(float(s.std()), 3), "std_populasi": round(float(s.std(ddof=0)), 3), "iqr": float(s.quantile(.75) - s.quantile(.25))}\n\nprint(sebaran(pd.Series([1, 2])))\n',
    'import pandas as pd\nassert sebaran(pd.Series([4, 8, 6, 5, 3, 7])) == {"rentang": 5.0, "std_sampel": 1.871, "std_populasi": 1.708, "iqr": 2.5}'),

  'k5-m2-b3': ART(
    'Kamu bisa memakai kuartil dan persentil untuk membaca posisi sebuah nilai dalam sebaran.',
    `<h3>Kuartil dan persentil</h3>
<p>Persentil ke-p adalah nilai yang melampaui p persen data. Kuartil: Q1 (25), Q2 = median (50), Q3 (75). Boxplot menggambarkan kelimanya (min, Q1, median, Q3, maks) dan menandai pencilan di luar 1.5 x IQR.</p>
<pre class="run"><code>import pandas as pd
x = pd.Series(range(1, 101))
print(x.quantile([.25, .5, .75, .9]).tolist())</code></pre>`,
    ['Persentil p adalah nilai yang melampaui p persen data.', 'Kuartil: Q1, median, dan Q3.', 'Boxplot menggambarkan ringkasan lima angka dan pencilan.'],
    '<p>Tulis <code>ringkasan_lima(s)</code> yang mengembalikan list <code>[min, Q1, median, Q3, maks]</code> memakai <code>quantile</code> (float).</p>',
    'import pandas as pd\n\ndef ringkasan_lima(s):\n    return []\n\nprint(ringkasan_lima(pd.Series([1, 2, 3])))\n',
    'import pandas as pd\n\ndef ringkasan_lima(s):\n    return [float(v) for v in s.quantile([0, .25, .5, .75, 1]).tolist()]\n\nprint(ringkasan_lima(pd.Series([1, 2, 3])))\n',
    'import pandas as pd\nassert ringkasan_lima(pd.Series([1, 2, 3, 4, 5])) == [1.0, 2.0, 3.0, 4.0, 5.0]\nassert ringkasan_lima(pd.Series(range(1, 101))) == [1.0, 25.75, 50.5, 75.25, 100.0]'),

  'k5-m2-b4': ART(
    'Kamu bisa menghitung dan menafsirkan korelasi antar dua variabel numerik.',
    `<h3>Korelasi</h3>
<p>Korelasi Pearson (-1 sampai 1) mengukur kekuatan hubungan <b>linear</b>. Mendekati 1: naik bersama; mendekati -1: berlawanan; dekat 0: tidak ada hubungan linear (mungkin ada hubungan melengkung). Korelasi bukan sebab-akibat, dan sangat dipengaruhi pencilan.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"iklan": [1, 2, 3, 4, 5], "penjualan": [10, 12, 15, 19, 24]})
print(round(df["iklan"].corr(df["penjualan"]), 3))
print(df.corr().round(2))</code></pre>`,
    ['Korelasi mengukur hubungan linear antara -1 dan 1.', 'Korelasi bukan sebab-akibat dan peka pencilan.', 'df.corr() menghasilkan matriks korelasi semua kolom numerik.'],
    '<p>Tulis <code>korelasi_terkuat(df, target)</code> yang mengembalikan nama kolom (selain <code>target</code>) dengan nilai mutlak korelasi terbesar terhadap kolom <code>target</code>.</p>',
    'import pandas as pd\n\ndef korelasi_terkuat(df, target):\n    return None\n\nprint(korelasi_terkuat(pd.DataFrame({"a": [1, 2], "y": [1, 2]}), "y"))\n',
    'import pandas as pd\n\ndef korelasi_terkuat(df, target):\n    c = df.corr()[target].drop(target).abs()\n    return c.idxmax()\n\nprint(korelasi_terkuat(pd.DataFrame({"a": [1, 2], "y": [1, 2]}), "y"))\n',
    'import pandas as pd\ndf = pd.DataFrame({"iklan": [1, 2, 3, 4, 5], "acak": [5, 1, 4, 2, 3], "diskon": [9, 8, 5, 3, 1], "y": [10, 12, 15, 19, 24]})\nassert korelasi_terkuat(df, "y") in ("iklan", "diskon")\nassert korelasi_terkuat(df, "y") == "iklan"'),

  'k5-m2-b5': ART(
    'Kamu bisa menilai bentuk distribusi lewat skewness dan memahami dampaknya pada pilihan ukuran pemusatan.',
    `<h3>Distribusi miring</h3>
<p>Skewness mengukur kemiringan. Positif: ekor panjang di kanan (mean &gt; median), umum pada gaji dan harga. Negatif: ekor panjang di kiri. Mendekati 0: simetris. Untuk data miring, laporkan median, pertimbangkan transformasi log, dan tampilkan histogram.</p>
<pre class="run"><code>import pandas as pd
x = pd.Series([1, 2, 2, 3, 3, 3, 4, 4, 30])
print(round(x.skew(), 2), x.mean() &gt; x.median())</code></pre>`,
    ['Skewness positif berarti ekor panjang di kanan, dengan mean lebih besar dari median.', 'Untuk data miring, laporkan median atau gunakan transformasi log.', 'Histogram membantu melihat bentuk distribusi.'],
    '<p>Tulis <code>bentuk(s)</code> yang mengembalikan <code>"miring kanan"</code> bila skewness &gt; 0.5, <code>"miring kiri"</code> bila &lt; -0.5, selain itu <code>"simetris"</code>.</p>',
    'import pandas as pd\n\ndef bentuk(s):\n    return None\n\nprint(bentuk(pd.Series([1, 2, 3])))\n',
    'import pandas as pd\n\ndef bentuk(s):\n    k = s.skew()\n    if k > 0.5:\n        return "miring kanan"\n    if k < -0.5:\n        return "miring kiri"\n    return "simetris"\n\nprint(bentuk(pd.Series([1, 2, 3])))\n',
    'import pandas as pd\nassert bentuk(pd.Series([1, 2, 2, 3, 3, 3, 4, 4, 30])) == "miring kanan"\nassert bentuk(pd.Series([-30, 1, 2, 2, 3, 3, 3, 4, 4])) == "miring kiri"\nassert bentuk(pd.Series([1, 2, 3, 4, 5])) == "simetris"'),

  'k5-m2-b6': ART(
    'Kamu bisa meringkas data per kelompok dengan groupby dan describe.',
    `<h3>Statistik per kelompok</h3>
<p>Ringkasan keseluruhan sering menutupi perbedaan antar kelompok. <code>groupby</code> membandingkan kelompok (kota, produk, bulan) dengan banyak agregasi sekaligus lewat <code>agg</code>.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kota": ["A", "A", "B", "B", "B"], "nilai": [10, 20, 5, 7, 9]})
print(df.groupby("kota")["nilai"].agg(["count", "mean", "max"]))</code></pre>`,
    ['groupby membandingkan statistik antar kelompok.', 'agg menghitung beberapa ringkasan sekaligus.', 'Ringkasan total bisa menutupi perbedaan antar kelompok.'],
    '<p>Tulis <code>ringkas_kelompok(df)</code> yang mengembalikan dictionary kota ke <code>(jumlah_baris, rata_nilai)</code> (rata dibulatkan 2 desimal) dari DataFrame berkolom <code>kota</code> dan <code>nilai</code>.</p>',
    'import pandas as pd\n\ndef ringkas_kelompok(df):\n    return {}\n\nprint(ringkas_kelompok(pd.DataFrame({"kota": ["A"], "nilai": [1]})))\n',
    'import pandas as pd\n\ndef ringkas_kelompok(df):\n    g = df.groupby("kota")["nilai"].agg(["count", "mean"])\n    return {k: (int(r["count"]), round(float(r["mean"]), 2)) for k, r in g.iterrows()}\n\nprint(ringkas_kelompok(pd.DataFrame({"kota": ["A"], "nilai": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "A", "B", "B", "B"], "nilai": [10, 20, 5, 7, 9]})\nassert ringkas_kelompok(df) == {"A": (2, 15.0), "B": (3, 7.0)}'),

  'k5-m2-b7': UJI('Descriptive Statistics', [
    ['Ukuran pemusatan yang tahan pencilan adalah...', ['Mean', 'Median', 'Rentang', 'Varians'], 1, 'Median tidak berubah banyak oleh nilai ekstrem.'],
    ['Simpangan baku mengukur...', ['Nilai tengah', 'Sebaran data di sekitar rata-rata', 'Modus', 'Jumlah data'], 1, 'Simpangan baku adalah jarak tipikal data dari rata-rata.'],
    ['IQR sama dengan...', ['Q3 - Q1', 'Maks - Min', 'Mean - Median', 'Q2'], 0, 'IQR adalah selisih kuartil ketiga dan pertama.'],
    ['pandas std() secara bawaan memakai...', ['Populasi (ddof=0)', 'Sampel (ddof=1)', 'Modus', 'Median'], 1, 'pandas memakai ddof=1, sedangkan NumPy memakai ddof=0 secara bawaan.'],
    ['Korelasi bernilai -0.9 berarti...', ['Hubungan linear negatif yang kuat', 'Tidak ada hubungan', 'Sebab-akibat pasti', 'Data salah'], 0, 'Tanda negatif berarti berlawanan arah, dan mendekati -1 berarti kuat.'],
    ['Korelasi dekat 0 belum tentu berarti tidak ada hubungan karena...', ['Korelasi hanya mengukur hubungan linear', 'Korelasi selalu salah', 'Data harus dihapus', 'Tidak ada alasan'], 0, 'Hubungan melengkung dapat memiliki korelasi linear yang kecil.'],
    ['Skewness positif berarti...', ['Ekor panjang di kanan', 'Ekor panjang di kiri', 'Tidak ada data', 'Distribusi simetris'], 0, 'Nilai besar yang jarang menarik ekor ke kanan.'],
    ['Pada data miring kanan biasanya...', ['Mean lebih kecil dari median', 'Mean lebih besar dari median', 'Mean sama dengan median', 'Modus tidak ada'], 1, 'Ekor kanan menarik mean ke atas.'],
    ['Boxplot menandai pencilan di luar...', ['Q1 sampai Q3', '1.5 x IQR dari kuartil', 'Rata-rata saja', 'Median'], 1, 'Nilai di bawah Q1 - 1.5 IQR atau di atas Q3 + 1.5 IQR dianggap pencilan.'],
    ['groupby berguna untuk...', ['Menghapus kolom', 'Membandingkan statistik antar kelompok', 'Mengacak data', 'Mengganti tipe'], 1, 'groupby membagi data per kelompok dan meringkas masing-masing.'],
  ]),
});
