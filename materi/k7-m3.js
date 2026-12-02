// Kelas 7 (Penerapan Data Science), Modul 3: Studi Kasus Membuat Business Dashboard (7 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k7-m3-b1': ART(
    'Kamu bisa menentukan KPI utama sebuah dashboard penjualan dan menghitungnya dari data pesanan.',
    `<h3>Mulai dari pertanyaan bisnis</h3>
<p>Dashboard yang baik menjawab pertanyaan pengambil keputusan, bukan menumpuk grafik. Untuk toko online, pertanyaan utamanya: berapa omzet, berapa pesanan, berapa nilai rata-rata tiap pesanan (<b>AOV</b>, average order value), dan berapa pelanggan unik. Tiap KPI harus punya definisi tertulis agar semua orang menghitungnya sama.</p>
<p><code>AOV = total omzet / jumlah pesanan</code></p>
<pre class="run"><code>total = [100, 200, 300]
print(sum(total), len(total), sum(total) / len(total))</code></pre>`,
    ['Dashboard menjawab pertanyaan keputusan, bukan sekadar menampilkan grafik.', 'Tiap KPI butuh definisi tertulis yang disepakati.', 'AOV = omzet / jumlah pesanan.'],
    '<p>Tulis <code>hitung_kpi(pesanan)</code> yang menerima list dict berkunci <code>pelanggan</code> dan <code>total</code>, lalu mengembalikan dict dengan <code>omzet</code>, <code>pesanan</code>, <code>aov</code> (dibulatkan 2 desimal), dan <code>pelanggan_unik</code>. Daftar kosong menghasilkan semua nilai 0.</p>',
    'def hitung_kpi(pesanan):\n    return {}\n\nprint(hitung_kpi([{"pelanggan": "a", "total": 100}]))\n',
    'def hitung_kpi(pesanan):\n    if not pesanan:\n        return {"omzet": 0, "pesanan": 0, "aov": 0, "pelanggan_unik": 0}\n    omzet = sum(p["total"] for p in pesanan)\n    return {\n        "omzet": omzet,\n        "pesanan": len(pesanan),\n        "aov": round(omzet / len(pesanan), 2),\n        "pelanggan_unik": len({p["pelanggan"] for p in pesanan}),\n    }\n\nprint(hitung_kpi([{"pelanggan": "a", "total": 100}]))\n',
    'p = [{"pelanggan": "a", "total": 100}, {"pelanggan": "b", "total": 250}, {"pelanggan": "a", "total": 50}]\nassert hitung_kpi(p) == {"omzet": 400, "pesanan": 3, "aov": 133.33, "pelanggan_unik": 2}\nassert hitung_kpi([]) == {"omzet": 0, "pesanan": 0, "aov": 0, "pelanggan_unik": 0}'),

  'k7-m3-b2': ART(
    'Kamu bisa menggabungkan tabel fakta dan dimensi untuk menyiapkan data dashboard.',
    `<h3>Model data bintang</h3>
<p>Data dashboard umumnya disusun sebagai <b>tabel fakta</b> (peristiwa, misalnya baris pesanan dengan qty) dan <b>tabel dimensi</b> (atribut, misalnya produk, kategori, harga). Keduanya dihubungkan lewat kunci. Di pandas gunakan <code>merge</code> dengan <code>how="inner"</code> (hanya yang cocok) atau <code>"left"</code> (pertahankan semua fakta). Setelah digabung, hitung kolom turunan seperti omzet = qty × harga.</p>
<pre class="run"><code>import pandas as pd
f = pd.DataFrame({"produk_id": [1, 2], "qty": [3, 1]})
d = pd.DataFrame({"produk_id": [1, 2], "harga": [10, 50]})
print(f.merge(d, on="produk_id"))</code></pre>`,
    ['Fakta berisi peristiwa, dimensi berisi atribut deskriptif.', 'merge menghubungkan keduanya lewat kunci.', 'Hitung kolom turunan seperti omzet setelah penggabungan.'],
    '<p>Tulis <code>gabung_omzet(fakta, dim)</code> yang meng-<code>merge</code> (inner) pada <code>produk_id</code> lalu menambah kolom <code>omzet = qty * harga</code>. Kembalikan DataFrame hasilnya.</p>',
    'import pandas as pd\n\ndef gabung_omzet(fakta, dim):\n    return fakta\n\nf = pd.DataFrame({"produk_id": [1, 2], "qty": [3, 1]})\nd = pd.DataFrame({"produk_id": [1, 2], "harga": [10, 50]})\nprint(gabung_omzet(f, d))\n',
    'import pandas as pd\n\ndef gabung_omzet(fakta, dim):\n    h = fakta.merge(dim, on="produk_id", how="inner")\n    h["omzet"] = h["qty"] * h["harga"]\n    return h\n\nf = pd.DataFrame({"produk_id": [1, 2], "qty": [3, 1]})\nd = pd.DataFrame({"produk_id": [1, 2], "harga": [10, 50]})\nprint(gabung_omzet(f, d))\n',
    'import pandas as pd\nf = pd.DataFrame({"produk_id": [1, 2, 3, 1], "qty": [3, 1, 2, 2]})\nd = pd.DataFrame({"produk_id": [1, 2], "harga": [10, 50]})\nh = gabung_omzet(f, d)\nassert len(h) == 3\nassert h["omzet"].tolist() == [30, 50, 20]'),

  'k7-m3-b3': ART(
    'Kamu bisa mengagregasi omzet per bulan dari data transaksi harian.',
    `<h3>Agregasi berdasarkan waktu</h3>
<p>Tren lebih mudah dibaca pada tingkat bulanan daripada harian. Ubah kolom tanggal ke datetime, ambil periode bulan (<code>dt.to_period("M")</code>), lalu <code>groupby</code> dan jumlahkan. Pastikan bulan tanpa transaksi tidak hilang diam-diam bila kamu membutuhkannya di grafik (gunakan <code>reindex</code> pada rentang lengkap).</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"tanggal": ["2024-01-05", "2024-01-20", "2024-02-02"], "omzet": [10, 20, 5]})
df["bulan"] = pd.to_datetime(df["tanggal"]).dt.to_period("M").astype(str)
print(df.groupby("bulan")["omzet"].sum().to_dict())</code></pre>`,
    ['Agregasi bulanan membuat tren lebih mudah dibaca.', 'to_period("M") lalu groupby menjumlahkan per bulan.', 'Pastikan bulan kosong tidak hilang bila dibutuhkan grafik.'],
    '<p>Tulis <code>omzet_bulanan(df)</code> yang menerima DataFrame berkolom <code>tanggal</code> (string) dan <code>omzet</code>, lalu mengembalikan dict <code>{"2024-01": total, ...}</code> terurut menurut bulan.</p>',
    'import pandas as pd\n\ndef omzet_bulanan(df):\n    return {}\n\nprint(omzet_bulanan(pd.DataFrame({"tanggal": ["2024-01-05"], "omzet": [10]})))\n',
    'import pandas as pd\n\ndef omzet_bulanan(df):\n    bulan = pd.to_datetime(df["tanggal"]).dt.to_period("M").astype(str)\n    hasil = df.groupby(bulan)["omzet"].sum().sort_index()\n    return {k: v.item() if hasattr(v, "item") else v for k, v in hasil.items()}\n\nprint(omzet_bulanan(pd.DataFrame({"tanggal": ["2024-01-05"], "omzet": [10]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"tanggal": ["2024-02-02", "2024-01-05", "2024-01-20", "2024-03-01"], "omzet": [5, 10, 20, 7]})\nh = omzet_bulanan(df)\nassert h == {"2024-01": 30, "2024-02": 5, "2024-03": 7}\nassert list(h) == ["2024-01", "2024-02", "2024-03"]'),

  'k7-m3-b4': ART(
    'Kamu bisa menghitung pertumbuhan bulan ke bulan (MoM) sebagai indikator tren.',
    `<h3>Pertumbuhan MoM</h3>
<p>Angka omzet tunggal jarang bermakna tanpa pembanding. <b>MoM growth</b> = <code>(bulan ini - bulan lalu) / bulan lalu × 100%</code>. Bulan pertama tidak punya pembanding, jadi nilainya kosong. Waspadai efek basis kecil: pertumbuhan 200% dari 10 ke 30 tidak sebesar kedengarannya. Untuk bisnis musiman, bandingkan juga dengan bulan yang sama tahun lalu (YoY).</p>
<pre class="run"><code>a, b = 100, 120
print((b - a) / a * 100)</code></pre>`,
    ['MoM = (bulan ini - bulan lalu) / bulan lalu × 100%.', 'Bulan pertama tidak punya pembanding.', 'Waspadai efek basis kecil dan musiman; gunakan YoY bila perlu.'],
    '<p>Tulis <code>pertumbuhan(nilai)</code> yang mengembalikan list persentase MoM dibulatkan 1 desimal, dengan <code>None</code> pada elemen pertama. Bila nilai sebelumnya 0, hasilnya <code>None</code>.</p>',
    'def pertumbuhan(nilai):\n    return []\n\nprint(pertumbuhan([100, 120, 90]))\n',
    'def pertumbuhan(nilai):\n    hasil = [None]\n    for sebelum, sekarang in zip(nilai, nilai[1:]):\n        hasil.append(None if sebelum == 0 else round((sekarang - sebelum) / sebelum * 100, 1))\n    return hasil[:len(nilai)]\n\nprint(pertumbuhan([100, 120, 90]))\n',
    'assert pertumbuhan([100, 120, 90]) == [None, 20.0, -25.0]\nassert pertumbuhan([0, 50]) == [None, None]\nassert pertumbuhan([]) == []\nassert pertumbuhan([10]) == [None]'),

  'k7-m3-b5': ART(
    'Kamu bisa memilih jenis grafik yang tepat sesuai pesan yang ingin disampaikan.',
    `<h3>Memilih grafik</h3>
<ul><li><b>Tren dari waktu ke waktu</b>: grafik garis.</li><li><b>Perbandingan antar kategori</b>: grafik batang (urutkan dari terbesar).</li><li><b>Distribusi</b>: histogram atau boxplot.</li><li><b>Hubungan dua variabel</b>: scatter plot.</li><li><b>Satu angka utama</b>: kartu KPI, bukan grafik.</li></ul>
<p>Hindari pie chart dengan banyak irisan, sumbu y terpotong yang melebih-lebihkan selisih, dan warna berlebihan. Tiap grafik cukup membawa satu pesan, dengan judul yang menyatakan pesannya.</p>
<pre class="run"><code>pilihan = {"tren": "garis", "perbandingan": "batang"}
print(pilihan["tren"])</code></pre>`,
    ['Pilih grafik sesuai pesan: garis untuk tren, batang untuk perbandingan, scatter untuk hubungan.', 'Satu grafik membawa satu pesan dengan judul yang menyatakannya.', 'Hindari pie chart beririsan banyak dan sumbu y terpotong.'],
    '<p>Tulis <code>pilih_grafik(tujuan)</code> yang mengembalikan: <code>"garis"</code> untuk <code>"tren"</code>, <code>"batang"</code> untuk <code>"perbandingan"</code>, <code>"histogram"</code> untuk <code>"distribusi"</code>, <code>"scatter"</code> untuk <code>"hubungan"</code>, <code>"kartu KPI"</code> untuk <code>"satu angka"</code>, dan <code>"tabel"</code> untuk tujuan lain.</p>',
    'def pilih_grafik(tujuan):\n    return ""\n\nprint(pilih_grafik("tren"))\n',
    'def pilih_grafik(tujuan):\n    peta = {"tren": "garis", "perbandingan": "batang", "distribusi": "histogram", "hubungan": "scatter", "satu angka": "kartu KPI"}\n    return peta.get(tujuan, "tabel")\n\nprint(pilih_grafik("tren"))\n',
    'assert pilih_grafik("tren") == "garis"\nassert pilih_grafik("perbandingan") == "batang"\nassert pilih_grafik("distribusi") == "histogram"\nassert pilih_grafik("hubungan") == "scatter"\nassert pilih_grafik("satu angka") == "kartu KPI"\nassert pilih_grafik("lainnya") == "tabel"'),

  'k7-m3-b6': ART(
    'Kamu bisa membuat grafik batang dengan matplotlib yang siap dipakai di dashboard.',
    `<h3>Grafik batang yang jelas</h3>
<p>Dengan matplotlib, buat objek <code>fig, ax = plt.subplots()</code>, gambar dengan <code>ax.bar(label, nilai)</code>, lalu beri judul dan label sumbu. Judul yang baik menyatakan pesan, sumbu diberi satuan, dan batang diurutkan agar mudah dibandingkan. Simpan dengan <code>fig.savefig("omzet.png", dpi=150)</code> untuk disisipkan ke laporan atau dashboard.</p>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.bar(["A", "B"], [3, 5])
ax.set_title("Omzet")
print(len(ax.patches), ax.get_title())
plt.close(fig)</code></pre>`,
    ['Gunakan fig, ax = plt.subplots() lalu ax.bar untuk batang.', 'Beri judul yang menyatakan pesan dan label sumbu dengan satuan.', 'Simpan dengan savefig agar bisa dipakai ulang.'],
    '<p>Tulis <code>buat_bar(label, nilai, judul)</code> yang membuat grafik batang dengan batang diurutkan dari nilai terbesar ke terkecil, memberi judul, lalu mengembalikan objek <code>ax</code>. (Gunakan backend <code>Agg</code> seperti pada contoh.)</p>',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef buat_bar(label, nilai, judul):\n    fig, ax = plt.subplots()\n    return ax\n\nax = buat_bar(["A", "B"], [3, 5], "Omzet")\nprint(len(ax.patches))\n',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef buat_bar(label, nilai, judul):\n    fig, ax = plt.subplots()\n    pasangan = sorted(zip(label, nilai), key=lambda p: -p[1])\n    ax.bar([p[0] for p in pasangan], [p[1] for p in pasangan])\n    ax.set_title(judul)\n    return ax\n\nax = buat_bar(["A", "B"], [3, 5], "Omzet")\nprint(len(ax.patches))\n',
    'import matplotlib.pyplot as plt\nax = buat_bar(["A", "B", "C"], [3, 9, 5], "Omzet")\nassert ax.get_title() == "Omzet"\nassert len(ax.patches) == 3\nax.figure.canvas.draw()\nassert [t.get_text() for t in ax.get_xticklabels()] == ["B", "C", "A"]\nplt.close("all")'),

  'k7-m3-b7': A({
    judul: 'Membangun Dashboard Bisnis dengan Metabase',
    tujuan: 'Kamu memahami cara kerja Metabase: menghubungkan basis data, membuat question dengan SQL, menyusun dashboard, filter, dan berbagi.',
    isi: `<h3>Metabase</h3>
<p>Metabase adalah alat BI open source untuk membuat dashboard dari basis data tanpa menulis aplikasi. Bisa dijalankan dengan Docker (<code>docker run -d -p 3000:3000 metabase/metabase</code>) atau versi cloud.</p>
<ol><li><b>Hubungkan data</b>: Admin → Databases → tambahkan PostgreSQL, MySQL, BigQuery, dan lainnya (gunakan akun basis data baca-saja).</li>
<li><b>Buat question</b>: lewat antarmuka klik (pilih tabel, filter, ringkas) atau <b>SQL editor</b> untuk kueri yang lebih rumit.</li>
<li><b>Variabel filter</b> di SQL: <code>WHERE kota = {{kota}}</code> atau field filter <code>[[AND {{tanggal}}]]</code>.</li>
<li><b>Dashboard</b>: tambahkan question sebagai kartu, atur tata letak, hubungkan filter dashboard ke setiap kartu.</li>
<li><b>Berbagi</b>: atur izin per grup, langganan email terjadwal (dashboard subscription), atau tautan publik untuk data yang tidak sensitif.</li></ol>
<pre><code>-- question SQL Metabase: omzet bulanan dengan filter kota
SELECT DATE_TRUNC('month', tanggal) AS bulan, SUM(total) AS omzet
FROM pesanan
WHERE 1 = 1 [[AND kota = {{kota}}]]
GROUP BY 1 ORDER BY 1</code></pre>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE pesanan (tanggal TEXT, kota TEXT, total INTEGER)")
con.executemany("INSERT INTO pesanan VALUES (?, ?, ?)", [("2024-01-05", "Jakarta", 150000), ("2024-01-20", "Bandung", 90000), ("2024-02-03", "Jakarta", 120000)])
def question(kota=None):            # meniru filter opsional [[AND kota = {{kota}}]]
    q = "SELECT substr(tanggal, 1, 7) AS bulan, SUM(total) FROM pesanan WHERE 1 = 1"
    args = ()
    if kota:
        q += " AND kota = ?"; args = (kota,)
    return con.execute(q + " GROUP BY 1 ORDER BY 1", args).fetchall()
print(question(), question("Jakarta"))</code></pre>`,
    ringkasan: ['Metabase membuat dashboard dari basis data dengan question klik atau SQL.', 'Variabel {{...}} dan blok [[...]] membuat filter opsional.', 'Atur izin, langganan email, dan pakai akun basis data baca-saja.'],
    tugas: '<p>Tulis fungsi <code>susun_kueri(kota=None, kategori=None)</code> yang mengembalikan tuple <code>(sql, args)</code>: dasar <code>"SELECT SUM(total) FROM pesanan WHERE 1 = 1"</code>, tambahkan <code>" AND kota = ?"</code> dan/atau <code>" AND kategori = ?"</code> sesuai parameter yang diisi, dengan args tuple sesuai urutan.</p>',
    starter: 'def susun_kueri(kota=None, kategori=None):\n    return ("SELECT SUM(total) FROM pesanan", ())\n',
    solution: 'def susun_kueri(kota=None, kategori=None):\n    sql, args = "SELECT SUM(total) FROM pesanan WHERE 1 = 1", []\n    if kota:\n        sql += " AND kota = ?"\n        args.append(kota)\n    if kategori:\n        sql += " AND kategori = ?"\n        args.append(kategori)\n    return (sql, tuple(args))\n',
    test: 'assert susun_kueri() == ("SELECT SUM(total) FROM pesanan WHERE 1 = 1", ())\nassert susun_kueri("Jakarta", "Kopi") == ("SELECT SUM(total) FROM pesanan WHERE 1 = 1 AND kota = ? AND kategori = ?", ("Jakarta", "Kopi"))',
  }),

  'k7-m3-b8': UJI('Studi Kasus Business Dashboard', [
    ['Dashboard yang baik dimulai dari...', ['Memilih warna', 'Pertanyaan keputusan yang ingin dijawab', 'Jumlah grafik sebanyak mungkin', 'Pemilihan perangkat lunak'], 1, 'Tujuan dan pertanyaan pengguna menentukan KPI dan grafik yang dibutuhkan.'],
    ['AOV dihitung dengan...', ['Omzet dibagi jumlah pesanan', 'Jumlah pesanan dibagi omzet', 'Omzet dikali pelanggan', 'Omzet dikurangi biaya'], 0, 'AOV adalah rata-rata nilai tiap pesanan.'],
    ['Tabel fakta pada model bintang berisi...', ['Atribut deskriptif', 'Peristiwa yang diukur, misalnya baris pesanan', 'Hanya nama kolom', 'Pengaturan warna'], 1, 'Fakta mencatat kejadian dan ukurannya, sedangkan dimensi memberi konteks.'],
    ['Pertumbuhan MoM dari 100 ke 120 adalah...', ['10%', '20%', '120%', '2%'], 1, '(120 - 100) / 100 = 20%.'],
    ['Untuk menunjukkan tren omzet selama 12 bulan, grafik yang paling tepat adalah...', ['Pie chart', 'Grafik garis', 'Scatter plot', 'Tabel besar'], 1, 'Grafik garis menonjolkan perubahan dari waktu ke waktu.'],
    ['Sumbu y yang dipotong pada grafik batang dapat...', ['Memperjelas pesan', 'Melebih-lebihkan perbedaan', 'Menambah akurasi', 'Tidak berpengaruh'], 1, 'Batang mewakili besaran dari nol; memotong sumbu membuat selisih tampak lebih besar daripada kenyataan.'],
    ['Memisahkan logika filter dari tampilan bermanfaat karena...', ['Kode lebih panjang', 'Dapat dipakai ulang dan diuji', 'Grafik lebih cantik', 'Tidak perlu data'], 1, 'Fungsi murni lebih mudah diuji dan digunakan di notebook maupun aplikasi.'],
    ['Pertimbangan dalam memilih cara menerbitkan dashboard adalah...', ['Hanya selera pribadi', 'Pengguna, frekuensi pembaruan data, dan hak akses', 'Panjang kode', 'Nama proyek'], 1, 'Kebutuhan pengguna dan keamanan data menentukan alat yang cocok.'],
  ]),
});
