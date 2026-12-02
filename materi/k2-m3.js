// Kelas 2 (SQL), Modul 3: Pengenalan Structured Query Language (6 artikel mendalam + 1 ujian).
Object.assign(window.MATERI, {
  'k2-m3-b1': MATERI_ART({
    tujuan: 'Kamu mengenal kelompok perintah SQL (DDL, DML, DQL, DCL, TCL) dan bisa membuat tabel pertamamu dengan CREATE TABLE.',
    isi: `
<h3>Perintah SQL punya "keluarga"</h3>
<p>SQL punya banyak perintah, tetapi semuanya masuk ke beberapa kelompok sesuai fungsinya. Mengenal kelompok ini membuat daftar perintah yang panjang terasa lebih teratur.</p>
<ul>
<li><b>DDL (Data Definition Language)</b>: mendefinisikan <i>struktur</i>. Contoh: <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>.</li>
<li><b>DML (Data Manipulation Language)</b>: mengubah <i>isi data</i>. Contoh: <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>.</li>
<li><b>DQL (Data Query Language)</b>: membaca data. Terutama <code>SELECT</code>.</li>
<li><b>DCL (Data Control Language)</b>: mengatur hak akses. Contoh: <code>GRANT</code>, <code>REVOKE</code>. (SQLite tidak punya pengguna, jadi kelompok ini ada di DBMS client-server.)</li>
<li><b>TCL (Transaction Control Language)</b>: mengatur transaksi. Contoh: <code>COMMIT</code>, <code>ROLLBACK</code>.</li>
</ul>
<p>Analogi: DDL membangun rak dan laci, DML mengisi dan merapikan isi laci, DQL mencari dokumen di dalamnya, DCL menentukan siapa yang punya kunci, dan TCL menjamin pekerjaan yang saling terkait selesai bersama.</p>
<h3>CREATE TABLE: membuat tabel</h3>
<p>Bentuk dasarnya: nama tabel, lalu daftar kolom beserta tipe datanya di dalam kurung.</p>
<pre><code>CREATE TABLE nama_tabel (
    kolom1 TIPE,
    kolom2 TIPE,
    ...
);</code></pre>
<p>Mari buat tabel <code>siswa</code> dengan tiga kolom, isi dua baris, lalu lihat hasilnya.</p>
${SQLRUN([
  'CREATE TABLE siswa (id INTEGER PRIMARY KEY, nama TEXT, kelas TEXT)',
  "INSERT INTO siswa (nama, kelas) VALUES ('Sari', '10A'), ('Joko', '10B')",
  'SELECT * FROM siswa',
])}
<p>Kolom <code>id</code> dibuat sebagai <code>INTEGER PRIMARY KEY</code>. Di SQLite, kolom seperti ini terisi otomatis berurutan (1, 2, ...) bila kita tidak menyebutkan nilainya saat <code>INSERT</code>. Itulah sebabnya perintah <code>INSERT</code> di atas hanya menyebut <code>nama</code> dan <code>kelas</code>.</p>
<h3>Aturan penamaan</h3>
<ul>
<li>Pakai huruf kecil dan underscore: <code>tanggal_lahir</code>, bukan <code>Tanggal Lahir</code>.</li>
<li>Jangan memakai kata kunci SQL sebagai nama (misalnya kolom bernama <code>order</code> atau <code>group</code>).</li>
<li>Nama tabel yang lazim memakai bentuk tunggal atau jamak secara konsisten. Pilih satu gaya.</li>
</ul>
<h3>Studi kasus kecil: merancang tabel perpustakaan</h3>
<p>Sebuah perpustakaan sekolah ingin mencatat buku. Pertanyaan perancangan yang membantu: apa saja yang ingin diketahui tentang tiap buku? Judul, pengarang, tahun terbit, dan jumlah salinan. Tiap hal itu menjadi kolom: <code>judul TEXT</code>, <code>pengarang TEXT</code>, <code>tahun INTEGER</code>, <code>salinan INTEGER</code>. Tambahkan <code>id INTEGER PRIMARY KEY</code> sebagai pengenal. Rancangan seperti ini tinggal diterjemahkan menjadi satu perintah <code>CREATE TABLE</code>.</p>
<p>Menyusun daftar kolom lebih dulu sebelum menulis SQL adalah kebiasaan yang membuatmu jarang harus mengubah struktur di kemudian hari.</p>`,
    ringkasan: [
      'Perintah SQL dikelompokkan menjadi DDL (struktur), DML (isi data), DQL (membaca), DCL (hak akses), dan TCL (transaksi).',
      'CREATE TABLE membuat tabel dengan menyebut nama kolom dan tipe datanya.',
      'Rancang daftar kolom lebih dulu, dan beri nama yang jelas serta konsisten.',
    ],
    tugas: `<p>Buat tabel <code>kelas</code> dengan kolom <code>id INTEGER PRIMARY KEY</code>, <code>nama TEXT</code>, dan <code>kapasitas INTEGER</code> memakai <code>CREATE TABLE</code>.</p>`,
    ...SQL_DML('CREATE TABLE kelas (id INTEGER PRIMARY KEY, nama TEXT, kapasitas INTEGER)', "SELECT name, type, pk FROM pragma_table_info('kelas')"),
  }),

  'k2-m3-b2': MATERI_ART({
    tujuan: 'Kamu bisa memakai constraint (NOT NULL, UNIQUE, DEFAULT, CHECK, PRIMARY KEY) agar basis data menolak data yang salah.',
    isi: `
<h3>Aturan di dalam tabel</h3>
<p>Tabel yang hanya memuat nama dan tipe kolom menerima apa saja asalkan tipenya cocok. Padahal data yang baik punya aturan: nama wajib diisi, email tidak boleh kembar, usia tidak mungkin negatif. Aturan semacam ini disebut <b>constraint</b> dan dipasang saat membuat tabel. DBMS menolak data yang melanggarnya.</p>
<ul>
<li><code>PRIMARY KEY</code>: pengenal unik baris dan tidak boleh kosong.</li>
<li><code>NOT NULL</code>: kolom wajib terisi.</li>
<li><code>UNIQUE</code>: tidak boleh ada dua baris dengan nilai sama pada kolom itu.</li>
<li><code>DEFAULT nilai</code>: nilai bawaan bila tidak diisi.</li>
<li><code>CHECK (syarat)</code>: nilai harus memenuhi syarat tertentu.</li>
<li><code>FOREIGN KEY</code>: nilai harus ada di tabel yang ditunjuk.</li>
</ul>
<h3>Contoh: tabel dengan constraint</h3>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("""
CREATE TABLE anggota (
    id INTEGER PRIMARY KEY,
    nama TEXT NOT NULL,
    email TEXT UNIQUE,
    umur INTEGER CHECK (umur &gt;= 0),
    status TEXT DEFAULT 'aktif'
)""")

db.execute("INSERT INTO anggota (nama, email, umur) VALUES ('Rina', 'rina@mail.com', 25)")
print(db.execute("SELECT nama, status FROM anggota").fetchall())     # status terisi otomatis: aktif

percobaan = [
    "INSERT INTO anggota (nama, email, umur) VALUES (NULL, 'a@mail.com', 20)",         # nama kosong
    "INSERT INTO anggota (nama, email, umur) VALUES ('Dani', 'rina@mail.com', 30)",    # email kembar
    "INSERT INTO anggota (nama, email, umur) VALUES ('Eko', 'eko@mail.com', -5)",      # umur negatif
]
for sql in percobaan:
    try:
        db.execute(sql)
    except sqlite3.IntegrityError as e:
        print("Ditolak:", e)</code></pre>
<p>Ketiga perintah terakhir ditolak, masing-masing karena melanggar <code>NOT NULL</code>, <code>UNIQUE</code>, dan <code>CHECK</code>. Pesan error menyebut kolom yang bermasalah, sehingga mudah ditelusuri.</p>
<h3>Mengapa tidak cukup mengandalkan aplikasi?</h3>
<p>Aplikasi bisa saja punya validasi sendiri, tetapi basis data bisa diakses dari banyak jalur: aplikasi web, aplikasi ponsel, skrip analis, impor berkas. Constraint di basis data adalah pagar terakhir yang berlaku untuk semuanya.</p>
<h3>Contoh: melihat constraint lewat struktur tabel</h3>
${SQLRUN([
  'CREATE TABLE tamu (id INTEGER PRIMARY KEY, nama TEXT NOT NULL, kota TEXT DEFAULT \'belum diisi\')',
  'SELECT name, type, "notnull", dflt_value, pk FROM pragma_table_info(\'tamu\')',
])}
<p>Kolom <code>notnull</code> bernilai 1 untuk kolom wajib isi, <code>dflt_value</code> menampilkan nilai bawaan, dan <code>pk</code> menandai primary key.</p>`,
    ringkasan: [
      'Constraint adalah aturan pada kolom: PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT, CHECK, FOREIGN KEY.',
      'DBMS menolak data yang melanggar constraint, sehingga kualitas data terjaga dari semua jalur akses.',
      'Struktur tabel dan constraint-nya dapat dilihat lewat pragma_table_info.',
    ],
    tugas: `<p>Buat tabel <code>anggota</code> dengan kolom <code>id INTEGER PRIMARY KEY</code>, <code>nama TEXT NOT NULL</code>, <code>email TEXT UNIQUE</code>, dan <code>status TEXT DEFAULT 'aktif'</code>.</p>`,
    ...SQL_DML(
      "CREATE TABLE anggota (id INTEGER PRIMARY KEY, nama TEXT NOT NULL, email TEXT UNIQUE, status TEXT DEFAULT 'aktif')",
      'SELECT name, type, "notnull", dflt_value, pk FROM pragma_table_info(\'anggota\')',
      { extra: `def gagal(sql):
    try:
        db.execute(sql)
    except sqlite3.IntegrityError:
        return True
    return False
db.execute("INSERT INTO anggota (nama, email) VALUES ('Rina', 'rina@mail.com')")
assert db.execute("SELECT status FROM anggota").fetchone()[0] == "aktif", "status bawaan harus aktif"
assert gagal("INSERT INTO anggota (nama, email) VALUES ('Dani', 'rina@mail.com')"), "email kembar harus ditolak (UNIQUE)"
assert gagal("INSERT INTO anggota (nama, email) VALUES (NULL, 'x@mail.com')"), "nama kosong harus ditolak (NOT NULL)"` },
    ),
  }),

  'k2-m3-b3': MATERI_ART({
    tujuan: 'Kamu bisa menambahkan data ke tabel dengan INSERT, baik satu baris maupun banyak baris, dan memahami pentingnya menyebut nama kolom.',
    isi: `
<h3>INSERT: menambah baris baru</h3>
<p>Setelah tabel ada, kita mengisinya dengan <code>INSERT INTO</code>. Ada dua bentuk penulisan.</p>
<p><b>Bentuk 1 (disarankan): menyebut kolom.</b></p>
<pre><code>INSERT INTO produk (nama, kategori, harga, stok)
VALUES ('Jus Alpukat', 'Minuman', 20000, 12);</code></pre>
<p><b>Bentuk 2: tanpa menyebut kolom.</b> Nilai harus lengkap dan berurutan sesuai kolom tabel.</p>
<pre><code>INSERT INTO produk VALUES (9, 'Jus Alpukat', 'Minuman', 20000, 12);</code></pre>
<p>Bentuk pertama lebih aman karena tidak rusak bila kelak ada kolom baru atau urutan kolom berubah. Kolom yang tidak disebut akan terisi nilai bawaan (<code>DEFAULT</code>) atau <code>NULL</code>, atau terisi otomatis bila itu primary key bertipe integer.</p>
<h3>Menambah banyak baris sekaligus</h3>
<p>Setelah <code>VALUES</code>, kita bisa menulis beberapa kelompok nilai dipisah koma. Satu perintah lebih ringkas dan lebih cepat daripada banyak perintah terpisah.</p>
${SQLRUN([
  "INSERT INTO produk (nama, kategori, harga, stok) VALUES ('Jus Alpukat', 'Minuman', 20000, 12), ('Bakso', 'Makanan', 23000, 18)",
  'SELECT id, nama, harga FROM produk WHERE id > 8',
])}
<p>Dua produk baru mendapat id 9 dan 10 secara otomatis. Kamu tidak perlu menghitung nomor urut sendiri.</p>
<h3>Hal yang sering salah</h3>
<ul>
<li><b>Jumlah nilai tidak sama dengan jumlah kolom</b>: SQL akan menolak dengan pesan <i>values for N columns</i>.</li>
<li><b>Teks tanpa kutip</b>: <code>VALUES (Kopi)</code> dibaca sebagai nama kolom, bukan teks. Teks harus dikutip tunggal.</li>
<li><b>Tanda kutip di dalam teks</b>: untuk menulis <code>Pak Budi's</code>, gandakan kutipnya menjadi <code>'Pak Budi''s'</code>.</li>
<li><b>Melanggar constraint</b>: id kembar, kolom <code>NOT NULL</code> kosong, dan sebagainya akan ditolak.</li>
</ul>
<h3>Contoh: menyalin data dari tabel lain</h3>
<p>Selain <code>VALUES</code>, kita bisa mengisi dari hasil <code>SELECT</code>. Berguna untuk membuat arsip atau tabel ringkasan.</p>
${SQLRUN([
  'CREATE TABLE produk_murah (nama TEXT, harga INTEGER)',
  'INSERT INTO produk_murah (nama, harga) SELECT nama, harga FROM produk WHERE harga <= 15000',
  'SELECT * FROM produk_murah',
])}
<h3>Studi kasus kecil: mencatat pesanan baru</h3>
<p>Pelanggan nomor 4 memesan 2 porsi produk nomor 3 pada 7 Mei 2024. Perintahnya: <code>INSERT INTO pesanan (pelanggan_id, produk_id, jumlah, tanggal) VALUES (4, 3, 2, '2024-05-07')</code>. Perhatikan bahwa kita tidak mengisi <code>id</code> (otomatis) dan tanggal ditulis sebagai teks berformat <code>tahun-bulan-tanggal</code> agar bisa diurutkan dengan benar.</p>`,
    ringkasan: [
      'INSERT INTO menambah baris, dan sebaiknya menyebut kolom secara eksplisit.',
      'Banyak baris dapat ditambahkan sekaligus dengan beberapa kelompok VALUES, atau dari hasil SELECT.',
      'Teks wajib dikutip tunggal, jumlah nilai harus sama dengan jumlah kolom, dan constraint tetap berlaku.',
    ],
    tugas: `<p>Tambahkan dua produk baru ke tabel <code>produk</code> dalam satu perintah <code>INSERT</code>: (<code>'Es Teh Lemon'</code>, <code>'Minuman'</code>, 13000, 40) dan (<code>'Siomay'</code>, <code>'Camilan'</code>, 17000, 22). Sebutkan kolom <code>nama, kategori, harga, stok</code>.</p>`,
    ...SQL_DML(
      "INSERT INTO produk (nama, kategori, harga, stok) VALUES ('Es Teh Lemon', 'Minuman', 13000, 40), ('Siomay', 'Camilan', 17000, 22)",
      'SELECT id, nama, kategori, harga, stok FROM produk WHERE id > 8',
    ),
  }),

  'k2-m3-b4': MATERI_ART({
    tujuan: 'Kamu bisa mengubah dan menghapus data dengan UPDATE dan DELETE, serta memahami mengapa klausa WHERE wajib diperhatikan.',
    isi: `
<h3>UPDATE: mengubah data yang ada</h3>
<p>Bentuk dasarnya:</p>
<pre><code>UPDATE nama_tabel
SET kolom1 = nilai1, kolom2 = nilai2
WHERE syarat;</code></pre>
<p><code>SET</code> menyebut kolom apa yang diubah dan menjadi apa. <code>WHERE</code> menentukan baris mana yang terkena.</p>
${SQLRUN([
  'UPDATE produk SET harga = harga + 2000 WHERE kategori = \'Minuman\'',
  'SELECT nama, harga FROM produk WHERE kategori = \'Minuman\'',
])}
<p>Perhatikan <code>harga = harga + 2000</code>: nilai baru dihitung dari nilai lama. Ekspresi semacam ini umum dipakai untuk menaikkan harga atau mengurangi stok.</p>
<h3>DELETE: menghapus baris</h3>
<pre><code>DELETE FROM nama_tabel
WHERE syarat;</code></pre>
${SQLRUN([
  'DELETE FROM produk WHERE stok = 0',
  'SELECT id, nama, stok FROM produk',
])}
<p>Produk Mie Ayam yang stoknya 0 terhapus dan sisanya tetap utuh.</p>
<h3>Bahaya: lupa WHERE</h3>
<p>Perintah <code>UPDATE</code> atau <code>DELETE</code> tanpa <code>WHERE</code> berlaku untuk <b>semua baris</b>. <code>DELETE FROM produk;</code> mengosongkan seluruh tabel. Ini kesalahan yang sangat sering terjadi pada orang yang baru belajar, dan kadang pada orang berpengalaman. Kebiasaan aman:</p>
<ol>
<li>Tulis <code>SELECT</code> dengan <code>WHERE</code> yang sama dulu, dan pastikan baris yang tampil memang yang ingin diubah.</li>
<li>Baru ganti <code>SELECT ...</code> menjadi <code>UPDATE</code> atau <code>DELETE</code>.</li>
<li>Jalankan di dalam transaksi bila memungkinkan agar bisa di-<code>ROLLBACK</code>.</li>
</ol>
<h3>Contoh: akibat lupa WHERE</h3>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE produk (nama TEXT, harga INTEGER)")
db.executemany("INSERT INTO produk VALUES (?, ?)", [("Kopi", 18000), ("Teh", 15000), ("Roti", 20000)])
db.commit()                                               # data awal disimpan

db.execute("UPDATE produk SET harga = 1000")             # lupa WHERE!
print(db.execute("SELECT * FROM produk").fetchall())     # semua harga menjadi 1000

db.rollback()                                             # perubahan belum di-commit, bisa dibatalkan
print(db.execute("SELECT * FROM produk").fetchall())     # kembali semula</code></pre>
<p>Contoh ini menunjukkan nilai transaksi: karena perubahan belum di-commit, <code>rollback</code> menyelamatkan datanya. Pada basis data sungguhan yang auto-commit, kesalahan seperti ini langsung permanen kecuali ada cadangan.</p>
<h3>Studi kasus kecil: koreksi harga</h3>
<p>Seorang kasir salah memasukkan harga Teh Tarik menjadi 150000 (seharusnya 15000). Perbaikannya: <code>UPDATE produk SET harga = 15000 WHERE nama = 'Teh Tarik'</code>. Bila ada dua produk bernama sama, lebih aman memakai <code>id</code> yang unik: <code>WHERE id = 2</code>. Primary key adalah cara paling pasti menunjuk satu baris.</p>`,
    ringkasan: [
      'UPDATE mengubah nilai kolom, DELETE menghapus baris, keduanya dikendalikan oleh WHERE.',
      'Tanpa WHERE, perintah berlaku untuk semua baris dan bisa merusak data.',
      'Uji WHERE dengan SELECT dulu, dan gunakan primary key untuk menunjuk satu baris dengan pasti.',
    ],
    tugas: `<p>Lakukan dua perubahan sekaligus: naikkan <code>harga</code> semua produk berkategori <code>'Camilan'</code> sebesar 3000, lalu hapus produk yang <code>stok</code>-nya 0. Tulis dua perintah dipisah titik koma.</p>`,
    ...SQL_DML(
      "UPDATE produk SET harga = harga + 3000 WHERE kategori = 'Camilan'; DELETE FROM produk WHERE stok = 0;",
      'SELECT id, nama, harga, stok FROM produk',
    ),
  }),

  'k2-m3-b5': MATERI_ART({
    tujuan: 'Kamu bisa mengubah struktur tabel dengan ALTER TABLE dan menghapus tabel dengan DROP TABLE secara hati-hati.',
    isi: `
<h3>Struktur tabel bisa berubah</h3>
<p>Kebutuhan berubah. Toko ingin mencatat diskon produk, atau perpustakaan ingin menambahkan kolom penerbit. Alih-alih membuat ulang tabel dari nol, kita memodifikasinya dengan <code>ALTER TABLE</code>. Perintah ini termasuk DDL.</p>
<h3>Operasi ALTER yang umum</h3>
<ul>
<li><b>Menambah kolom</b>: <code>ALTER TABLE produk ADD COLUMN diskon INTEGER DEFAULT 0;</code></li>
<li><b>Mengganti nama kolom</b>: <code>ALTER TABLE produk RENAME COLUMN stok TO jumlah_stok;</code></li>
<li><b>Mengganti nama tabel</b>: <code>ALTER TABLE produk RENAME TO barang;</code></li>
<li><b>Menghapus kolom</b>: <code>ALTER TABLE produk DROP COLUMN diskon;</code> (didukung SQLite versi 3.35 ke atas).</li>
</ul>
<p>Dialek lain punya sedikit perbedaan, misalnya mengubah tipe kolom memakai <code>ALTER COLUMN</code> atau <code>MODIFY COLUMN</code>. SQLite lebih terbatas dalam hal ini.</p>
<h3>Contoh: menambah kolom diskon</h3>
${SQLRUN([
  'ALTER TABLE produk ADD COLUMN diskon INTEGER DEFAULT 0',
  "UPDATE produk SET diskon = 10 WHERE kategori = 'Makanan'",
  'SELECT nama, harga, diskon FROM produk',
])}
<p>Baris yang sudah ada otomatis mendapat nilai bawaan 0. Setelah itu kita bisa mengisinya dengan <code>UPDATE</code>.</p>
<h3>DROP TABLE: menghapus tabel seutuhnya</h3>
<p><code>DROP TABLE</code> menghapus struktur <b>dan</b> seluruh isinya. Tidak ada tombol undo di basis data biasa. Pakai <code>IF EXISTS</code> agar tidak error bila tabelnya sudah tidak ada: <code>DROP TABLE IF EXISTS produk_lama;</code>.</p>
<p>Bedakan tiga perintah yang sering tertukar:</p>
<ul>
<li><code>DELETE FROM tabel WHERE ...</code>: menghapus beberapa baris. Tabel tetap ada.</li>
<li><code>DELETE FROM tabel</code> tanpa WHERE: mengosongkan semua baris. Tabel tetap ada.</li>
<li><code>DROP TABLE tabel</code>: menghapus tabel beserta isinya.</li>
</ul>
<h3>Contoh: membuat dan membuang tabel cadangan</h3>
${SQLRUN([
  'CREATE TABLE cadangan_produk AS SELECT * FROM produk',
  'SELECT COUNT(*) FROM cadangan_produk',
  'DROP TABLE IF EXISTS cadangan_produk',
  "SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name",
])}
<p><code>CREATE TABLE ... AS SELECT</code> membuat tabel baru dari hasil kueri, praktis untuk salinan cadangan sebelum melakukan perubahan besar. Setelah <code>DROP</code>, daftar tabel tidak lagi memuat <code>cadangan_produk</code>.</p>
<h3>Etika perubahan struktur</h3>
<p>Pada basis data yang dipakai bersama, mengubah atau menghapus kolom bisa merusak aplikasi yang bergantung padanya. Biasakan: buat cadangan, beri tahu tim, lakukan di lingkungan uji dulu, baru di lingkungan produksi.</p>`,
    ringkasan: [
      'ALTER TABLE mengubah struktur: menambah, mengganti nama, atau menghapus kolom.',
      'DROP TABLE menghapus tabel beserta seluruh datanya dan sulit dibatalkan, jadi buat cadangan lebih dulu.',
      'Bedakan DELETE (menghapus baris) dari DROP (menghapus tabel).',
    ],
    tugas: `<p>Tambahkan kolom <code>satuan TEXT DEFAULT 'porsi'</code> ke tabel <code>produk</code>, lalu isi kolom itu dengan <code>'gelas'</code> untuk produk berkategori <code>'Minuman'</code>. Tulis dua perintah dipisah titik koma.</p>`,
    ...SQL_DML(
      "ALTER TABLE produk ADD COLUMN satuan TEXT DEFAULT 'porsi'; UPDATE produk SET satuan = 'gelas' WHERE kategori = 'Minuman';",
      'SELECT id, nama, satuan FROM produk',
    ),
  }),

  'k2-m3-b6': MATERI_ART({
    tujuan: 'Kamu bisa menggabungkan CREATE, INSERT, UPDATE, dan DELETE dalam satu alur kerja nyata untuk mengelola tabel dari awal sampai akhir.',
    isi: `
<h3>Siklus hidup sebuah tabel</h3>
<p>Perintah-perintah yang sudah kamu pelajari tidak berdiri sendiri. Dalam pekerjaan nyata, kamu memakainya berurutan: <b>membuat</b> struktur, <b>mengisi</b> data, <b>memperbaiki</b> data yang salah, <b>menghapus</b> yang tidak diperlukan, lalu <b>membaca</b> hasilnya. Singkatan yang sering dipakai untuk empat operasi dasar pada data adalah <b>CRUD</b>: Create, Read, Update, Delete.</p>
<table>
<tr><th>Operasi</th><th>Perintah SQL</th></tr>
<tr><td>Create</td><td><code>INSERT</code></td></tr>
<tr><td>Read</td><td><code>SELECT</code></td></tr>
<tr><td>Update</td><td><code>UPDATE</code></td></tr>
<tr><td>Delete</td><td><code>DELETE</code></td></tr>
</table>
<p>Hampir semua aplikasi, dari toko online sampai aplikasi catatan, pada dasarnya menjalankan empat operasi ini terhadap basis datanya.</p>
<h3>Studi kasus: jadwal kegiatan komunitas</h3>
<p>Sebuah komunitas ingin mencatat jadwal kegiatan. Kita lalui seluruh siklusnya.</p>
<p><b>Langkah 1: membuat tabel</b> dengan aturan yang sesuai: judul wajib, tanggal wajib, peserta bernilai bawaan 0.</p>
<p><b>Langkah 2: mengisi data</b> tiga kegiatan.</p>
<p><b>Langkah 3: memperbaiki</b> jumlah peserta kegiatan pertama setelah acara selesai.</p>
<p><b>Langkah 4: menghapus</b> kegiatan yang dibatalkan.</p>
<p><b>Langkah 5: membaca</b> hasil akhirnya.</p>
${SQLRUN([
  "CREATE TABLE kegiatan (id INTEGER PRIMARY KEY, judul TEXT NOT NULL, tanggal TEXT NOT NULL, peserta INTEGER DEFAULT 0)",
  "INSERT INTO kegiatan (judul, tanggal) VALUES ('Belajar SQL Bareng', '2024-06-01'), ('Kopi Darat Data', '2024-06-08'), ('Workshop Excel', '2024-06-15')",
  "UPDATE kegiatan SET peserta = 24 WHERE judul = 'Belajar SQL Bareng'",
  "DELETE FROM kegiatan WHERE judul = 'Workshop Excel'",
  'SELECT judul, tanggal, peserta FROM kegiatan ORDER BY tanggal',
])}
<p>Perhatikan bagaimana kolom <code>peserta</code> bernilai 0 untuk kegiatan yang baru dibuat (nilai bawaan) dan 24 untuk yang sudah diperbarui.</p>
<h3>Menjalankan beberapa perintah sekaligus</h3>
<p>Di Python, <code>executescript</code> menjalankan beberapa perintah SQL yang dipisah titik koma dalam satu panggilan. Latihan-latihan di kelas ini memakainya agar kamu bisa menulis beberapa perintah dalam variabel <code>query</code>.</p>
<h3>Membangun kebiasaan baik</h3>
<ul>
<li>Setiap perubahan data sebaiknya bisa ditelusuri alasannya. Tulis komentar bila perubahannya tidak jelas.</li>
<li>Periksa hasil dengan <code>SELECT</code> setelah setiap perubahan penting.</li>
<li>Pakai kunci utama (<code>id</code>) untuk menunjuk baris yang akan diubah atau dihapus.</li>
<li>Bila ragu, salin tabel dulu dengan <code>CREATE TABLE ... AS SELECT</code>.</li>
</ul>`,
    ringkasan: [
      'CRUD (Create, Read, Update, Delete) adalah empat operasi dasar pada data, dipetakan ke INSERT, SELECT, UPDATE, DELETE.',
      'Alur kerja tipikal: buat tabel, isi data, perbaiki, hapus yang tidak perlu, lalu baca hasilnya.',
      'Periksa hasil dengan SELECT setelah perubahan penting dan gunakan primary key untuk menunjuk baris.',
    ],
    tugas: `<p>Buat tabel <code>kegiatan (id INTEGER PRIMARY KEY, judul TEXT NOT NULL, tanggal TEXT NOT NULL, peserta INTEGER DEFAULT 0)</code>, isi dua baris (<code>'Rapat Awal'</code>, <code>'2024-07-01'</code>) dan (<code>'Pelatihan'</code>, <code>'2024-07-05'</code>), lalu ubah <code>peserta</code> kegiatan <code>'Pelatihan'</code> menjadi 30. Tulis tiga perintah dipisah titik koma.</p>`,
    ...SQL_DML(
      "CREATE TABLE kegiatan (id INTEGER PRIMARY KEY, judul TEXT NOT NULL, tanggal TEXT NOT NULL, peserta INTEGER DEFAULT 0); INSERT INTO kegiatan (judul, tanggal) VALUES ('Rapat Awal', '2024-07-01'), ('Pelatihan', '2024-07-05'); UPDATE kegiatan SET peserta = 30 WHERE judul = 'Pelatihan';",
      'SELECT id, judul, tanggal, peserta FROM kegiatan',
    ),
  }),

  'k2-m3-b7': MATERI_UJIAN([
    { q: 'Perintah yang termasuk DDL (Data Definition Language) adalah...',
      options: ['INSERT', 'CREATE TABLE', 'SELECT', 'COMMIT'], answer: 1,
      why: 'DDL mendefinisikan struktur: CREATE, ALTER, DROP. INSERT adalah DML, SELECT adalah DQL, COMMIT adalah TCL.' },
    { q: 'Perintah untuk mengubah isi data yang sudah ada adalah...',
      options: ['CREATE', 'DROP', 'UPDATE', 'ALTER'], answer: 2,
      why: 'UPDATE mengubah nilai pada baris yang sudah ada. ALTER mengubah struktur, DROP menghapus tabel.' },
    { q: 'Constraint yang membuat sebuah kolom wajib terisi adalah...',
      options: ['UNIQUE', 'DEFAULT', 'CHECK', 'NOT NULL'], answer: 3,
      why: 'NOT NULL menolak nilai kosong. UNIQUE melarang nilai kembar, DEFAULT memberi nilai bawaan, CHECK memeriksa syarat.' },
    { q: 'Kolom email didefinisikan UNIQUE. Apa yang terjadi jika kamu memasukkan email yang sudah ada?',
      options: ['Baris lama tertimpa', 'DBMS menolak dengan error integritas', 'Dua baris tersimpan', 'Email diubah otomatis'], answer: 1,
      why: 'UNIQUE melarang dua baris memiliki nilai sama pada kolom itu, sehingga DBMS menolak perintah INSERT-nya.' },
    { q: 'Cara penulisan INSERT yang paling aman terhadap perubahan struktur tabel adalah...',
      options: ['INSERT INTO produk VALUES (...)', 'INSERT INTO produk (nama, harga) VALUES (...)', 'INSERT produk (...)', 'ADD INTO produk (...)'], answer: 1,
      why: 'Menyebut kolom secara eksplisit membuat perintah tetap benar walau ada kolom baru atau urutan kolom berubah.' },
    { q: 'Apa yang terjadi bila menjalankan DELETE FROM produk; tanpa WHERE?',
      options: ['Hanya baris pertama terhapus', 'Error karena WHERE wajib', 'Semua baris di tabel terhapus, tabel tetap ada', 'Tabel beserta strukturnya hilang'], answer: 2,
      why: 'Tanpa WHERE, DELETE berlaku untuk semua baris, sedangkan struktur tabel tetap ada. Yang menghapus struktur adalah DROP TABLE.' },
    { q: 'Untuk menaikkan harga semua produk Minuman sebesar 2000, perintah yang tepat adalah...',
      options: ["UPDATE produk SET harga = harga + 2000 WHERE kategori = 'Minuman'", "INSERT produk harga + 2000 WHERE kategori = 'Minuman'", "ALTER produk harga + 2000", "SELECT harga + 2000 FROM produk"], answer: 0,
      why: 'UPDATE ... SET menghitung nilai baru dari nilai lama, dan WHERE membatasi pada kategori Minuman. SELECT hanya menampilkan, tidak mengubah.' },
    { q: 'Perintah yang menambahkan kolom baru ke tabel yang sudah ada adalah...',
      options: ['CREATE COLUMN', 'ALTER TABLE ... ADD COLUMN', 'UPDATE TABLE ADD', 'INSERT COLUMN'], answer: 1,
      why: 'ALTER TABLE ... ADD COLUMN adalah cara standar menambah kolom tanpa membuat ulang tabel.' },
    { q: 'Perbedaan DELETE dan DROP TABLE yang benar adalah...',
      options: ['Keduanya sama', 'DELETE menghapus baris, DROP TABLE menghapus tabel beserta isinya', 'DROP TABLE hanya menghapus baris', 'DELETE menghapus struktur tabel'], answer: 1,
      why: 'DELETE bekerja pada baris (tabel tetap ada), sedangkan DROP TABLE menghapus tabel seluruhnya.' },
    { q: 'CRUD adalah singkatan dari empat operasi dasar data. Pasangan yang benar adalah...',
      options: ['Create-INSERT, Read-SELECT, Update-UPDATE, Delete-DELETE', 'Create-SELECT, Read-INSERT, Update-DELETE, Delete-UPDATE', 'Create-UPDATE, Read-DELETE, Update-SELECT, Delete-INSERT', 'Create-DELETE, Read-UPDATE, Update-INSERT, Delete-SELECT'], answer: 0,
      why: 'Create dilakukan dengan INSERT, Read dengan SELECT, Update dengan UPDATE, dan Delete dengan DELETE.' },
  ], 'Pengenalan Structured Query Language'),
});
