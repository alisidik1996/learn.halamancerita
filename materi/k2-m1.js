// Kelas 2 (SQL), Modul 1: Pengenalan Data dan Basis Data (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k2-m1-b1': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan hubungan data, informasi, dan basis data, serta mengambil data dari tabel dengan kriteria sederhana.',
    isi: `
<h3>Dari catatan menjadi basis data</h3>
<p>Setiap usaha mencatat sesuatu: penjualan, stok, pelanggan. Catatan itu adalah <b>data</b>. Pada awalnya data ditulis di buku, lalu pindah ke spreadsheet, dan akhirnya ke <b>basis data (database)</b>, yaitu tempat penyimpanan data yang terorganisasi sehingga mudah dicari, diubah, dan dijaga konsistensinya.</p>
<p>Data baru menjadi <b>informasi</b> setelah diolah. Daftar 10 pesanan adalah data. Kalimat "Kopi Susu adalah produk yang paling sering dipesan" adalah informasi. SQL adalah alat untuk mengubah yang pertama menjadi yang kedua.</p>
<h3>Basis data menyimpan data dalam tabel</h3>
<p>Pada basis data relasional, data dikelompokkan ke dalam <b>tabel</b>, satu tabel untuk satu jenis hal: produk, pelanggan, pesanan. Pembagian ini membuat data lebih rapi dan menghindari pengulangan.</p>
<h3>Contoh: mengambil data dengan kriteria</h3>
<p>Kueri berikut mengambil produk yang harganya Rp 20.000 ke atas. Kata <code>WHERE</code> menyaring baris sesuai syarat.</p>
${SQLRUN(['SELECT nama, harga FROM produk WHERE harga >= 20000'])}
<p>Hanya baris yang memenuhi syarat yang muncul. Itulah dasar dari hampir setiap pertanyaan yang kamu ajukan ke data.</p>`,
    ringkasan: [
      'Data adalah catatan mentah, informasi adalah data yang sudah diolah.',
      'Basis data menyimpan data terorganisasi dalam tabel agar mudah dicari dan dijaga konsistensinya.',
      'WHERE menyaring baris yang memenuhi syarat tertentu.',
    ],
    tugas: `<p>Ambil <code>nama</code> dan <code>kategori</code> produk yang harganya 20000 atau lebih: <code>SELECT nama, kategori FROM produk WHERE harga &gt;= 20000</code>.</p>`,
    ...SQL_LAB('SELECT nama, kategori FROM produk WHERE harga >= 20000'),
  }),

  'k2-m1-b2': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan keunggulan basis data dibanding spreadsheet, terutama soal pengulangan data dan konsistensi.',
    isi: `
<h3>Spreadsheet sudah cukup, sampai tidak lagi</h3>
<p>Spreadsheet sangat berguna untuk data kecil. Tetapi ketika data membesar dan banyak orang memakainya bersamaan, masalah mulai muncul:</p>
<ul>
<li><b>Data berulang (redundansi)</b>: nama dan kota pelanggan ditulis ulang di setiap pesanannya. Bila pelanggan pindah kota, semua barisnya harus diubah satu per satu.</li>
<li><b>Tidak konsisten</b>: satu baris tertulis "Bandung", baris lain "bandung", baris lain "Bdg".</li>
<li><b>Sulit dikerjakan bersama</b>: dua orang menyunting file yang sama bisa saling menimpa.</li>
<li><b>Terbatas ukuran dan kecepatan</b>: jutaan baris membuat spreadsheet lambat.</li>
<li><b>Keamanan kasar</b>: sulit mengatur siapa boleh melihat bagian mana.</li>
</ul>
<p>Basis data menjawab masalah-masalah ini. Data pelanggan disimpan <b>sekali</b> di tabel <code>pelanggan</code>, dan pesanan hanya menyimpan nomor pelanggan. Mengubah kota cukup di satu tempat. Basis data juga menyediakan aturan (constraint) agar data tidak asal-asalan, dan mengatur akses beberapa pengguna sekaligus.</p>
<h3>Contoh: melihat pengulangan</h3>
<pre class="run"><code>spreadsheet = [
    ("pesanan 1", "Ani Wijaya", "Bandung", "Kopi Susu"),
    ("pesanan 2", "Ani Wijaya", "Bandung", "Roti Bakar"),
    ("pesanan 3", "Budi Santoso", "Jakarta", "Teh Tarik"),
    ("pesanan 4", "Ani Wijaya", "Bandung", "Nasi Goreng"),
]

pelanggan_unik = {(nama, kota) for _, nama, kota, _ in spreadsheet}
print("Baris:", len(spreadsheet))
print("Pelanggan sebenarnya:", len(pelanggan_unik))
print("Data pelanggan yang diulang:", len(spreadsheet) - len(pelanggan_unik), "kali")</code></pre>
<p>Dari 4 baris hanya ada 2 pelanggan. Pada basis data, nama dan kota Ani cukup disimpan sekali.</p>`,
    ringkasan: [
      'Spreadsheet kesulitan pada data besar, kerja bersama, dan konsistensi.',
      'Basis data menyimpan setiap fakta sekali, lalu menghubungkannya antar tabel.',
      'Aturan dan hak akses di basis data menjaga kualitas dan keamanan data.',
    ],
    tugas: `<p>Dari list <code>baris</code> (pesanan, pelanggan), hitung banyak pelanggan unik di <code>jumlah_pelanggan</code> dan berapa kali nama pelanggan diulang di <code>pengulangan</code> (jumlah baris dikurangi pelanggan unik).</p>`,
    starter: `baris = [("p1", "Ani"), ("p2", "Ani"), ("p3", "Budi"), ("p4", "Ani"), ("p5", "Citra"), ("p6", "Budi")]
jumlah_pelanggan = None
pengulangan = None
print(jumlah_pelanggan, pengulangan)
`,
    solution: `baris = [("p1", "Ani"), ("p2", "Ani"), ("p3", "Budi"), ("p4", "Ani"), ("p5", "Citra"), ("p6", "Budi")]
jumlah_pelanggan = len({nama for _, nama in baris})
pengulangan = len(baris) - jumlah_pelanggan
print(jumlah_pelanggan, pengulangan)
`,
    test: `assert jumlah_pelanggan == 3, "ada 3 pelanggan unik: Ani, Budi, Citra"
assert pengulangan == 3, "6 baris dikurangi 3 pelanggan = 3 pengulangan"`,
  }),

  'k2-m1-b3': MATERI_ART({
    tujuan: 'Kamu bisa membedakan basis data relasional dan NoSQL serta memilih jenis yang cocok untuk bentuk data tertentu.',
    isi: `
<h3>Tidak semua data berbentuk tabel</h3>
<p>Basis data dibagi menurut cara menyimpan datanya.</p>
<ul>
<li><b>Relasional (SQL)</b>: data dalam tabel berisi baris dan kolom dengan skema tetap, saling berhubungan lewat kunci. Contoh: MySQL, PostgreSQL, SQLite. Cocok untuk data transaksi, keuangan, dan inventaris.</li>
<li><b>Dokumen</b>: tiap catatan berupa dokumen mirip JSON dengan isi yang boleh berbeda. Contoh: MongoDB. Cocok untuk data yang bentuknya sering berubah, seperti katalog produk dengan atribut beragam.</li>
<li><b>Key-value</b>: pasangan kunci dan nilai, sangat cepat. Contoh: Redis. Cocok untuk cache dan sesi login.</li>
<li><b>Graf</b>: menyimpan simpul dan hubungan antar simpul. Contoh: Neo4j. Cocok untuk jejaring sosial dan rekomendasi.</li>
</ul>
<p>Istilah <b>NoSQL</b> mengacu pada kelompok non-relasional (dokumen, key-value, graf, dan lainnya). Bukan berarti "tanpa SQL sama sekali" dan bukan berarti lebih baik, hanya cara berbeda untuk kebutuhan berbeda. Kenyataannya, mayoritas aplikasi bisnis masih bertumpu pada basis data relasional.</p>
<h3>Contoh: memilih jenis berdasarkan bentuk data</h3>
<pre class="run"><code>pilihan = {
    "tabel": "relasional",
    "dokumen": "dokumen (NoSQL)",
    "pasangan": "key-value",
    "jaringan": "graf",
}

def jenis_untuk(bentuk):
    return pilihan.get(bentuk, "relasional")      # bawaan: relasional

print(jenis_untuk("tabel"))
print(jenis_untuk("jaringan"))
print(jenis_untuk("tidak dikenal"))</code></pre>
<p>Metode <code>.get(kunci, bawaan)</code> mengembalikan nilai bawaan bila kunci tidak ada. Bentuk data yang tidak jelas paling aman diasumsikan tabel, karena SQL cocok sebagai titik awal untuk sebagian besar kasus.</p>`,
    ringkasan: [
      'Relasional menyimpan data dalam tabel berskema tetap, NoSQL mencakup dokumen, key-value, dan graf.',
      'Pilih jenis basis data menurut bentuk dan kebutuhan data, bukan mana yang paling populer.',
      'Banyak aplikasi bisnis tetap memakai basis data relasional dan SQL.',
    ],
    tugas: `<p>Lengkapi <code>jenis_untuk(bentuk)</code> memakai dictionary <code>pilihan</code>. Kembalikan <code>"relasional"</code> bila bentuk tidak ada di dictionary. Tambahkan juga entri <code>"cache"</code> yang bernilai <code>"key-value"</code>.</p>`,
    starter: `pilihan = {
    "tabel": "relasional",
    "dokumen": "dokumen (NoSQL)",
    "jaringan": "graf",
}
# tambahkan "cache" di sini

def jenis_untuk(bentuk):
    return None

print(jenis_untuk("cache"))
`,
    solution: `pilihan = {
    "tabel": "relasional",
    "dokumen": "dokumen (NoSQL)",
    "jaringan": "graf",
}
pilihan["cache"] = "key-value"

def jenis_untuk(bentuk):
    return pilihan.get(bentuk, "relasional")

print(jenis_untuk("cache"))
`,
    test: `assert jenis_untuk("cache") == "key-value"
assert jenis_untuk("jaringan") == "graf"
assert jenis_untuk("entah apa") == "relasional", "bentuk tak dikenal: relasional"`,
  }),

  'k2-m1-b4': MATERI_ART({
    tujuan: 'Kamu memahami istilah tabel, baris, kolom, dan tipe data, serta bisa melihat struktur sebuah tabel.',
    isi: `
<h3>Anatomi tabel</h3>
<ul>
<li><b>Tabel</b>: kumpulan data tentang satu jenis hal, misalnya <code>produk</code>.</li>
<li><b>Kolom (field/atribut)</b>: satu jenis informasi, misalnya <code>harga</code>. Semua baris punya kolom yang sama.</li>
<li><b>Baris (record)</b>: satu catatan lengkap, misalnya satu produk beserta nama, kategori, harga, dan stoknya.</li>
<li><b>Sel</b>: pertemuan satu baris dan satu kolom, berisi satu nilai.</li>
</ul>
<h3>Tipe data kolom</h3>
<p>Tiap kolom punya tipe yang menentukan jenis nilai yang boleh disimpan. Nama tipe berbeda-beda antar sistem, tetapi gagasannya sama:</p>
<ul>
<li><code>INTEGER</code>: bilangan bulat (stok, id).</li>
<li><code>REAL</code> atau <code>DECIMAL</code>: bilangan pecahan.</li>
<li><code>TEXT</code> atau <code>VARCHAR</code>: teks (nama, kota).</li>
<li><code>DATE</code>, <code>DATETIME</code>: tanggal dan waktu. (SQLite menyimpan tanggal sebagai teks berformat <code>2024-05-01</code>.)</li>
</ul>
<p>Memilih tipe yang tepat penting. Angka yang disimpan sebagai teks tidak bisa dijumlahkan dengan benar, dan tanggal yang disimpan sembarangan sulit diurutkan.</p>
<h3>Contoh: melihat struktur tabel</h3>
<p>SQLite menyediakan tabel khusus <code>pragma_table_info</code> yang menjelaskan isi sebuah tabel.</p>
${SQLRUN(["SELECT name, type FROM pragma_table_info('produk')"])}
<p>Hasilnya berupa daftar kolom dan tipenya. Di basis data lain perintahnya berbeda (misalnya <code>DESCRIBE produk</code> di MySQL), tetapi tujuannya sama.</p>`,
    ringkasan: [
      'Tabel terdiri dari kolom (jenis informasi) dan baris (satu catatan).',
      'Tipe data menentukan jenis nilai yang boleh disimpan di sebuah kolom.',
      'Struktur tabel bisa dilihat, di SQLite lewat pragma_table_info.',
    ],
    tugas: `<p>Lihat struktur tabel <code>pelanggan</code>: <code>SELECT name, type FROM pragma_table_info('pelanggan')</code>.</p>`,
    ...SQL_LAB("SELECT name, type FROM pragma_table_info('pelanggan')"),
  }),

  'k2-m1-b5': MATERI_ART({
    tujuan: 'Kamu memahami primary key dan foreign key dan bisa memakainya untuk mencari data yang saling terkait.',
    isi: `
<h3>Primary key: tanda pengenal baris</h3>
<p>Bagaimana membedakan dua pelanggan yang sama-sama bernama "Budi"? Setiap baris butuh pengenal unik. Kolom (atau gabungan kolom) yang nilainya unik untuk tiap baris disebut <b>primary key</b> (kunci utama). Biasanya berupa kolom <code>id</code>.</p>
<ul>
<li>Nilainya tidak boleh sama di dua baris.</li>
<li>Nilainya tidak boleh kosong (NULL).</li>
<li>Sebaiknya tidak berubah seumur baris itu.</li>
</ul>
<h3>Foreign key: penunjuk ke tabel lain</h3>
<p><b>Foreign key</b> (kunci asing) adalah kolom yang berisi primary key milik tabel lain. Di tabel <code>pesanan</code>, kolom <code>pelanggan_id</code> menunjuk ke <code>pelanggan.id</code>, dan <code>produk_id</code> menunjuk ke <code>produk.id</code>. Dengan begitu pesanan tidak perlu menyimpan nama pelanggan, cukup nomornya.</p>
<p>Foreign key juga menjaga integritas: sebuah pesanan tidak boleh menunjuk ke pelanggan yang tidak ada.</p>
<h3>Contoh: mencari pesanan satu pelanggan</h3>
<p>Pelanggan dengan <code>id = 1</code> adalah Ani Wijaya. Pesanannya dicari lewat foreign key <code>pelanggan_id</code>.</p>
${SQLRUN(['SELECT id, produk_id, jumlah FROM pesanan WHERE pelanggan_id = 1', "SELECT nama FROM pelanggan WHERE id = 1"])}
<p>Ani punya tiga pesanan. Untuk mengetahui nama produknya kita perlu menggabungkan tabel, topik yang akan dipelajari di kelas lanjutan. Kali ini cukup pahami hubungannya lewat nomor id.</p>`,
    ringkasan: [
      'Primary key adalah pengenal unik tiap baris dan tidak boleh kosong.',
      'Foreign key adalah kolom yang menunjuk ke primary key tabel lain.',
      'Foreign key menjaga agar relasi antar tabel tetap valid.',
    ],
    tugas: `<p>Cari pesanan milik pelanggan dengan <code>id = 3</code>: tampilkan kolom <code>id</code>, <code>produk_id</code>, dan <code>jumlah</code> dari tabel <code>pesanan</code> yang <code>pelanggan_id = 3</code>.</p>`,
    ...SQL_LAB('SELECT id, produk_id, jumlah FROM pesanan WHERE pelanggan_id = 3'),
  }),

  'k2-m1-b6': MATERI_ART({
    tujuan: 'Kamu bisa membedakan relasi satu-ke-banyak dan banyak-ke-banyak serta membaca hubungan antar tabel.',
    isi: `
<h3>Tiga jenis relasi</h3>
<ul>
<li><b>Satu-ke-satu (1:1)</b>: satu baris di tabel A berpasangan dengan paling banyak satu baris di tabel B. Contoh: karyawan dan data akun login.</li>
<li><b>Satu-ke-banyak (1:N)</b>: satu baris di A berhubungan dengan banyak baris di B. Contoh: satu pelanggan punya banyak pesanan. Ini relasi yang paling umum.</li>
<li><b>Banyak-ke-banyak (N:M)</b>: banyak baris di A berhubungan dengan banyak baris di B. Contoh: satu siswa mengikuti banyak mata pelajaran, satu mata pelajaran diikuti banyak siswa.</li>
</ul>
<p>Relasi N:M tidak bisa disimpan langsung dengan satu foreign key. Solusinya tabel penghubung. Di dataset Kedai, tabel <code>pesanan</code> sebenarnya berfungsi seperti itu: pelanggan dan produk berhubungan banyak-ke-banyak (satu pelanggan membeli banyak produk, satu produk dibeli banyak pelanggan), dan <code>pesanan</code> menghubungkan keduanya lewat <code>pelanggan_id</code> dan <code>produk_id</code>.</p>
<h3>Diagram relasi</h3>
<p>Para perancang basis data menggambarkan hubungan itu dalam <b>ERD</b> (entity relationship diagram). Versi teks sederhananya:</p>
<pre><code>pelanggan (1) ----- (N) pesanan (N) ----- (1) produk</code></pre>
<h3>Contoh: preview menggabungkan tabel</h3>
<p>Kueri berikut menggabungkan pesanan dengan nama pelanggannya memakai <code>JOIN</code>. Kamu belum perlu menguasainya sekarang, cukup lihat bagaimana relasi dimanfaatkan.</p>
${SQLRUN(['SELECT pesanan.id, pelanggan.nama, pesanan.jumlah FROM pesanan JOIN pelanggan ON pesanan.pelanggan_id = pelanggan.id LIMIT 4'])}
<h3>Contoh: menghitung pesanan per pelanggan di Python</h3>
<pre class="run"><code>pesanan = [(1, 1), (2, 1), (3, 2), (4, 3), (5, 3), (6, 1)]     # (id pesanan, id pelanggan)

per_pelanggan = {}
for _, pelanggan_id in pesanan:
    per_pelanggan[pelanggan_id] = per_pelanggan.get(pelanggan_id, 0) + 1
print(per_pelanggan)</code></pre>`,
    ringkasan: [
      'Relasi dibagi satu-ke-satu, satu-ke-banyak, dan banyak-ke-banyak.',
      'Relasi banyak-ke-banyak membutuhkan tabel penghubung, seperti pesanan di dataset Kedai.',
      'ERD menggambarkan tabel dan hubungannya sebelum basis data dibuat.',
    ],
    tugas: `<p>Dari list <code>pesanan</code> berisi pasangan <code>(id_pesanan, id_produk)</code>, hitung berapa kali tiap produk dipesan, simpan di dictionary <code>per_produk</code>. Lalu simpan id produk yang paling sering dipesan di <code>terlaris</code>.</p>`,
    starter: `pesanan = [(1, 1), (2, 4), (3, 1), (4, 5), (5, 1), (6, 4)]
per_produk = {}
terlaris = None
print(per_produk, terlaris)
`,
    solution: `pesanan = [(1, 1), (2, 4), (3, 1), (4, 5), (5, 1), (6, 4)]
per_produk = {}
for _, id_produk in pesanan:
    per_produk[id_produk] = per_produk.get(id_produk, 0) + 1
terlaris = max(per_produk, key=per_produk.get)
print(per_produk, terlaris)
`,
    test: `assert per_produk == {1: 3, 4: 2, 5: 1}, "produk 1 dipesan 3 kali, 4 dua kali, 5 sekali"
assert terlaris == 1, "produk 1 paling sering dipesan"`,
  }),

  'k2-m1-b7': MATERI_UJIAN([
    { q: 'Perbedaan paling tepat antara data dan informasi adalah...',
      options: ['Tidak ada perbedaan', 'Data adalah catatan mentah, informasi adalah data yang sudah diolah dan bermakna', 'Informasi lebih kecil dari data', 'Data hanya berupa angka'], answer: 1,
      why: 'Daftar pesanan adalah data. Kesimpulan seperti "Kopi Susu paling sering dipesan" adalah informasi hasil pengolahan data.' },
    { q: 'Salah satu masalah utama menyimpan semua data dalam satu spreadsheet besar adalah...',
      options: ['Data berulang dan sulit dijaga konsistensinya', 'Tidak bisa menyimpan angka', 'Tidak bisa dibuka di komputer', 'Selalu terlalu aman'], answer: 0,
      why: 'Nama dan kota pelanggan ditulis ulang di tiap baris, sehingga memperbesar risiko beda penulisan dan sulit diperbarui.' },
    { q: 'MongoDB, yang menyimpan catatan berbentuk dokumen mirip JSON, termasuk jenis basis data...',
      options: ['Relasional', 'Dokumen (NoSQL)', 'Key-value', 'Graf'], answer: 1,
      why: 'MongoDB adalah basis data dokumen, bagian dari kelompok NoSQL.' },
    { q: 'Dalam sebuah tabel, satu baris biasanya disebut juga...',
      options: ['Field', 'Atribut', 'Record (catatan)', 'Skema'], answer: 2,
      why: 'Baris adalah satu catatan lengkap (record). Kolom disebut juga field atau atribut.' },
    { q: 'Ciri primary key yang BENAR adalah...',
      options: ['Boleh sama di beberapa baris', 'Boleh kosong', 'Nilainya unik untuk tiap baris dan tidak kosong', 'Selalu berupa teks'], answer: 2,
      why: 'Primary key menjadi pengenal baris, sehingga harus unik dan tidak boleh NULL.' },
    { q: 'Kolom pelanggan_id di tabel pesanan yang menunjuk ke id di tabel pelanggan disebut...',
      options: ['Primary key', 'Foreign key', 'Alias', 'Indeks'], answer: 1,
      why: 'Kolom yang berisi primary key milik tabel lain dinamakan foreign key.' },
    { q: 'Satu pelanggan dapat memiliki banyak pesanan. Relasi ini adalah...',
      options: ['Satu-ke-satu', 'Banyak-ke-banyak', 'Satu-ke-banyak', 'Tidak ada relasi'], answer: 2,
      why: 'Satu baris pelanggan berhubungan dengan banyak baris pesanan: relasi satu-ke-banyak.' },
    { q: 'Relasi banyak-ke-banyak antara siswa dan mata pelajaran biasanya diwujudkan dengan...',
      options: ['Satu kolom teks berisi semua nama', 'Tabel penghubung yang memuat foreign key keduanya', 'Menghapus salah satu tabel', 'Menyalin tabel berkali-kali'], answer: 1,
      why: 'Tabel penghubung menyimpan pasangan id siswa dan id mata pelajaran, sehingga hubungan N:M bisa dinyatakan dengan foreign key.' },
    { q: 'Tipe data yang paling cocok untuk kolom stok barang (jumlah bulat) adalah...',
      options: ['TEXT', 'INTEGER', 'DATE', 'BLOB'], answer: 1,
      why: 'Stok berupa bilangan bulat sehingga INTEGER paling tepat dan memudahkan hitungan.' },
  ], 'Pengenalan Data dan Basis Data'),
});
