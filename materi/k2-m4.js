// Kelas 2 Belajar Dasar SQL, Modul 4: Basic Query.
// Urutan: INSERT -> SELECT -> WHERE -> AND/OR/IN/BETWEEN -> LIKE -> NULL -> ORDER BY -> LIMIT/OFFSET -> DISTINCT -> UPDATE -> DELETE -> agregasi -> GROUP BY/HAVING -> latihan terpadu -> ujian.
Object.assign(window.MATERI, {
  'k2-m4-b1': A({
    judul: 'INSERT: Menambah Data ke Tabel',
    tujuan: 'Kamu bisa menambah satu atau banyak baris dengan INSERT INTO, termasuk menyebut kolom secara eksplisit.',
    isi: `<h3>Bentuk INSERT</h3>
<pre><code>INSERT INTO produk (nama, kategori, harga, stok)
VALUES ('Es Teh', 'Minuman', 8000, 60);

-- banyak baris sekaligus
INSERT INTO produk (nama, kategori, harga, stok) VALUES
  ('Cokelat Panas', 'Minuman', 17000, 20),
  ('Donat', 'Camilan', 7000, 40);</code></pre>
<ul><li>Selalu sebut daftar kolom. Kode tetap benar walau urutan kolom tabel berubah.</li>
<li>Kolom yang tidak disebut diisi DEFAULT atau NULL. Kolom <code>id INTEGER PRIMARY KEY</code> terisi otomatis.</li>
<li>Teks dan tanggal memakai kutip tunggal; angka tanpa kutip.</li>
<li><code>INSERT INTO t (...) SELECT ...</code> menyalin hasil kueri ke tabel lain.</li></ul>
${SQLRUN(["INSERT INTO produk (nama, kategori, harga, stok) VALUES ('Cokelat Panas', 'Minuman', 17000, 20), ('Donat', 'Camilan', 7000, 40)", "SELECT id, nama, harga FROM produk WHERE id > 8"])}`,
    ringkasan: ['INSERT INTO tabel (kolom) VALUES (nilai) menambah baris.', 'Sebut kolom secara eksplisit; kolom lain terisi DEFAULT atau NULL.', 'Banyak baris bisa dimasukkan sekaligus, atau disalin dari hasil SELECT.'],
    tugas: '<p>Tambahkan pelanggan baru <code>Fajar Nugroho</code> dari kota <code>Medan</code> dengan email <code>fajar@mail.com</code>.</p>',
    ...SQL_DML("INSERT INTO pelanggan (nama, kota, email) VALUES ('Fajar Nugroho', 'Medan', 'fajar@mail.com')", 'SELECT nama, kota, email FROM pelanggan'),
  }),

  'k2-m4-b2': A({
    judul: 'SELECT: Memilih Kolom, Kolom Hitungan, dan Alias',
    tujuan: 'Kamu bisa memilih kolom tertentu, menghitung kolom baru, dan memberi nama dengan AS.',
    isi: `<h3>Memilih kolom</h3>
<p><code>SELECT kolom1, kolom2 FROM tabel</code>. Tanda <code>*</code> berarti semua kolom; berguna untuk melihat-lihat, tetapi di laporan sebutkan kolomnya.</p>
<h3>Kolom hitungan dan alias</h3>
<p>Operator <code>+ - * / %</code> bisa dipakai langsung. Beri nama hasilnya dengan <code>AS</code>. Di SQLite, pembagian dua bilangan bulat menghasilkan bilangan bulat; tulis <code>2.0</code> atau kalikan <code>1.0</code> untuk hasil desimal.</p>
${SQLRUN(['SELECT nama, harga, stok, harga * stok AS nilai_stok FROM produk', 'SELECT nama, harga, harga * 0.9 AS harga_diskon_10 FROM produk LIMIT 3', 'SELECT 7 / 2 AS bulat, 7 / 2.0 AS desimal'])}`,
    ringkasan: ['SELECT menyebut kolom yang ingin diambil.', 'Kolom hitungan dibuat dengan operator dan diberi nama dengan AS.', 'Pembagian bulat di SQLite menghasilkan bilangan bulat; pakai 2.0 untuk desimal.'],
    tugas: '<p>Tampilkan <code>nama</code> dan harga setelah naik 10 persen sebagai <code>harga_baru</code> (<code>harga * 1.1</code>) untuk semua produk.</p>',
    ...SQL_LAB('SELECT nama, harga * 1.1 AS harga_baru FROM produk'),
  }),

  'k2-m4-b3': A({
    judul: 'WHERE: Menyaring Baris dengan Operator Perbandingan',
    tujuan: 'Kamu bisa menyaring baris dengan WHERE dan operator =, <>, <, >, <=, >=.',
    isi: `<h3>WHERE</h3>
<p><code>WHERE</code> hanya meloloskan baris yang kondisinya benar. Posisi klausa: setelah FROM.</p>
<table><thead><tr><th>Operator</th><th>Arti</th></tr></thead><tbody>
<tr><td><code>=</code></td><td>sama dengan (satu tanda, bukan dua seperti Python)</td></tr>
<tr><td><code>&lt;&gt;</code> atau <code>!=</code></td><td>tidak sama dengan</td></tr>
<tr><td><code>&lt; &gt; &lt;= &gt;=</code></td><td>lebih kecil, lebih besar, dan seterusnya</td></tr></tbody></table>
<p>Teks dibandingkan dengan kutip tunggal. Di SQLite perbandingan teks peka huruf besar-kecil untuk <code>=</code>. Tanggal berformat <code>YYYY-MM-DD</code> bisa dibandingkan seperti teks.</p>
${SQLRUN(["SELECT nama, harga FROM produk WHERE harga >= 20000", "SELECT nama, stok FROM produk WHERE kategori <> 'Minuman'", "SELECT id, tanggal FROM pesanan WHERE tanggal > '2024-05-04'"])}`,
    ringkasan: ['WHERE meloloskan baris yang kondisinya benar.', 'Operator perbandingan: =, <>, <, >, <=, >=.', 'Teks dan tanggal ditulis dalam kutip tunggal.'],
    tugas: '<p>Tampilkan <code>nama</code> dan <code>stok</code> produk yang stoknya kurang dari 20.</p>',
    ...SQL_LAB('SELECT nama, stok FROM produk WHERE stok < 20'),
  }),

  'k2-m4-b4': A({
    judul: 'Menggabungkan Kondisi: AND, OR, NOT, IN, dan BETWEEN',
    tujuan: 'Kamu bisa menulis kondisi majemuk dengan benar, termasuk memakai kurung, IN, dan BETWEEN.',
    isi: `<h3>Operator logika</h3>
<ul><li><code>AND</code>: kedua kondisi harus benar.</li><li><code>OR</code>: salah satu cukup.</li><li><code>NOT</code>: membalik kondisi.</li></ul>
<p><code>AND</code> dikerjakan lebih dulu daripada <code>OR</code>. Gunakan kurung agar maksudnya jelas: <code>WHERE kategori = 'Minuman' AND (harga &lt; 15000 OR stok &gt; 40)</code>.</p>
<h3>IN dan BETWEEN</h3>
<ul><li><code>kota IN ('Bandung', 'Jakarta')</code> sama dengan <code>kota = 'Bandung' OR kota = 'Jakarta'</code>.</li>
<li><code>harga BETWEEN 15000 AND 20000</code> berarti <code>harga &gt;= 15000 AND harga &lt;= 20000</code> (batas ikut).</li>
<li><code>NOT IN</code> dan <code>NOT BETWEEN</code> membalik keduanya.</li></ul>
${SQLRUN(["SELECT nama, kategori, harga FROM produk WHERE kategori = 'Minuman' AND harga < 16000", "SELECT nama, kota FROM pelanggan WHERE kota IN ('Bandung', 'Surabaya')", 'SELECT nama, harga FROM produk WHERE harga BETWEEN 15000 AND 20000'])}`,
    ringkasan: ['AND butuh semua kondisi benar, OR cukup salah satu, NOT membalik.', 'AND dikerjakan sebelum OR; pakai kurung agar jelas.', 'IN untuk daftar nilai, BETWEEN untuk rentang dengan batas ikut.'],
    tugas: '<p>Tampilkan <code>nama</code> dan <code>harga</code> produk berkategori Makanan atau Camilan (gunakan <code>IN</code>) yang harganya <code>BETWEEN 10000 AND 20000</code>.</p>',
    ...SQL_LAB("SELECT nama, harga FROM produk WHERE kategori IN ('Makanan', 'Camilan') AND harga BETWEEN 10000 AND 20000"),
  }),

  'k2-m4-b5': A({
    judul: 'LIKE: Mencari Data Berdasarkan Pola Teks',
    tujuan: 'Kamu bisa mencari teks dengan LIKE dan wildcard % serta _.',
    isi: `<h3>Wildcard</h3>
<table><thead><tr><th>Pola</th><th>Arti</th><th>Cocok dengan</th></tr></thead><tbody>
<tr><td><code>'Kopi%'</code></td><td>diawali Kopi</td><td>Kopi Susu, Kopi Hitam</td></tr>
<tr><td><code>'%Goreng'</code></td><td>diakhiri Goreng</td><td>Nasi Goreng, Pisang Goreng</td></tr>
<tr><td><code>'%ayam%'</code></td><td>mengandung ayam</td><td>Mie Ayam</td></tr>
<tr><td><code>'_i%'</code></td><td>huruf kedua i</td><td>Mie Ayam, Citra Dewi</td></tr></tbody></table>
<p><code>%</code> mewakili nol atau lebih karakter, <code>_</code> tepat satu karakter. Di SQLite, LIKE tidak peka huruf besar-kecil untuk huruf ASCII; di PostgreSQL gunakan <code>ILIKE</code> untuk itu. LIKE dengan pola diawali <code>%</code> tidak bisa memakai indeks biasa sehingga lambat pada tabel besar.</p>
${SQLRUN(["SELECT nama FROM produk WHERE nama LIKE '%Goreng'", "SELECT nama, email FROM pelanggan WHERE email LIKE '%@mail.com'", "SELECT nama FROM produk WHERE nama NOT LIKE '%e%'"])}`,
    ringkasan: ['LIKE mencocokkan pola teks dengan % (banyak karakter) dan _ (satu karakter).', 'LIKE di SQLite tidak peka huruf besar-kecil untuk huruf ASCII.', 'Pola diawali % lambat pada tabel besar.'],
    tugas: '<p>Tampilkan <code>nama</code> pelanggan yang namanya mengandung huruf <code>a</code> diikuti <code>i</code> di bagian mana pun, dengan pola <code>\'%a%i%\'</code>.</p>',
    ...SQL_LAB("SELECT nama FROM pelanggan WHERE nama LIKE '%a%i%'"),
  }),

  'k2-m4-b6': A({
    judul: 'Menangani NULL: IS NULL, IS NOT NULL, dan COALESCE',
    tujuan: 'Kamu memahami arti NULL, cara menyaringnya, dan cara menggantinya dengan nilai bawaan.',
    isi: `<h3>NULL berarti tidak diketahui</h3>
<p>NULL bukan nol dan bukan teks kosong; NULL berarti nilainya tidak ada atau tidak diketahui. Akibatnya, <code>email = NULL</code> tidak pernah benar. Gunakan <code>IS NULL</code> dan <code>IS NOT NULL</code>.</p>
<ul><li>Operasi dengan NULL menghasilkan NULL: <code>harga + NULL</code> adalah NULL.</li>
<li>Fungsi agregat seperti <code>COUNT(kolom)</code> dan <code>AVG</code> mengabaikan NULL; <code>COUNT(*)</code> menghitung semua baris.</li>
<li><code>COALESCE(a, b, ...)</code> mengembalikan nilai pertama yang tidak NULL, berguna untuk nilai pengganti.</li></ul>
${SQLRUN(['SELECT nama FROM pelanggan WHERE email IS NULL', "SELECT nama, COALESCE(email, '(belum ada)') AS email FROM pelanggan", 'SELECT COUNT(*) AS semua, COUNT(email) AS punya_email FROM pelanggan'])}`,
    ringkasan: ['NULL berarti tidak diketahui; bandingkan dengan IS NULL, bukan = NULL.', 'Agregat kolom mengabaikan NULL, COUNT(*) tidak.', 'COALESCE memberi nilai pengganti untuk NULL.'],
    tugas: '<p>Tampilkan <code>nama</code> dan <code>kota</code> pelanggan yang sudah punya email.</p>',
    ...SQL_LAB('SELECT nama, kota FROM pelanggan WHERE email IS NOT NULL'),
  }),

  'k2-m4-b7': A({
    judul: 'ORDER BY: Mengurutkan Hasil',
    tujuan: 'Kamu bisa mengurutkan hasil naik atau turun, dengan beberapa kolom sekaligus.',
    isi: `<h3>Urutan</h3>
<p>Tanpa ORDER BY, urutan hasil tidak dijamin. <code>ORDER BY kolom ASC</code> (naik, bawaan) atau <code>DESC</code> (turun). Beberapa kolom diurutkan bertingkat: kolom kedua dipakai bila kolom pertama sama.</p>
<ul><li>Bisa mengurutkan dengan alias atau ekspresi: <code>ORDER BY harga * stok DESC</code>.</li>
<li>Di SQLite, NULL muncul paling awal pada ASC.</li>
<li>Posisi: setelah WHERE (dan GROUP BY/HAVING), sebelum LIMIT.</li></ul>
${SQLRUN(['SELECT nama, harga FROM produk ORDER BY harga DESC', 'SELECT nama, kategori, harga FROM produk ORDER BY kategori ASC, harga DESC'])}`,
    ringkasan: ['ORDER BY ASC mengurutkan naik, DESC turun.', 'Beberapa kolom mengurutkan bertingkat.', 'Tanpa ORDER BY, urutan hasil tidak dijamin.'],
    tugas: '<p>Tampilkan <code>nama</code>, <code>kategori</code>, dan <code>stok</code> produk diurutkan berdasarkan kategori (A ke Z), lalu stok terbanyak lebih dulu.</p>',
    ...SQL_LAB('SELECT nama, kategori, stok FROM produk ORDER BY kategori ASC, stok DESC', { urut: true }),
  }),

  'k2-m4-b8': A({
    judul: 'LIMIT dan OFFSET: Mengambil Sebagian Hasil',
    tujuan: 'Kamu bisa mengambil N baris teratas dan membagi hasil per halaman dengan OFFSET.',
    isi: `<h3>LIMIT</h3>
<p><code>LIMIT n</code> membatasi jumlah baris. Bersama ORDER BY, LIMIT menjawab pertanyaan "N teratas": tiga produk termahal, lima pelanggan terbaru.</p>
<h3>OFFSET dan paginasi</h3>
<p><code>LIMIT 3 OFFSET 3</code> melewati 3 baris pertama lalu mengambil 3 berikutnya. Untuk halaman ke-h dengan ukuran u: <code>LIMIT u OFFSET (h - 1) * u</code>. Dialek lain: SQL Server memakai <code>TOP n</code> atau <code>OFFSET ... FETCH NEXT ...</code>.</p>
${SQLRUN(['SELECT nama, harga FROM produk ORDER BY harga DESC LIMIT 3', 'SELECT nama, harga FROM produk ORDER BY harga DESC LIMIT 3 OFFSET 3'])}`,
    ringkasan: ['LIMIT membatasi jumlah baris hasil.', 'ORDER BY + LIMIT menjawab pertanyaan N teratas.', 'OFFSET melewati baris untuk paginasi: OFFSET (halaman - 1) * ukuran.'],
    tugas: '<p>Tampilkan halaman ke-2 (ukuran 2 baris) dari daftar <code>nama</code> dan <code>stok</code> produk yang diurutkan dari stok terbanyak.</p>',
    ...SQL_LAB('SELECT nama, stok FROM produk ORDER BY stok DESC LIMIT 2 OFFSET 2', { urut: true }),
  }),

  'k2-m4-b9': A({
    judul: 'DISTINCT: Menampilkan Nilai Unik',
    tujuan: 'Kamu bisa menghilangkan baris kembar pada hasil dan menghitung nilai unik.',
    isi: `<h3>DISTINCT</h3>
<p><code>SELECT DISTINCT kota FROM pelanggan</code> menampilkan setiap kota sekali. Bila beberapa kolom disebut, yang dihitung unik adalah <b>kombinasi</b> kolom tersebut.</p>
<p><code>COUNT(DISTINCT kolom)</code> menghitung banyaknya nilai unik, misalnya berapa pelanggan berbeda yang memesan. DISTINCT tidak mengubah data di tabel, hanya hasil kueri.</p>
${SQLRUN(['SELECT DISTINCT kota FROM pelanggan', 'SELECT DISTINCT pelanggan_id, tanggal FROM pesanan ORDER BY pelanggan_id', 'SELECT COUNT(DISTINCT pelanggan_id) AS pelanggan_aktif FROM pesanan'])}`,
    ringkasan: ['DISTINCT menghapus baris kembar dari hasil.', 'Pada beberapa kolom, keunikan dihitung per kombinasi.', 'COUNT(DISTINCT kolom) menghitung banyaknya nilai unik.'],
    tugas: '<p>Tampilkan daftar <code>produk_id</code> unik yang pernah dipesan.</p>',
    ...SQL_LAB('SELECT DISTINCT produk_id FROM pesanan'),
  }),

  'k2-m4-b10': A({
    judul: 'UPDATE: Mengubah Data yang Sudah Ada',
    tujuan: 'Kamu bisa mengubah nilai kolom dengan UPDATE ... SET ... WHERE secara aman.',
    isi: `<h3>Bentuk UPDATE</h3>
<pre><code>UPDATE produk
SET harga = harga + 2000, stok = 100
WHERE nama = 'Kopi Susu';</code></pre>
<ul><li>Beberapa kolom dipisah koma di SET.</li><li>Nilai baru boleh dihitung dari nilai lama (<code>harga * 1.1</code>).</li>
<li><b>Tanpa WHERE, semua baris berubah.</b> Jalankan dulu <code>SELECT ... WHERE</code> yang sama untuk memeriksa baris yang terkena.</li>
<li>Di sistem nyata, bungkus perubahan besar dalam transaksi agar bisa di-ROLLBACK.</li></ul>
${SQLRUN(["SELECT nama, harga FROM produk WHERE kategori = 'Camilan'", "UPDATE produk SET harga = harga + 1000 WHERE kategori = 'Camilan'", "SELECT nama, harga FROM produk WHERE kategori = 'Camilan'"])}`,
    ringkasan: ['UPDATE tabel SET kolom = nilai WHERE kondisi mengubah data.', 'Nilai baru bisa dihitung dari nilai lama.', 'Selalu periksa WHERE dengan SELECT sebelum UPDATE.'],
    tugas: '<p>Produk yang stoknya 0 harus diisi ulang: ubah <code>stok</code> menjadi 30 untuk semua produk dengan <code>stok = 0</code>.</p>',
    ...SQL_DML('UPDATE produk SET stok = 30 WHERE stok = 0', 'SELECT nama, stok FROM produk'),
  }),

  'k2-m4-b11': A({
    judul: 'DELETE: Menghapus Baris',
    tujuan: 'Kamu bisa menghapus baris tertentu dengan DELETE ... WHERE dan memahami risikonya.',
    isi: `<h3>Bentuk DELETE</h3>
<pre><code>DELETE FROM pesanan WHERE tanggal &lt; '2024-05-02';</code></pre>
<ul><li>Tanpa WHERE, seluruh baris terhapus (struktur tabel tetap).</li>
<li>Baris yang dirujuk foreign key mungkin ditolak dihapus (RESTRICT) atau ikut menghapus anaknya (CASCADE).</li>
<li>Banyak sistem memilih <b>soft delete</b>: menandai kolom <code>dihapus = 1</code> alih-alih benar-benar menghapus, agar riwayat tetap ada.</li></ul>
${SQLRUN(['SELECT COUNT(*) FROM pesanan', "DELETE FROM pesanan WHERE tanggal < '2024-05-02'", 'SELECT COUNT(*) FROM pesanan'])}`,
    ringkasan: ['DELETE FROM tabel WHERE kondisi menghapus baris tertentu.', 'Tanpa WHERE semua baris terhapus.', 'Pertimbangkan soft delete agar riwayat tidak hilang.'],
    tugas: '<p>Hapus semua pesanan dengan <code>jumlah = 1</code>.</p>',
    ...SQL_DML('DELETE FROM pesanan WHERE jumlah = 1', 'SELECT id FROM pesanan'),
  }),

  'k2-m4-b12': A({
    judul: 'Fungsi Agregat: COUNT, SUM, AVG, MIN, dan MAX',
    tujuan: 'Kamu bisa meringkas banyak baris menjadi satu angka dengan fungsi agregat.',
    isi: `<h3>Lima fungsi agregat</h3>
<table><thead><tr><th>Fungsi</th><th>Hasil</th></tr></thead><tbody>
<tr><td><code>COUNT(*)</code></td><td>banyak baris</td></tr><tr><td><code>SUM(kolom)</code></td><td>jumlah</td></tr>
<tr><td><code>AVG(kolom)</code></td><td>rata-rata</td></tr><tr><td><code>MIN</code> / <code>MAX</code></td><td>terkecil / terbesar</td></tr></tbody></table>
<p>Agregat bisa dipakai dengan WHERE (disaring dulu, lalu diringkas) dan dengan ekspresi, misalnya <code>SUM(harga * stok)</code>. <code>ROUND(AVG(harga), 0)</code> membulatkan hasil.</p>
${SQLRUN(['SELECT COUNT(*) AS jumlah, SUM(stok) AS total_stok, ROUND(AVG(harga), 0) AS rata_harga, MIN(harga) AS termurah, MAX(harga) AS termahal FROM produk', "SELECT SUM(jumlah) AS cangkir FROM pesanan WHERE produk_id = 1"])}`,
    ringkasan: ['COUNT, SUM, AVG, MIN, MAX meringkas banyak baris.', 'WHERE menyaring baris sebelum diringkas.', 'Agregat bisa diterapkan pada ekspresi seperti harga * stok.'],
    tugas: '<p>Hitung total nilai stok seluruh produk: <code>SUM(harga * stok)</code>.</p>',
    ...SQL_LAB('SELECT SUM(harga * stok) FROM produk'),
  }),

  'k2-m4-b13': A({
    judul: 'GROUP BY dan HAVING: Ringkasan per Kelompok',
    tujuan: 'Kamu bisa membuat ringkasan per kelompok dan menyaring kelompok dengan HAVING.',
    isi: `<h3>GROUP BY</h3>
<p><code>GROUP BY kategori</code> membagi baris menjadi kelompok per kategori, lalu agregat dihitung per kelompok. Kolom di SELECT harus berupa kolom pengelompokan atau agregat.</p>
<h3>WHERE atau HAVING</h3>
<ul><li><code>WHERE</code> menyaring <b>baris</b> sebelum dikelompokkan.</li><li><code>HAVING</code> menyaring <b>kelompok</b> setelah agregat dihitung.</li></ul>
<p>Urutan penulisan lengkap: <code>SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT ...</code></p>
${SQLRUN(['SELECT kategori, COUNT(*) AS menu, ROUND(AVG(harga), 0) AS rata_harga FROM produk GROUP BY kategori', 'SELECT pelanggan_id, SUM(jumlah) AS total_item FROM pesanan GROUP BY pelanggan_id HAVING SUM(jumlah) >= 4 ORDER BY total_item DESC'])}`,
    ringkasan: ['GROUP BY menghitung agregat per kelompok.', 'WHERE menyaring baris, HAVING menyaring kelompok.', 'Urutan: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.'],
    tugas: '<p>Tampilkan <code>kota</code> dan jumlah pelanggan per kota, hanya untuk kota yang pelanggannya minimal 2.</p>',
    ...SQL_LAB('SELECT kota, COUNT(*) FROM pelanggan GROUP BY kota HAVING COUNT(*) >= 2'),
  }),

  'k2-m4-b14': A({
    judul: 'Latihan Terpadu: Laporan Penjualan Kedai',
    tujuan: 'Kamu bisa menggabungkan JOIN, WHERE, GROUP BY, ORDER BY, dan LIMIT untuk menjawab pertanyaan bisnis.',
    isi: `<h3>Menggabungkan tabel dengan JOIN</h3>
<p>Jawaban bisnis sering butuh data dari beberapa tabel. <code>JOIN ... ON</code> menggabungkan baris yang kuncinya cocok:</p>
<pre><code>SELECT c.nama, d.nama AS produk, p.jumlah
FROM pesanan p
JOIN pelanggan c ON c.id = p.pelanggan_id
JOIN produk d    ON d.id = p.produk_id;</code></pre>
<p>Huruf <code>p</code>, <code>c</code>, <code>d</code> adalah alias tabel agar kueri ringkas.</p>
<h3>Tiga pertanyaan manajer</h3>
<ol><li>Berapa omzet tiap kategori?</li><li>Siapa tiga pelanggan dengan belanja terbesar?</li><li>Kota mana yang omzetnya tertinggi?</li></ol>
${SQLRUN(['SELECT d.kategori, SUM(p.jumlah * d.harga) AS omzet FROM pesanan p JOIN produk d ON d.id = p.produk_id GROUP BY d.kategori ORDER BY omzet DESC', 'SELECT c.nama, SUM(p.jumlah * d.harga) AS belanja FROM pesanan p JOIN pelanggan c ON c.id = p.pelanggan_id JOIN produk d ON d.id = p.produk_id GROUP BY c.nama ORDER BY belanja DESC LIMIT 3'])}`,
    ringkasan: ['JOIN ... ON menggabungkan tabel berdasarkan kunci yang cocok.', 'Pertanyaan bisnis dijawab dengan menggabungkan JOIN, GROUP BY, ORDER BY, LIMIT.', 'Alias tabel membuat kueri panjang tetap terbaca.'],
    tugas: '<p>Tampilkan <code>kota</code> pelanggan dan omzetnya (<code>SUM(p.jumlah * d.harga) AS omzet</code>), diurutkan dari omzet terbesar.</p>',
    ...SQL_LAB('SELECT c.kota, SUM(p.jumlah * d.harga) AS omzet FROM pesanan p JOIN pelanggan c ON c.id = p.pelanggan_id JOIN produk d ON d.id = p.produk_id GROUP BY c.kota ORDER BY omzet DESC', { urut: true }),
  }),

  'k2-m4-b15': UJI('Basic Query', [
    ['Perintah untuk menambah baris baru adalah...', ['UPDATE', 'INSERT INTO', 'ALTER TABLE', 'SELECT'], 1, 'INSERT INTO menambah baris; UPDATE mengubah baris yang ada.'],
    ['Kondisi yang benar untuk mencari email kosong adalah...', ['email = NULL', "email = ''", 'email IS NULL', 'email == NULL'], 2, 'NULL tidak bisa dibandingkan dengan =, gunakan IS NULL.'],
    ["Pola LIKE yang cocok dengan semua nama berakhiran 'Goreng' adalah...", ["'Goreng%'", "'%Goreng'", "'_Goreng'", "'Goreng'"], 1, '% di depan berarti ada karakter apa pun sebelum kata Goreng.'],
    ['harga BETWEEN 10000 AND 20000 sama dengan...', ['harga > 10000 AND harga < 20000', 'harga >= 10000 AND harga <= 20000', 'harga = 10000 OR harga = 20000', 'harga IN (10000, 20000)'], 1, 'BETWEEN menyertakan kedua batas.'],
    ['Untuk mengambil halaman ke-3 berukuran 10 baris, dipakai...', ['LIMIT 10 OFFSET 30', 'LIMIT 10 OFFSET 20', 'LIMIT 30 OFFSET 10', 'LIMIT 3 OFFSET 10'], 1, 'OFFSET = (3 - 1) * 10 = 20.'],
    ['Risiko UPDATE produk SET harga = 0 tanpa WHERE adalah...', ['Tidak ada yang berubah', 'Harga semua produk menjadi 0', 'Tabel terhapus', 'Hanya baris pertama berubah'], 1, 'Tanpa WHERE, perubahan berlaku untuk semua baris.'],
    ['Untuk menyaring kelompok berdasarkan hasil agregat dipakai...', ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'], 1, 'HAVING bekerja setelah GROUP BY dan agregat dihitung.'],
    ['COUNT(email) pada tabel dengan 5 baris dan 2 email NULL menghasilkan...', ['5', '3', '2', 'NULL'], 1, 'COUNT(kolom) mengabaikan NULL.'],
    ['SELECT DISTINCT kota FROM pelanggan akan...', ['Menghapus kota kembar dari tabel', 'Menampilkan setiap kota sekali', 'Mengurutkan kota', 'Menghitung kota'], 1, 'DISTINCT hanya memengaruhi hasil kueri, bukan isi tabel.'],
    ['Urutan klausa yang benar adalah...', ['SELECT, WHERE, FROM, ORDER BY', 'SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT', 'FROM, SELECT, LIMIT, WHERE', 'SELECT, FROM, ORDER BY, WHERE'], 1, 'Urutan ini wajib diikuti agar kueri sah.'],
  ]),
});
