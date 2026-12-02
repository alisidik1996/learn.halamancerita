// Kelas 2 Belajar Dasar SQL, Modul 3: Pengenalan Structured Query Language.
// Urutan: kategori perintah -> CREATE TABLE -> ALTER/DROP/TRUNCATE -> constraint dasar -> foreign key & integritas -> DML & DCL -> ujian.
Object.assign(window.MATERI, {
  'k2-m3-b1': A({
    judul: 'Kategori Perintah SQL: DDL, DML, DQL, DCL, dan TCL',
    tujuan: 'Kamu bisa menggolongkan perintah SQL ke kategorinya dan tahu kegunaan tiap kategori.',
    isi: `<h3>Lima kategori</h3>
<table><thead><tr><th>Kategori</th><th>Kepanjangan</th><th>Perintah</th><th>Untuk</th></tr></thead><tbody>
<tr><td><b>DDL</b></td><td>Data Definition Language</td><td>CREATE, ALTER, DROP, TRUNCATE</td><td>membuat dan mengubah struktur (tabel, indeks)</td></tr>
<tr><td><b>DML</b></td><td>Data Manipulation Language</td><td>INSERT, UPDATE, DELETE</td><td>mengubah isi data</td></tr>
<tr><td><b>DQL</b></td><td>Data Query Language</td><td>SELECT</td><td>mengambil data</td></tr>
<tr><td><b>DCL</b></td><td>Data Control Language</td><td>GRANT, REVOKE</td><td>hak akses pengguna</td></tr>
<tr><td><b>TCL</b></td><td>Transaction Control Language</td><td>BEGIN, COMMIT, ROLLBACK, SAVEPOINT</td><td>mengatur transaksi</td></tr></tbody></table>
<p>Sebagian buku memasukkan SELECT ke DML. Yang penting: bedakan perintah yang mengubah <b>struktur</b> (DDL) dan yang mengubah <b>isi</b> (DML), karena dampak kesalahannya berbeda. <code>DROP TABLE</code> menghapus tabel beserta seluruh isinya.</p>
${SQLRUN(["CREATE TABLE promo (kode TEXT, diskon INTEGER)", "INSERT INTO promo VALUES ('HEMAT10', 10)", 'SELECT * FROM promo'])}`,
    ringkasan: ['DDL mengatur struktur, DML mengubah isi, DQL mengambil data.', 'DCL mengatur hak akses, TCL mengatur transaksi.', 'Kesalahan DDL seperti DROP TABLE berdampak paling besar.'],
    tugas: '<p>Tulis fungsi <code>kategori_sql(perintah)</code> yang mengembalikan kategori (<code>"DDL"</code>, <code>"DML"</code>, <code>"DQL"</code>, <code>"DCL"</code>, <code>"TCL"</code>) berdasarkan kata pertama perintah, tanpa memandang huruf besar-kecil. Lainnya <code>None</code>.</p>',
    starter: 'def kategori_sql(perintah):\n    return None\n\nprint(kategori_sql("SELECT * FROM produk"))\n',
    solution: 'def kategori_sql(perintah):\n    kata = perintah.strip().split()[0].upper()\n    peta = {"CREATE": "DDL", "ALTER": "DDL", "DROP": "DDL", "TRUNCATE": "DDL",\n            "INSERT": "DML", "UPDATE": "DML", "DELETE": "DML", "SELECT": "DQL",\n            "GRANT": "DCL", "REVOKE": "DCL", "BEGIN": "TCL", "COMMIT": "TCL", "ROLLBACK": "TCL", "SAVEPOINT": "TCL"}\n    return peta.get(kata)\n\nprint(kategori_sql("SELECT * FROM produk"))\n',
    test: 'assert kategori_sql("SELECT * FROM produk") == "DQL"\nassert kategori_sql("drop table x") == "DDL" and kategori_sql("UPDATE p SET a=1") == "DML"\nassert kategori_sql("GRANT SELECT ON p TO ani") == "DCL" and kategori_sql("COMMIT") == "TCL"\nassert kategori_sql("HELLO") is None',
  }),

  'k2-m3-b2': A({
    judul: 'DDL: Membuat Tabel dengan CREATE TABLE',
    tujuan: 'Kamu bisa membuat tabel baru lengkap dengan nama kolom, tipe data, dan primary key.',
    isi: `<h3>Sintaks</h3>
<pre><code>CREATE TABLE nama_tabel (
    kolom1 TIPE [aturan],
    kolom2 TIPE [aturan],
    ...
);</code></pre>
<p>Contoh tabel pemasok untuk Kedai:</p>
<pre><code>CREATE TABLE pemasok (
    id      INTEGER PRIMARY KEY,
    nama    TEXT NOT NULL,
    kota    TEXT,
    telepon TEXT
);</code></pre>
<h3>Hal yang perlu diperhatikan</h3>
<ul><li>Nama tabel dan kolom sebaiknya huruf kecil, tanpa spasi, dan bermakna.</li>
<li><code>CREATE TABLE IF NOT EXISTS</code> mencegah error bila tabel sudah ada.</li>
<li><code>CREATE TABLE baru AS SELECT ...</code> membuat tabel dari hasil kueri (berguna untuk tabel ringkasan).</li></ul>
${SQLRUN(['CREATE TABLE pemasok (id INTEGER PRIMARY KEY, nama TEXT NOT NULL, kota TEXT, telepon TEXT)', "SELECT name, type, pk FROM pragma_table_info('pemasok')"])}`,
    ringkasan: ['CREATE TABLE mendefinisikan nama kolom, tipe, dan aturannya.', 'IF NOT EXISTS mencegah error bila tabel sudah ada.', 'CREATE TABLE ... AS SELECT membuat tabel dari hasil kueri.'],
    tugas: '<p>Buat tabel <code>karyawan</code> dengan kolom <code>id INTEGER PRIMARY KEY</code>, <code>nama TEXT NOT NULL</code>, <code>jabatan TEXT</code>, dan <code>gaji INTEGER</code>.</p>',
    ...SQL_DML('CREATE TABLE karyawan (id INTEGER PRIMARY KEY, nama TEXT NOT NULL, jabatan TEXT, gaji INTEGER)', "SELECT name, type, \"notnull\", pk FROM pragma_table_info('karyawan')"),
  }),

  'k2-m3-b3': A({
    judul: 'DDL: Mengubah dan Menghapus Tabel dengan ALTER, DROP, dan TRUNCATE',
    tujuan: 'Kamu bisa menambah kolom, mengganti nama, dan memahami beda DROP, TRUNCATE, dan DELETE.',
    isi: `<h3>ALTER TABLE</h3>
<ul><li>Menambah kolom: <code>ALTER TABLE produk ADD COLUMN diskon INTEGER DEFAULT 0;</code></li>
<li>Mengganti nama kolom: <code>ALTER TABLE produk RENAME COLUMN stok TO persediaan;</code></li>
<li>Mengganti nama tabel: <code>ALTER TABLE produk RENAME TO menu;</code></li>
<li>Menghapus kolom: <code>ALTER TABLE produk DROP COLUMN diskon;</code> (didukung SQLite 3.35+, MySQL, PostgreSQL)</li></ul>
<h3>Menghapus</h3>
<table><thead><tr><th>Perintah</th><th>Efek</th></tr></thead><tbody>
<tr><td><code>DELETE FROM t</code></td><td>DML: menghapus baris (bisa dengan WHERE), struktur tetap, bisa di-rollback</td></tr>
<tr><td><code>TRUNCATE TABLE t</code></td><td>DDL: mengosongkan seluruh baris dengan cepat, struktur tetap (tidak ada di SQLite; pakai DELETE tanpa WHERE)</td></tr>
<tr><td><code>DROP TABLE t</code></td><td>DDL: menghapus tabel beserta isi dan strukturnya</td></tr></tbody></table>
<p>Sebelum DROP atau TRUNCATE di sistem nyata: pastikan ada cadangan dan kamu berada di basis data yang benar.</p>
${SQLRUN(['ALTER TABLE produk ADD COLUMN diskon INTEGER DEFAULT 0', 'SELECT nama, harga, diskon FROM produk LIMIT 3'])}`,
    ringkasan: ['ALTER TABLE menambah, mengganti nama, atau menghapus kolom.', 'DELETE menghapus baris, TRUNCATE mengosongkan tabel, DROP menghapus tabel.', 'Pastikan ada cadangan sebelum perintah yang menghapus struktur.'],
    tugas: '<p>Tambahkan kolom <code>telepon TEXT</code> ke tabel <code>pelanggan</code>.</p>',
    ...SQL_DML('ALTER TABLE pelanggan ADD COLUMN telepon TEXT', "SELECT name FROM pragma_table_info('pelanggan')"),
  }),

  'k2-m3-b4': A({
    judul: 'Constraint: PRIMARY KEY, NOT NULL, UNIQUE, CHECK, dan DEFAULT',
    tujuan: 'Kamu bisa memasang constraint agar data yang masuk selalu memenuhi aturan.',
    isi: `<h3>Constraint menjaga kualitas data</h3>
<table><thead><tr><th>Constraint</th><th>Aturan</th><th>Contoh</th></tr></thead><tbody>
<tr><td>PRIMARY KEY</td><td>unik dan tidak kosong</td><td><code>id INTEGER PRIMARY KEY</code></td></tr>
<tr><td>NOT NULL</td><td>wajib diisi</td><td><code>nama TEXT NOT NULL</code></td></tr>
<tr><td>UNIQUE</td><td>tidak boleh ada nilai kembar</td><td><code>email TEXT UNIQUE</code></td></tr>
<tr><td>CHECK</td><td>harus memenuhi kondisi</td><td><code>harga INTEGER CHECK (harga &gt; 0)</code></td></tr>
<tr><td>DEFAULT</td><td>nilai bawaan bila tidak diisi</td><td><code>stok INTEGER DEFAULT 0</code></td></tr></tbody></table>
<p>Constraint memindahkan pemeriksaan data dari aplikasi ke basis data, sehingga aturan berlaku untuk semua aplikasi yang menulis ke tabel itu.</p>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:")
con.execute("""CREATE TABLE menu (
    id INTEGER PRIMARY KEY,
    nama TEXT NOT NULL UNIQUE,
    harga INTEGER CHECK (harga > 0),
    stok INTEGER DEFAULT 0)""")
con.execute("INSERT INTO menu (nama, harga) VALUES ('Kopi', 18000)")
for perintah in ["INSERT INTO menu (nama, harga) VALUES ('Kopi', 20000)",
                 "INSERT INTO menu (nama, harga) VALUES ('Teh', -5)",
                 "INSERT INTO menu (harga) VALUES (10000)"]:
    try:
        con.execute(perintah)
    except sqlite3.IntegrityError as e:
        print("Ditolak:", e)
print(con.execute("SELECT * FROM menu").fetchall())</code></pre>`,
    ringkasan: ['PRIMARY KEY, NOT NULL, UNIQUE, CHECK, dan DEFAULT adalah constraint dasar.', 'Data yang melanggar constraint ditolak DBMS.', 'Constraint berlaku untuk semua aplikasi yang menulis ke tabel.'],
    tugas: '<p>Buat tabel <code>voucher</code> dengan kolom <code>kode TEXT PRIMARY KEY</code>, <code>diskon INTEGER CHECK (diskon BETWEEN 1 AND 50)</code>, dan <code>aktif INTEGER DEFAULT 1</code>, lalu masukkan voucher <code>(\'HEMAT10\', 10)</code> pada kolom kode dan diskon saja.</p>',
    ...SQL_DML("CREATE TABLE voucher (kode TEXT PRIMARY KEY, diskon INTEGER CHECK (diskon BETWEEN 1 AND 50), aktif INTEGER DEFAULT 1); INSERT INTO voucher (kode, diskon) VALUES ('HEMAT10', 10);", 'SELECT * FROM voucher'),
  }),

  'k2-m3-b5': A({
    judul: 'Constraint FOREIGN KEY dan Integritas Referensial',
    tujuan: 'Kamu bisa membuat foreign key dan memilih perilaku ON DELETE yang tepat.',
    isi: `<h3>FOREIGN KEY</h3>
<pre><code>CREATE TABLE ulasan (
    id INTEGER PRIMARY KEY,
    produk_id INTEGER NOT NULL,
    nilai INTEGER CHECK (nilai BETWEEN 1 AND 5),
    FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE CASCADE
);</code></pre>
<h3>Apa yang terjadi saat data induk dihapus</h3>
<table><thead><tr><th>Pilihan</th><th>Efek bila produk dihapus</th></tr></thead><tbody>
<tr><td><code>RESTRICT</code> / <code>NO ACTION</code> (bawaan)</td><td>penghapusan ditolak selama masih ada ulasan</td></tr>
<tr><td><code>CASCADE</code></td><td>ulasan produk itu ikut terhapus</td></tr>
<tr><td><code>SET NULL</code></td><td>produk_id di ulasan menjadi NULL</td></tr></tbody></table>
<p>Pilih sesuai makna bisnis: ulasan tanpa produk tidak berguna (CASCADE), tetapi pesanan yang sudah dibayar sebaiknya tidak ikut hilang (RESTRICT). Di SQLite, foreign key harus diaktifkan dengan <code>PRAGMA foreign_keys = ON</code>.</p>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:")
con.execute("PRAGMA foreign_keys = ON")
con.execute("CREATE TABLE produk (id INTEGER PRIMARY KEY, nama TEXT)")
con.execute("CREATE TABLE ulasan (id INTEGER PRIMARY KEY, produk_id INTEGER REFERENCES produk(id) ON DELETE CASCADE, nilai INTEGER)")
con.execute("INSERT INTO produk VALUES (1, 'Kopi'), (2, 'Teh')")
con.execute("INSERT INTO ulasan VALUES (1, 1, 5), (2, 1, 4), (3, 2, 3)")
con.execute("DELETE FROM produk WHERE id = 1")
print(con.execute("SELECT * FROM ulasan").fetchall())</code></pre>`,
    ringkasan: ['FOREIGN KEY ... REFERENCES menghubungkan kolom ke primary key tabel lain.', 'ON DELETE CASCADE, RESTRICT, dan SET NULL menentukan nasib baris anak.', 'Di SQLite foreign key diaktifkan dengan PRAGMA foreign_keys = ON.'],
    tugas: '<p>Buat tabel <code>ulasan</code> dengan kolom <code>id INTEGER PRIMARY KEY</code>, <code>produk_id INTEGER REFERENCES produk(id)</code>, dan <code>nilai INTEGER</code>. Hasil diperiksa dari daftar foreign key tabel ulasan.</p>',
    ...SQL_DML('CREATE TABLE ulasan (id INTEGER PRIMARY KEY, produk_id INTEGER REFERENCES produk(id), nilai INTEGER)', "SELECT \"table\", \"from\", \"to\" FROM pragma_foreign_key_list('ulasan')"),
  }),

  'k2-m3-b6': A({
    judul: 'Gambaran DML dan DCL: Mengubah Data dan Mengatur Hak Akses',
    tujuan: 'Kamu mengenal bentuk dasar INSERT, UPDATE, DELETE, serta GRANT dan REVOKE sebelum mempraktikkannya di Modul 4.',
    isi: `<h3>DML dalam satu tabel</h3>
<table><thead><tr><th>Perintah</th><th>Bentuk</th></tr></thead><tbody>
<tr><td>INSERT</td><td><code>INSERT INTO produk (nama, harga) VALUES ('Es Teh', 8000);</code></td></tr>
<tr><td>UPDATE</td><td><code>UPDATE produk SET harga = 9000 WHERE nama = 'Es Teh';</code></td></tr>
<tr><td>DELETE</td><td><code>DELETE FROM produk WHERE nama = 'Es Teh';</code></td></tr></tbody></table>
<p>UPDATE dan DELETE tanpa WHERE akan mengenai <b>semua baris</b>. Kebiasaan aman: jalankan dulu <code>SELECT</code> dengan WHERE yang sama untuk melihat baris yang akan terkena.</p>
<h3>DCL</h3>
<pre><code>CREATE USER analis IDENTIFIED BY 'rahasia';      -- MySQL
GRANT SELECT ON kedai.pesanan TO analis;          -- hanya boleh membaca
REVOKE SELECT ON kedai.pesanan FROM analis;       -- cabut hak</code></pre>
<p>Prinsip <b>hak akses minimum</b>: analis cukup diberi SELECT, aplikasi kasir diberi INSERT pada tabel pesanan, dan hanya admin yang boleh DDL. SQLite tidak punya pengguna, jadi DCL dipraktikkan di MySQL atau PostgreSQL.</p>
${SQLRUN(["INSERT INTO produk (nama, kategori, harga, stok) VALUES ('Es Teh', 'Minuman', 8000, 60)", "UPDATE produk SET harga = 9000 WHERE nama = 'Es Teh'", "SELECT nama, harga FROM produk WHERE nama = 'Es Teh'"])}`,
    ringkasan: ['INSERT menambah, UPDATE mengubah, DELETE menghapus baris.', 'UPDATE dan DELETE tanpa WHERE mengenai semua baris; cek dulu dengan SELECT.', 'GRANT dan REVOKE mengatur hak akses dengan prinsip hak minimum.'],
    tugas: '<p>Tambahkan produk <code>Es Teh</code> (kategori Minuman, harga 8000, stok 60), lalu naikkan harganya menjadi 9000 dalam perintah yang sama (pisahkan dengan titik koma).</p>',
    ...SQL_DML("INSERT INTO produk (nama, kategori, harga, stok) VALUES ('Es Teh', 'Minuman', 8000, 60); UPDATE produk SET harga = 9000 WHERE nama = 'Es Teh';", "SELECT nama, kategori, harga, stok FROM produk WHERE nama = 'Es Teh'"),
  }),

  'k2-m3-b7': UJI('Pengenalan Structured Query Language', [
    ['CREATE, ALTER, dan DROP termasuk kategori...', ['DML', 'DDL', 'DCL', 'TCL'], 1, 'Ketiganya mengubah struktur objek basis data.'],
    ['GRANT dan REVOKE termasuk kategori...', ['DCL', 'DQL', 'DDL', 'DML'], 0, 'Data Control Language mengatur hak akses pengguna.'],
    ['Perintah yang menghapus tabel beserta strukturnya adalah...', ['DELETE FROM', 'TRUNCATE', 'DROP TABLE', 'UPDATE'], 2, 'DROP TABLE menghapus tabel seluruhnya; DELETE dan TRUNCATE menyisakan struktur.'],
    ['Constraint agar email tidak boleh kembar adalah...', ['NOT NULL', 'UNIQUE', 'DEFAULT', 'CHECK'], 1, 'UNIQUE menolak nilai yang sudah ada di kolom itu.'],
    ['CHECK (harga > 0) akan...', ['Mengisi harga otomatis', 'Menolak harga nol atau negatif', 'Membuat indeks harga', 'Menghapus harga'], 1, 'CHECK menolak baris yang tidak memenuhi kondisi.'],
    ['ON DELETE CASCADE pada foreign key berarti...', ['Penghapusan induk ditolak', 'Baris anak ikut terhapus saat induk dihapus', 'Kolom anak menjadi NULL', 'Tidak terjadi apa-apa'], 1, 'Cascade meneruskan penghapusan ke baris yang merujuk.'],
    ['Risiko menjalankan UPDATE tanpa WHERE adalah...', ['Tidak ada baris berubah', 'Semua baris ikut berubah', 'Tabel terhapus', 'Error sintaks'], 1, 'Tanpa WHERE, perintah berlaku untuk seluruh baris tabel.'],
    ['Perintah untuk menambah kolom baru ke tabel yang sudah ada adalah...', ['ALTER TABLE ... ADD COLUMN', 'INSERT INTO', 'CREATE COLUMN', 'UPDATE ... ADD'], 0, 'ALTER TABLE mengubah struktur tabel, termasuk menambah kolom.'],
  ]),
});
