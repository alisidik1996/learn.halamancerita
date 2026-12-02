// Kelas 2 Belajar Dasar SQL, Modul 0: Persiapan Belajar.
// Urutan: tentang kelas -> cara latihan -> dataset Kedai -> dialek SQL -> alat kerja -> membaca error -> gaya penulisan -> keamanan.
Object.assign(window.MATERI, {
  'k2-m0-b1': A({
    judul: 'Tentang Kelas SQL dan Peta Belajarnya',
    tujuan: 'Kamu tahu apa yang dipelajari di kelas SQL, urutan modulnya, dan kemampuan yang dimiliki setelah selesai.',
    isi: `<h3>Kenapa SQL</h3>
<p>Hampir semua aplikasi menyimpan datanya di basis data relasional: transaksi toko online, data nasabah bank, data pasien rumah sakit. <b>SQL</b> (Structured Query Language) adalah bahasa standar untuk membuat, mengisi, mengubah, dan mengambil data dari basis data itu. SQL juga keterampilan yang paling sering diminta di lowongan data analyst dan data scientist.</p>
<h3>Peta modul</h3>
<table><thead><tr><th>Modul</th><th>Isi</th></tr></thead><tbody>
<tr><td>1. Pengenalan Data dan Basis Data</td><td>data, basis data, tabel, kunci, relasi</td></tr>
<tr><td>2. Database Management System</td><td>fungsi DBMS, pilihan DBMS di industri, OLTP dan OLAP, transaksi ACID</td></tr>
<tr><td>3. Pengenalan SQL</td><td>DDL, DML, DCL, TCL, tipe data, constraint</td></tr>
<tr><td>4. Basic Query</td><td>INSERT, SELECT, WHERE, LIKE, NULL, ORDER BY, LIMIT, DISTINCT, UPDATE, DELETE, agregasi, GROUP BY, latihan terpadu</td></tr>
<tr><td>5. Penutup</td><td>rangkuman dan langkah lanjut</td></tr></tbody></table>
<h3>Contoh kueri pertama</h3>
${SQLRUN(['SELECT nama, harga FROM produk WHERE kategori = \'Minuman\''])}
<p>Kueri ini dibaca hampir seperti kalimat: "pilih nama dan harga dari tabel produk yang kategorinya Minuman".</p>`,
    ringkasan: ['SQL adalah bahasa standar untuk basis data relasional.', 'Kelas ini bergerak dari konsep basis data, DBMS, teori SQL, sampai basic query.', 'Kueri SQL dibaca seperti kalimat: pilih kolom, dari tabel, dengan syarat.'],
    tugas: '<p>Tampilkan <code>nama</code> dan <code>harga</code> semua produk berkategori <code>\'Makanan\'</code>.</p>',
    ...SQL_LAB("SELECT nama, harga FROM produk WHERE kategori = 'Makanan'"),
  }),

  'k2-m0-b2': A({
    judul: 'Cara Kerja Latihan SQL di Platform Ini',
    tujuan: 'Kamu bisa menulis kueri di editor, menjalankannya, dan memahami cara jawabanmu dinilai.',
    isi: `<h3>Struktur kode latihan</h3>
<p>Setiap latihan SQL di editor berisi variabel Python bernama <code>query</code>. Kamu cukup menulis kueri SQL di dalam tanda kutip pada baris itu. Di bawahnya ada kode yang menyiapkan basis data latihan di memori memakai modul <code>sqlite3</code> bawaan Python. Bagian itu tidak perlu diubah.</p>
<pre><code>query = "SELECT nama FROM produk"   # tulis kueri SQL di sini
# ---- data latihan (Kedai): jalankan saja ----
...</code></pre>
<h3>Cara dinilai</h3>
<ul><li><b>Jalankan</b> menampilkan hasil kuerimu sebagai daftar baris (tuple).</li>
<li><b>Periksa Jawaban</b> menjalankan kueri acuan pada basis data yang sama lalu membandingkan hasilnya dengan hasilmu. Bila soal tidak menyebut urutan, urutan baris tidak dinilai.</li>
<li>Basis data dibuat ulang setiap kali dijalankan, jadi perintah yang mengubah data tidak merusak latihan berikutnya.</li></ul>
${SQLRUN(['SELECT COUNT(*) AS jumlah_produk FROM produk'])}`,
    ringkasan: ['Tulis kueri di variabel query; bagian data latihan jangan diubah.', 'Periksa Jawaban membandingkan hasilmu dengan hasil kueri acuan.', 'Basis data latihan dibuat ulang setiap kali dijalankan.'],
    tugas: '<p>Hitung jumlah pelanggan dengan <code>SELECT COUNT(*) FROM pelanggan</code>.</p>',
    ...SQL_LAB('SELECT COUNT(*) FROM pelanggan'),
  }),

  'k2-m0-b3': A({
    judul: 'Dataset Latihan Kedai dan Kamus Datanya',
    tujuan: 'Kamu mengenal tiga tabel dataset Kedai, kolomnya, dan bagaimana tabel-tabel itu terhubung.',
    isi: `<h3>Tiga tabel</h3>
<table><thead><tr><th>Tabel</th><th>Kolom</th><th>Isi</th></tr></thead><tbody>
<tr><td><b>produk</b></td><td>id, nama, kategori, harga, stok</td><td>8 menu Kedai (Minuman, Makanan, Camilan)</td></tr>
<tr><td><b>pelanggan</b></td><td>id, nama, kota, email</td><td>5 pelanggan; sebagian email kosong (NULL)</td></tr>
<tr><td><b>pesanan</b></td><td>id, pelanggan_id, produk_id, jumlah, tanggal</td><td>10 pesanan selama Mei 2024</td></tr></tbody></table>
<h3>Hubungan antar tabel</h3>
<p><code>pesanan.pelanggan_id</code> merujuk ke <code>pelanggan.id</code>, dan <code>pesanan.produk_id</code> merujuk ke <code>produk.id</code>. Satu pelanggan bisa punya banyak pesanan; satu produk bisa dipesan berkali-kali. Hubungan ini dibahas lebih dalam di Modul 1.</p>
${SQLRUN(['SELECT * FROM produk', 'SELECT * FROM pelanggan', 'SELECT * FROM pesanan LIMIT 3'])}`,
    ringkasan: ['Dataset Kedai berisi tabel produk, pelanggan, dan pesanan.', 'pesanan terhubung ke pelanggan dan produk lewat kolom id.', 'Beberapa nilai sengaja kosong (NULL) untuk latihan.'],
    tugas: '<p>Tampilkan semua kolom pesanan milik pelanggan dengan <code>pelanggan_id = 1</code>.</p>',
    ...SQL_LAB('SELECT * FROM pesanan WHERE pelanggan_id = 1'),
  }),

  'k2-m0-b4': A({
    judul: 'Dialek SQL: MySQL, PostgreSQL, SQLite, dan SQL Server',
    tujuan: 'Kamu memahami bahwa SQL punya standar dan dialek, serta mengenali perbedaan yang paling sering ditemui.',
    isi: `<h3>Standar dan dialek</h3>
<p>SQL distandarkan oleh ANSI/ISO, sehingga perintah inti seperti <code>SELECT</code>, <code>WHERE</code>, <code>GROUP BY</code>, <code>INSERT</code> sama di semua DBMS. Namun tiap DBMS menambah fitur dan sedikit perbedaan penulisan yang disebut <b>dialek</b>.</p>
<table><thead><tr><th>Kebutuhan</th><th>MySQL</th><th>PostgreSQL</th><th>SQL Server</th><th>SQLite</th></tr></thead><tbody>
<tr><td>Ambil 5 baris</td><td>LIMIT 5</td><td>LIMIT 5</td><td>SELECT TOP 5</td><td>LIMIT 5</td></tr>
<tr><td>Gabung teks</td><td>CONCAT(a, b)</td><td>a || b</td><td>a + b</td><td>a || b</td></tr>
<tr><td>Tanggal hari ini</td><td>CURDATE()</td><td>CURRENT_DATE</td><td>GETDATE()</td><td>DATE('now')</td></tr>
<tr><td>Penomoran otomatis</td><td>AUTO_INCREMENT</td><td>SERIAL / IDENTITY</td><td>IDENTITY</td><td>INTEGER PRIMARY KEY</td></tr></tbody></table>
<p>Kelas ini memakai SQLite karena berjalan tanpa server. Konsep yang kamu pelajari berlaku di DBMS lain; cukup sesuaikan dialeknya.</p>
${SQLRUN(["SELECT nama || ' (' || kategori || ')' AS label FROM produk LIMIT 3"])}`,
    ringkasan: ['Perintah inti SQL sama di semua DBMS karena ada standar ANSI/ISO.', 'Dialek berbeda pada fungsi, pembatasan baris, dan penomoran otomatis.', 'Kelas ini memakai SQLite; konsepnya berlaku untuk MySQL, PostgreSQL, dan lainnya.'],
    tugas: '<p>Buat kolom <code>label</code> berisi gabungan <code>nama</code>, spasi, dan <code>kota</code> pelanggan dengan operator <code>||</code> (dialek SQLite).</p>',
    ...SQL_LAB("SELECT nama || ' ' || kota AS label FROM pelanggan"),
  }),

  'k2-m0-b5': A({
    judul: 'Alat Kerja SQL: Client, Basis Data Lokal, dan Online',
    tujuan: 'Kamu mengenal alat untuk menulis SQL di luar platform ini dan bisa menjalankan SQL dari Python.',
    isi: `<h3>Pilihan alat</h3>
<ul><li><b>SQL client</b>: DBeaver (gratis, banyak DBMS), MySQL Workbench, pgAdmin untuk PostgreSQL, Azure Data Studio untuk SQL Server.</li>
<li><b>Basis data lokal</b>: pasang MySQL atau PostgreSQL di laptop, atau pakai SQLite yang cukup satu file.</li>
<li><b>Online tanpa instalasi</b>: Google BigQuery sandbox, situs latihan SQL interaktif.</li>
<li><b>Dari Python</b>: modul <code>sqlite3</code> bawaan, atau <code>pandas.read_sql</code> untuk memuat hasil kueri sebagai DataFrame.</li></ul>
<h3>SQL dari Python</h3>
<pre class="run"><code>import sqlite3
import pandas as pd
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE produk (nama TEXT, harga INTEGER)")
con.executemany("INSERT INTO produk VALUES (?, ?)", [("Kopi", 18000), ("Teh", 15000)])
df = pd.read_sql("SELECT * FROM produk WHERE harga > 16000", con)
print(df)</code></pre>
<p>Pola ini sering dipakai data scientist: agregasi berat di SQL, lalu hasil ringkasnya dianalisis dengan pandas.</p>`,
    ringkasan: ['DBeaver, MySQL Workbench, dan pgAdmin adalah SQL client yang umum.', 'SQLite cukup satu file dan cocok untuk belajar.', 'pandas.read_sql memuat hasil kueri menjadi DataFrame.'],
    tugas: '<p>Tulis fungsi <code>harga_rata(daftar)</code> yang memasukkan list tuple <code>(nama, harga)</code> ke tabel SQLite di memori, lalu mengembalikan rata-rata harga hasil <code>SELECT AVG(harga)</code>.</p>',
    starter: 'import sqlite3\n\ndef harga_rata(daftar):\n    return 0\n\nprint(harga_rata([("Kopi", 18000), ("Teh", 15000)]))\n',
    solution: 'import sqlite3\n\ndef harga_rata(daftar):\n    con = sqlite3.connect(":memory:")\n    con.execute("CREATE TABLE produk (nama TEXT, harga INTEGER)")\n    con.executemany("INSERT INTO produk VALUES (?, ?)", daftar)\n    hasil = con.execute("SELECT AVG(harga) FROM produk").fetchone()[0]\n    con.close()\n    return hasil\n\nprint(harga_rata([("Kopi", 18000), ("Teh", 15000)]))\n',
    test: 'assert harga_rata([("Kopi", 18000), ("Teh", 15000)]) == 16500\nassert harga_rata([("A", 10)]) == 10',
  }),

  'k2-m0-b6': A({
    judul: 'Membaca dan Memperbaiki Pesan Error SQL',
    tujuan: 'Kamu bisa mengenali jenis error SQL yang umum dan memperbaikinya.',
    isi: `<h3>Error yang paling sering</h3>
<table><thead><tr><th>Pesan (SQLite)</th><th>Penyebab umum</th><th>Perbaikan</th></tr></thead><tbody>
<tr><td><code>no such table: produks</code></td><td>nama tabel salah ketik</td><td>periksa nama tabel</td></tr>
<tr><td><code>no such column: harg</code></td><td>nama kolom salah, atau teks tanpa kutip</td><td>periksa kolom; teks ditulis dalam kutip tunggal</td></tr>
<tr><td><code>near "FORM": syntax error</code></td><td>kata kunci salah ketik atau urutan klausa salah</td><td>urutan: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT</td></tr>
<tr><td><code>UNIQUE constraint failed</code></td><td>memasukkan nilai kunci yang sudah ada</td><td>pakai nilai lain atau periksa data</td></tr></tbody></table>
<p>Kesalahan klasik: <code>WHERE kategori = Minuman</code> tanpa kutip. SQL mengira <code>Minuman</code> adalah nama kolom. Yang benar <code>WHERE kategori = 'Minuman'</code>.</p>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE produk (nama TEXT, kategori TEXT)")
try:
    con.execute("SELECT nama FROM produk WHERE kategori = Minuman")
except sqlite3.OperationalError as e:
    print("Error:", e)
print(con.execute("SELECT nama FROM produk WHERE kategori = 'Minuman'").fetchall())</code></pre>`,
    ringkasan: ['Baca pesan error: tabel, kolom, atau sintaks yang bermasalah.', 'Teks di SQL ditulis dalam kutip tunggal.', 'Urutan klausa: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.'],
    tugas: '<p>Kueri awal di editor berisi kesalahan. Perbaiki agar menampilkan <code>nama</code> produk berkategori <code>Camilan</code>.</p>',
    ...SQL_LAB("SELECT nama FROM produk WHERE kategori = 'Camilan'", { mulai: 'SELECT nama FORM produk WHERE kategori = Camilan' }),
  }),

  'k2-m0-b7': A({
    judul: 'Gaya Penulisan SQL yang Rapi',
    tujuan: 'Kamu bisa menulis kueri yang mudah dibaca dengan konvensi huruf besar, indentasi, alias, dan komentar.',
    isi: `<h3>Konvensi umum</h3>
<ul><li>Kata kunci SQL ditulis huruf besar (<code>SELECT</code>, <code>FROM</code>), nama tabel dan kolom huruf kecil dengan garis bawah (<code>pelanggan_id</code>).</li>
<li>Satu klausa per baris; daftar kolom panjang dipecah per baris.</li>
<li>Beri alias yang bermakna untuk kolom hitungan (<code>AS nilai_stok</code>).</li>
<li>Komentar satu baris diawali <code>--</code>, komentar banyak baris dalam <code>/* ... */</code>.</li>
<li>Hindari <code>SELECT *</code> di kueri produksi; sebut kolom yang dibutuhkan.</li></ul>
<h3>Sebelum dan sesudah</h3>
<pre><code>select nama,harga*stok from produk where stok>0 order by harga*stok desc

-- nilai stok per produk yang masih tersedia
SELECT
    nama,
    harga * stok AS nilai_stok
FROM produk
WHERE stok > 0
ORDER BY nilai_stok DESC;</code></pre>
${SQLRUN(['SELECT nama, harga * stok AS nilai_stok FROM produk WHERE stok > 0 ORDER BY nilai_stok DESC'])}`,
    ringkasan: ['Kata kunci huruf besar, nama tabel dan kolom huruf kecil.', 'Satu klausa per baris dan alias yang bermakna.', 'Komentar dengan -- dan hindari SELECT * di kueri produksi.'],
    tugas: '<p>Tulis kueri yang menampilkan <code>nama</code> dan <code>harga * stok AS nilai_stok</code> untuk produk dengan stok lebih dari 0, diurutkan dari nilai stok terbesar.</p>',
    ...SQL_LAB('SELECT nama, harga * stok AS nilai_stok FROM produk WHERE stok > 0 ORDER BY nilai_stok DESC', { urut: true }),
  }),

  'k2-m0-b8': A({
    judul: 'Keamanan Dasar: SQL Injection dan Kueri Berparameter',
    tujuan: 'Kamu memahami bahaya SQL injection dan cara mencegahnya dengan kueri berparameter.',
    isi: `<h3>Apa itu SQL injection</h3>
<p>Bila aplikasi menyusun kueri dengan menyambung teks dari pengguna, pengguna jahat bisa menyisipkan perintah SQL. Contoh: kueri <code>"SELECT * FROM pelanggan WHERE nama = '" + masukan + "'"</code> dengan masukan <code>' OR '1'='1</code> menjadi <code>WHERE nama = '' OR '1'='1'</code>, yang selalu benar sehingga semua data pelanggan bocor.</p>
<h3>Pencegahan</h3>
<ul><li>Gunakan <b>kueri berparameter</b>: tanda <code>?</code> (sqlite3) atau <code>%s</code> (MySQL/PostgreSQL di Python). Nilai dikirim terpisah dan tidak pernah dibaca sebagai perintah.</li>
<li>Beri akun aplikasi hak akses minimum.</li><li>Validasi masukan di sisi aplikasi.</li></ul>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE pelanggan (nama TEXT, email TEXT)")
con.executemany("INSERT INTO pelanggan VALUES (?, ?)", [("Ani", "ani@mail.com"), ("Budi", "budi@mail.com")])
jahat = "' OR '1'='1"
bocor = con.execute("SELECT * FROM pelanggan WHERE nama = '" + jahat + "'").fetchall()
aman = con.execute("SELECT * FROM pelanggan WHERE nama = ?", (jahat,)).fetchall()
print("Disambung:", bocor)
print("Berparameter:", aman)</code></pre>`,
    ringkasan: ['SQL injection terjadi bila kueri disusun dengan menyambung teks masukan.', 'Kueri berparameter mengirim nilai terpisah dari perintah.', 'Tambahkan hak akses minimum dan validasi masukan.'],
    tugas: '<p>Tulis fungsi <code>cari_pelanggan(con, nama)</code> yang mengembalikan list email pelanggan dengan nama tertentu memakai kueri berparameter <code>?</code>. Masukan jahat harus menghasilkan list kosong.</p>',
    starter: 'import sqlite3\n\ndef cari_pelanggan(con, nama):\n    q = "SELECT email FROM pelanggan WHERE nama = \'" + nama + "\'"\n    return [r[0] for r in con.execute(q)]\n\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE pelanggan (nama TEXT, email TEXT)")\ncon.executemany("INSERT INTO pelanggan VALUES (?, ?)", [("Ani", "ani@mail.com"), ("Budi", "budi@mail.com")])\nprint(cari_pelanggan(con, "Ani"))\n',
    solution: 'import sqlite3\n\ndef cari_pelanggan(con, nama):\n    return [r[0] for r in con.execute("SELECT email FROM pelanggan WHERE nama = ?", (nama,))]\n\ncon = sqlite3.connect(":memory:")\ncon.execute("CREATE TABLE pelanggan (nama TEXT, email TEXT)")\ncon.executemany("INSERT INTO pelanggan VALUES (?, ?)", [("Ani", "ani@mail.com"), ("Budi", "budi@mail.com")])\nprint(cari_pelanggan(con, "Ani"))\n',
    test: 'import sqlite3\nc = sqlite3.connect(":memory:")\nc.execute("CREATE TABLE pelanggan (nama TEXT, email TEXT)")\nc.executemany("INSERT INTO pelanggan VALUES (?, ?)", [("Ani", "ani@mail.com"), ("Budi", "budi@mail.com")])\nassert cari_pelanggan(c, "Ani") == ["ani@mail.com"]\nassert cari_pelanggan(c, "\' OR \'1\'=\'1") == []',
  }),
});
