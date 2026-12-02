// Kelas 2 Belajar Dasar SQL, Modul 1: Pengenalan Data dan Basis Data.
// Urutan: data & basis data -> spreadsheet vs basis data -> jenis basis data -> tabel & tipe data -> kunci -> relasi & ERD -> ujian.
Object.assign(window.MATERI, {
  'k2-m1-b1': A({
    judul: 'Data dan Basis Data',
    tujuan: 'Kamu bisa menjelaskan apa itu data, apa itu basis data, dan masalah yang diselesaikan basis data.',
    isi: `<h3>Data</h3>
<p>Data adalah fakta yang dicatat: nama pelanggan, harga menu, jumlah pesanan, tanggal transaksi. Satu fakta saja jarang berguna; nilainya muncul saat banyak fakta dikumpulkan, disimpan rapi, dan bisa dicari.</p>
<h3>Basis data</h3>
<p><b>Basis data</b> (database) adalah kumpulan data yang terorganisasi dan disimpan sehingga mudah diakses, dikelola, dan diperbarui. Basis data menyelesaikan masalah yang muncul ketika data dicatat sembarangan:</p>
<ul><li><b>Redundansi</b>: data yang sama ditulis berulang (alamat pelanggan di setiap nota).</li>
<li><b>Inkonsistensi</b>: salinan data berbeda-beda setelah satu diubah.</li>
<li><b>Sulit dicari</b>: mencari "semua pesanan Ani bulan Mei" di tumpukan nota.</li>
<li><b>Akses bersamaan</b>: kasir dan dapur memakai data yang sama pada waktu yang sama.</li>
<li><b>Keamanan</b>: tidak semua orang boleh melihat semua data.</li></ul>
<h3>Contoh: dari catatan ke tabel</h3>
${SQLRUN(["SELECT p.tanggal, c.nama, d.nama AS produk, p.jumlah FROM pesanan p JOIN pelanggan c ON c.id = p.pelanggan_id JOIN produk d ON d.id = p.produk_id WHERE c.nama = 'Ani Wijaya'"])}
<p>Di basis data, nama Ani hanya disimpan sekali di tabel pelanggan. Pesanan cukup menyimpan nomor pelanggannya. Mencari semua pesanan Ani cukup satu kueri.</p>`,
    ringkasan: ['Data adalah fakta yang dicatat; nilainya muncul saat dikumpulkan dan terorganisasi.', 'Basis data mengatasi redundansi, inkonsistensi, sulit dicari, akses bersamaan, dan keamanan.', 'Basis data menyimpan tiap fakta sekali dan menghubungkannya lewat kunci.'],
    tugas: '<p>Tampilkan semua kolom pesanan pada tanggal <code>\'2024-05-04\'</code>.</p>',
    ...SQL_LAB("SELECT * FROM pesanan WHERE tanggal = '2024-05-04'"),
  }),

  'k2-m1-b2': A({
    judul: 'Spreadsheet atau Basis Data: Kapan Beralih',
    tujuan: 'Kamu bisa membandingkan spreadsheet dan basis data dan menentukan kapan sebuah usaha perlu beralih.',
    isi: `<h3>Perbandingan</h3>
<table><thead><tr><th>Aspek</th><th>Spreadsheet</th><th>Basis data</th></tr></thead><tbody>
<tr><td>Ukuran data</td><td>nyaman sampai puluhan ribu baris</td><td>jutaan sampai miliaran baris</td></tr>
<tr><td>Pengguna bersamaan</td><td>terbatas, rawan saling timpa</td><td>banyak pengguna dan aplikasi sekaligus</td></tr>
<tr><td>Aturan data</td><td>mudah salah ketik, tipe campur</td><td>tipe data dan constraint ditegakkan</td></tr>
<tr><td>Relasi antar data</td><td>VLOOKUP manual</td><td>kunci dan JOIN</td></tr>
<tr><td>Hak akses</td><td>per file</td><td>per tabel, kolom, atau pengguna</td></tr>
<tr><td>Kemudahan awal</td><td>sangat mudah</td><td>perlu belajar SQL</td></tr></tbody></table>
<h3>Tanda waktunya beralih</h3>
<ul><li>File makin lambat dan sering rusak.</li><li>Beberapa orang mengubah data bersamaan.</li><li>Data yang sama disalin ke banyak sheet lalu tidak sinkron.</li><li>Aplikasi (kasir, web) perlu membaca data secara otomatis.</li></ul>
<p>Spreadsheet tetap berguna untuk analisis cepat. Pola umum: data utama di basis data, hasil kueri diekspor ke spreadsheet untuk dibagikan.</p>
${SQLRUN(['SELECT kategori, COUNT(*) AS jumlah_menu, SUM(stok) AS total_stok FROM produk GROUP BY kategori'])}`,
    ringkasan: ['Spreadsheet mudah untuk data kecil, basis data unggul untuk data besar dan banyak pengguna.', 'Basis data menegakkan tipe data, constraint, relasi, dan hak akses.', 'Beralih saat data membesar, sering bentrok, atau perlu diakses aplikasi.'],
    tugas: '<p>Tampilkan <code>kategori</code> dan jumlah produk per kategori (<code>COUNT(*)</code>).</p>',
    ...SQL_LAB('SELECT kategori, COUNT(*) FROM produk GROUP BY kategori'),
  }),

  'k2-m1-b3': A({
    judul: 'Jenis Basis Data: Relasional dan NoSQL',
    tujuan: 'Kamu bisa membedakan basis data relasional dan jenis-jenis NoSQL serta kegunaan masing-masing.',
    isi: `<h3>Relasional (RDBMS)</h3>
<p>Data disimpan di tabel dengan skema tetap dan dihubungkan dengan kunci. Diakses dengan SQL. Cocok untuk transaksi yang harus konsisten: keuangan, inventori, pemesanan. Contoh: MySQL, PostgreSQL, Oracle, SQL Server, SQLite.</p>
<h3>NoSQL</h3>
<table><thead><tr><th>Jenis</th><th>Bentuk data</th><th>Contoh</th><th>Kegunaan</th></tr></thead><tbody>
<tr><td>Dokumen</td><td>JSON fleksibel</td><td>MongoDB, Firestore</td><td>profil pengguna, katalog produk dengan atribut beragam</td></tr>
<tr><td>Key-value</td><td>pasangan kunci-nilai</td><td>Redis</td><td>cache, sesi login</td></tr>
<tr><td>Kolom lebar</td><td>baris dengan kolom dinamis</td><td>Cassandra</td><td>data sensor dan log berukuran sangat besar</td></tr>
<tr><td>Graf</td><td>simpul dan sisi</td><td>Neo4j</td><td>jejaring sosial, rekomendasi</td></tr></tbody></table>
<p>Banyak perusahaan memakai keduanya: RDBMS untuk transaksi, NoSQL untuk kebutuhan khusus. Untuk analisis data, SQL tetap paling banyak dipakai, bahkan pada gudang data seperti BigQuery.</p>
<pre class="run"><code>import json
dokumen = {"nama": "Kopi Susu", "harga": 18000, "varian": ["panas", "dingin"], "nutrisi": {"kalori": 150}}
print(json.dumps(dokumen, indent=2))
# Di tabel relasional, varian dan nutrisi biasanya dipecah ke tabel terpisah.</code></pre>`,
    ringkasan: ['RDBMS menyimpan tabel berskema tetap dan diakses dengan SQL.', 'NoSQL meliputi dokumen, key-value, kolom lebar, dan graf.', 'Pilih sesuai kebutuhan; banyak sistem memakai keduanya.'],
    tugas: '<p>Tulis fungsi <code>jenis_db(nama)</code> yang mengembalikan <code>"relasional"</code> untuk MySQL, PostgreSQL, Oracle, SQLite; <code>"dokumen"</code> untuk MongoDB; <code>"key-value"</code> untuk Redis; <code>"graf"</code> untuk Neo4j. Abaikan huruf besar-kecil, lainnya <code>"tidak diketahui"</code>.</p>',
    starter: 'def jenis_db(nama):\n    return ""\n\nprint(jenis_db("MongoDB"))\n',
    solution: 'def jenis_db(nama):\n    peta = {"mysql": "relasional", "postgresql": "relasional", "oracle": "relasional", "sqlite": "relasional",\n            "mongodb": "dokumen", "redis": "key-value", "neo4j": "graf"}\n    return peta.get(nama.lower(), "tidak diketahui")\n\nprint(jenis_db("MongoDB"))\n',
    test: 'assert jenis_db("MongoDB") == "dokumen" and jenis_db("PostgreSQL") == "relasional"\nassert jenis_db("redis") == "key-value" and jenis_db("Neo4j") == "graf" and jenis_db("Excel") == "tidak diketahui"',
  }),

  'k2-m1-b4': A({
    judul: 'Tabel, Baris, Kolom, dan Tipe Data',
    tujuan: 'Kamu memahami anatomi tabel dan bisa memilih tipe data yang tepat untuk tiap kolom.',
    isi: `<h3>Anatomi tabel</h3>
<ul><li><b>Tabel</b> (relasi): kumpulan data tentang satu jenis entitas, misalnya produk.</li>
<li><b>Kolom</b> (atribut/field): satu sifat entitas, misalnya harga. Setiap kolom punya satu tipe data.</li>
<li><b>Baris</b> (record/tuple): satu entitas, misalnya satu produk.</li>
<li><b>Skema</b>: rancangan tabel: nama kolom, tipe, dan aturannya.</li></ul>
<h3>Tipe data umum</h3>
<table><thead><tr><th>Tipe</th><th>Untuk</th><th>Contoh kolom</th></tr></thead><tbody>
<tr><td>INTEGER</td><td>bilangan bulat</td><td>stok, jumlah</td></tr>
<tr><td>DECIMAL(p, s) / NUMERIC</td><td>angka desimal presisi (uang)</td><td>harga, saldo</td></tr>
<tr><td>REAL / FLOAT</td><td>desimal perkiraan</td><td>suhu, koordinat</td></tr>
<tr><td>VARCHAR(n) / TEXT</td><td>teks</td><td>nama, email</td></tr>
<tr><td>DATE, DATETIME / TIMESTAMP</td><td>tanggal dan waktu</td><td>tanggal pesanan</td></tr>
<tr><td>BOOLEAN</td><td>benar/salah</td><td>aktif</td></tr></tbody></table>
<p>Simpan uang dengan DECIMAL atau INTEGER (rupiah) agar tidak ada galat pembulatan. Tanggal disimpan sebagai tipe tanggal atau teks format <code>YYYY-MM-DD</code> agar bisa diurutkan.</p>
${SQLRUN(["SELECT name, type FROM pragma_table_info('produk')", "SELECT typeof(harga), typeof(nama) FROM produk LIMIT 1"])}`,
    ringkasan: ['Tabel berisi baris (entitas) dan kolom (atribut) dengan satu tipe data per kolom.', 'Pilih tipe sesuai isi: INTEGER, DECIMAL, TEXT, DATE, BOOLEAN.', 'Uang disimpan dengan DECIMAL atau INTEGER, tanggal dengan format YYYY-MM-DD.'],
    tugas: '<p>Tampilkan nama kolom dan tipenya untuk tabel <code>pesanan</code> dengan <code>SELECT name, type FROM pragma_table_info(\'pesanan\')</code>.</p>',
    ...SQL_LAB("SELECT name, type FROM pragma_table_info('pesanan')"),
  }),

  'k2-m1-b5': A({
    judul: 'Primary Key dan Foreign Key',
    tujuan: 'Kamu bisa menjelaskan fungsi primary key dan foreign key serta memilih kunci yang baik.',
    isi: `<h3>Primary key</h3>
<p><b>Primary key</b> (kunci utama) adalah kolom yang nilainya unik dan tidak boleh kosong untuk setiap baris. Ia menjadi tanda pengenal baris, seperti NIK untuk penduduk. Kunci yang baik: unik, tidak pernah kosong, dan tidak berubah. Karena itu sering dipakai nomor urut buatan (<code>id</code>) daripada nama atau email yang bisa berubah.</p>
<h3>Foreign key</h3>
<p><b>Foreign key</b> (kunci tamu) adalah kolom di satu tabel yang merujuk ke primary key tabel lain. <code>pesanan.pelanggan_id</code> merujuk <code>pelanggan.id</code>. Foreign key menjaga <b>integritas referensial</b>: pesanan tidak boleh merujuk pelanggan yang tidak ada.</p>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")
con.execute("CREATE TABLE pelanggan (id INTEGER PRIMARY KEY, nama TEXT)")
con.execute("CREATE TABLE pesanan (id INTEGER PRIMARY KEY, pelanggan_id INTEGER REFERENCES pelanggan(id))")
con.execute("INSERT INTO pelanggan VALUES (1, 'Ani')")
con.execute("INSERT INTO pesanan VALUES (1, 1)")          # berhasil
try:
    con.execute("INSERT INTO pesanan VALUES (2, 99)")     # pelanggan 99 tidak ada
except sqlite3.IntegrityError as e:
    print("Ditolak:", e)
try:
    con.execute("INSERT INTO pelanggan VALUES (1, 'Budi')")  # id 1 sudah ada
except sqlite3.IntegrityError as e:
    print("Ditolak:", e)</code></pre>`,
    ringkasan: ['Primary key unik, tidak kosong, dan menjadi pengenal baris.', 'Foreign key merujuk primary key tabel lain dan menjaga integritas referensial.', 'Gunakan id buatan karena nama atau email bisa berubah.'],
    tugas: '<p>Tampilkan <code>id</code> dan <code>jumlah</code> pesanan yang merujuk ke produk dengan <code>id = 1</code> (Kopi Susu).</p>',
    ...SQL_LAB('SELECT id, jumlah FROM pesanan WHERE produk_id = 1'),
  }),

  'k2-m1-b6': A({
    judul: 'Relasi Antar Tabel dan Entity Relationship Diagram (ERD)',
    tujuan: 'Kamu bisa membedakan relasi satu-ke-satu, satu-ke-banyak, dan banyak-ke-banyak, serta membaca ERD sederhana.',
    isi: `<h3>Tiga jenis relasi</h3>
<table><thead><tr><th>Relasi</th><th>Arti</th><th>Contoh</th><th>Cara menyimpan</th></tr></thead><tbody>
<tr><td>Satu-ke-satu (1:1)</td><td>satu baris A punya tepat satu pasangan di B</td><td>pengguna dan profil detailnya</td><td>foreign key unik</td></tr>
<tr><td>Satu-ke-banyak (1:N)</td><td>satu baris A punya banyak baris B</td><td>pelanggan dan pesanan</td><td>foreign key di tabel "banyak"</td></tr>
<tr><td>Banyak-ke-banyak (M:N)</td><td>banyak A berhubungan dengan banyak B</td><td>pesanan dan produk; mahasiswa dan mata kuliah</td><td>tabel penghubung</td></tr></tbody></table>
<h3>ERD</h3>
<p>Entity Relationship Diagram menggambarkan entitas (kotak), atributnya, dan garis relasi dengan tanda kardinalitas. ERD Kedai:</p>
<pre><code>pelanggan (id PK, nama, kota, email)
    1 ──── N  pesanan (id PK, pelanggan_id FK, produk_id FK, jumlah, tanggal)
produk (id PK, nama, kategori, harga, stok)
    1 ──── N  pesanan</code></pre>
<p>Tabel pesanan sebenarnya adalah tabel penghubung antara pelanggan dan produk, sehingga hubungan pelanggan dan produk adalah banyak-ke-banyak.</p>
${SQLRUN(['SELECT pelanggan_id, COUNT(*) AS banyak_pesanan FROM pesanan GROUP BY pelanggan_id'])}`,
    ringkasan: ['Relasi 1:1, 1:N, dan M:N menggambarkan berapa banyak pasangan antar baris.', 'Relasi 1:N disimpan dengan foreign key di tabel sisi banyak.', 'Relasi M:N disimpan dengan tabel penghubung; ERD menggambarkan semuanya.'],
    tugas: '<p>Tampilkan <code>produk_id</code> dan banyaknya pesanan (<code>COUNT(*)</code>) per produk, untuk melihat relasi satu produk ke banyak pesanan.</p>',
    ...SQL_LAB('SELECT produk_id, COUNT(*) FROM pesanan GROUP BY produk_id'),
  }),

  'k2-m1-b7': UJI('Pengenalan Data dan Basis Data', [
    ['Masalah yang muncul bila alamat pelanggan ditulis ulang di setiap nota adalah...', ['Redundansi data', 'Enkripsi', 'Normalisasi', 'Indeks'], 0, 'Data yang sama disimpan berulang kali sehingga boros dan rawan tidak konsisten.'],
    ['Tanda usaha perlu beralih dari spreadsheet ke basis data adalah...', ['Data hanya 50 baris', 'Banyak orang dan aplikasi mengubah data bersamaan', 'Hanya satu pengguna', 'Data tidak pernah berubah'], 1, 'Spreadsheet rawan saling timpa saat diakses bersamaan.'],
    ['MongoDB termasuk basis data...', ['Relasional', 'Dokumen (NoSQL)', 'Graf', 'Spreadsheet'], 1, 'MongoDB menyimpan dokumen berformat mirip JSON.'],
    ['Tipe data yang paling tepat untuk menyimpan harga dalam rupiah adalah...', ['TEXT', 'INTEGER atau DECIMAL', 'BOOLEAN', 'DATE'], 1, 'Uang butuh angka tepat tanpa galat pembulatan.'],
    ['Primary key harus...', ['Boleh kosong', 'Unik dan tidak kosong', 'Berupa teks', 'Sama untuk semua baris'], 1, 'Primary key menjadi pengenal tiap baris.'],
    ['Kolom pesanan.pelanggan_id yang merujuk pelanggan.id disebut...', ['Primary key', 'Foreign key', 'Index', 'Alias'], 1, 'Foreign key merujuk primary key di tabel lain.'],
    ['Hubungan pelanggan dan pesanan di Kedai adalah...', ['Satu-ke-satu', 'Satu-ke-banyak', 'Banyak-ke-banyak tanpa penghubung', 'Tidak berhubungan'], 1, 'Satu pelanggan bisa punya banyak pesanan.'],
    ['Relasi banyak-ke-banyak disimpan dengan...', ['Satu kolom berisi daftar', 'Tabel penghubung', 'Dua primary key di satu kolom', 'Spreadsheet terpisah'], 1, 'Tabel penghubung menyimpan pasangan foreign key dari kedua sisi.'],
    ['Diagram yang menggambarkan entitas dan relasinya disebut...', ['Flowchart', 'ERD', 'Histogram', 'Gantt chart'], 1, 'Entity Relationship Diagram menunjukkan entitas, atribut, dan kardinalitas relasi.'],
  ]),
});
