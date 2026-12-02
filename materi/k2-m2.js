// Kelas 2 Belajar Dasar SQL, Modul 2: Database Management System.
// Urutan: fungsi DBMS -> pilihan DBMS di industri -> OLTP vs OLAP -> transaksi & ACID -> ujian.
Object.assign(window.MATERI, {
  'k2-m2-b1': A({
    judul: 'Apa Itu DBMS dan Fungsinya',
    tujuan: 'Kamu bisa menjelaskan peran DBMS sebagai perantara aplikasi dan data, serta fungsi-fungsi utamanya.',
    isi: `<h3>DBMS sebagai perantara</h3>
<p><b>Database Management System</b> adalah perangkat lunak yang menyimpan, mengatur, dan melayani akses ke basis data. Aplikasi tidak membaca file data secara langsung; aplikasi mengirim perintah SQL ke DBMS, dan DBMS yang mengurus sisanya.</p>
<h3>Fungsi utama</h3>
<ul><li><b>Penyimpanan dan pengambilan</b> data secara efisien, termasuk indeks agar pencarian cepat.</li>
<li><b>Penegakan aturan</b>: tipe data, constraint, kunci.</li>
<li><b>Kontrol akses bersamaan</b>: banyak pengguna aman bekerja sekaligus.</li>
<li><b>Transaksi</b>: sekumpulan perubahan berhasil semua atau batal semua.</li>
<li><b>Keamanan</b>: pengguna, peran, dan hak akses.</li>
<li><b>Cadangan dan pemulihan</b> (backup &amp; recovery).</li></ul>
<h3>Indeks: mempercepat pencarian</h3>
<p>Indeks bekerja seperti indeks di belakang buku. Tanpa indeks, DBMS membaca semua baris; dengan indeks, DBMS langsung menuju baris yang dicari.</p>
${SQLRUN(['CREATE INDEX idx_pesanan_tanggal ON pesanan(tanggal)', "EXPLAIN QUERY PLAN SELECT * FROM pesanan WHERE tanggal = '2024-05-03'"])}
<p>Rencana kueri menunjukkan DBMS memakai indeks <code>idx_pesanan_tanggal</code> alih-alih membaca seluruh tabel.</p>`,
    ringkasan: ['DBMS adalah perantara antara aplikasi dan data.', 'Fungsinya: penyimpanan, aturan, akses bersamaan, transaksi, keamanan, backup.', 'Indeks mempercepat pencarian seperti indeks buku.'],
    tugas: '<p>Buat indeks bernama <code>idx_produk_kategori</code> pada kolom <code>kategori</code> tabel produk. Hasil diperiksa dari daftar indeks tabel produk.</p>',
    ...SQL_DML('CREATE INDEX idx_produk_kategori ON produk(kategori)', "SELECT name FROM sqlite_master WHERE type = 'index' AND tbl_name = 'produk'"),
  }),

  'k2-m2-b2': A({
    judul: 'Pilihan DBMS di Industri',
    tujuan: 'Kamu mengenal DBMS yang umum di industri, kelebihannya, dan pertimbangan memilihnya.',
    isi: `<h3>DBMS yang sering ditemui</h3>
<table><thead><tr><th>DBMS</th><th>Lisensi</th><th>Ciri dan penggunaan</th></tr></thead><tbody>
<tr><td><b>MySQL / MariaDB</b></td><td>open source</td><td>populer untuk aplikasi web, banyak dipakai startup dan CMS</td></tr>
<tr><td><b>PostgreSQL</b></td><td>open source</td><td>fitur lengkap (JSON, GIS, window function), banyak dipakai untuk analitik dan aplikasi modern</td></tr>
<tr><td><b>Oracle Database</b></td><td>komersial</td><td>perbankan dan perusahaan besar, fitur enterprise</td></tr>
<tr><td><b>Microsoft SQL Server</b></td><td>komersial</td><td>ekosistem Microsoft dan Power BI</td></tr>
<tr><td><b>SQLite</b></td><td>domain publik</td><td>satu file, tanpa server; aplikasi mobile dan belajar</td></tr>
<tr><td><b>BigQuery, Snowflake, Redshift</b></td><td>layanan cloud</td><td>gudang data untuk analitik skala besar</td></tr></tbody></table>
<h3>Pertimbangan memilih</h3>
<ul><li>Jenis beban kerja: transaksi (OLTP) atau analitik (OLAP).</li><li>Ukuran data dan jumlah pengguna.</li><li>Biaya lisensi dan dukungan.</li><li>Keahlian tim dan ekosistem alat yang dipakai.</li><li>Kebutuhan dikelola sendiri atau layanan terkelola cloud (Cloud SQL, Amazon RDS).</li></ul>
${SQLRUN(['SELECT sqlite_version() AS versi_sqlite'])}`,
    ringkasan: ['MySQL dan PostgreSQL adalah DBMS open source paling umum.', 'Oracle dan SQL Server banyak di perusahaan besar; SQLite untuk aplikasi ringan.', 'Pilih berdasarkan beban kerja, ukuran, biaya, keahlian tim, dan model pengelolaan.'],
    tugas: '<p>Tulis fungsi <code>rekomendasi_dbms(kebutuhan)</code> yang mengembalikan <code>"SQLite"</code> untuk <code>"aplikasi mobile"</code>, <code>"PostgreSQL"</code> untuk <code>"aplikasi web open source"</code>, <code>"BigQuery"</code> untuk <code>"analitik skala besar"</code>, dan <code>"Oracle"</code> untuk <code>"perbankan enterprise"</code>. Lainnya <code>None</code>.</p>',
    starter: 'def rekomendasi_dbms(kebutuhan):\n    return None\n\nprint(rekomendasi_dbms("aplikasi mobile"))\n',
    solution: 'def rekomendasi_dbms(kebutuhan):\n    peta = {"aplikasi mobile": "SQLite", "aplikasi web open source": "PostgreSQL",\n            "analitik skala besar": "BigQuery", "perbankan enterprise": "Oracle"}\n    return peta.get(kebutuhan)\n\nprint(rekomendasi_dbms("aplikasi mobile"))\n',
    test: 'assert rekomendasi_dbms("aplikasi mobile") == "SQLite"\nassert rekomendasi_dbms("analitik skala besar") == "BigQuery"\nassert rekomendasi_dbms("game") is None',
  }),

  'k2-m2-b3': A({
    judul: 'OLTP, OLAP, dan Data Warehouse',
    tujuan: 'Kamu bisa membedakan sistem transaksi (OLTP) dan sistem analitik (OLAP) serta peran data warehouse.',
    isi: `<h3>Dua jenis beban kerja</h3>
<table><thead><tr><th>Aspek</th><th>OLTP (transaksi)</th><th>OLAP (analitik)</th></tr></thead><tbody>
<tr><td>Contoh</td><td>kasir, pemesanan, transfer bank</td><td>laporan penjualan tahunan, dashboard</td></tr>
<tr><td>Kueri</td><td>banyak, kecil, cepat (satu baris)</td><td>sedikit, besar (jutaan baris), agregasi</td></tr>
<tr><td>Penyimpanan</td><td>berorientasi baris, ternormalisasi</td><td>berorientasi kolom, sering didenormalisasi</td></tr>
<tr><td>Prioritas</td><td>konsistensi dan kecepatan tulis</td><td>kecepatan baca dan agregasi</td></tr></tbody></table>
<h3>Data warehouse dan ETL</h3>
<p>Laporan berat tidak dijalankan di basis data kasir agar transaksi tidak melambat. Data disalin berkala ke <b>data warehouse</b> lewat proses <b>ETL</b> (Extract, Transform, Load) atau ELT. Di warehouse, data sering disusun sebagai <b>tabel fakta</b> (kejadian, misalnya pesanan) dan <b>tabel dimensi</b> (keterangan, misalnya produk dan pelanggan), yang disebut skema bintang.</p>
${SQLRUN(['CREATE TABLE fakta_penjualan AS SELECT p.tanggal, d.kategori, p.jumlah * d.harga AS omzet FROM pesanan p JOIN produk d ON d.id = p.produk_id', 'SELECT kategori, SUM(omzet) AS omzet FROM fakta_penjualan GROUP BY kategori ORDER BY omzet DESC'])}`,
    ringkasan: ['OLTP melayani banyak transaksi kecil; OLAP melayani agregasi besar.', 'Data warehouse menampung salinan data untuk analitik lewat ETL/ELT.', 'Skema bintang terdiri dari tabel fakta dan tabel dimensi.'],
    tugas: '<p>Tampilkan omzet per tanggal (<code>tanggal</code> dan <code>SUM(p.jumlah * d.harga)</code>) dari pesanan yang digabung dengan produk.</p>',
    ...SQL_LAB('SELECT p.tanggal, SUM(p.jumlah * d.harga) FROM pesanan p JOIN produk d ON d.id = p.produk_id GROUP BY p.tanggal'),
  }),

  'k2-m2-b4': A({
    judul: 'Transaksi dan Prinsip ACID',
    tujuan: 'Kamu bisa menjelaskan transaksi, empat sifat ACID, dan memakai BEGIN, COMMIT, serta ROLLBACK.',
    isi: `<h3>Transaksi</h3>
<p>Transaksi adalah sekumpulan perintah yang diperlakukan sebagai satu kesatuan. Contoh pesanan: kurangi stok <i>dan</i> catat pesanan. Bila salah satu gagal, keduanya harus batal; jangan sampai stok berkurang tanpa pesanan tercatat.</p>
<h3>ACID</h3>
<ul><li><b>Atomicity</b>: semua perintah berhasil atau tidak sama sekali.</li>
<li><b>Consistency</b>: data selalu memenuhi aturan (constraint) sebelum dan sesudah transaksi.</li>
<li><b>Isolation</b>: transaksi yang berjalan bersamaan tidak saling mengganggu.</li>
<li><b>Durability</b>: perubahan yang sudah di-commit tetap tersimpan walau listrik padam.</li></ul>
<h3>Perintah TCL</h3>
<p><code>BEGIN</code> memulai, <code>COMMIT</code> menyimpan permanen, <code>ROLLBACK</code> membatalkan semua perubahan sejak BEGIN.</p>
<pre class="run"><code>import sqlite3
con = sqlite3.connect(":memory:", isolation_level=None)
con.execute("CREATE TABLE rekening (nama TEXT, saldo INTEGER CHECK (saldo >= 0))")
con.execute("INSERT INTO rekening VALUES ('Ani', 100000), ('Budi', 50000)")
try:
    con.execute("BEGIN")
    con.execute("UPDATE rekening SET saldo = saldo + 150000 WHERE nama = 'Budi'")
    con.execute("UPDATE rekening SET saldo = saldo - 150000 WHERE nama = 'Ani'")  # melanggar CHECK
    con.execute("COMMIT")
except sqlite3.IntegrityError as e:
    con.execute("ROLLBACK")
    print("Transfer dibatalkan:", e)
print(con.execute("SELECT * FROM rekening").fetchall())</code></pre>
<p>Karena saldo Ani tidak cukup, seluruh transfer dibatalkan dan saldo Budi pun kembali seperti semula.</p>`,
    ringkasan: ['Transaksi menyatukan beberapa perintah menjadi satu kesatuan.', 'ACID: atomicity, consistency, isolation, durability.', 'BEGIN memulai, COMMIT menyimpan, ROLLBACK membatalkan.'],
    tugas: '<p>Tulis fungsi <code>transfer(con, dari, ke, jumlah)</code> yang memindahkan saldo dalam satu transaksi. Bila gagal karena constraint, lakukan ROLLBACK dan kembalikan <code>False</code>; bila berhasil kembalikan <code>True</code>. Koneksi dibuat dengan <code>isolation_level=None</code>.</p>',
    starter: 'import sqlite3\n\ndef transfer(con, dari, ke, jumlah):\n    con.execute("UPDATE rekening SET saldo = saldo + ? WHERE nama = ?", (jumlah, ke))\n    return True\n\ncon = sqlite3.connect(":memory:", isolation_level=None)\ncon.execute("CREATE TABLE rekening (nama TEXT, saldo INTEGER CHECK (saldo >= 0))")\ncon.execute("INSERT INTO rekening VALUES (\'Ani\', 100000), (\'Budi\', 50000)")\nprint(transfer(con, "Ani", "Budi", 150000), con.execute("SELECT * FROM rekening").fetchall())\n',
    solution: 'import sqlite3\n\ndef transfer(con, dari, ke, jumlah):\n    try:\n        con.execute("BEGIN")\n        con.execute("UPDATE rekening SET saldo = saldo + ? WHERE nama = ?", (jumlah, ke))\n        con.execute("UPDATE rekening SET saldo = saldo - ? WHERE nama = ?", (jumlah, dari))\n        con.execute("COMMIT")\n        return True\n    except sqlite3.IntegrityError:\n        con.execute("ROLLBACK")\n        return False\n\ncon = sqlite3.connect(":memory:", isolation_level=None)\ncon.execute("CREATE TABLE rekening (nama TEXT, saldo INTEGER CHECK (saldo >= 0))")\ncon.execute("INSERT INTO rekening VALUES (\'Ani\', 100000), (\'Budi\', 50000)")\nprint(transfer(con, "Ani", "Budi", 150000), con.execute("SELECT * FROM rekening").fetchall())\n',
    test: 'import sqlite3\nc = sqlite3.connect(":memory:", isolation_level=None)\nc.execute("CREATE TABLE rekening (nama TEXT, saldo INTEGER CHECK (saldo >= 0))")\nc.execute("INSERT INTO rekening VALUES (\'Ani\', 100000), (\'Budi\', 50000)")\nassert transfer(c, "Ani", "Budi", 150000) is False\nassert c.execute("SELECT saldo FROM rekening ORDER BY nama").fetchall() == [(100000,), (50000,)]\nassert transfer(c, "Ani", "Budi", 30000) is True\nassert c.execute("SELECT saldo FROM rekening ORDER BY nama").fetchall() == [(70000,), (80000,)]',
  }),

  'k2-m2-b5': UJI('Database Management System', [
    ['Fungsi DBMS yang membuat pencarian baris tertentu menjadi cepat adalah...', ['Indeks', 'Backup', 'ROLLBACK', 'Alias'], 0, 'Indeks memungkinkan DBMS langsung menuju baris tanpa membaca seluruh tabel.'],
    ['DBMS satu file tanpa server yang cocok untuk aplikasi mobile adalah...', ['Oracle', 'SQLite', 'SQL Server', 'BigQuery'], 1, 'SQLite tertanam di aplikasi dan tidak butuh server terpisah.'],
    ['DBMS open source yang dikenal kaya fitur seperti JSON dan GIS adalah...', ['PostgreSQL', 'Excel', 'Redis', 'Power BI'], 0, 'PostgreSQL mendukung banyak tipe data dan fitur lanjutan.'],
    ['Sistem kasir yang mencatat ribuan transaksi kecil per menit termasuk...', ['OLAP', 'OLTP', 'Data lake', 'ETL'], 1, 'OLTP melayani banyak transaksi kecil yang harus cepat dan konsisten.'],
    ['Proses menyalin data dari sistem transaksi ke data warehouse disebut...', ['ACID', 'ETL', 'DDL', 'JOIN'], 1, 'Extract, Transform, Load memindahkan dan membentuk data untuk analitik.'],
    ['Sifat ACID yang menjamin semua perintah berhasil atau batal semua adalah...', ['Atomicity', 'Consistency', 'Isolation', 'Durability'], 0, 'Atomicity memperlakukan transaksi sebagai satu kesatuan yang tidak terpecah.'],
    ['Perintah untuk membatalkan semua perubahan sejak BEGIN adalah...', ['COMMIT', 'ROLLBACK', 'DELETE', 'DROP'], 1, 'ROLLBACK mengembalikan data ke keadaan sebelum transaksi.'],
    ['Sifat ACID yang menjamin data tetap ada setelah commit walau listrik padam adalah...', ['Isolation', 'Durability', 'Atomicity', 'Consistency'], 1, 'Durability berarti perubahan yang di-commit tersimpan permanen.'],
  ]),
});
