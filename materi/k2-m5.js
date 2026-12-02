// Kelas 2 Belajar Dasar SQL, Modul 5: Penutup.
Object.assign(window.MATERI, {
  'k2-m5-b1': A({
    judul: 'Rangkuman Kelas SQL dan Langkah Selanjutnya',
    tujuan: 'Kamu bisa merangkum konsep SQL yang sudah dipelajari dan tahu topik lanjutan berikutnya.',
    isi: `<h3>Rangkuman</h3>
<table><thead><tr><th>Topik</th><th>Inti</th></tr></thead><tbody>
<tr><td>Basis data</td><td>tabel, baris, kolom, tipe data, primary key, foreign key, relasi 1:1, 1:N, M:N, ERD</td></tr>
<tr><td>DBMS</td><td>fungsi DBMS, MySQL/PostgreSQL/Oracle/SQL Server/SQLite, OLTP vs OLAP, transaksi ACID</td></tr>
<tr><td>Teori SQL</td><td>DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), DQL, DCL, TCL, constraint</td></tr>
<tr><td>Basic query</td><td>SELECT, WHERE, AND/OR/IN/BETWEEN, LIKE, NULL, ORDER BY, LIMIT/OFFSET, DISTINCT, agregat, GROUP BY/HAVING, JOIN</td></tr></tbody></table>
<h3>Topik lanjutan</h3>
<ul><li>JOIN lengkap: LEFT, RIGHT, FULL, SELF JOIN.</li><li>Subquery dan CTE (<code>WITH</code>).</li><li>Window function: <code>ROW_NUMBER</code>, <code>RANK</code>, <code>SUM() OVER</code>.</li><li>Normalisasi dan desain skema.</li><li>Optimasi kueri dan indeks.</li></ul>
${SQLRUN(['WITH belanja AS (SELECT pelanggan_id, SUM(jumlah) AS item FROM pesanan GROUP BY pelanggan_id) SELECT c.nama, b.item FROM belanja b JOIN pelanggan c ON c.id = b.pelanggan_id ORDER BY b.item DESC'])}
<p>Contoh di atas memakai CTE (<code>WITH</code>), salah satu topik lanjutan yang membuat kueri panjang lebih mudah dibaca.</p>`,
    ringkasan: ['Kelas ini mencakup basis data, DBMS, teori SQL, dan basic query.', 'JOIN, agregat, dan GROUP BY adalah alat utama analisis dengan SQL.', 'Lanjutkan ke JOIN lengkap, subquery, CTE, window function, dan desain skema.'],
    tugas: '<p>Tampilkan <code>nama</code> produk yang belum pernah dipesan memakai <code>WHERE id NOT IN (SELECT produk_id FROM pesanan)</code>.</p>',
    ...SQL_LAB('SELECT nama FROM produk WHERE id NOT IN (SELECT produk_id FROM pesanan)'),
  }),

  'k2-m5-b2': UJI('Penutup Kelas Belajar Dasar SQL', [
    ['Kolom yang menghubungkan pesanan ke pelanggan disebut...', ['Primary key', 'Foreign key', 'Alias', 'Indeks'], 1, 'Foreign key merujuk primary key tabel lain.'],
    ['Sifat ACID yang menjamin transfer uang tidak berhenti di tengah adalah...', ['Atomicity', 'Durability', 'Isolation', 'Consistency'], 0, 'Atomicity membuat semua langkah berhasil atau batal semua.'],
    ['Perintah DDL untuk menambah kolom adalah...', ['INSERT', 'ALTER TABLE ... ADD COLUMN', 'UPDATE', 'GRANT'], 1, 'ALTER TABLE mengubah struktur tabel.'],
    ['Kueri untuk tiga produk termahal adalah...', ['SELECT * FROM produk LIMIT 3', 'SELECT * FROM produk ORDER BY harga DESC LIMIT 3', 'SELECT * FROM produk ORDER BY harga LIMIT 3', 'SELECT TOP harga FROM produk'], 1, 'Urutkan turun berdasarkan harga lalu ambil 3 baris.'],
    ['Agar hanya kategori dengan rata-rata harga di atas 15000 yang tampil, dipakai...', ['WHERE AVG(harga) > 15000', 'HAVING AVG(harga) > 15000', 'ORDER BY AVG(harga)', 'LIMIT 15000'], 1, 'Kondisi pada agregat ditulis di HAVING.'],
    ['Cara mencegah SQL injection adalah...', ['Menyambung teks masukan ke kueri', 'Memakai kueri berparameter', 'Menghapus WHERE', 'Memakai SELECT *'], 1, 'Nilai dikirim terpisah sehingga tidak dibaca sebagai perintah.'],
  ]),
});
