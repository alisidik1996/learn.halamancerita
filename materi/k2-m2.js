// Kelas 2 (SQL), Modul 2: Database Management System (4 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k2-m2-b1': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan apa itu DBMS, fungsi-fungsi utamanya, dan bagaimana ia berada di antara aplikasi dan data.',
    isi: `
<h3>Perantara antara aplikasi dan data</h3>
<p><b>DBMS</b> (Database Management System) adalah perangkat lunak yang mengelola basis data. Aplikasi tidak membaca berkas data secara langsung. Aplikasi mengirim perintah SQL ke DBMS, lalu DBMS yang mencari, mengubah, dan mengembalikan datanya.</p>
<pre><code>Aplikasi / analis  --SQL-->  DBMS  --baca/tulis-->  Berkas data di disk</code></pre>
<p>Analogi sederhananya perpustakaan: buku (data) disimpan di rak, sedangkan pustakawan (DBMS) yang tahu letak buku, mencatat peminjaman, dan menjaga agar tidak ada dua orang meminjam buku yang sama pada saat yang sama. Kamu cukup meminta, pustakawan yang bekerja.</p>
<h3>Tugas utama DBMS</h3>
<ul>
<li><b>Penyimpanan dan pengambilan data</b>: menyimpan tabel secara efisien dan menemukan baris dengan cepat, termasuk memakai indeks.</li>
<li><b>Menjalankan SQL</b>: menerjemahkan kueri menjadi langkah-langkah yang efisien.</li>
<li><b>Menjaga integritas</b>: menegakkan aturan seperti primary key unik, foreign key valid, dan kolom wajib terisi.</li>
<li><b>Mengatur akses bersamaan</b>: banyak pengguna bisa membaca dan menulis tanpa merusak data satu sama lain.</li>
<li><b>Keamanan</b>: mengatur siapa boleh membaca atau mengubah apa.</li>
<li><b>Pencadangan dan pemulihan</b>: menyelamatkan data bila terjadi kegagalan.</li>
</ul>
<h3>Contoh: DBMS mencatat strukturnya sendiri</h3>
<p>Setiap DBMS menyimpan informasi tentang basis datanya (metadata). Di SQLite tabel itu bernama <code>sqlite_master</code>.</p>
${SQLRUN(["SELECT type, name FROM sqlite_master WHERE type = 'table' ORDER BY name"])}
<p>Kamu bertanya kepada DBMS menggunakan SQL yang sama untuk membaca data biasa maupun tentang struktur datanya.</p>
<h3>Contoh: DBMS menegakkan aturan</h3>
<p>Primary key harus unik. Coba memasukkan dua baris dengan id yang sama, dan lihat DBMS menolaknya.</p>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE produk (id INTEGER PRIMARY KEY, nama TEXT)")
db.execute("INSERT INTO produk VALUES (1, 'Kopi Susu')")
try:
    db.execute("INSERT INTO produk VALUES (1, 'Teh Tarik')")       # id kembar
except sqlite3.IntegrityError as e:
    print("Ditolak DBMS:", e)
print(db.execute("SELECT * FROM produk").fetchall())</code></pre>
<p>Aturan ditegakkan oleh DBMS, bukan oleh kehati-hatian pengguna. Itulah mengapa data di basis data lebih terpercaya dibanding berkas biasa.</p>`,
    ringkasan: [
      'DBMS adalah perangkat lunak perantara yang mengelola basis data, dan aplikasi berbicara kepadanya lewat SQL.',
      'Tugasnya meliputi penyimpanan, menjalankan kueri, menjaga integritas, akses bersamaan, keamanan, dan pencadangan.',
      'DBMS menegakkan aturan seperti primary key unik sehingga data lebih terpercaya.',
    ],
    tugas: `<p>Tampilkan nama semua tabel di basis data Kedai yang diurutkan abjad: <code>SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name</code>.</p>`,
    ...SQL_LAB("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name", { urut: true }),
  }),

  'k2-m2-b2': MATERI_ART({
    tujuan: 'Kamu mengenal DBMS yang populer, perbedaan karakternya, dan bisa memilih yang cocok untuk kebutuhan tertentu.',
    isi: `
<h3>Pilihan yang umum</h3>
<ul>
<li><b>SQLite</b>: ringan, berupa satu berkas, tanpa server. Dipakai di aplikasi ponsel, browser, dan prototipe. Tidak cocok untuk banyak penulis bersamaan.</li>
<li><b>MySQL / MariaDB</b>: sangat populer untuk aplikasi web dan situs. Mudah dipasang dan banyak dukungan hosting.</li>
<li><b>PostgreSQL</b>: sumber terbuka dengan fitur sangat lengkap dan patuh standar SQL. Disukai untuk analisis dan aplikasi kompleks.</li>
<li><b>Microsoft SQL Server</b>: produk Microsoft, kuat di lingkungan perusahaan dan terintegrasi dengan alat Microsoft.</li>
<li><b>Oracle Database</b>: dipakai korporasi besar, perbankan, dan telekomunikasi. Berlisensi komersial.</li>
<li><b>Gudang data cloud</b> (BigQuery, Snowflake, Redshift): dirancang untuk analisis data sangat besar, memakai SQL juga.</li>
</ul>
<h3>Cara memilih</h3>
<p>Pertimbangkan beberapa hal: skala data dan jumlah pengguna, kebutuhan fitur, biaya lisensi, keahlian tim, dan dukungan layanan cloud. Tidak ada jawaban tunggal. Untuk belajar dan proyek kecil, SQLite atau PostgreSQL sudah sangat memadai. Untuk analisis data besar di perusahaan, kamu kemungkinan akan bertemu gudang data cloud.</p>
<h3>Contoh: aturan kasar memilih DBMS</h3>
<pre class="run"><code>def pilih_dbms(pengguna_bersamaan, data_gb, analisis_besar):
    if analisis_besar:
        return "gudang data cloud"
    if pengguna_bersamaan &lt;= 1 and data_gb &lt; 1:
        return "SQLite"
    return "PostgreSQL atau MySQL"

print(pilih_dbms(1, 0.1, False))
print(pilih_dbms(500, 20, False))
print(pilih_dbms(10, 5000, True))</code></pre>
<p>Ini hanya pegangan awal. Dalam praktik, keputusan dipengaruhi hal lain seperti anggaran dan alat yang sudah dipakai perusahaan.</p>
<h3>Yang tetap sama</h3>
<p>Apa pun DBMS-nya, <code>SELECT</code>, <code>WHERE</code>, <code>GROUP BY</code>, dan <code>ORDER BY</code> berfungsi dengan cara yang hampir sama. Karena itu belajar SQL sekali memberimu modal untuk bekerja dengan banyak DBMS.</p>`,
    ringkasan: [
      'DBMS populer: SQLite, MySQL, PostgreSQL, SQL Server, Oracle, dan gudang data cloud.',
      'Memilih DBMS bergantung pada skala, fitur, biaya, dan keahlian tim.',
      'Inti SQL berlaku hampir sama di semua DBMS.',
    ],
    tugas: `<p>Lengkapi <code>pilih_dbms(pengguna_bersamaan, data_gb, analisis_besar)</code>: bila <code>analisis_besar</code> benar kembalikan <code>"gudang data cloud"</code>; bila pengguna paling banyak 1 dan data kurang dari 1 GB kembalikan <code>"SQLite"</code>; selain itu <code>"PostgreSQL atau MySQL"</code>.</p>`,
    starter: `def pilih_dbms(pengguna_bersamaan, data_gb, analisis_besar):
    return None

print(pilih_dbms(1, 0.1, False))
`,
    solution: `def pilih_dbms(pengguna_bersamaan, data_gb, analisis_besar):
    if analisis_besar:
        return "gudang data cloud"
    if pengguna_bersamaan <= 1 and data_gb < 1:
        return "SQLite"
    return "PostgreSQL atau MySQL"

print(pilih_dbms(1, 0.1, False))
`,
    test: `assert pilih_dbms(1, 0.1, False) == "SQLite"
assert pilih_dbms(500, 20, False) == "PostgreSQL atau MySQL"
assert pilih_dbms(10, 5000, True) == "gudang data cloud"
assert pilih_dbms(1, 1, False) == "PostgreSQL atau MySQL", "1 GB belum dianggap kecil"`,
  }),

  'k2-m2-b3': MATERI_ART({
    tujuan: 'Kamu memahami perbedaan DBMS client-server dan embedded, serta bisa membuat tabel dan mengisi data lewat modul sqlite3.',
    isi: `
<h3>Dua cara DBMS bekerja</h3>
<p><b>Client-server</b>: DBMS berjalan sebagai program (server) yang terpisah, biasanya di komputer lain. Aplikasi (client) terhubung lewat jaringan dengan alamat, nama pengguna, dan kata sandi. Cara ini dipakai MySQL dan PostgreSQL. Cocok untuk banyak pengguna bersamaan karena server mengatur semuanya.</p>
<p><b>Embedded</b> (tertanam): DBMS berupa pustaka yang menjadi bagian dari aplikasi, dan datanya satu berkas. Itulah SQLite. Tidak ada server yang harus dinyalakan, sehingga sangat praktis, tetapi tidak dirancang untuk banyak penulis sekaligus.</p>
<h3>Alur memakai basis data dari kode</h3>
<ol>
<li><b>Terhubung</b> ke basis data (<code>connect</code>).</li>
<li><b>Mengirim perintah SQL</b> lewat koneksi (<code>execute</code>).</li>
<li><b>Mengambil hasil</b> (<code>fetchall</code> atau <code>fetchone</code>).</li>
<li><b>Menyimpan perubahan</b> (<code>commit</code>) bila ada perubahan data.</li>
<li><b>Menutup koneksi</b> bila sudah selesai.</li>
</ol>
<h3>Contoh: membuat tabel, mengisi, dan membaca</h3>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")            # basis data sementara di memori
db.execute("CREATE TABLE catatan (id INTEGER PRIMARY KEY, isi TEXT)")

db.execute("INSERT INTO catatan (isi) VALUES ('belajar SQL')")
db.executemany("INSERT INTO catatan (isi) VALUES (?)", [("latihan SELECT",), ("latihan WHERE",)])
db.commit()

for baris in db.execute("SELECT id, isi FROM catatan"):
    print(baris)
print("Jumlah:", db.execute("SELECT COUNT(*) FROM catatan").fetchone()[0])</code></pre>
<p><code>:memory:</code> membuat basis data yang hilang setelah program selesai, cocok untuk latihan. Bila diganti nama berkas seperti <code>"kedai.db"</code>, datanya tersimpan permanen di berkas itu. Metode <code>executemany</code> menjalankan satu perintah berulang dengan banyak nilai sekaligus.</p>
<h3>Mengambil hasil</h3>
<p><code>fetchall()</code> mengembalikan semua baris sebagai list, <code>fetchone()</code> hanya satu baris. Hasilnya tuple, jadi kolom pertama adalah indeks 0.</p>`,
    ringkasan: [
      'Client-server memakai server terpisah untuk banyak pengguna, embedded seperti SQLite berupa pustaka dalam aplikasi.',
      'Alur dasar: connect, execute, fetch, commit, close.',
      'executemany dan tanda ? memudahkan memasukkan banyak baris dengan aman.',
    ],
    tugas: `<p>Buat tabel <code>buku (id INTEGER PRIMARY KEY, judul TEXT)</code> di <code>db</code>, isi dengan tiga judul memakai <code>executemany</code>, lalu simpan jumlah barisnya di <code>jumlah</code>.</p>`,
    starter: `import sqlite3

db = sqlite3.connect(":memory:")
judul = [("SQL Dasar",), ("Python untuk Data",), ("Statistik Ringan",)]
jumlah = None
print(jumlah)
`,
    solution: `import sqlite3

db = sqlite3.connect(":memory:")
judul = [("SQL Dasar",), ("Python untuk Data",), ("Statistik Ringan",)]
db.execute("CREATE TABLE buku (id INTEGER PRIMARY KEY, judul TEXT)")
db.executemany("INSERT INTO buku (judul) VALUES (?)", judul)
jumlah = db.execute("SELECT COUNT(*) FROM buku").fetchone()[0]
print(jumlah)
`,
    test: `assert jumlah == 3, "tabel buku harus berisi 3 baris"
assert [b[0] for b in db.execute("SELECT judul FROM buku ORDER BY id")] == ["SQL Dasar", "Python untuk Data", "Statistik Ringan"]`,
  }),

  'k2-m2-b4': MATERI_ART({
    tujuan: 'Kamu memahami transaksi dan prinsip ACID, serta bisa memakai commit dan rollback agar perubahan data tetap konsisten.',
    isi: `
<h3>Semua berhasil, atau tidak sama sekali</h3>
<p>Bayangkan transfer uang Rp 100.000 dari rekening A ke B. Ada dua langkah: kurangi saldo A, tambah saldo B. Bagaimana kalau listrik padam tepat setelah langkah pertama? Uang hilang di tengah jalan. Karena itu langkah-langkah yang saling bergantung dibungkus dalam satu <b>transaksi</b>: kumpulan operasi yang dianggap satu kesatuan, yang berhasil seluruhnya atau dibatalkan seluruhnya.</p>
<h3>Prinsip ACID</h3>
<ul>
<li><b>Atomicity (atomik)</b>: semua langkah berhasil atau tak satu pun berlaku.</li>
<li><b>Consistency (konsisten)</b>: setelah transaksi, data tetap memenuhi aturan (misalnya saldo tidak negatif).</li>
<li><b>Isolation (terisolasi)</b>: transaksi yang berjalan bersamaan tidak saling mengganggu.</li>
<li><b>Durability (tahan lama)</b>: data yang sudah di-commit tidak hilang walau sistem mati.</li>
</ul>
<h3>Perintah transaksi</h3>
<ul>
<li><code>BEGIN</code>: mulai transaksi (di sqlite3 Python otomatis dimulai saat ada perubahan data).</li>
<li><code>COMMIT</code>: simpan semua perubahan secara permanen.</li>
<li><code>ROLLBACK</code>: batalkan semua perubahan sejak transaksi dimulai.</li>
</ul>
<h3>Contoh: transfer saldo dengan rollback</h3>
<pre class="run"><code>import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE akun (nama TEXT PRIMARY KEY, saldo INTEGER)")
db.executemany("INSERT INTO akun VALUES (?, ?)", [("A", 500000), ("B", 100000)])
db.commit()

def transfer(db, dari, ke, jumlah):
    try:
        db.execute("UPDATE akun SET saldo = saldo - ? WHERE nama = ?", (jumlah, dari))
        saldo = db.execute("SELECT saldo FROM akun WHERE nama = ?", (dari,)).fetchone()[0]
        if saldo &lt; 0:
            raise ValueError("saldo tidak cukup")
        db.execute("UPDATE akun SET saldo = saldo + ? WHERE nama = ?", (jumlah, ke))
        db.commit()                      # semua langkah berhasil: simpan
        return True
    except Exception as e:
        db.rollback()                    # ada masalah: batalkan semua
        print("Dibatalkan:", e)
        return False

print(transfer(db, "A", "B", 100000))
print(transfer(db, "A", "B", 900000))
print(db.execute("SELECT * FROM akun ORDER BY nama").fetchall())</code></pre>
<p>Transfer pertama berhasil. Transfer kedua gagal karena saldo A tidak cukup, dan <code>rollback</code> mengembalikan saldo A seperti sebelum langkah pertama transfer itu dijalankan. Jumlah uang total tetap Rp 600.000.</p>
<h3>Studi kasus kecil: pesanan dan stok</h3>
<p>Saat pelanggan memesan di toko online, sistem harus (1) menambah baris di tabel pesanan dan (2) mengurangi stok produk. Bila hanya salah satu yang berhasil, pesanan tercatat tanpa mengurangi stok, atau stok berkurang tanpa pesanan. Membungkus keduanya dalam satu transaksi mencegah data yang tidak sinkron.</p>`,
    ringkasan: [
      'Transaksi membungkus beberapa langkah menjadi satu kesatuan: semua berhasil atau semua dibatalkan.',
      'ACID: atomicity, consistency, isolation, durability.',
      'COMMIT menyimpan perubahan, ROLLBACK membatalkannya.',
    ],
    tugas: `<p>Lengkapi <code>transfer(db, dari, ke, jumlah)</code>: kurangi saldo <code>dari</code> dan tambah saldo <code>ke</code>. Bila saldo <code>dari</code> menjadi negatif, <b>rollback</b> dan kembalikan <code>False</code>; bila berhasil, <b>commit</b> dan kembalikan <code>True</code>.</p>`,
    starter: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE akun (nama TEXT PRIMARY KEY, saldo INTEGER)")
db.executemany("INSERT INTO akun VALUES (?, ?)", [("A", 500000), ("B", 100000)])
db.commit()

def transfer(db, dari, ke, jumlah):
    # tulis logikamu: UPDATE, periksa saldo, commit atau rollback
    return False

print(transfer(db, "A", "B", 100000))
`,
    solution: `import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE akun (nama TEXT PRIMARY KEY, saldo INTEGER)")
db.executemany("INSERT INTO akun VALUES (?, ?)", [("A", 500000), ("B", 100000)])
db.commit()

def transfer(db, dari, ke, jumlah):
    db.execute("UPDATE akun SET saldo = saldo - ? WHERE nama = ?", (jumlah, dari))
    db.execute("UPDATE akun SET saldo = saldo + ? WHERE nama = ?", (jumlah, ke))
    saldo = db.execute("SELECT saldo FROM akun WHERE nama = ?", (dari,)).fetchone()[0]
    if saldo < 0:
        db.rollback()
        return False
    db.commit()
    return True

print(transfer(db, "A", "B", 100000))
`,
    test: `def saldo(n):
    return db.execute("SELECT saldo FROM akun WHERE nama = ?", (n,)).fetchone()[0]

db.execute("DELETE FROM akun"); db.executemany("INSERT INTO akun VALUES (?, ?)", [("A", 500000), ("B", 100000)]); db.commit()
assert transfer(db, "A", "B", 100000) is True, "transfer valid harus berhasil"
assert (saldo("A"), saldo("B")) == (400000, 200000), "saldo setelah transfer pertama"
assert transfer(db, "A", "B", 900000) is False, "saldo tidak cukup: harus gagal"
assert (saldo("A"), saldo("B")) == (400000, 200000), "transfer gagal tidak boleh mengubah saldo (rollback)"`,
  }),

  'k2-m2-b5': MATERI_UJIAN([
    { q: 'Fungsi utama DBMS adalah...',
      options: ['Mengelola penyimpanan, kueri, integritas, akses, dan keamanan data', 'Hanya membuat grafik', 'Mengganti sistem operasi', 'Menulis laporan otomatis'], answer: 0,
      why: 'DBMS adalah perantara antara aplikasi dan data yang mengelola penyimpanan, menjalankan SQL, menjaga aturan data, akses bersamaan, dan keamanan.' },
    { q: 'DBMS yang berupa pustaka tertanam di aplikasi dan datanya satu berkas adalah...',
      options: ['PostgreSQL', 'Oracle', 'SQLite', 'SQL Server'], answer: 2,
      why: 'SQLite berjalan sebagai pustaka di dalam aplikasi tanpa server terpisah, dengan data dalam satu berkas.' },
    { q: 'Untuk aplikasi web dengan banyak pengguna menulis data bersamaan, pilihan yang lebih sesuai daripada SQLite adalah...',
      options: ['Spreadsheet', 'MySQL atau PostgreSQL', 'Berkas teks', 'Buku catatan'], answer: 1,
      why: 'DBMS client-server seperti MySQL dan PostgreSQL dirancang menangani banyak pengguna bersamaan.' },
    { q: 'Urutan alur memakai basis data dari kode yang benar adalah...',
      options: ['commit, connect, execute, fetch', 'connect, execute, fetch, commit', 'fetch, connect, commit, execute', 'execute, commit, connect, fetch'], answer: 1,
      why: 'Terhubung dulu, kirim perintah, ambil hasil, lalu simpan perubahan bila ada.' },
    { q: 'Prinsip ACID yang memastikan semua langkah transaksi berhasil atau tak satu pun berlaku adalah...',
      options: ['Consistency', 'Isolation', 'Durability', 'Atomicity'], answer: 3,
      why: 'Atomicity berarti transaksi tidak bisa berhasil sebagian: semua atau tidak sama sekali.' },
    { q: 'Setelah COMMIT, listrik padam. Data yang sudah di-commit tetap ada. Ini contoh prinsip...',
      options: ['Durability', 'Atomicity', 'Isolation', 'Normalisasi'], answer: 0,
      why: 'Durability menjamin data yang sudah di-commit tidak hilang walau sistem mati.' },
    { q: 'Perintah yang membatalkan semua perubahan sejak transaksi dimulai adalah...',
      options: ['COMMIT', 'SAVE', 'ROLLBACK', 'DELETE'], answer: 2,
      why: 'ROLLBACK mengembalikan data ke keadaan sebelum transaksi, sedangkan COMMIT menyimpannya.' },
    { q: 'Mengapa nilai kueri sebaiknya dimasukkan memakai tanda ? sebagai parameter?',
      options: ['Agar kueri lebih panjang', 'Untuk mencegah SQL injection', 'Karena SQLite mewajibkan', 'Agar hasil selalu terurut'], answer: 1,
      why: 'Parameter memperlakukan masukan sebagai data, bukan bagian perintah SQL, sehingga aman dari injection.' },
    { q: 'Sebuah pesanan baru harus menambah baris pesanan dan mengurangi stok. Cara terbaik menjaga agar keduanya selalu sinkron adalah...',
      options: ['Menjalankan keduanya terpisah tanpa transaksi', 'Membungkus keduanya dalam satu transaksi', 'Mengurangi stok dulu lalu berharap pesanan masuk', 'Mencatat di kertas'], answer: 1,
      why: 'Dalam satu transaksi, keduanya berhasil bersama atau dibatalkan bersama, sehingga data tidak pernah setengah-setengah.' },
  ], 'Database Management System'),
});
