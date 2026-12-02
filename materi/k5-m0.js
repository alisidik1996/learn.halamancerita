// Kelas 5 (Fundamental Analisis Data), Modul 0: Persiapan Belajar (7 artikel singkat).
Object.assign(window.MATERI, {
  'k5-m0-b1': ART(
    'Kamu tahu apa yang akan dipelajari di kelas Analisis Data dan hasil apa yang bisa kamu buat setelahnya.',
    `<h3>Dari data mentah menjadi keputusan</h3>
<p>Analisis data adalah proses mengubah data mentah menjadi wawasan yang membantu keputusan. Di kelas ini kamu belajar: dasar analisis, statistik deskriptif, kualitas data, data wrangling dengan pandas, exploratory data analysis (EDA), visualisasi, dan dashboard. Akhirnya kamu membuat proyek analisis lengkap.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"produk": ["Kopi", "Teh", "Roti"], "terjual": [50, 30, 42]})
print(df)
print(df["terjual"].sum())</code></pre>`,
    ['Analisis data mengubah data mentah menjadi wawasan untuk keputusan.', 'Kelas ini mencakup statistik, kualitas data, wrangling, EDA, visualisasi, dan dashboard.', 'Kamu mengakhirinya dengan proyek analisis lengkap.'],
    '<p>Buat DataFrame <code>df</code> dengan kolom <code>produk</code> (<code>["Kopi","Teh"]</code>) dan <code>terjual</code> (<code>[50, 30]</code>), lalu simpan total terjual di <code>total</code>.</p>',
    'import pandas as pd\n\ndf = None\ntotal = None\nprint(total)\n',
    'import pandas as pd\n\ndf = pd.DataFrame({"produk": ["Kopi", "Teh"], "terjual": [50, 30]})\ntotal = int(df["terjual"].sum())\nprint(total)\n',
    'assert list(df.columns) == ["produk", "terjual"] and total == 80'),

  'k5-m0-b2': ART(
    'Kamu memahami pola pikir analis: bertanya dulu, memeriksa data, dan menyampaikan temuan dengan jujur.',
    `<h3>Mindset analis</h3>
<ul><li><b>Mulai dari pertanyaan</b>, bukan dari data.</li><li><b>Curiga pada data</b>: periksa kualitas sebelum menarik kesimpulan.</li><li><b>Bedakan korelasi dan sebab-akibat</b>.</li><li><b>Sampaikan keterbatasan</b> dengan jujur.</li><li><b>Buat analisis bisa diulang</b> lewat kode.</li></ul>
<pre class="run"><code>pertanyaan = "Hari apa penjualan tertinggi?"
data = {"Sen": 40, "Sel": 38, "Jum": 70}
print(pertanyaan, max(data, key=data.get))</code></pre>`,
    ['Mulai dari pertanyaan yang jelas, bukan dari data.', 'Periksa kualitas data dan bedakan korelasi dari sebab-akibat.', 'Sampaikan keterbatasan dan buat analisis bisa diulang.'],
    '<p>Tulis <code>hari_terbaik(data)</code> yang mengembalikan kunci dengan nilai terbesar, dan <code>None</code> bila <code>data</code> kosong.</p>',
    'def hari_terbaik(data):\n    return None\n\nprint(hari_terbaik({"a": 1}))\n',
    'def hari_terbaik(data):\n    return max(data, key=data.get) if data else None\n\nprint(hari_terbaik({"a": 1}))\n',
    'assert hari_terbaik({"Sen": 40, "Sel": 38, "Jum": 70}) == "Jum"\nassert hari_terbaik({}) is None'),

  'k5-m0-b3': ART(
    'Kamu mengenal alat analisis data di Python (pandas, NumPy, matplotlib, Jupyter) dan fungsinya.',
    `<h3>Perangkat analis</h3>
<ul><li><b>pandas</b>: tabel data (DataFrame) untuk membersihkan dan meringkas.</li><li><b>NumPy</b>: hitungan numerik cepat.</li><li><b>matplotlib</b>: grafik.</li><li><b>Jupyter/Colab</b>: notebook yang menggabungkan kode, hasil, dan penjelasan.</li></ul>
<pre class="run"><code>import pandas as pd, numpy as np
print(pd.__name__, np.__name__)
print(pd.Series([1, 2, 3]).mean())</code></pre>`,
    ['pandas untuk tabel, NumPy untuk hitungan, matplotlib untuk grafik.', 'Notebook menggabungkan kode, hasil, dan penjelasan.', 'Semua alat ini bisa dijalankan di editor ini.'],
    '<p>Buat <code>Series</code> pandas dari <code>[10, 20, 30, 40]</code> di <code>s</code> dan simpan rata-ratanya di <code>rata</code>.</p>',
    'import pandas as pd\n\ns = None\nrata = None\nprint(rata)\n',
    'import pandas as pd\n\ns = pd.Series([10, 20, 30, 40])\nrata = float(s.mean())\nprint(rata)\n',
    'assert isinstance(s, pd.Series) and rata == 25.0'),

  'k5-m0-b4': ART(
    'Kamu mengenal dataset latihan kelas ini dan cara memuatnya dari teks CSV.',
    `<h3>Dataset penjualan</h3>
<p>Sepanjang kelas kita memakai data penjualan sebuah kedai dengan kolom <code>tanggal</code>, <code>produk</code>, <code>kota</code>, <code>jumlah</code>, dan <code>harga</code>. Dalam latihan, data ditulis sebagai teks CSV lalu dibaca dengan <code>pd.read_csv</code>.</p>
<pre class="run"><code>import io
import pandas as pd
csv = """tanggal,produk,kota,jumlah,harga
2024-05-01,Kopi,Bandung,3,18000
2024-05-01,Teh,Jakarta,2,15000
2024-05-02,Kopi,Jakarta,5,18000
"""
df = pd.read_csv(io.StringIO(csv), parse_dates=["tanggal"])
print(df.shape)
print(df.dtypes)</code></pre>`,
    ['Data latihan berupa penjualan dengan kolom tanggal, produk, kota, jumlah, dan harga.', 'pd.read_csv membaca teks atau berkas CSV menjadi DataFrame.', 'parse_dates mengubah kolom tanggal menjadi tipe tanggal.'],
    '<p>Baca <code>CSV</code> berikut dengan <code>pd.read_csv(io.StringIO(...))</code> ke <code>df</code>, lalu simpan jumlah baris di <code>n_baris</code> dan jumlah kolom di <code>n_kolom</code>.</p>',
    'import io\nimport pandas as pd\n\nCSV = "produk,jumlah\\nKopi,3\\nTeh,2\\nRoti,5\\n"\ndf = None\nn_baris = n_kolom = None\nprint(n_baris, n_kolom)\n',
    'import io\nimport pandas as pd\n\nCSV = "produk,jumlah\\nKopi,3\\nTeh,2\\nRoti,5\\n"\ndf = pd.read_csv(io.StringIO(CSV))\nn_baris, n_kolom = df.shape\nprint(n_baris, n_kolom)\n',
    'assert (n_baris, n_kolom) == (3, 2)'),

  'k5-m0-b5': ART(
    'Kamu bisa memakai operasi dasar pandas: melihat kolom, memilih, dan menghitung dalam satu baris.',
    `<h3>Operasi dasar</h3>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"produk": ["Kopi", "Teh", "Roti"], "jumlah": [3, 2, 5], "harga": [18000, 15000, 20000]})
df["omzet"] = df["jumlah"] * df["harga"]     # kolom baru dari hitungan antar kolom
print(df)
print(df["omzet"].sum(), df["omzet"].max())
print(df[df["jumlah"] &gt;= 3])                 # filter baris</code></pre>
<p>Operasi pandas bekerja pada seluruh kolom sekaligus (vektorisasi), tanpa perulangan.</p>`,
    ['Kolom baru bisa dibuat dari hitungan antar kolom.', 'Filter baris memakai syarat boolean pada kolom.', 'Operasi bekerja pada seluruh kolom sekaligus tanpa perulangan.'],
    '<p>Tambahkan kolom <code>omzet</code> (<code>jumlah * harga</code>) ke <code>df</code> dan simpan nama produk dengan omzet terbesar di <code>terbaik</code>.</p>',
    'import pandas as pd\n\ndf = pd.DataFrame({"produk": ["Kopi", "Teh", "Roti"], "jumlah": [3, 2, 5], "harga": [18000, 15000, 20000]})\nterbaik = None\nprint(terbaik)\n',
    'import pandas as pd\n\ndf = pd.DataFrame({"produk": ["Kopi", "Teh", "Roti"], "jumlah": [3, 2, 5], "harga": [18000, 15000, 20000]})\ndf["omzet"] = df["jumlah"] * df["harga"]\nterbaik = df.loc[df["omzet"].idxmax(), "produk"]\nprint(terbaik)\n',
    'assert "omzet" in df.columns and terbaik == "Roti"'),

  'k5-m0-b6': ART(
    'Kamu tahu cara berlatih analisis data yang efektif: pertanyaan kecil pada data nyata.',
    `<h3>Berlatih dengan pertanyaan</h3>
<p>Cara terbaik belajar analisis adalah mengajukan pertanyaan konkret pada data lalu menjawabnya dengan kode: "produk apa terlaris?", "hari apa paling ramai?", "kota mana tumbuh paling cepat?". Tulis pertanyaan dulu, perkirakan jawabannya, lalu periksa dengan kode.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kota": ["A", "B", "A", "C"], "jumlah": [3, 5, 4, 1]})
print(df.groupby("kota")["jumlah"].sum().sort_values(ascending=False))</code></pre>`,
    ['Berlatih dengan pertanyaan konkret pada data.', 'Perkirakan jawaban lebih dulu lalu periksa dengan kode.', 'groupby dan agregasi menjawab banyak pertanyaan bisnis.'],
    '<p>Dari <code>df</code>, simpan nama kota dengan total <code>jumlah</code> terbesar di <code>kota_terbaik</code>.</p>',
    'import pandas as pd\n\ndf = pd.DataFrame({"kota": ["A", "B", "A", "C"], "jumlah": [3, 5, 4, 1]})\nkota_terbaik = None\nprint(kota_terbaik)\n',
    'import pandas as pd\n\ndf = pd.DataFrame({"kota": ["A", "B", "A", "C"], "jumlah": [3, 5, 4, 1]})\nkota_terbaik = df.groupby("kota")["jumlah"].sum().idxmax()\nprint(kota_terbaik)\n',
    'assert kota_terbaik == "A"'),

  'k5-m0-b7': ART(
    'Kamu bisa menyusun rencana belajar mingguan untuk kelas ini.',
    `<h3>Rencana</h3>
<p>Kelas ini sekitar 70 jam. Bagi menurut modul, sisakan waktu untuk proyek akhir, dan berikan cadangan 20 persen. Jadwal rutin kecil lebih efektif daripada sesi panjang jarang-jarang.</p>
<pre class="run"><code>import math
minggu = math.ceil(70 / 7)
print(minggu, math.ceil(minggu * 1.2))</code></pre>`,
    ['Kelas ini sekitar 70 jam, jadi bagi menurut modul.', 'Sisakan waktu proyek akhir dan cadangan 20 persen.', 'Jadwal rutin kecil lebih efektif daripada sesi panjang jarang.'],
    '<p>Dengan 70 jam dan <code>per_minggu = 5</code>, hitung <code>minggu</code> (naik ke atas) dan <code>dengan_cadangan</code> (<code>minggu * 1.2</code> dibulatkan ke atas).</p>',
    'import math\n\nper_minggu = 5\nminggu = dengan_cadangan = None\nprint(minggu, dengan_cadangan)\n',
    'import math\n\nper_minggu = 5\nminggu = math.ceil(70 / per_minggu)\ndengan_cadangan = math.ceil(minggu * 1.2)\nprint(minggu, dengan_cadangan)\n',
    'assert minggu == 14 and dengan_cadangan == 17'),
});
