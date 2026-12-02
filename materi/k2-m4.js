// Kelas 2 (SQL), Modul 4: Basic Query (14 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k2-m4-b1': MATERI_ART({
    tujuan: 'Kamu bisa memilih kolom tertentu dengan SELECT, membuat kolom hasil hitungan, dan memberi nama baru dengan alias (AS).',
    isi: `
<h3>SELECT: memilih kolom</h3>
<p>Bentuk dasarnya <code>SELECT kolom1, kolom2 FROM tabel</code>. Sebutkan kolom yang kamu butuhkan, dipisah koma. Tanda <code>*</code> berarti semua kolom, tetapi di pekerjaan nyata lebih baik menyebut kolomnya agar hasil lebih ringkas dan cepat.</p>
<h3>Kolom hasil hitungan dan alias</h3>
<p>SELECT bukan hanya menampilkan kolom apa adanya. Kamu bisa menghitung langsung, misalnya nilai stok = harga dikali stok. Hasil hitungan tidak punya nama yang enak dibaca, maka beri <b>alias</b> dengan <code>AS</code>.</p>
${SQLRUN([
  'SELECT nama, harga, stok, harga * stok AS nilai_stok FROM produk',
  'SELECT nama AS produk, harga AS harga_rp FROM produk LIMIT 3',
])}
<p>Alias hanya mengubah nama kolom pada hasil, bukan pada tabel aslinya. Bila alias berisi spasi, bungkus dengan kutip ganda, misalnya <code>AS "nilai stok"</code>.</p>
<h3>Operator hitung</h3>
<p>Kamu bisa memakai <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, dan <code>%</code> (sisa bagi). Hati-hati: pada SQLite, membagi dua bilangan bulat menghasilkan bilangan bulat (<code>7 / 2</code> menghasilkan 3). Bila ingin pecahan, salah satunya dijadikan desimal: <code>7 / 2.0</code>.</p>
${SQLRUN(['SELECT 7 / 2 AS bulat, 7 / 2.0 AS desimal, 7 % 2 AS sisa'])}`,
    ringkasan: [
      'SELECT memilih kolom, dan sebaiknya sebut kolom yang dibutuhkan saja.',
      'Kolom hasil hitungan bisa dibuat langsung di SELECT dan diberi nama dengan AS.',
      'Pembagian dua bilangan bulat menghasilkan bilangan bulat; pakai 2.0 untuk hasil desimal.',
    ],
    tugas: `<p>Tampilkan <code>nama</code> dan nilai stok (<code>harga * stok</code>) tiap produk: <code>SELECT nama, harga * stok AS nilai_stok FROM produk</code>.</p>`,
    ...SQL_LAB('SELECT nama, harga * stok AS nilai_stok FROM produk'),
  }),

  'k2-m4-b2': MATERI_ART({
    tujuan: 'Kamu bisa menyaring baris dengan WHERE dan operator perbandingan.',
    isi: `
<h3>WHERE: hanya baris yang memenuhi syarat</h3>
<p>Tanpa <code>WHERE</code>, kueri mengambil semua baris. Dengan <code>WHERE</code>, hanya baris yang syaratnya benar yang ikut. Urutan klausa penting: <code>SELECT ... FROM ... WHERE ...</code>.</p>
<h3>Operator perbandingan</h3>
<ul>
<li><code>=</code> sama dengan (satu tanda sama dengan, bukan dua seperti Python)</li>
<li><code>&lt;&gt;</code> atau <code>!=</code> tidak sama dengan</li>
<li><code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code></li>
</ul>
${SQLRUN([
  "SELECT nama, kategori FROM produk WHERE kategori = 'Makanan'",
  'SELECT nama, stok FROM produk WHERE stok <= 25',
  "SELECT nama FROM produk WHERE kategori <> 'Minuman'",
])}
<p>Nilai teks dikutip tunggal dan membedakan huruf besar kecil menurut pengaturan basis data (di SQLite, perbandingan dengan <code>=</code> peka huruf besar-kecil). Angka tidak perlu kutip. Tanggal pada SQLite ditulis sebagai teks berformat <code>'2024-05-01'</code> dan bisa dibandingkan dengan <code>&gt;=</code> atau <code>&lt;</code> karena urutan abjadnya sama dengan urutan waktunya.</p>
${SQLRUN(["SELECT id, tanggal, jumlah FROM pesanan WHERE tanggal >= '2024-05-05'"])}
<h3>Kesalahan yang umum</h3>
<ul>
<li>Memakai <code>==</code> seperti Python. Di SQL cukup <code>=</code>.</li>
<li>Lupa kutip pada teks, sehingga dibaca sebagai nama kolom.</li>
<li>Membandingkan dengan NULL memakai <code>=</code>. Untuk itu ada <code>IS NULL</code> (dibahas sebentar lagi).</li>
</ul>`,
    ringkasan: [
      'WHERE menyaring baris sesuai syarat, ditulis setelah FROM.',
      'Operator perbandingan SQL: =, <>, <, <=, >, >= (satu tanda = untuk sama dengan).',
      'Teks dikutip tunggal, angka tidak, dan tanggal ditulis berformat tahun-bulan-tanggal.',
    ],
    tugas: `<p>Tampilkan <code>nama</code> dan <code>stok</code> produk yang stoknya 25 atau kurang: <code>SELECT nama, stok FROM produk WHERE stok &lt;= 25</code>.</p>`,
    ...SQL_LAB('SELECT nama, stok FROM produk WHERE stok <= 25'),
  }),

  'k2-m4-b3': MATERI_ART({
    tujuan: 'Kamu bisa menggabungkan beberapa syarat dengan AND, OR, dan NOT, serta memakai tanda kurung untuk mengatur urutan.',
    isi: `
<h3>Menggabungkan syarat</h3>
<ul>
<li><code>AND</code>: kedua syarat harus benar.</li>
<li><code>OR</code>: cukup salah satu benar.</li>
<li><code>NOT</code>: membalik syarat.</li>
</ul>
${SQLRUN([
  "SELECT nama, kategori, harga FROM produk WHERE kategori = 'Minuman' AND harga < 15000",
  "SELECT nama, kategori FROM produk WHERE kategori = 'Camilan' OR stok = 0",
  "SELECT nama, kategori FROM produk WHERE NOT kategori = 'Minuman'",
])}
<h3>Urutan prioritas dan tanda kurung</h3>
<p>Di SQL, <code>AND</code> diproses lebih dulu daripada <code>OR</code>, seperti perkalian sebelum penjumlahan. Akibatnya kueri tanpa kurung bisa memberi hasil yang tidak kamu maksud.</p>
<p>Misalnya kamu ingin "Minuman atau Camilan yang harganya di bawah 15000". Jika ditulis tanpa kurung:</p>
<pre><code>WHERE kategori = 'Minuman' OR kategori = 'Camilan' AND harga &lt; 15000</code></pre>
<p>SQL membacanya sebagai "Minuman (berapa pun harganya) ATAU (Camilan DAN murah)". Yang kamu maksud harus diberi kurung:</p>
${SQLRUN([
  "SELECT nama, kategori, harga FROM produk WHERE kategori = 'Minuman' OR kategori = 'Camilan' AND harga < 15000",
  "SELECT nama, kategori, harga FROM produk WHERE (kategori = 'Minuman' OR kategori = 'Camilan') AND harga < 15000",
])}
<p>Bandingkan kedua hasil: Kopi Susu (18000) dan Teh Tarik (15000) ikut muncul pada kueri pertama karena kategorinya Minuman, tetapi tidak pada kueri kedua. Biasakan memakai kurung setiap kali mencampur AND dan OR.</p>`,
    ringkasan: [
      'AND mensyaratkan keduanya benar, OR cukup salah satu, NOT membalik syarat.',
      'AND diproses sebelum OR, jadi gunakan tanda kurung saat menggabungkan keduanya.',
      'Selalu periksa hasil kueri bersyarat majemuk untuk memastikan sesuai maksud.',
    ],
    tugas: `<p>Tampilkan <code>nama</code> produk yang berkategori <code>'Minuman'</code> atau <code>'Camilan'</code>, <b>dan</b> harganya kurang dari 15000. Pakai kurung: <code>WHERE (kategori = 'Minuman' OR kategori = 'Camilan') AND harga &lt; 15000</code>.</p>`,
    ...SQL_LAB("SELECT nama FROM produk WHERE (kategori = 'Minuman' OR kategori = 'Camilan') AND harga < 15000"),
  }),

  'k2-m4-b4': MATERI_ART({
    tujuan: 'Kamu bisa menulis syarat yang lebih ringkas dengan IN, NOT IN, dan BETWEEN.',
    isi: `
<h3>IN: cocok dengan salah satu daftar</h3>
<p>Daripada menulis <code>kota = 'Bandung' OR kota = 'Jakarta' OR kota = 'Medan'</code>, gunakan <code>IN</code>. Hasilnya sama tetapi jauh lebih ringkas.</p>
${SQLRUN([
  "SELECT nama, kota FROM pelanggan WHERE kota IN ('Bandung', 'Jakarta')",
  "SELECT nama, kota FROM pelanggan WHERE kota NOT IN ('Bandung', 'Jakarta')",
])}
<h3>BETWEEN: dalam rentang</h3>
<p><code>BETWEEN a AND b</code> berarti nilai lebih besar atau sama dengan a <b>dan</b> kurang dari atau sama dengan b. Kedua batas ikut termasuk.</p>
${SQLRUN([
  'SELECT nama, harga FROM produk WHERE harga BETWEEN 15000 AND 20000',
  "SELECT id, tanggal FROM pesanan WHERE tanggal BETWEEN '2024-05-02' AND '2024-05-04'",
])}
<p>Ingat bahwa batas atas pada <code>BETWEEN</code> ikut dihitung. <code>harga BETWEEN 15000 AND 20000</code> menyertakan produk berharga tepat 15000 dan tepat 20000. Bila kamu tidak ingin menyertakan salah satunya, pakai operator <code>&gt;=</code> dan <code>&lt;</code>.</p>
<h3>Menggabungkan semuanya</h3>
<p>Syarat-syarat ini bisa dipadukan dengan AND dan OR.</p>
${SQLRUN(["SELECT nama, kategori, harga FROM produk WHERE kategori IN ('Makanan', 'Camilan') AND harga BETWEEN 15000 AND 22000"])}`,
    ringkasan: [
      'IN menguji kecocokan dengan salah satu nilai dalam daftar, NOT IN kebalikannya.',
      'BETWEEN a AND b menyertakan kedua batas.',
      'IN dan BETWEEN bisa digabung dengan AND dan OR.',
    ],
    tugas: `<p>Tampilkan <code>nama</code> dan <code>harga</code> produk berkategori <code>'Makanan'</code> atau <code>'Camilan'</code> dengan harga antara 15000 dan 22000 (termasuk batas): <code>kategori IN (...) AND harga BETWEEN 15000 AND 22000</code>.</p>`,
    ...SQL_LAB("SELECT nama, harga FROM produk WHERE kategori IN ('Makanan', 'Camilan') AND harga BETWEEN 15000 AND 22000"),
  }),

  'k2-m4-b5': MATERI_ART({
    tujuan: 'Kamu bisa mencari teks berdasarkan pola dengan LIKE dan karakter pengganti % dan _.',
    isi: `
<h3>LIKE: mencari berdasarkan pola</h3>
<p>Tidak selalu kita tahu teks lengkapnya. Kadang kita hanya ingat potongannya: produk yang mengandung kata "Goreng", atau nama yang berawalan "A". <code>LIKE</code> menyaring teks berdasarkan pola dengan dua karakter pengganti:</p>
<ul>
<li><code>%</code>: mewakili nol atau lebih karakter apa saja.</li>
<li><code>_</code>: mewakili tepat satu karakter apa saja.</li>
</ul>
<table>
<tr><th>Pola</th><th>Artinya</th></tr>
<tr><td><code>'A%'</code></td><td>diawali A</td></tr>
<tr><td><code>'%Goreng'</code></td><td>diakhiri Goreng</td></tr>
<tr><td><code>'%Goreng%'</code></td><td>mengandung Goreng di mana pun</td></tr>
<tr><td><code>'_i%'</code></td><td>huruf kedua i</td></tr>
</table>
${SQLRUN([
  "SELECT nama FROM produk WHERE nama LIKE '%Goreng%'",
  "SELECT nama FROM pelanggan WHERE nama LIKE 'A%'",
  "SELECT nama FROM pelanggan WHERE nama LIKE '_u%'",
])}
<p>Di SQLite, <code>LIKE</code> tidak membedakan huruf besar dan kecil untuk huruf latin biasa, jadi <code>'%goreng%'</code> juga cocok. Di sebagian DBMS lain (misalnya PostgreSQL) perbandingannya peka huruf besar-kecil, dan tersedia <code>ILIKE</code> untuk yang tidak peka.</p>
<h3>NOT LIKE dan kehati-hatian</h3>
<p><code>NOT LIKE</code> membalik pola. Perlu diingat bahwa pencarian dengan <code>%</code> di depan (<code>'%kata'</code>) tidak bisa memanfaatkan indeks, sehingga lambat pada tabel besar. Untuk pencarian teks yang serius ada fitur khusus seperti pencarian teks penuh (full-text search).</p>
${SQLRUN(["SELECT email FROM pelanggan WHERE email LIKE '%@mail.com'"])}
<p>Contoh terakhir menyaring email berdomain tertentu. Baris dengan email kosong (NULL) tidak ikut karena NULL tidak cocok dengan pola apa pun.</p>`,
    ringkasan: [
      'LIKE mencocokkan teks dengan pola memakai % (banyak karakter) dan _ (satu karakter).',
      "'%kata%' mencari kata di mana pun, 'A%' berawalan A, '%kata' berakhiran kata.",
      'Perilaku peka huruf besar-kecil berbeda antar DBMS, dan pola dengan % di depan lambat pada tabel besar.',
    ],
    tugas: `<p>Tampilkan <code>nama</code> produk yang mengandung kata <code>Goreng</code>: <code>WHERE nama LIKE '%Goreng%'</code>.</p>`,
    ...SQL_LAB("SELECT nama FROM produk WHERE nama LIKE '%Goreng%'"),
  }),

  'k2-m4-b6': MATERI_ART({
    tujuan: 'Kamu memahami NULL sebagai "tidak diketahui" dan bisa mencarinya dengan IS NULL dan IS NOT NULL.',
    isi: `
<h3>NULL bukan nol dan bukan kosong</h3>
<p><code>NULL</code> berarti "tidak ada nilai" atau "tidak diketahui". Ia berbeda dari angka 0 dan dari teks kosong <code>''</code>. Email pelanggan yang belum diisi adalah NULL, bukan "email kosong".</p>
<p>Karena NULL berarti "tidak diketahui", membandingkannya dengan apa pun menghasilkan "tidak diketahui" juga, bukan benar atau salah. Itu sebabnya <code>email = NULL</code> tidak pernah menemukan apa-apa.</p>
${SQLRUN([
  'SELECT nama FROM pelanggan WHERE email = NULL',
  'SELECT nama FROM pelanggan WHERE email IS NULL',
  'SELECT nama, email FROM pelanggan WHERE email IS NOT NULL',
])}
<p>Kueri pertama mengembalikan hasil kosong, padahal ada dua pelanggan tanpa email. Gunakan <code>IS NULL</code> dan <code>IS NOT NULL</code>.</p>
<h3>NULL dalam hitungan</h3>
<p>Hampir semua operasi dengan NULL menghasilkan NULL. Contohnya <code>5 + NULL</code> adalah NULL. Fungsi agregat seperti <code>COUNT(kolom)</code>, <code>SUM</code>, dan <code>AVG</code> mengabaikan baris NULL, tetapi <code>COUNT(*)</code> menghitung semua baris.</p>
${SQLRUN([
  'SELECT COUNT(*) AS semua, COUNT(email) AS beremail FROM pelanggan',
  "SELECT nama, COALESCE(email, 'belum ada') AS email FROM pelanggan",
])}
<p><code>COALESCE(a, b)</code> mengembalikan <code>a</code> bila bukan NULL, selain itu <code>b</code>. Fungsi ini praktis untuk mengganti NULL dengan nilai pengganti saat menampilkan laporan.</p>
<h3>Studi kasus kecil: menelepon pelanggan tanpa email</h3>
<p>Tim layanan ingin menghubungi pelanggan yang belum punya email. Kueri yang tepat adalah <code>SELECT nama, kota FROM pelanggan WHERE email IS NULL</code>. Memakai <code>= ''</code> akan melewatkan mereka karena email mereka NULL, bukan teks kosong.</p>`,
    ringkasan: [
      'NULL berarti tidak ada nilai atau tidak diketahui, berbeda dari 0 atau teks kosong.',
      'Cari NULL dengan IS NULL atau IS NOT NULL, bukan dengan = .',
      'Agregat mengabaikan NULL, dan COALESCE mengganti NULL dengan nilai pengganti.',
    ],
    tugas: `<p>Tampilkan <code>nama</code> dan <code>kota</code> pelanggan yang <code>email</code>-nya belum diisi: <code>WHERE email IS NULL</code>.</p>`,
    ...SQL_LAB('SELECT nama, kota FROM pelanggan WHERE email IS NULL'),
  }),

  'k2-m4-b7': MATERI_ART({
    tujuan: 'Kamu bisa mengurutkan hasil kueri dengan ORDER BY, menaik atau menurun, dan dengan beberapa kolom.',
    isi: `
<h3>ORDER BY: mengatur urutan hasil</h3>
<p>Tanpa <code>ORDER BY</code>, urutan baris hasil tidak dijamin. Kadang terlihat sesuai urutan input, tetapi jangan bergantung padanya. Bila urutan penting, tulis <code>ORDER BY</code> di akhir kueri.</p>
<ul>
<li><code>ASC</code>: menaik (kecil ke besar, A ke Z). Ini bawaan bila tidak ditulis.</li>
<li><code>DESC</code>: menurun (besar ke kecil, Z ke A).</li>
</ul>
${SQLRUN([
  'SELECT nama, harga FROM produk ORDER BY harga DESC',
  'SELECT nama FROM pelanggan ORDER BY nama',
])}
<h3>Beberapa kolom sekaligus</h3>
<p>Sebutkan beberapa kolom dipisah koma. Kolom pertama diutamakan, dan kolom berikutnya dipakai untuk memecah kesamaan.</p>
${SQLRUN(['SELECT nama, kategori, harga FROM produk ORDER BY kategori ASC, harga DESC'])}
<p>Hasilnya dikelompokkan menurut kategori (abjad), dan di dalam tiap kategori produk termahal berada di atas.</p>
<h3>Mengurutkan dengan alias dan ekspresi</h3>
<p>Kamu bisa mengurutkan berdasarkan alias atau hasil hitungan, dan bahkan nomor kolom hasil (<code>ORDER BY 2</code>), meski cara terakhir kurang dianjurkan karena sulit dibaca.</p>
${SQLRUN(['SELECT nama, harga * stok AS nilai_stok FROM produk ORDER BY nilai_stok DESC'])}
<h3>Catatan tentang NULL dan teks</h3>
<p>Pada SQLite, NULL dianggap paling kecil sehingga muncul di awal pada urutan menaik. DBMS lain bisa berbeda. Mengurutkan teks mengikuti abjad, bukan panjangnya. Tanggal berformat tahun-bulan-tanggal terurut benar sebagai teks.</p>`,
    ringkasan: [
      'ORDER BY menjamin urutan hasil, dengan ASC (bawaan) atau DESC.',
      'Beberapa kolom diurutkan berjenjang: kolom pertama diutamakan.',
      'Hasil hitungan atau alias bisa dipakai untuk mengurutkan.',
    ],
    tugas: `<p>Tampilkan <code>nama</code>, <code>kategori</code>, dan <code>harga</code>, diurutkan menurut <code>kategori</code> menaik lalu <code>harga</code> menurun.</p>`,
    ...SQL_LAB('SELECT nama, kategori, harga FROM produk ORDER BY kategori ASC, harga DESC', { urut: true }),
  }),

  'k2-m4-b8': MATERI_ART({
    tujuan: 'Kamu bisa membatasi jumlah baris hasil dengan LIMIT dan melompati baris dengan OFFSET, misalnya untuk peringkat teratas dan halaman.',
    isi: `
<h3>LIMIT: hanya N baris pertama</h3>
<p>Kadang kita hanya butuh beberapa baris teratas, misalnya "3 produk termahal". Gabungkan <code>ORDER BY</code> dengan <code>LIMIT</code>. Urutan penting: LIMIT tanpa ORDER BY mengambil baris sembarang.</p>
${SQLRUN([
  'SELECT nama, harga FROM produk ORDER BY harga DESC LIMIT 3',
  'SELECT nama, stok FROM produk ORDER BY stok ASC LIMIT 2',
])}
<h3>OFFSET: melompati baris</h3>
<p><code>OFFSET n</code> melewati n baris pertama sebelum mulai mengambil. Berguna untuk <b>paginasi</b>: menampilkan hasil per halaman. Rumusnya: halaman ke-<i>p</i> dengan <i>u</i> baris per halaman memakai <code>LIMIT u OFFSET (p - 1) * u</code>.</p>
${SQLRUN([
  'SELECT id, nama FROM produk ORDER BY id LIMIT 3 OFFSET 0',
  'SELECT id, nama FROM produk ORDER BY id LIMIT 3 OFFSET 3',
  'SELECT id, nama FROM produk ORDER BY id LIMIT 3 OFFSET 6',
])}
<p>Tiga kueri di atas menampilkan halaman 1, 2, dan 3 dengan tiga baris per halaman. Halaman terakhir hanya berisi dua baris karena produknya tinggal dua.</p>
<h3>Dialek lain</h3>
<p>SQL Server memakai <code>SELECT TOP 3 ...</code> atau <code>OFFSET ... FETCH</code>, dan Oracle memakai <code>FETCH FIRST n ROWS ONLY</code>. Konsepnya sama, hanya penulisannya berbeda.</p>
<h3>Studi kasus kecil: peringkat penjualan</h3>
<p>Pemilik kedai bertanya, "Produk mana yang paling mahal, dan mana yang kedua dan ketiga?" Kamu cukup menjalankan <code>ORDER BY harga DESC LIMIT 3</code>. Bila ia kemudian meminta "produk peringkat 4 sampai 6", tambahkan <code>OFFSET 3</code> dan pertahankan <code>LIMIT 3</code>.</p>`,
    ringkasan: [
      'LIMIT n mengambil n baris pertama, dan hampir selalu dipasangkan dengan ORDER BY.',
      'OFFSET n melompati n baris awal, dasar dari paginasi.',
      'Penulisan pembatasan baris berbeda antar DBMS (TOP, FETCH FIRST).',
    ],
    tugas: `<p>Tampilkan <code>nama</code> dan <code>harga</code> produk peringkat 3 sampai 5 menurut harga tertinggi: <code>ORDER BY harga DESC LIMIT 3 OFFSET 2</code>.</p>`,
    ...SQL_LAB('SELECT nama, harga FROM produk ORDER BY harga DESC LIMIT 3 OFFSET 2', { urut: true }),
  }),

  'k2-m4-b9': MATERI_ART({
    tujuan: 'Kamu bisa membuang nilai berulang dari hasil dengan DISTINCT dan mengetahui kapan memakainya.',
    isi: `
<h3>DISTINCT: nilai unik</h3>
<p>Tabel pesanan memuat banyak pesanan dari pelanggan yang sama. Jika kamu hanya ingin tahu pelanggan mana saja yang pernah memesan, tanpa pengulangan, gunakan <code>DISTINCT</code> tepat setelah <code>SELECT</code>.</p>
${SQLRUN([
  'SELECT pelanggan_id FROM pesanan ORDER BY pelanggan_id',
  'SELECT DISTINCT pelanggan_id FROM pesanan ORDER BY pelanggan_id',
])}
<p>Kueri pertama mengembalikan 10 baris dengan banyak pengulangan, kueri kedua hanya 5 id unik.</p>
<h3>DISTINCT pada beberapa kolom</h3>
<p>Bila ada lebih dari satu kolom, yang dibuang adalah <b>kombinasi</b> yang berulang, bukan nilai tiap kolom secara terpisah.</p>
${SQLRUN([
  'SELECT DISTINCT kategori FROM produk',
  'SELECT DISTINCT pelanggan_id, tanggal FROM pesanan ORDER BY pelanggan_id, tanggal',
  'SELECT COUNT(DISTINCT kota) AS jumlah_kota FROM pelanggan',
])}
<p><code>COUNT(DISTINCT kolom)</code> menghitung berapa nilai unik, jawaban atas pertanyaan seperti "berapa kota yang dilayani?".</p>
<h3>Jangan memakai DISTINCT untuk menutupi masalah</h3>
<p>Kadang pemula menambahkan <code>DISTINCT</code> karena hasil kueri berulang tanpa tahu sebabnya. Pengulangan yang tak terduga biasanya tanda kueri yang kurang tepat (misalnya salah menggabungkan tabel). Pahami dulu mengapa data berulang, baru putuskan apakah DISTINCT memang yang kamu butuhkan.</p>`,
    ringkasan: [
      'DISTINCT membuang baris hasil yang berulang.',
      'Pada beberapa kolom, DISTINCT menilai kombinasi nilainya.',
      'COUNT(DISTINCT kolom) menghitung jumlah nilai unik.',
    ],
    tugas: `<p>Tampilkan daftar kota pelanggan tanpa pengulangan: <code>SELECT DISTINCT kota FROM pelanggan</code>.</p>`,
    ...SQL_LAB('SELECT DISTINCT kota FROM pelanggan'),
  }),

  'k2-m4-b10': MATERI_ART({
    tujuan: 'Kamu bisa memakai fungsi bawaan untuk teks dan angka, seperti UPPER, LENGTH, ROUND, dan penyambungan teks.',
    isi: `
<h3>Fungsi skalar: mengolah nilai per baris</h3>
<p>Fungsi skalar menerima nilai dan mengembalikan satu nilai untuk tiap baris. Berikut yang paling sering dipakai (nama bisa sedikit berbeda antar DBMS).</p>
<ul>
<li><b>Teks</b>: <code>UPPER(t)</code>, <code>LOWER(t)</code>, <code>LENGTH(t)</code>, <code>TRIM(t)</code>, <code>SUBSTR(t, mulai, panjang)</code>, <code>REPLACE(t, lama, baru)</code>.</li>
<li><b>Menyambung teks</b>: operator <code>||</code> di SQLite dan PostgreSQL (MySQL memakai <code>CONCAT</code>).</li>
<li><b>Angka</b>: <code>ROUND(x, desimal)</code>, <code>ABS(x)</code>.</li>
</ul>
${SQLRUN([
  'SELECT UPPER(nama) AS nama_besar, LENGTH(nama) AS panjang FROM produk LIMIT 4',
  "SELECT nama || ' (' || kategori || ')' AS label FROM produk LIMIT 4",
  "SELECT SUBSTR(nama, 1, 3) AS singkatan, REPLACE(nama, ' ', '_') AS kode FROM produk LIMIT 4",
])}
<h3>Fungsi angka</h3>
<p>Mari hitung harga setelah ppn 11 persen dan bulatkan ke bilangan bulat terdekat.</p>
${SQLRUN(['SELECT nama, harga, ROUND(harga * 1.11) AS harga_ppn, ROUND(harga / 1000.0, 1) AS ribuan FROM produk WHERE kategori = \'Minuman\''])}
<p><code>ROUND(x, 1)</code> membulatkan ke satu desimal, sedangkan <code>ROUND(x)</code> ke bilangan bulat.</p>
<h3>Fungsi tanggal</h3>
<p>SQLite punya fungsi tanggal bawaan, misalnya <code>strftime</code> untuk mengambil bagian tanggal, dan <code>date()</code>. Di DBMS lain nama fungsinya berbeda (<code>EXTRACT</code>, <code>DATE_FORMAT</code>).</p>
${SQLRUN(["SELECT tanggal, strftime('%d', tanggal) AS hari, strftime('%m', tanggal) AS bulan FROM pesanan LIMIT 3"])}
<p>Gunakan fungsi dengan bijak: fungsi di dalam <code>WHERE</code> pada kolom yang berindeks (misalnya <code>WHERE UPPER(nama) = ...</code>) dapat membuat indeks tidak terpakai pada tabel besar.</p>`,
    ringkasan: [
      'Fungsi skalar mengolah nilai pada tiap baris: UPPER, LOWER, LENGTH, SUBSTR, REPLACE, ROUND, dan lainnya.',
      'Operator || menyambung teks di SQLite dan PostgreSQL.',
      'Nama fungsi bisa berbeda antar DBMS, terutama fungsi tanggal.',
    ],
    tugas: `<p>Untuk produk berkategori <code>'Makanan'</code>, tampilkan <code>UPPER(nama)</code> dan <code>ROUND(harga * 1.1)</code> (harga naik 10%): <code>SELECT UPPER(nama), ROUND(harga * 1.1) FROM produk WHERE kategori = 'Makanan'</code>.</p>`,
    ...SQL_LAB("SELECT UPPER(nama), ROUND(harga * 1.1) FROM produk WHERE kategori = 'Makanan'"),
  }),

  'k2-m4-b11': MATERI_ART({
    tujuan: 'Kamu bisa membuat kolom bersyarat dengan CASE WHEN untuk mengelompokkan atau melabeli nilai.',
    isi: `
<h3>CASE WHEN: if-else di dalam SQL</h3>
<p>Kadang kita ingin mengganti angka dengan label: harga di atas 20000 disebut "mahal", sisanya "murah". <code>CASE</code> memungkinkan hal itu dalam kueri. Bentuknya:</p>
<pre><code>CASE
    WHEN syarat1 THEN hasil1
    WHEN syarat2 THEN hasil2
    ELSE hasil_lain
END</code></pre>
<p>Syarat diperiksa dari atas. Syarat pertama yang benar menentukan hasil, dan sisanya diabaikan. Bila tidak ada yang benar dan tidak ada <code>ELSE</code>, hasilnya NULL.</p>
${SQLRUN([`SELECT nama, harga,
       CASE
         WHEN harga >= 20000 THEN 'mahal'
         WHEN harga >= 15000 THEN 'sedang'
         ELSE 'murah'
       END AS kelompok_harga
FROM produk`])}
<h3>Urutan syarat itu penting</h3>
<p>Karena yang pertama benar menang, susun syarat dari yang paling spesifik ke yang paling umum. Jika <code>harga &gt;= 15000</code> ditaruh di atas <code>harga &gt;= 20000</code>, produk termahal pun akan berlabel "sedang".</p>
<h3>CASE untuk menghitung bersyarat</h3>
<p>CASE di dalam fungsi agregat memungkinkan menghitung hanya sebagian baris. Contoh: jumlah produk per tingkat ketersediaan.</p>
${SQLRUN([`SELECT
  SUM(CASE WHEN stok = 0 THEN 1 ELSE 0 END) AS habis,
  SUM(CASE WHEN stok BETWEEN 1 AND 20 THEN 1 ELSE 0 END) AS menipis,
  SUM(CASE WHEN stok > 20 THEN 1 ELSE 0 END) AS aman
FROM produk`])}
<p>Teknik ini sering dipakai membuat ringkasan satu baris yang memuat beberapa angka sekaligus, misalnya untuk dashboard.</p>`,
    ringkasan: [
      'CASE WHEN ... THEN ... ELSE ... END membuat nilai bersyarat di dalam kueri.',
      'Syarat diperiksa berurutan, jadi susun dari yang paling spesifik ke yang umum.',
      'CASE di dalam SUM atau COUNT menghitung hanya baris yang memenuhi syarat.',
    ],
    tugas: `<p>Beri label tiap produk berdasarkan stok: <code>'habis'</code> bila 0, <code>'menipis'</code> bila 1 sampai 20, selain itu <code>'aman'</code>. Tampilkan <code>nama</code> dan labelnya.</p>`,
    ...SQL_LAB("SELECT nama, CASE WHEN stok = 0 THEN 'habis' WHEN stok <= 20 THEN 'menipis' ELSE 'aman' END FROM produk"),
  }),

  'k2-m4-b12': MATERI_ART({
    tujuan: 'Kamu bisa meringkas banyak baris menjadi satu angka dengan fungsi agregat COUNT, SUM, AVG, MIN, dan MAX.',
    isi: `
<h3>Dari banyak baris menjadi satu jawaban</h3>
<p>Fungsi agregat menerima banyak baris dan mengembalikan satu nilai ringkasan.</p>
<ul>
<li><code>COUNT(*)</code>: jumlah baris. <code>COUNT(kolom)</code>: jumlah baris yang kolomnya tidak NULL.</li>
<li><code>SUM(kolom)</code>: total.</li>
<li><code>AVG(kolom)</code>: rata-rata.</li>
<li><code>MIN(kolom)</code>, <code>MAX(kolom)</code>: nilai terkecil dan terbesar.</li>
</ul>
${SQLRUN([
  'SELECT COUNT(*) AS jumlah_produk, SUM(stok) AS total_stok FROM produk',
  'SELECT MIN(harga) AS termurah, MAX(harga) AS termahal, ROUND(AVG(harga), 0) AS rata_rata FROM produk',
])}
<h3>Agregat bersama WHERE</h3>
<p><code>WHERE</code> bekerja <b>sebelum</b> agregasi: baris disaring dulu, baru diringkas.</p>
${SQLRUN([
  "SELECT COUNT(*) AS jumlah, AVG(harga) AS rata_rata FROM produk WHERE kategori = 'Makanan'",
  'SELECT SUM(jumlah) AS total_porsi FROM pesanan WHERE tanggal >= \'2024-05-04\'',
])}
<h3>Aturan yang harus diingat</h3>
<ul>
<li>Kueri yang memakai agregat tanpa GROUP BY menghasilkan <b>satu baris</b>.</li>
<li>Kamu tidak boleh mencampur kolom biasa dan agregat dalam SELECT yang sama tanpa GROUP BY (pelajaran berikutnya). Contoh yang bermasalah: <code>SELECT nama, MAX(harga) FROM produk</code>. Sebagian DBMS menolaknya, sebagian lagi (termasuk SQLite) memberi hasil yang sulit diandalkan.</li>
<li>Agregat mengabaikan NULL. Tabel kosong menghasilkan COUNT 0, tetapi SUM, AVG, MIN, dan MAX menjadi NULL.</li>
</ul>
<h3>Studi kasus kecil: omzet</h3>
<p>Tabel pesanan hanya memuat jumlah dan produk, bukan harga. Untuk omzet kita perlu menggabungkan dengan tabel produk memakai <code>JOIN</code> (materi kelas lanjutan). Sebagai gambaran: <code>SELECT SUM(pesanan.jumlah * produk.harga) FROM pesanan JOIN produk ON produk.id = pesanan.produk_id</code>.</p>
${SQLRUN(['SELECT SUM(pesanan.jumlah * produk.harga) AS omzet FROM pesanan JOIN produk ON produk.id = pesanan.produk_id'])}`,
    ringkasan: [
      'COUNT, SUM, AVG, MIN, dan MAX meringkas banyak baris menjadi satu nilai.',
      'WHERE menyaring baris sebelum diringkas, dan agregat tanpa GROUP BY menghasilkan satu baris.',
      'Agregat mengabaikan NULL, kecuali COUNT(*) yang menghitung semua baris.',
    ],
    tugas: `<p>Dalam satu kueri, tampilkan jumlah produk, total stok, harga rata-rata, harga terendah, dan harga tertinggi (berurutan: <code>COUNT(*)</code>, <code>SUM(stok)</code>, <code>AVG(harga)</code>, <code>MIN(harga)</code>, <code>MAX(harga)</code>) dari tabel <code>produk</code>.</p>`,
    ...SQL_LAB('SELECT COUNT(*), SUM(stok), AVG(harga), MIN(harga), MAX(harga) FROM produk'),
  }),

  'k2-m4-b13': MATERI_ART({
    tujuan: 'Kamu bisa meringkas data per kelompok dengan GROUP BY dan memahami aturan kolom yang boleh muncul di SELECT.',
    isi: `
<h3>Ringkasan per kelompok</h3>
<p>Fungsi agregat saja memberi satu angka untuk seluruh tabel. Biasanya kita butuh angka <b>per kelompok</b>: total per kategori, jumlah pesanan per pelanggan, omzet per bulan. Di situlah <code>GROUP BY</code> bekerja: ia membagi baris ke dalam kelompok berdasarkan nilai kolom, lalu agregat dihitung untuk tiap kelompok.</p>
${SQLRUN([
  'SELECT kategori, COUNT(*) AS jumlah_produk, ROUND(AVG(harga)) AS rata_harga FROM produk GROUP BY kategori',
  'SELECT pelanggan_id, COUNT(*) AS jumlah_pesanan, SUM(jumlah) AS total_porsi FROM pesanan GROUP BY pelanggan_id',
])}
<h3>Aturan emas</h3>
<p>Setiap kolom di <code>SELECT</code> harus salah satu dari dua hal: <b>kolom yang ada di GROUP BY</b>, atau <b>fungsi agregat</b>. Itu sebabnya <code>SELECT kategori, COUNT(*) ... GROUP BY kategori</code> valid, sedangkan <code>SELECT nama, COUNT(*) ... GROUP BY kategori</code> tidak (nama mana yang harus ditampilkan untuk satu kelompok berisi tiga produk?).</p>
<h3>Mengelompokkan dengan beberapa kolom</h3>
<p>Kelompok dibentuk dari kombinasi nilai.</p>
${SQLRUN(['SELECT tanggal, COUNT(*) AS jumlah_pesanan FROM pesanan GROUP BY tanggal ORDER BY tanggal'])}
<h3>Urutan klausa lengkap</h3>
<p>Kueri yang sudah kamu kenal sekarang punya urutan baku:</p>
<pre><code>SELECT   kolom, agregat
FROM     tabel
WHERE    syarat baris
GROUP BY kolom
ORDER BY kolom
LIMIT    n</code></pre>
<p>Gunakan urutan ini sebagai kerangka. Kamu tidak harus memakai semuanya setiap kali, tetapi kalau dipakai, urutannya tidak boleh tertukar.</p>
${SQLRUN(["SELECT kategori, SUM(stok) AS total_stok FROM produk WHERE stok > 0 GROUP BY kategori ORDER BY total_stok DESC"])}
<h3>Studi kasus kecil: pelanggan paling aktif</h3>
<p>Untuk mengetahui pelanggan yang paling sering memesan: kelompokkan pesanan per <code>pelanggan_id</code>, hitung jumlahnya, lalu urutkan dari terbanyak dan ambil teratas. Itu gabungan <code>GROUP BY</code>, <code>COUNT</code>, <code>ORDER BY ... DESC</code>, dan <code>LIMIT</code>.</p>`,
    ringkasan: [
      'GROUP BY membagi baris ke dalam kelompok, dan agregat dihitung per kelompok.',
      'Kolom di SELECT harus ada di GROUP BY atau berupa fungsi agregat.',
      'Urutan klausa: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.',
    ],
    tugas: `<p>Hitung total <code>jumlah</code> yang dipesan tiap pelanggan: tampilkan <code>pelanggan_id</code> dan <code>SUM(jumlah)</code> dari <code>pesanan</code>, dikelompokkan per <code>pelanggan_id</code>.</p>`,
    ...SQL_LAB('SELECT pelanggan_id, SUM(jumlah) FROM pesanan GROUP BY pelanggan_id'),
  }),

  'k2-m4-b14': MATERI_ART({
    tujuan: 'Kamu bisa menyaring kelompok hasil GROUP BY dengan HAVING dan membedakannya dari WHERE.',
    isi: `
<h3>Menyaring kelompok, bukan baris</h3>
<p>Bagaimana jika kamu hanya ingin pelanggan yang total pesanannya lebih dari 4? Total itu baru ada <b>setelah</b> pengelompokan, sedangkan <code>WHERE</code> bekerja <b>sebelum</b> pengelompokan dan tidak mengenal hasil agregat. Untuk menyaring kelompok, gunakan <code>HAVING</code>.</p>
${SQLRUN([
  'SELECT pelanggan_id, SUM(jumlah) AS total FROM pesanan GROUP BY pelanggan_id',
  'SELECT pelanggan_id, SUM(jumlah) AS total FROM pesanan GROUP BY pelanggan_id HAVING SUM(jumlah) >= 4',
])}
<h3>WHERE dan HAVING: perbedaannya</h3>
<table>
<tr><th></th><th>WHERE</th><th>HAVING</th></tr>
<tr><td>Disaring</td><td>baris</td><td>kelompok</td></tr>
<tr><td>Waktu kerja</td><td>sebelum GROUP BY</td><td>sesudah GROUP BY</td></tr>
<tr><td>Boleh pakai agregat?</td><td>tidak</td><td>ya</td></tr>
</table>
<p>Keduanya bisa dipakai bersamaan. Pikirkan alurnya: pertama WHERE membuang baris yang tidak relevan, lalu GROUP BY mengelompokkan sisanya, lalu agregat dihitung, kemudian HAVING membuang kelompok yang tidak memenuhi syarat, dan terakhir ORDER BY dan LIMIT diterapkan.</p>
${SQLRUN(["SELECT kategori, COUNT(*) AS jumlah, AVG(harga) AS rata_harga FROM produk WHERE stok > 0 GROUP BY kategori HAVING COUNT(*) >= 2 ORDER BY rata_harga DESC"])}
<p>Kueri ini: (1) membuang produk yang stoknya habis, (2) mengelompokkan per kategori, (3) hanya mempertahankan kategori yang punya minimal 2 produk, dan (4) mengurutkan dari harga rata-rata tertinggi.</p>
<h3>Kesalahan umum</h3>
<ul>
<li>Menaruh agregat di WHERE: <code>WHERE SUM(jumlah) &gt; 4</code> menghasilkan error. Pindahkan ke HAVING.</li>
<li>Menaruh syarat biasa di HAVING padahal bisa di WHERE: <code>HAVING kategori = 'Makanan'</code> berfungsi tetapi lebih lambat. Syarat pada baris lebih baik di WHERE.</li>
</ul>
<h3>Studi kasus kecil: kota unggulan</h3>
<p>Manajer ingin tahu kota mana yang punya lebih dari satu pelanggan. Kuerinya: <code>SELECT kota, COUNT(*) FROM pelanggan GROUP BY kota HAVING COUNT(*) &gt; 1</code>. Hasilnya Bandung dan Jakarta, masing-masing dua pelanggan.</p>`,
    ringkasan: [
      'HAVING menyaring kelompok hasil GROUP BY, WHERE menyaring baris sebelum dikelompokkan.',
      'Fungsi agregat boleh dipakai di HAVING tetapi tidak di WHERE.',
      'Alur eksekusi: WHERE, GROUP BY, agregat, HAVING, ORDER BY, LIMIT.',
    ],
    tugas: `<p>Tampilkan <code>pelanggan_id</code> dan total <code>jumlah</code>-nya hanya untuk pelanggan yang totalnya 4 atau lebih: <code>GROUP BY pelanggan_id HAVING SUM(jumlah) &gt;= 4</code>.</p>`,
    ...SQL_LAB('SELECT pelanggan_id, SUM(jumlah) FROM pesanan GROUP BY pelanggan_id HAVING SUM(jumlah) >= 4'),
  }),

  'k2-m4-b15': MATERI_UJIAN([
    { q: 'Urutan klausa yang benar dalam kueri SQL adalah...',
      options: ['FROM, SELECT, WHERE, ORDER BY', 'SELECT, FROM, WHERE, GROUP BY, ORDER BY', 'SELECT, WHERE, FROM, ORDER BY', 'WHERE, SELECT, FROM, GROUP BY'], answer: 1,
      why: 'Urutan bakunya: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.' },
    { q: 'Cara yang benar mencari pelanggan yang emailnya belum diisi (NULL) adalah...',
      options: ['WHERE email = NULL', "WHERE email = ''", 'WHERE email IS NULL', 'WHERE email == NULL'], answer: 2,
      why: 'NULL tidak bisa dibandingkan dengan =. Gunakan IS NULL atau IS NOT NULL.' },
    { q: "WHERE kategori = 'Minuman' OR kategori = 'Camilan' AND harga < 15000 dibaca sebagai...",
      options: ["(Minuman OR Camilan) AND harga < 15000", "Minuman OR (Camilan AND harga < 15000)", "Hanya Camilan murah", "Hanya Minuman murah"], answer: 1,
      why: 'AND diproses sebelum OR, sehingga Minuman dari harga berapa pun ikut. Gunakan kurung untuk memaksudkan hal lain.' },
    { q: "Pola LIKE '%Goreng%' akan cocok dengan...",
      options: ['Teks yang diawali Goreng saja', 'Teks yang mengandung Goreng di mana pun', 'Teks yang persis Goreng', 'Teks yang diakhiri Goreng saja'], answer: 1,
      why: 'Tanda % di kedua sisi berarti nol atau lebih karakter di depan dan belakang, sehingga kata Goreng boleh berada di mana saja.' },
    { q: 'harga BETWEEN 15000 AND 20000 menyertakan...',
      options: ['Hanya nilai di antara keduanya, tanpa batas', 'Kedua batas ikut termasuk', 'Hanya batas bawah', 'Hanya batas atas'], answer: 1,
      why: 'BETWEEN bersifat inklusif: nilai tepat 15000 dan tepat 20000 ikut tampil.' },
    { q: 'Kueri untuk 3 produk termahal adalah...',
      options: ['SELECT nama FROM produk LIMIT 3 ORDER BY harga', 'SELECT nama FROM produk ORDER BY harga DESC LIMIT 3', 'SELECT TOP 3 FROM produk ORDER harga', 'SELECT nama FROM produk ORDER BY harga LIMIT 3'], answer: 1,
      why: 'ORDER BY harga DESC mengurutkan dari termahal, lalu LIMIT 3 mengambil tiga pertama. ORDER BY harus sebelum LIMIT, dan tanpa DESC hasilnya termurah.' },
    { q: 'Perbedaan utama WHERE dan HAVING adalah...',
      options: ['Tidak ada perbedaan', 'WHERE menyaring baris sebelum GROUP BY, HAVING menyaring kelompok setelahnya', 'HAVING hanya untuk teks', 'WHERE hanya bisa dipakai bersama LIMIT'], answer: 1,
      why: 'WHERE bekerja pada baris sebelum pengelompokan, sedangkan HAVING bekerja pada kelompok hasil agregat.' },
    { q: 'Kueri SELECT kategori, COUNT(*) FROM produk GROUP BY kategori menghasilkan...',
      options: ['Satu baris saja', 'Satu baris per kategori berisi jumlah produknya', 'Semua baris produk', 'Error'], answer: 1,
      why: 'GROUP BY membagi baris per kategori, dan COUNT(*) dihitung untuk tiap kelompok.' },
    { q: 'COUNT(*) dan COUNT(email) pada tabel pelanggan (5 baris, 2 email NULL) berturut-turut menghasilkan...',
      options: ['5 dan 5', '3 dan 3', '5 dan 3', '2 dan 3'], answer: 2,
      why: 'COUNT(*) menghitung semua baris (5), sedangkan COUNT(kolom) mengabaikan NULL sehingga hanya 3.' },
    { q: 'Untuk memberi label "mahal" atau "murah" pada tiap produk di dalam kueri, fitur yang dipakai adalah...',
      options: ['DISTINCT', 'CASE WHEN', 'LIMIT', 'GROUP BY'], answer: 1,
      why: 'CASE WHEN ... THEN ... ELSE ... END membuat nilai bersyarat, seperti if-else di dalam SQL.' },
  ], 'Basic Query'),
});
