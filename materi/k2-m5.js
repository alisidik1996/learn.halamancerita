// Kelas 2 (SQL), Modul 5: Penutup (1 artikel + 1 ujian akhir).
Object.assign(window.MATERI, {
  'k2-m5-b1': MATERI_ART({
    tujuan: 'Kamu bisa merangkum seluruh isi kelas SQL, memakainya untuk menjawab pertanyaan bisnis nyata, dan tahu topik lanjutan yang perlu dipelajari berikutnya.',
    isi: `
<h3>Yang sudah kamu kuasai</h3>
<ul>
<li><b>Konsep</b>: data, basis data, tabel, primary key dan foreign key, relasi, DBMS, dan transaksi (ACID).</li>
<li><b>DDL</b>: <code>CREATE TABLE</code> dengan constraint, <code>ALTER TABLE</code>, dan <code>DROP TABLE</code>.</li>
<li><b>DML</b>: <code>INSERT</code>, <code>UPDATE</code>, dan <code>DELETE</code> (dengan WHERE yang cermat).</li>
<li><b>Query</b>: <code>SELECT</code>, alias, <code>WHERE</code>, <code>AND/OR/NOT</code>, <code>IN</code>, <code>BETWEEN</code>, <code>LIKE</code>, <code>IS NULL</code>, <code>ORDER BY</code>, <code>LIMIT/OFFSET</code>, <code>DISTINCT</code>, fungsi skalar, <code>CASE</code>.</li>
<li><b>Agregasi</b>: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>, <code>GROUP BY</code>, dan <code>HAVING</code>.</li>
</ul>
<h3>Studi kasus: laporan mingguan Kedai</h3>
<p>Pemilik Kedai meminta tiga hal untuk laporan mingguannya. Perhatikan cara menerjemahkan tiap permintaan menjadi kueri: tulis dulu pertanyaannya dalam bahasa sehari-hari, tentukan tabel, kolom, syarat, pengelompokan, dan urutan, baru tulis SQL-nya.</p>
<p><b>Permintaan 1</b>: "Produk apa saja yang perlu segera diisi ulang (stok 20 atau kurang), dari yang paling sedikit?"</p>
<p><b>Permintaan 2</b>: "Berapa nilai persediaan (harga dikali stok) per kategori, dari yang terbesar?"</p>
<p><b>Permintaan 3</b>: "Pelanggan mana yang pernah memesan lebih dari dua kali, dan berapa total porsinya?"</p>
${SQLRUN([
  'SELECT nama, stok FROM produk WHERE stok <= 20 ORDER BY stok ASC',
  'SELECT kategori, SUM(harga * stok) AS nilai_persediaan FROM produk GROUP BY kategori ORDER BY nilai_persediaan DESC',
  'SELECT pelanggan_id, COUNT(*) AS jumlah_pesanan, SUM(jumlah) AS total_porsi FROM pesanan GROUP BY pelanggan_id HAVING COUNT(*) > 2',
])}
<p>Setiap kueri di atas memakai kerangka yang sama: pilih kolom, saring baris, kelompokkan bila perlu, saring kelompok bila perlu, lalu urutkan. Itulah pola yang akan kamu pakai berulang-ulang.</p>
<h3>Kebiasaan yang membedakan analis yang andal</h3>
<ol>
<li><b>Mulai dari pertanyaan</b>, bukan dari tabel.</li>
<li><b>Bangun kueri bertahap</b>: mulai dari SELECT sederhana, lalu tambah WHERE, GROUP BY, dan seterusnya, sambil memeriksa hasil di tiap langkah.</li>
<li><b>Periksa kewajaran hasil</b>: apakah jumlahnya masuk akal? Apakah ada NULL yang memengaruhi hitungan?</li>
<li><b>Hati-hati dengan perubahan data</b>: uji dulu dengan SELECT, pakai transaksi, dan buat cadangan.</li>
<li><b>Tulis kueri yang mudah dibaca</b>: huruf kapital untuk kata kunci, baris terpisah, komentar seperlunya.</li>
</ol>
<h3>Langkah berikutnya</h3>
<ul>
<li><b>JOIN</b>: menggabungkan beberapa tabel, misalnya pesanan dengan nama pelanggan dan produk. Kamu sudah melihat sekilas contohnya.</li>
<li><b>Subquery dan CTE</b>: kueri di dalam kueri untuk pertanyaan yang lebih bertingkat.</li>
<li><b>Window function</b>: peringkat, total berjalan, dan perbandingan dengan baris sebelumnya.</li>
<li><b>Indeks dan optimasi</b>: membuat kueri cepat pada tabel besar.</li>
<li><b>Normalisasi dan perancangan basis data</b>: menyusun tabel yang rapi sejak awal.</li>
<li><b>SQL dengan Python dan pandas</b>: membaca hasil kueri langsung ke DataFrame untuk dianalisis dan divisualisasikan.</li>
</ul>
<p>Cara terbaik melanjutkan: cari dataset yang kamu minati, muat ke SQLite, lalu ajukan sepuluh pertanyaan dan jawab satu per satu dengan SQL. Kemampuan SQL tumbuh dari latihan menjawab pertanyaan nyata, bukan dari menghafal sintaks.</p>`,
    ringkasan: [
      'Kamu sudah menguasai konsep basis data, DDL, DML, kueri dasar, agregasi, GROUP BY, dan HAVING.',
      'Terjemahkan pertanyaan bisnis ke SQL dengan kerangka: pilih kolom, saring, kelompokkan, saring kelompok, urutkan.',
      'Langkah berikutnya: JOIN, subquery, window function, indeks, dan SQL bersama Python.',
    ],
    tugas: `<p>Tampilkan <code>kategori</code> dan total <code>stok</code>-nya (<code>SUM(stok)</code>) untuk produk yang masih ada stok (<code>stok &gt; 0</code>), hanya untuk kategori dengan total stok minimal 50, diurutkan dari total stok terbesar.</p>`,
    ...SQL_LAB('SELECT kategori, SUM(stok) AS total_stok FROM produk WHERE stok > 0 GROUP BY kategori HAVING SUM(stok) >= 50 ORDER BY total_stok DESC', { urut: true }),
  }),

  'k2-m5-b2': MATERI_UJIAN([
    { q: 'Kolom yang nilainya unik untuk tiap baris dan dipakai sebagai pengenal disebut...',
      options: ['Foreign key', 'Primary key', 'Alias', 'Indeks'], answer: 1,
      why: 'Primary key mengenali tiap baris secara unik dan tidak boleh kosong.' },
    { q: 'Prinsip ACID yang menjamin semua langkah transaksi berhasil atau semuanya dibatalkan adalah...',
      options: ['Atomicity', 'Isolation', 'Durability', 'Consistency'], answer: 0,
      why: 'Atomicity membuat transaksi bersifat semua-atau-tidak-sama-sekali.' },
    { q: 'Perintah yang menghapus tabel beserta seluruh isinya adalah...',
      options: ['DELETE FROM tabel', 'TRUNCATE baris', 'DROP TABLE tabel', 'REMOVE tabel'], answer: 2,
      why: 'DROP TABLE menghapus struktur dan data. DELETE hanya menghapus baris dan tabel tetap ada.' },
    { q: 'Kolom ber-constraint NOT NULL berarti...',
      options: ['Kolom tidak boleh berisi angka', 'Kolom harus unik', 'Kolom wajib terisi', 'Kolom selalu bernilai 0'], answer: 2,
      why: 'NOT NULL menolak baris yang kolom tersebut kosong.' },
    { q: "Hasil dari SELECT nama FROM pelanggan WHERE email = NULL adalah...",
      options: ['Semua pelanggan tanpa email', 'Tidak ada baris karena perbandingan dengan NULL tidak benar', 'Error sintaks', 'Semua pelanggan'], answer: 1,
      why: 'Perbandingan dengan NULL memakai = menghasilkan "tidak diketahui", bukan benar. Gunakan IS NULL.' },
    { q: 'Mengapa UPDATE atau DELETE tanpa WHERE berbahaya?',
      options: ['Karena selalu error', 'Karena berlaku untuk semua baris di tabel', 'Karena hanya baris pertama berubah', 'Karena menghapus tabel'], answer: 1,
      why: 'Tanpa WHERE tidak ada penyaring, sehingga seluruh baris terpengaruh.' },
    { q: "Untuk mengambil nama produk yang mengandung kata 'Goreng', syarat yang tepat adalah...",
      options: ["nama = 'Goreng'", "nama LIKE '%Goreng%'", "nama IN 'Goreng'", "nama BETWEEN 'Goreng'"], answer: 1,
      why: "LIKE dengan % di kedua sisi mencocokkan kata di mana pun dalam teks." },
    { q: 'Kueri yang menampilkan jumlah produk per kategori adalah...',
      options: ['SELECT kategori, COUNT(*) FROM produk', 'SELECT kategori, COUNT(*) FROM produk GROUP BY kategori', 'SELECT COUNT(kategori) FROM produk WHERE kategori', 'SELECT DISTINCT kategori, COUNT FROM produk'], answer: 1,
      why: 'GROUP BY kategori membentuk kelompok per kategori, dan COUNT(*) dihitung untuk tiap kelompok.' },
    { q: 'Untuk menampilkan hanya kategori dengan jumlah produk lebih dari 2 setelah GROUP BY, gunakan...',
      options: ['WHERE COUNT(*) > 2', 'HAVING COUNT(*) > 2', 'LIMIT 2', 'ORDER BY COUNT(*) > 2'], answer: 1,
      why: 'Syarat pada hasil agregat ditulis di HAVING, karena WHERE bekerja sebelum pengelompokan.' },
    { q: 'Cara paling aman memasukkan nilai dari input pengguna ke kueri dari kode Python adalah...',
      options: ['Menyambung teks kueri dengan input', 'Memakai tanda ? sebagai parameter', 'Mengubah semuanya jadi huruf besar', 'Menghapus tanda kutip dari input'], answer: 1,
      why: 'Kueri berparameter memperlakukan input sebagai data, bukan perintah, sehingga aman dari SQL injection.' },
  ], 'akhir Belajar Dasar SQL'),
});
