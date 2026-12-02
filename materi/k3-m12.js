// Kelas 3 Python, Modul 12: Library Populer pada Python.
// Urutan: math -> statistics -> datetime -> collections -> re -> json -> NumPy -> pandas -> matplotlib -> requests & API -> ujian.
Object.assign(window.MATERI, {
  'k3-m12-b1': A({
    judul: 'math: Fungsi Matematika Standar',
    tujuan: 'Kamu bisa memakai fungsi math untuk pembulatan, akar, logaritma, kombinatorik, dan perbandingan float.',
    isi: `<h3>Isi utama modul math</h3>
<table><thead><tr><th>Fungsi</th><th>Kegunaan</th></tr></thead><tbody>
<tr><td><code>ceil, floor, trunc</code></td><td>bulatkan ke atas, ke bawah, potong</td></tr>
<tr><td><code>sqrt, pow, exp, log, log10</code></td><td>akar, pangkat, eksponen, logaritma</td></tr>
<tr><td><code>pi, e, inf</code></td><td>konstanta</td></tr>
<tr><td><code>factorial, comb, perm</code></td><td>kombinatorik</td></tr>
<tr><td><code>isclose</code></td><td>membandingkan float dengan toleransi</td></tr>
<tr><td><code>dist, hypot</code></td><td>jarak antar titik</td></tr></tbody></table>
<pre class="run"><code>import math
print(math.ceil(2.1), math.floor(2.9), math.sqrt(144))
print(math.comb(10, 3), "cara memilih 3 dari 10")
print(round(math.log10(1_000_000)), math.isclose(0.1 + 0.2, 0.3))
modal, bunga, tahun = 1_000_000, 0.06, 5
print(round(modal * math.pow(1 + bunga, tahun)))
print(math.dist((0, 0), (3, 4)))</code></pre>`,
    ringkasan: ['math menyediakan pembulatan, akar, logaritma, dan konstanta.', 'comb dan perm menghitung kombinasi dan permutasi.', 'isclose membandingkan float dengan aman.'],
    tugas: '<p>Tulis fungsi <code>nilai_masa_depan(modal, bunga, tahun)</code> yang mengembalikan nilai investasi dengan bunga majemuk tahunan <code>modal × (1 + bunga)^tahun</code>, dibulatkan ke rupiah.</p>',
    starter: 'import math\n\ndef nilai_masa_depan(modal, bunga, tahun):\n    return modal\n\nprint(nilai_masa_depan(1_000_000, 0.06, 5))\n',
    solution: 'import math\n\ndef nilai_masa_depan(modal, bunga, tahun):\n    return round(modal * math.pow(1 + bunga, tahun))\n\nprint(nilai_masa_depan(1_000_000, 0.06, 5))\n',
    test: 'assert nilai_masa_depan(1_000_000, 0.06, 5) == 1338226\nassert nilai_masa_depan(100, 0.1, 0) == 100',
  }),

  'k3-m12-b2': A({
    judul: 'statistics: Ringkasan Data Tanpa Library Tambahan',
    tujuan: 'Kamu bisa menghitung mean, median, modus, simpangan baku, kuartil, dan korelasi dengan modul statistics.',
    isi: `<h3>Fungsi statistics</h3>
<ul><li><code>mean, median, mode, multimode</code>: ukuran pemusatan.</li>
<li><code>stdev, variance</code>: sebaran sampel (pembagi n-1); <code>pstdev, pvariance</code>: populasi.</li>
<li><code>quantiles(data, n=4)</code>: kuartil.</li>
<li><code>correlation(x, y)</code> dan <code>linear_regression(x, y)</code> (Python 3.10+).</li></ul>
<p>Untuk data besar gunakan NumPy atau pandas; <code>statistics</code> cocok untuk perhitungan ringan tanpa instalasi.</p>
<pre class="run"><code>import statistics as st
gaji = [5, 6, 6, 7, 8, 9, 50]       # juta rupiah
print("mean", round(st.mean(gaji), 2), "median", st.median(gaji), "modus", st.mode(gaji))
print("stdev", round(st.stdev(gaji), 2))
print("kuartil", st.quantiles(gaji, n=4))
iklan = [1, 2, 3, 4, 5]
jual = [12, 15, 21, 24, 30]
print("korelasi", round(st.correlation(iklan, jual), 3))
lr = st.linear_regression(iklan, jual)
print("jual = %.1f x iklan + %.1f" % (lr.slope, lr.intercept))</code></pre>`,
    ringkasan: ['statistics menghitung mean, median, modus, stdev, dan kuartil.', 'stdev memakai pembagi n-1, pstdev memakai n.', 'correlation dan linear_regression tersedia sejak Python 3.10.'],
    tugas: '<p>Tulis fungsi <code>ringkas(data)</code> yang mengembalikan dictionary <code>{"mean", "median", "stdev"}</code> dengan mean dan stdev dibulatkan 2 desimal.</p>',
    starter: 'import statistics as st\n\ndef ringkas(data):\n    return {}\n\nprint(ringkas([2, 4, 4, 4, 5, 5, 7, 9]))\n',
    solution: 'import statistics as st\n\ndef ringkas(data):\n    return {"mean": round(st.mean(data), 2), "median": st.median(data), "stdev": round(st.stdev(data), 2)}\n\nprint(ringkas([2, 4, 4, 4, 5, 5, 7, 9]))\n',
    test: 'assert ringkas([2, 4, 4, 4, 5, 5, 7, 9]) == {"mean": 5, "median": 4.5, "stdev": 2.14}',
  }),

  'k3-m12-b3': A({
    judul: 'datetime: Mengolah Tanggal dan Waktu',
    tujuan: 'Kamu bisa membuat, mengurai, memformat, dan menghitung selisih tanggal dengan modul datetime.',
    isi: `<h3>Kelas utama</h3>
<ul><li><code>date</code> (tanggal), <code>datetime</code> (tanggal dan jam), <code>timedelta</code> (selisih waktu).</li>
<li>Urai teks: <code>datetime.strptime("17/05/2024", "%d/%m/%Y")</code> atau <code>date.fromisoformat("2024-05-17")</code>.</li>
<li>Format ke teks: <code>tgl.strftime("%d %B %Y")</code>.</li>
<li>Aritmetika: <code>tgl + timedelta(days=30)</code>, <code>(tgl2 - tgl1).days</code>.</li>
<li><code>weekday()</code>: Senin = 0 sampai Minggu = 6.</li></ul>
<table><thead><tr><th>Kode</th><th>Arti</th></tr></thead><tbody>
<tr><td>%Y %m %d</td><td>tahun 4 digit, bulan, hari</td></tr><tr><td>%H %M %S</td><td>jam, menit, detik</td></tr><tr><td>%A %B</td><td>nama hari, nama bulan</td></tr></tbody></table>
<pre class="run"><code>from datetime import date, datetime, timedelta
pesan = date.fromisoformat("2024-05-17")
jatuh_tempo = pesan + timedelta(days=30)
print(jatuh_tempo, jatuh_tempo.weekday())
masuk = datetime.strptime("17/05/2024 08:15", "%d/%m/%Y %H:%M")
keluar = datetime.strptime("17/05/2024 17:45", "%d/%m/%Y %H:%M")
print("durasi kerja (jam):", (keluar - masuk).total_seconds() / 3600)
print(pesan.strftime("%d-%m-%Y"))</code></pre>`,
    ringkasan: ['date, datetime, dan timedelta mewakili tanggal, waktu, dan selisih.', 'strptime mengurai teks, strftime memformat ke teks.', 'Selisih dua tanggal menghasilkan timedelta dengan .days.'],
    tugas: '<p>Tulis fungsi <code>umur_hari(tgl_lahir, tgl_acuan)</code> yang menerima dua teks berformat <code>"YYYY-MM-DD"</code> dan mengembalikan selisih hari.</p>',
    starter: 'from datetime import date\n\ndef umur_hari(tgl_lahir, tgl_acuan):\n    return 0\n\nprint(umur_hari("2024-01-01", "2024-03-01"))\n',
    solution: 'from datetime import date\n\ndef umur_hari(tgl_lahir, tgl_acuan):\n    return (date.fromisoformat(tgl_acuan) - date.fromisoformat(tgl_lahir)).days\n\nprint(umur_hari("2024-01-01", "2024-03-01"))\n',
    test: 'assert umur_hari("2024-01-01", "2024-03-01") == 60\nassert umur_hari("2023-01-01", "2023-03-01") == 59',
  }),

  'k3-m12-b4': A({
    judul: 'collections: Counter, defaultdict, deque, dan namedtuple',
    tujuan: 'Kamu bisa memakai struktur data tambahan dari collections untuk menghitung, mengelompokkan, dan mengantre.',
    isi: `<h3>Empat struktur yang sering dipakai</h3>
<table><thead><tr><th>Struktur</th><th>Kegunaan</th></tr></thead><tbody>
<tr><td><code>Counter</code></td><td>menghitung frekuensi; <code>most_common(n)</code></td></tr>
<tr><td><code>defaultdict(list)</code></td><td>dictionary yang otomatis membuat nilai awal; cocok untuk mengelompokkan</td></tr>
<tr><td><code>deque</code></td><td>antrean cepat di kedua ujung; <code>maxlen</code> untuk jendela geser</td></tr>
<tr><td><code>namedtuple</code></td><td>tuple dengan nama field yang mudah dibaca</td></tr></tbody></table>
<pre class="run"><code>from collections import Counter, defaultdict, deque, namedtuple
pesanan = ["Kopi", "Teh", "Kopi", "Roti", "Kopi", "Teh"]
c = Counter(pesanan)
print(c.most_common(2))
per_kota = defaultdict(list)
for kota, nama in [("Bandung", "Ani"), ("Jakarta", "Budi"), ("Bandung", "Citra")]:
    per_kota[kota].append(nama)
print(dict(per_kota))
terakhir = deque(maxlen=3)
for suhu in [30, 31, 33, 29, 35]:
    terakhir.append(suhu)
print(list(terakhir), sum(terakhir) / len(terakhir))
Transaksi = namedtuple("Transaksi", ["produk", "jumlah"])
t = Transaksi("Kopi", 2)
print(t.produk, t.jumlah)</code></pre>`,
    ringkasan: ['Counter menghitung frekuensi dan menyediakan most_common.', 'defaultdict memudahkan pengelompokan tanpa memeriksa kunci.', 'deque untuk antrean dan jendela geser; namedtuple untuk tuple bernama.'],
    tugas: '<p>Tulis fungsi <code>kata_terbanyak(teks, n)</code> yang memakai <code>Counter</code> untuk mengembalikan list n kata terbanyak (huruf kecil) beserta jumlahnya, berupa list tuple.</p>',
    starter: 'from collections import Counter\n\ndef kata_terbanyak(teks, n):\n    return []\n\nprint(kata_terbanyak("kopi enak kopi murah Kopi", 1))\n',
    solution: 'from collections import Counter\n\ndef kata_terbanyak(teks, n):\n    return Counter(teks.lower().split()).most_common(n)\n\nprint(kata_terbanyak("kopi enak kopi murah Kopi", 1))\n',
    test: 'assert kata_terbanyak("kopi enak kopi murah Kopi", 1) == [("kopi", 3)]\nassert kata_terbanyak("a b b", 2) == [("b", 2), ("a", 1)]',
  }),

  'k3-m12-b5': A({
    judul: 're: Regular Expression untuk Mencari Pola Teks',
    tujuan: 'Kamu bisa memakai regular expression untuk mencari, mengekstrak, memvalidasi, dan mengganti pola teks.',
    isi: `<h3>Fungsi re</h3>
<ul><li><code>re.search(pola, teks)</code>: cari kemunculan pertama.</li><li><code>re.findall(pola, teks)</code>: semua kemunculan.</li>
<li><code>re.fullmatch</code>: seluruh teks harus cocok (validasi).</li><li><code>re.sub(pola, ganti, teks)</code>: ganti.</li></ul>
<h3>Simbol dasar</h3>
<table><thead><tr><th>Simbol</th><th>Arti</th></tr></thead><tbody>
<tr><td><code>\\d \\w \\s</code></td><td>digit, huruf/angka/garis bawah, spasi</td></tr>
<tr><td><code>. * + ? {m,n}</code></td><td>karakter apa pun, 0+, 1+, 0-1, m sampai n kali</td></tr>
<tr><td><code>[abc] [^abc]</code></td><td>salah satu, selain</td></tr>
<tr><td><code>^ $</code></td><td>awal, akhir teks</td></tr>
<tr><td><code>( )</code></td><td>grup untuk diekstrak</td></tr></tbody></table>
<p>Tulis pola sebagai raw string <code>r"..."</code> agar garis miring terbalik tidak diproses Python.</p>
<pre class="run"><code>import re
teks = "Hubungi 0812-3456-7890 atau ani@mail.com. Total Rp125.000 tgl 2024-05-17"
print(re.findall(r"\\d{4}-\\d{2}-\\d{2}", teks))
print(re.search(r"[\\w.]+@[\\w.]+\\.\\w+", teks).group())
print(int(re.search(r"Rp([\\d.]+)", teks).group(1).replace(".", "")))
print(re.sub(r"\\d", "*", "0812-3456"))
print(bool(re.fullmatch(r"08\\d{8,11}", "081234567890")))</code></pre>`,
    ringkasan: ['re.search, findall, fullmatch, dan sub untuk mencari, mengekstrak, validasi, dan mengganti.', '\\d, \\w, \\s, kuantor, dan grup adalah dasar pola.', 'Pakai raw string r"..." untuk pola.'],
    tugas: '<p>Tulis fungsi <code>ambil_nominal(teks)</code> yang mengembalikan list nominal rupiah (int) dari teks seperti <code>"Kopi Rp18.000 dan Roti Rp20.000"</code>.</p>',
    starter: 'import re\n\ndef ambil_nominal(teks):\n    return []\n\nprint(ambil_nominal("Kopi Rp18.000 dan Roti Rp20.000"))\n',
    solution: 'import re\n\ndef ambil_nominal(teks):\n    return [int(x.replace(".", "")) for x in re.findall(r"Rp([\\d.]+\\d)", teks)]\n\nprint(ambil_nominal("Kopi Rp18.000 dan Roti Rp20.000"))\n',
    test: 'assert ambil_nominal("Kopi Rp18.000 dan Roti Rp20.000") == [18000, 20000]\nassert ambil_nominal("Total Rp1.250.000.") == [1250000]\nassert ambil_nominal("gratis") == []',
  }),

  'k3-m12-b6': A({
    judul: 'json: Bertukar Data dengan Aplikasi Lain',
    tujuan: 'Kamu bisa mengubah data Python ke JSON dan sebaliknya, serta membaca dan menulis berkas JSON.',
    isi: `<h3>JSON</h3>
<p>JSON adalah format teks pertukaran data yang dipakai hampir semua API web dan berkas konfigurasi. Strukturnya mirip dictionary dan list Python.</p>
<table><thead><tr><th>JSON</th><th>Python</th></tr></thead><tbody>
<tr><td>object {}</td><td>dict</td></tr><tr><td>array []</td><td>list</td></tr><tr><td>string, number</td><td>str, int/float</td></tr><tr><td>true/false/null</td><td>True/False/None</td></tr></tbody></table>
<ul><li><code>json.dumps(obj, indent=2, ensure_ascii=False)</code>: Python ke teks JSON.</li><li><code>json.loads(teks)</code>: teks JSON ke Python.</li><li><code>json.dump(obj, f)</code> / <code>json.load(f)</code>: dengan berkas.</li></ul>
<pre class="run"><code>import json
pesanan = {"id": 1, "pelanggan": "Ani", "item": [{"produk": "Kopi", "jumlah": 2}], "lunas": True, "catatan": None}
teks = json.dumps(pesanan, indent=2, ensure_ascii=False)
print(teks)
kembali = json.loads(teks)
print(kembali["item"][0]["produk"], kembali["lunas"])
with open("pesanan.json", "w", encoding="utf-8") as f:
    json.dump(pesanan, f)
with open("pesanan.json", encoding="utf-8") as f:
    print(json.load(f) == pesanan)</code></pre>`,
    ringkasan: ['JSON adalah format pertukaran data yang mirip dict dan list Python.', 'dumps dan loads untuk teks; dump dan load untuk berkas.', 'true/false/null di JSON menjadi True/False/None di Python.'],
    tugas: '<p>Tulis fungsi <code>total_pesanan(teks_json)</code> yang menerima JSON berisi list pesanan <code>{"produk", "jumlah", "harga"}</code> dan mengembalikan total jumlah × harga.</p>',
    starter: 'import json\n\ndef total_pesanan(teks_json):\n    return 0\n\nprint(total_pesanan(\'[{"produk": "Kopi", "jumlah": 2, "harga": 18000}]\'))\n',
    solution: 'import json\n\ndef total_pesanan(teks_json):\n    return sum(p["jumlah"] * p["harga"] for p in json.loads(teks_json))\n\nprint(total_pesanan(\'[{"produk": "Kopi", "jumlah": 2, "harga": 18000}]\'))\n',
    test: 'assert total_pesanan(\'[{"produk": "Kopi", "jumlah": 2, "harga": 18000}, {"produk": "Roti", "jumlah": 1, "harga": 20000}]\') == 56000\nassert total_pesanan("[]") == 0',
  }),

  'k3-m12-b7': A({
    judul: 'NumPy: Komputasi Numerik dan Statistik Array',
    tujuan: 'Kamu bisa membuat array NumPy, menghitung statistik, mengubah bentuk, dan memakai bilangan acak yang bisa diulang.',
    isi: `<h3>Kemampuan utama NumPy</h3>
<ul><li>Pembuatan: <code>np.array, np.arange, np.linspace, np.zeros, np.ones</code>.</li>
<li>Statistik: <code>mean, median, std, percentile, min, max, argmax</code>, dengan <code>axis</code> untuk 2D.</li>
<li>Bentuk: <code>reshape</code>, <code>flatten</code>, <code>concatenate</code>.</li>
<li>Logika: <code>np.where(kondisi, a, b)</code>, boolean mask.</li>
<li>Acak: <code>rng = np.random.default_rng(42)</code>, lalu <code>rng.normal</code>, <code>rng.integers</code>.</li>
<li><b>Broadcasting</b>: operasi antara array berbeda ukuran yang cocok, misalnya matriks dikurangi rata-rata kolomnya.</li></ul>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(42)
nilai = rng.integers(50, 100, size=(4, 3))   # 4 siswa, 3 mapel
print(nilai)
print("rata per mapel:", nilai.mean(axis=0).round(1))
print("persentil 90:", np.percentile(nilai, 90))
print(np.where(nilai >= 70, "lulus", "ulang"))
terpusat = nilai - nilai.mean(axis=0)        # broadcasting
print(terpusat.mean(axis=0).round(6))
print(np.arange(12).reshape(3, 4))</code></pre>`,
    ringkasan: ['NumPy menyediakan pembuatan array, statistik, dan perubahan bentuk.', 'axis menentukan arah agregasi; broadcasting mengoperasikan array berbeda ukuran.', 'default_rng(seed) membuat bilangan acak yang bisa diulang.'],
    tugas: '<p>Tulis fungsi <code>standarisasi(data)</code> yang memakai NumPy untuk mengembalikan list nilai z-score <code>(x - mean) / std</code> (std populasi) dibulatkan 2 desimal.</p>',
    starter: 'import numpy as np\n\ndef standarisasi(data):\n    return list(data)\n\nprint(standarisasi([2, 4, 6]))\n',
    solution: 'import numpy as np\n\ndef standarisasi(data):\n    a = np.array(data, dtype=float)\n    return [round(float(x), 2) for x in (a - a.mean()) / a.std()]\n\nprint(standarisasi([2, 4, 6]))\n',
    test: 'assert standarisasi([2, 4, 6]) == [-1.22, 0.0, 1.22]\nassert standarisasi([1, 3]) == [-1.0, 1.0]',
  }),

  'k3-m12-b8': A({
    judul: 'pandas: Mengolah Data Tabel',
    tujuan: 'Kamu bisa membuat dan membaca DataFrame, memilih dan menyaring data, menambah kolom, serta mengelompokkan dengan groupby.',
    isi: `<h3>Operasi pandas yang wajib dikuasai</h3>
<table><thead><tr><th>Kebutuhan</th><th>Kode</th></tr></thead><tbody>
<tr><td>Membaca</td><td><code>pd.read_csv("data.csv")</code>, <code>pd.read_excel</code></td></tr>
<tr><td>Melihat</td><td><code>df.head(), df.info(), df.describe()</code></td></tr>
<tr><td>Memilih</td><td><code>df["kolom"]</code>, <code>df[["a", "b"]]</code>, <code>df.loc[baris, kolom]</code></td></tr>
<tr><td>Menyaring</td><td><code>df[df["harga"] &gt; 15000]</code>, gabung kondisi dengan <code>&amp;</code> dan <code>|</code></td></tr>
<tr><td>Kolom baru</td><td><code>df["omzet"] = df["jumlah"] * df["harga"]</code></td></tr>
<tr><td>Mengelompokkan</td><td><code>df.groupby("kota")["omzet"].agg(["sum", "mean"])</code></td></tr>
<tr><td>Mengurutkan</td><td><code>df.sort_values("omzet", ascending=False)</code></td></tr>
<tr><td>Menyimpan</td><td><code>df.to_csv("hasil.csv", index=False)</code></td></tr></tbody></table>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "kota": ["Bandung", "Jakarta", "Bandung", "Surabaya", "Jakarta"],
    "produk": ["Kopi", "Teh", "Roti", "Kopi", "Kopi"],
    "jumlah": [3, 5, 2, 4, 6],
    "harga": [18000, 15000, 20000, 18000, 18000],
})
df["omzet"] = df["jumlah"] * df["harga"]
print(df[(df["produk"] == "Kopi") & (df["jumlah"] >= 4)])
print(df.groupby("kota")["omzet"].agg(["sum", "count"]).sort_values("sum", ascending=False))</code></pre>`,
    ringkasan: ['DataFrame adalah tabel; read_csv, head, info, describe untuk mengenalnya.', 'Pilih kolom dengan [], saring dengan kondisi boolean, tambah kolom dengan operasi vektor.', 'groupby dan agg meringkas data per kelompok.'],
    tugas: '<p>Tulis fungsi <code>kota_teratas(df)</code> yang menambah kolom <code>omzet</code> (jumlah × harga) pada salinan df dan mengembalikan nama kota dengan total omzet terbesar.</p>',
    starter: 'import pandas as pd\n\ndef kota_teratas(df):\n    return df["kota"].iloc[0]\n',
    solution: 'import pandas as pd\n\ndef kota_teratas(df):\n    d = df.copy()\n    d["omzet"] = d["jumlah"] * d["harga"]\n    return d.groupby("kota")["omzet"].sum().idxmax()\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["Bandung", "Jakarta", "Bandung"], "jumlah": [3, 5, 2], "harga": [18000, 15000, 20000]})\nassert kota_teratas(df) == "Bandung"\nassert "omzet" not in df.columns\ndf2 = pd.DataFrame({"kota": ["Medan", "Jakarta"], "jumlah": [1, 9], "harga": [1000, 1000]})\nassert kota_teratas(df2) == "Jakarta"',
  }),

  'k3-m12-b9': A({
    judul: 'matplotlib: Membuat Grafik dari Data',
    tujuan: 'Kamu bisa membuat grafik garis, batang, histogram, dan scatter dengan matplotlib lengkap dengan judul dan label.',
    isi: `<h3>Pola dasar</h3>
<pre><code>import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(6, 4))
ax.plot(x, y)            # garis
ax.bar(kategori, nilai)  # batang
ax.hist(data, bins=10)   # histogram
ax.scatter(x, y)         # sebar
ax.set_title("Judul"); ax.set_xlabel("..."); ax.set_ylabel("...")
fig.savefig("grafik.png", dpi=150)</code></pre>
<p>Gaya berbasis objek (<code>fig, ax</code>) lebih jelas daripada <code>plt.plot</code> langsung, terutama untuk beberapa grafik sekaligus (<code>plt.subplots(1, 2)</code>). pandas juga punya <code>df.plot()</code> yang memakai matplotlib di belakangnya.</p>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
bulan = ["Jan", "Feb", "Mar", "Apr"]
omzet = [12.5, 14.1, 13.2, 16.8]
fig, (a1, a2) = plt.subplots(1, 2, figsize=(9, 3))
a1.plot(bulan, omzet, marker="o"); a1.set_title("Omzet naik di April"); a1.set_ylabel("juta Rp")
a2.bar(["Kopi", "Teh", "Roti"], [55, 25, 20]); a2.set_title("Kopi mendominasi penjualan")
fig.tight_layout()
fig.savefig("omzet.png")
print(len(a1.lines), len(a2.patches))
plt.close(fig)</code></pre>`,
    ringkasan: ['fig, ax = plt.subplots() adalah pola dasar matplotlib.', 'plot, bar, hist, scatter untuk garis, batang, histogram, sebar.', 'Beri judul, label sumbu, dan simpan dengan savefig.'],
    tugas: '<p>Tulis fungsi <code>grafik_batang(label, nilai, judul)</code> yang membuat grafik batang, memberi judul, menutup figure, lalu mengembalikan tuple <code>(jumlah_batang, judul_grafik)</code>.</p>',
    starter: 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef grafik_batang(label, nilai, judul):\n    return (0, "")\n',
    solution: 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef grafik_batang(label, nilai, judul):\n    fig, ax = plt.subplots()\n    ax.bar(label, nilai)\n    ax.set_title(judul)\n    hasil = (len(ax.patches), ax.get_title())\n    plt.close(fig)\n    return hasil\n',
    test: 'assert grafik_batang(["A", "B", "C"], [1, 2, 3], "Uji") == (3, "Uji")',
  }),

  'k3-m12-b10': A({
    judul: 'requests dan API: Mengambil Data dari Layanan Web',
    tujuan: 'Kamu memahami cara kerja API REST, memakai requests untuk mengambil data JSON, dan menangani error dengan benar.',
    isi: `<h3>API REST</h3>
<p>API (Application Programming Interface) adalah pintu bagi program untuk meminta data dari layanan lain: kurs mata uang, cuaca, data pemerintah. Permintaan dikirim ke URL (endpoint) dengan metode HTTP (<code>GET</code> mengambil, <code>POST</code> mengirim), dan jawabannya biasanya JSON beserta <b>kode status</b> (200 berhasil, 404 tidak ditemukan, 401 tidak berwenang, 429 terlalu banyak permintaan, 500 galat server).</p>
<h3>requests</h3>
<pre><code>import requests
r = requests.get("https://api.contoh.com/kurs", params={"dari": "USD", "ke": "IDR"}, timeout=10)
r.raise_for_status()          # lempar error bila status bukan 2xx
data = r.json()</code></pre>
<ul><li>Selalu pasang <code>timeout</code>.</li><li>Simpan kunci API di environment variable, bukan di kode.</li><li>Patuhi batas permintaan (rate limit) dan syarat layanan.</li></ul>
<p>Editor ini tidak mengakses internet, jadi contoh di bawah meniru respons API agar logika pengolahannya bisa dilatih.</p>
<pre class="run"><code>import json
respons_tiruan = {"status": 200, "body": '{"base": "USD", "rates": {"IDR": 16250.5, "SGD": 1.35}}'}
if respons_tiruan["status"] == 200:
    data = json.loads(respons_tiruan["body"])
    print("100 USD =", round(100 * data["rates"]["IDR"]), "IDR")
else:
    print("gagal, status", respons_tiruan["status"])</code></pre>`,
    ringkasan: ['API REST menerima permintaan HTTP dan menjawab dengan JSON serta kode status.', 'requests.get dengan params, timeout, dan raise_for_status.', 'Simpan kunci API di environment variable dan patuhi rate limit.'],
    tugas: '<p>Tulis fungsi <code>olah_respons(status, body)</code>: bila status 200, kembalikan dictionary hasil <code>json.loads(body)</code>; bila status 404 kembalikan <code>None</code>; status lain melempar <code>RuntimeError</code>.</p>',
    starter: 'import json\n\ndef olah_respons(status, body):\n    return json.loads(body)\n',
    solution: 'import json\n\ndef olah_respons(status, body):\n    if status == 200:\n        return json.loads(body)\n    if status == 404:\n        return None\n    raise RuntimeError(f"permintaan gagal dengan status {status}")\n',
    test: 'assert olah_respons(200, \'{"a": 1}\') == {"a": 1}\nassert olah_respons(404, "") is None\ntry:\n    olah_respons(500, "{}"); ok = False\nexcept RuntimeError:\n    ok = True\nassert ok',
  }),

  'k3-m12-b11': UJI('Library Populer pada Python', [
    ['Fungsi math untuk membulatkan ke atas adalah...', ['floor', 'ceil', 'round', 'trunc'], 1, 'ceil membulatkan ke bilangan bulat terdekat di atasnya.'],
    ['statistics.stdev memakai pembagi...', ['n', 'n - 1', 'n + 1', '2n'], 1, 'stdev untuk sampel; pstdev untuk populasi memakai n.'],
    ['Untuk menambah 30 hari pada tanggal dipakai...', ['date + 30', 'date + timedelta(days=30)', 'date.add(30)', 'strftime'], 1, 'timedelta mewakili selisih waktu.'],
    ['Struktur collections untuk menghitung frekuensi adalah...', ['deque', 'Counter', 'namedtuple', 'OrderedDict'], 1, 'Counter menghitung dan menyediakan most_common.'],
    ['Pola regex \\d{4} cocok dengan...', ['Empat huruf', 'Empat digit', 'Satu digit', 'Spasi'], 1, '\\d adalah digit dan {4} berarti tepat empat kali.'],
    ['json.loads mengubah...', ['Python ke teks JSON', 'Teks JSON ke objek Python', 'Berkas ke teks', 'CSV ke JSON'], 1, 'loads membaca string JSON.'],
    ['Agar angka acak NumPy bisa diulang, gunakan...', ['np.random.default_rng(42)', 'np.mean', 'np.arange', 'np.where'], 0, 'Seed yang sama menghasilkan urutan yang sama.'],
    ['Perintah pandas untuk ringkasan per kelompok adalah...', ['df.sort_values', 'df.groupby', 'df.head', 'df.to_csv'], 1, 'groupby lalu agregat seperti sum atau mean.'],
    ['Kode status HTTP 404 berarti...', ['Berhasil', 'Tidak ditemukan', 'Galat server', 'Terlalu banyak permintaan'], 1, '404 menandakan sumber yang diminta tidak ada.'],
    ['Praktik baik memakai requests adalah...', ['Tanpa timeout', 'Memasang timeout dan memeriksa status', 'Menulis kunci API di kode', 'Mengabaikan error'], 1, 'Timeout mencegah program menunggu selamanya.'],
  ]),
});
