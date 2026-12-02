// Kelas 2 (SQL), Modul 0: Persiapan Belajar (8 artikel singkat).
Object.assign(window.MATERI, {
  'k2-m0-b1': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan apa itu SQL dan mengapa hampir semua pekerjaan data membutuhkannya.',
    isi: `
<h3>Bahasa untuk bertanya ke data</h3>
<p><b>SQL</b> (Structured Query Language, dibaca "es-kyu-el" atau "sekuel") adalah bahasa untuk berbicara dengan basis data. Dengan beberapa baris SQL kamu bisa bertanya: "Produk apa yang stoknya habis?", "Siapa pelanggan yang paling sering memesan?", atau "Berapa omzet bulan ini?" Basis data lalu menjawab dalam bentuk tabel.</p>
<p>SQL dipakai di bank, toko online, rumah sakit, aplikasi transportasi, dan hampir di semua perusahaan yang menyimpan data. Kemampuan SQL termasuk yang paling sering diminta pada lowongan data analyst, dan kamu akan memakainya seumur karier di bidang data.</p>
<h3>Kueri pertamamu</h3>
<p>Satu perintah SQL disebut <b>kueri (query)</b>. Kueri paling sederhana meminta kolom tertentu dari sebuah tabel. Tekan tombol <b>Jalankan contoh</b> untuk melihat hasilnya. Kueri berada di bagian atas kode, sedangkan bagian bawah menyiapkan data latihan "Kedai" dan tidak perlu diubah.</p>
${SQLRUN(['SELECT nama, harga FROM produk'])}
<p>Dibaca: "ambil kolom <code>nama</code> dan <code>harga</code> dari tabel <code>produk</code>". Bahasa SQL sengaja dibuat mirip kalimat Inggris sehingga mudah dibaca.</p>`,
    ringkasan: [
      'SQL adalah bahasa untuk bertanya dan mengelola data di basis data.',
      'Satu perintah SQL disebut kueri, dan hasilnya berupa tabel.',
      'SQL adalah keterampilan inti di hampir semua pekerjaan data.',
    ],
    tugas: `<p>Ketik kueri ini ke variabel <code>query</code>: <code>SELECT nama FROM pelanggan</code>. Setelah itu tekan <b>Periksa Jawaban</b>.</p>`,
    ...SQL_LAB('SELECT nama FROM pelanggan'),
  }),

  'k2-m0-b2': MATERI_ART({
    tujuan: 'Kamu tahu cara memakai editor di kelas ini untuk menjalankan kueri SQL dan membaca hasilnya.',
    isi: `
<h3>Cara kerja latihan SQL di sini</h3>
<p>Di kelas ini SQL dijalankan lewat Python menggunakan modul bawaan <code>sqlite3</code>. Kamu tidak perlu memasang apa pun. Setiap latihan berpola sama:</p>
<ol>
<li>Variabel <code>query</code> di bagian atas berisi kueri SQL, ditulis di dalam tanda kutip.</li>
<li>Bagian bawah (data latihan Kedai) membuat basis data kecil di memori dan menjalankan kuerimu.</li>
<li>Hasilnya dicetak ke panel Output dalam bentuk daftar baris.</li>
</ol>
<p>Tiap baris hasil ditulis sebagai <b>tuple</b>, misalnya <code>('Kopi Susu', 18000)</code>. Bagian di dalam kurung adalah isi kolom, berurutan sesuai kolom yang kamu minta.</p>
<h3>Contoh: menyaring baris</h3>
${SQLRUN(["SELECT nama, stok FROM produk WHERE kategori = 'Minuman'"])}
<p>Perhatikan bahwa nilai teks dalam SQL memakai tanda kutip <b>tunggal</b> (<code>'Minuman'</code>), sementara Python membungkus seluruh kueri dengan kutip ganda. Dua jenis kutip itu bekerja berdampingan tanpa bentrok.</p>
<h3>Tombol yang perlu kamu tahu</h3>
<ul>
<li><b>Jalankan</b>: menjalankan kode dan menampilkan hasil. Aman dicoba berkali-kali.</li>
<li><b>Periksa Jawaban</b>: membandingkan hasil kuerimu dengan hasil yang benar.</li>
<li><b>Solusi</b>: menampilkan contoh jawaban. Coba dulu sendiri.</li>
<li><b>Reset</b>: kembali ke kode awal.</li>
</ul>`,
    ringkasan: [
      'Kueri ditulis di variabel query, sedangkan data latihan di bawahnya cukup dibiarkan.',
      'Hasil kueri tampil sebagai daftar tuple, satu tuple per baris.',
      'Teks dalam SQL memakai kutip tunggal, misalnya \'Minuman\'.',
    ],
    tugas: `<p>Tulis kueri yang mengambil <code>nama</code> dan <code>harga</code> produk berkategori <code>'Makanan'</code>: <code>SELECT nama, harga FROM produk WHERE kategori = 'Makanan'</code>.</p>`,
    ...SQL_LAB("SELECT nama, harga FROM produk WHERE kategori = 'Makanan'"),
  }),

  'k2-m0-b3': MATERI_ART({
    tujuan: 'Kamu mengenal tiga tabel dataset Kedai yang dipakai di seluruh kelas ini beserta hubungannya.',
    isi: `
<h3>Dataset latihan: Kedai</h3>
<p>Sepanjang kelas ini kita memakai data sebuah kedai kecil. Datanya sengaja kecil agar kamu bisa memeriksa hasil dengan mata sendiri, tetapi strukturnya mirip basis data sungguhan.</p>
<ul>
<li><b>produk</b>: <code>id</code>, <code>nama</code>, <code>kategori</code> (Minuman, Makanan, Camilan), <code>harga</code>, <code>stok</code>. Ada 8 baris.</li>
<li><b>pelanggan</b>: <code>id</code>, <code>nama</code>, <code>kota</code>, <code>email</code>. Ada 5 baris, dan sebagian email sengaja kosong (NULL).</li>
<li><b>pesanan</b>: <code>id</code>, <code>pelanggan_id</code>, <code>produk_id</code>, <code>jumlah</code>, <code>tanggal</code>. Ada 10 baris.</li>
</ul>
<p>Tabel <code>pesanan</code> tidak menyimpan nama pelanggan atau nama produk, hanya nomor id-nya. Nomor itu menunjuk ke baris di tabel <code>pelanggan</code> dan <code>produk</code>. Begitulah tabel-tabel saling berhubungan, dan kamu akan mempelajarinya di modul berikutnya.</p>
<h3>Intip isi tabel</h3>
${SQLRUN(['SELECT * FROM produk', 'SELECT * FROM pelanggan', 'SELECT * FROM pesanan'])}
<p>Tanda bintang <code>*</code> berarti "semua kolom". Berguna untuk mengintip isi tabel, tetapi pada pekerjaan sungguhan sebaiknya sebut kolom yang dibutuhkan saja.</p>`,
    ringkasan: [
      'Dataset Kedai terdiri dari tabel produk, pelanggan, dan pesanan.',
      'Tabel pesanan menunjuk ke produk dan pelanggan lewat nomor id.',
      'SELECT * mengambil semua kolom, praktis untuk mengintip tabel.',
    ],
    tugas: `<p>Hitung jumlah baris di tabel <code>pesanan</code>: <code>SELECT COUNT(*) FROM pesanan</code>. Hasilnya satu angka.</p>`,
    ...SQL_LAB('SELECT COUNT(*) FROM pesanan'),
  }),

  'k2-m0-b4': MATERI_ART({
    tujuan: 'Kamu tahu bahwa SQL punya beberapa dialek dan alasan kelas ini memakai SQLite.',
    isi: `
<h3>Satu bahasa, banyak "logat"</h3>
<p>SQL adalah standar, tetapi tiap sistem basis data menambahkan kekhasannya sendiri, mirip logat daerah dalam satu bahasa. Inti perintahnya sama: <code>SELECT</code>, <code>WHERE</code>, <code>GROUP BY</code> dan seterusnya bekerja di mana-mana. Perbedaannya biasanya pada hal-hal kecil, misalnya cara membatasi jumlah baris:</p>
<ul>
<li>SQLite, MySQL, PostgreSQL: <code>LIMIT 5</code></li>
<li>SQL Server: <code>SELECT TOP 5 ...</code></li>
<li>Oracle: <code>FETCH FIRST 5 ROWS ONLY</code></li>
</ul>
<p>Dengan menguasai satu dialek, belajar dialek lain hanya perlu penyesuaian kecil.</p>
<h3>Mengapa SQLite?</h3>
<ul>
<li>Sudah ada di dalam Python, jadi tidak perlu pemasangan.</li>
<li>Seluruh basis data bisa berupa satu berkas, atau berjalan di memori seperti di latihan ini.</li>
<li>Dipakai luas: di ponsel, browser, dan banyak aplikasi.</li>
</ul>
<p>SQLite cocok untuk belajar dan proyek kecil. Untuk aplikasi besar dengan banyak pengguna bersamaan, perusahaan memakai MySQL, PostgreSQL, atau sejenisnya.</p>
<h3>Contoh: membatasi jumlah baris</h3>
${SQLRUN(['SELECT nama, harga FROM produk ORDER BY harga DESC LIMIT 3'])}
<p>Kueri ini menampilkan tiga produk termahal. <code>ORDER BY harga DESC</code> mengurutkan dari harga tertinggi, lalu <code>LIMIT 3</code> mengambil tiga baris pertama.</p>`,
    ringkasan: [
      'Inti SQL sama di semua sistem, tetapi ada perbedaan dialek pada hal kecil seperti LIMIT atau TOP.',
      'Kelas ini memakai SQLite karena sudah tersedia di Python dan ringan.',
      'Menguasai satu dialek membuat dialek lain mudah dipelajari.',
    ],
    tugas: `<p>Tulis kueri yang menampilkan nama produk yang stoknya habis (<code>stok = 0</code>): <code>SELECT nama FROM produk WHERE stok = 0</code>.</p>`,
    ...SQL_LAB('SELECT nama FROM produk WHERE stok = 0'),
  }),

  'k2-m0-b5': MATERI_ART({
    tujuan: 'Kamu bisa membaca pesan error SQL dan memperbaiki kesalahan penulisan yang paling umum.',
    isi: `
<h3>Error itu bukan musuh</h3>
<p>Setiap orang yang belajar SQL pernah melihat pesan error. Pesan itu sebenarnya petunjuk: ia menyebut jenis masalah dan sering menyebut kata yang membingungkan basis data. Biasakan membaca pesannya baik-baik sebelum mengubah kode.</p>
<p>Kesalahan yang paling sering terjadi:</p>
<ul>
<li><b>Salah ketik kata kunci</b>: <code>SELEC</code> bukan <code>SELECT</code>. Pesan: <i>near "SELEC": syntax error</i>.</li>
<li><b>Nama tabel salah</b>: <code>FROM produks</code>. Pesan: <i>no such table: produks</i>.</li>
<li><b>Nama kolom salah</b>: <code>SELECT harga_jual</code>. Pesan: <i>no such column: harga_jual</i>.</li>
<li><b>Lupa tanda koma</b> di daftar kolom, atau koma berlebih sebelum FROM.</li>
<li><b>Kutip tidak ditutup</b> pada nilai teks.</li>
</ul>
<h3>Contoh: menangkap error</h3>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE produk (id INTEGER, nama TEXT)")

for kueri in ["SELEC nama FROM produk", "SELECT nama FROM produks", "SELECT warna FROM produk"]:
    try:
        db.execute(kueri)
    except sqlite3.Error as e:
        print(kueri, "->", e)</code></pre>
<p>Blok <code>try</code> mencoba menjalankan kueri. Bila terjadi error SQL, blok <code>except</code> menangkap pesannya sehingga program tidak berhenti. Perhatikan bagaimana pesan menyebut kata yang bermasalah.</p>
<h3>Strategi memperbaiki</h3>
<ol>
<li>Baca pesan errornya, cari kata yang disebut.</li>
<li>Periksa ejaan kata kunci, nama tabel, dan nama kolom.</li>
<li>Kecilkan kueri: jalankan <code>SELECT * FROM tabel</code> dulu, lalu tambahkan bagian lain satu per satu.</li>
</ol>`,
    ringkasan: [
      'Pesan error SQL menyebut jenis masalah dan kata yang bermasalah, jadi baca dengan teliti.',
      'Kesalahan umum: salah ketik kata kunci, nama tabel atau kolom salah, koma atau kutip keliru.',
      'Perbaiki dengan mengecilkan kueri dan menambahkan bagian satu per satu.',
    ],
    tugas: `<p>Kueri awal di editor salah ketik: <code>SELEC nama FROM produk</code>. Perbaiki agar menjadi <code>SELECT nama FROM produk</code>.</p>`,
    ...SQL_LAB('SELECT nama FROM produk', { mulai: 'SELEC nama FROM produk' }),
  }),

  'k2-m0-b6': MATERI_ART({
    tujuan: 'Kamu mengenal kebiasaan menulis SQL yang rapi: huruf kapital untuk kata kunci, baris terpisah, titik koma, dan komentar.',
    isi: `
<h3>Kode yang enak dibaca</h3>
<p>SQL tidak membedakan huruf besar dan kecil pada kata kunci, jadi <code>select</code> dan <code>SELECT</code> sama saja. Tetapi hampir semua tim memakai kebiasaan yang sama agar kueri mudah dibaca orang lain, dan dirimu sendiri bulan depan.</p>
<ul>
<li><b>Kata kunci ditulis kapital</b> (SELECT, FROM, WHERE), nama tabel dan kolom huruf kecil.</li>
<li><b>Satu klausa per baris</b> untuk kueri yang panjang.</li>
<li><b>Akhiri dengan titik koma</b> <code>;</code> sebagai penanda kueri selesai.</li>
<li><b>Beri komentar</b> untuk menjelaskan alasan, bukan mengulang isi kode. Komentar satu baris diawali <code>--</code>, komentar banyak baris dibungkus <code>/* ... */</code>.</li>
</ul>
<h3>Contoh: kueri rapi dengan komentar</h3>
${SQLRUN([`-- Produk makanan yang masih tersedia, termahal lebih dulu
SELECT nama, harga
FROM produk
WHERE kategori = 'Makanan'
  AND stok > 0
ORDER BY harga DESC;`])}
<p>Komentar dan perpindahan baris diabaikan oleh basis data. Hasilnya sama persis dengan kueri satu baris, tetapi jauh lebih mudah dibaca.</p>
<h3>Penamaan</h3>
<p>Pakai nama tabel dan kolom yang jelas dan konsisten, tanpa spasi (gunakan underscore seperti <code>pelanggan_id</code>). Hindari singkatan membingungkan seperti <code>x1</code> atau <code>tbl</code>.</p>`,
    ringkasan: [
      'Kata kunci SQL tidak peka huruf besar-kecil, tetapi lazim ditulis kapital agar mudah dibaca.',
      'Tulis satu klausa per baris, akhiri dengan titik koma, dan beri komentar bila perlu.',
      'Gunakan nama tabel dan kolom yang jelas, tanpa spasi.',
    ],
    tugas: `<p>Tulis kueri berikut dengan rapi (beberapa baris, kata kunci kapital, boleh diberi komentar <code>--</code>): tampilkan <code>nama</code> dan <code>kota</code> semua pelanggan, diurutkan menurut <code>nama</code> (<code>ORDER BY nama</code>).</p>`,
    ...SQL_LAB('SELECT nama, kota FROM pelanggan ORDER BY nama', { urut: true }),
  }),

  'k2-m0-b7': MATERI_ART({
    tujuan: 'Kamu memahami risiko SQL injection dan cara aman memasukkan nilai ke kueri dengan parameter.',
    isi: `
<h3>Jangan menyambung teks kueri dengan input pengguna</h3>
<p>Bayangkan sebuah formulir pencarian kota. Program menyusun kueri dengan menyambung teks: <code>"SELECT nama FROM pelanggan WHERE kota = '" + kota + "'"</code>. Bila seseorang mengetik <code>x' OR '1'='1</code> sebagai kota, kueri berubah menjadi:</p>
<pre><code>SELECT nama FROM pelanggan WHERE kota = 'x' OR '1'='1'</code></pre>
<p>Syarat <code>'1'='1'</code> selalu benar, sehingga semua pelanggan ikut tampil. Penyerang bisa memakai trik ini untuk membaca atau bahkan menghapus data. Serangan ini disebut <b>SQL injection</b> dan sudah lama menjadi salah satu celah keamanan paling umum.</p>
<h3>Solusi: kueri berparameter</h3>
<p>Tulis kuerinya dengan tanda tanya <code>?</code> sebagai tempat nilai, lalu berikan nilainya terpisah. Basis data memperlakukan nilai itu murni sebagai data, bukan bagian perintah.</p>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE pelanggan (nama TEXT, kota TEXT)")
db.executemany("INSERT INTO pelanggan VALUES (?, ?)", [("Ani", "Bandung"), ("Budi", "Jakarta")])

kota = "x' OR '1'='1"                                    # masukan jahat
aman = db.execute("SELECT nama FROM pelanggan WHERE kota = ?", (kota,)).fetchall()
print("Dengan parameter:", aman)                          # tidak ada yang bocor

tidak_aman = db.execute("SELECT nama FROM pelanggan WHERE kota = '" + kota + "'").fetchall()
print("Tanpa parameter :", tidak_aman)                    # semua bocor</code></pre>
<p>Coba jalankan: versi berparameter mengembalikan daftar kosong (tidak ada kota yang bernama aneh itu), sedangkan versi sambung teks membocorkan semua nama. Biasakan selalu memakai parameter.</p>
<h3>Kebiasaan keamanan lain</h3>
<ul>
<li>Beri akun aplikasi hak akses seperlunya saja (misalnya hanya membaca).</li>
<li>Jangan simpan kata sandi sebagai teks biasa.</li>
<li>Lindungi data pribadi pelanggan sesuai aturan, termasuk UU Pelindungan Data Pribadi.</li>
</ul>`,
    ringkasan: [
      'SQL injection terjadi saat input pengguna disambung langsung ke teks kueri.',
      'Kueri berparameter (tanda ?) memperlakukan nilai sebagai data, bukan perintah.',
      'Terapkan hak akses seperlunya dan lindungi data pribadi.',
    ],
    tugas: `<p>Lengkapi fungsi <code>cari_pelanggan(db, kota)</code> yang mengembalikan list nama pelanggan di <code>kota</code> itu memakai <b>parameter</b> (<code>?</code>), bukan sambung teks. Fungsi harus aman terhadap masukan seperti <code>x' OR '1'='1</code>.</p>`,
    starter: `def cari_pelanggan(db, kota):
    # gunakan tanda ? dan kirim kota sebagai parameter
    return None

${SQL_BATAS}${SQL_SETUP}
print(cari_pelanggan(db, "Bandung"))
`,
    solution: `def cari_pelanggan(db, kota):
    baris = db.execute("SELECT nama FROM pelanggan WHERE kota = ?", (kota,)).fetchall()
    return [b[0] for b in baris]

${SQL_BATAS}${SQL_SETUP}
print(cari_pelanggan(db, "Bandung"))
`,
    test: `assert sorted(cari_pelanggan(db, "Bandung")) == ["Ani Wijaya", "Citra Dewi"], "kota Bandung: Ani Wijaya dan Citra Dewi"
assert cari_pelanggan(db, "Surabaya") == ["Dodi Pratama"]
assert cari_pelanggan(db, "x' OR '1'='1") == [], "masukan jahat tidak boleh membocorkan data"`,
  }),

  'k2-m0-b8': MATERI_ART({
    tujuan: 'Kamu bisa menyusun rencana belajar SQL yang realistis dan tahu cara berlatih agar cepat mahir.',
    isi: `
<h3>Peta kelas ini</h3>
<ul>
<li><b>Modul 1</b>: data dan basis data, tabel, kunci, dan relasi.</li>
<li><b>Modul 2</b>: sistem manajemen basis data (DBMS) dan transaksi.</li>
<li><b>Modul 3</b>: pengenalan SQL: membuat tabel, menambah, mengubah, dan menghapus data.</li>
<li><b>Modul 4</b>: kueri dasar: SELECT, WHERE, pengurutan, agregat, dan pengelompokan.</li>
<li><b>Modul 5</b>: penutup dan latihan gabungan.</li>
</ul>
<h3>Cara berlatih yang efektif</h3>
<ol>
<li><b>Ketik sendiri</b>, jangan hanya menyalin. Jari ikut mengingat.</li>
<li><b>Ubah contoh</b>: ganti kondisi, kolom, atau angka, lalu tebak hasilnya sebelum menjalankan.</li>
<li><b>Tuliskan pertanyaan dalam bahasa sehari-hari dulu</b>, lalu terjemahkan ke SQL.</li>
<li><b>Ulangi di hari berikutnya</b> dengan menulis ulang kueri tanpa melihat jawaban.</li>
</ol>
<h3>Contoh: menghitung rencana</h3>
<pre class="run"><code>import math

total_jam = 11            # durasi kelas ini
jam_per_minggu = 4
minggu = math.ceil(total_jam / jam_per_minggu)
print("Perkiraan selesai dalam", minggu, "minggu")</code></pre>
<p>Sisa kurang dari satu minggu tetap butuh satu minggu penuh, itu sebabnya hasilnya dibulatkan ke atas dengan <code>math.ceil</code>.</p>`,
    ringkasan: [
      'Kelas ini bergerak dari konsep basis data ke kueri dasar dengan latihan gabungan di akhir.',
      'Berlatih paling efektif dengan mengetik sendiri, mengubah contoh, dan mengulang di hari berikutnya.',
      'Rencana belajar dihitung dari total jam dibagi jam per minggu, dibulatkan ke atas.',
    ],
    tugas: `<p>Kelas ini 11 jam dan kamu bisa belajar 5 jam per minggu. Hitung berapa minggu (dibulatkan ke atas) di <code>minggu</code>.</p>`,
    starter: `import math

total_jam = 11
jam_per_minggu = 5
minggu = None
print(minggu)
`,
    solution: `import math

total_jam = 11
jam_per_minggu = 5
minggu = math.ceil(total_jam / jam_per_minggu)
print(minggu)
`,
    test: `assert minggu == 3, "11 / 5 = 2,2 dibulatkan ke atas menjadi 3 minggu"`,
  }),
});
