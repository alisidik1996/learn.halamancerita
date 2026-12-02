// Kelas 1, Modul 3: Menjelajahi Analisis Data (3 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k1-m3-b1': MATERI_ART({
    tujuan: 'Kamu memahami tujuan dan langkah-langkah exploratory data analysis (EDA) dan bisa melakukan pemeriksaan awal pada sebuah dataset kecil.',
    isi: `
<h3>Kenalan dulu sebelum menganalisis</h3>
<p>Bayangkan kamu diberi file berisi data pesanan sebuah toko online. Apakah kamu langsung membuat model prediksi? Tentu tidak. Kamu perlu <b>berkenalan</b> dengan datanya: berapa baris, kolom apa saja, apakah ada yang kosong, dan seperti apa sebarannya. Proses itu disebut <b>exploratory data analysis (EDA)</b>, atau analisis data eksploratif.</p>
<p>EDA punya tiga tujuan utama:</p>
<ul>
<li><b>Memahami</b> isi dan bentuk data.</li>
<li><b>Menemukan masalah</b> seperti nilai kosong, duplikat, atau angka yang tidak masuk akal.</li>
<li><b>Membentuk dugaan</b> yang bisa diuji, misalnya "pesanan di akhir pekan lebih besar".</li>
</ul>
<h3>Langkah umum EDA</h3>
<ol>
<li><b>Lihat bentuknya</b>: jumlah baris dan kolom, serta tipe tiap kolom.</li>
<li><b>Intip beberapa baris</b> pertama untuk merasakan isinya.</li>
<li><b>Hitung nilai kosong</b> di setiap kolom.</li>
<li><b>Ringkas kolom numerik</b>: minimum, maksimum, rata-rata, median.</li>
<li><b>Ringkas kolom kategori</b>: kategori apa saja dan berapa banyak masing-masing.</li>
<li><b>Cari hubungan</b> antar kolom lewat grafik atau korelasi.</li>
</ol>
<h3>Contoh: EDA manual pada data pesanan</h3>
<p>Tiap pesanan kita simpan sebagai dictionary, dan seluruh dataset adalah list berisi dictionary tersebut. Itu mirip tabel: satu dictionary = satu baris.</p>
<pre class="run"><code>pesanan = [
    {"kota": "Jakarta", "total": 150000, "metode": "transfer"},
    {"kota": "Bandung", "total": 90000, "metode": "cod"},
    {"kota": "Jakarta", "total": None, "metode": "transfer"},
    {"kota": "Surabaya", "total": 240000, "metode": "cod"},
    {"kota": "Jakarta", "total": 120000, "metode": "ewallet"},
]

print("Jumlah baris:", len(pesanan))
print("Kolom:", list(pesanan[0].keys()))
print("Baris pertama:", pesanan[0])

kosong = sum(1 for p in pesanan if p["total"] is None)
print("Total kosong:", kosong)</code></pre>
<p>Dua baris kode terakhir mencontohkan generator: <code>sum(1 for ... if ...)</code> menghitung berapa banyak baris yang memenuhi syarat.</p>
<h3>Contoh: meringkas kolom numerik dan kategori</h3>
<pre class="run"><code>import statistics

pesanan = [
    {"kota": "Jakarta", "total": 150000}, {"kota": "Bandung", "total": 90000},
    {"kota": "Jakarta", "total": None}, {"kota": "Surabaya", "total": 240000},
    {"kota": "Jakarta", "total": 120000},
]
total = [p["total"] for p in pesanan if p["total"] is not None]
print("Min:", min(total), "| Maks:", max(total))
print("Rata-rata:", statistics.mean(total), "| Median:", statistics.median(total))

per_kota = {}
for p in pesanan:
    per_kota[p["kota"]] = per_kota.get(p["kota"], 0) + 1
print("Pesanan per kota:", per_kota)</code></pre>
<p>Dari ringkasan ini saja kita sudah menemukan satu masalah (satu total kosong) dan satu pola (Jakarta mendominasi). Itulah gunanya EDA: ia mengarahkan pertanyaan berikutnya.</p>
<h3>Studi kasus kecil: apa yang akan kamu curigai?</h3>
<p>Misalkan dari EDA kamu melihat total pesanan minimum bernilai -50000. Pesanan tidak mungkin bernilai negatif. Kemungkinannya: retur yang dicatat sebagai pesanan, salah ketik, atau kesalahan sistem. Menemukan hal seperti ini sebelum membuat model menyelamatkan kamu dari kesimpulan yang salah.</p>`,
    ringkasan: [
      'EDA adalah pemeriksaan awal untuk memahami data, menemukan masalah, dan membentuk dugaan.',
      'Langkah dasarnya: lihat bentuk, intip baris, hitung nilai kosong, ringkas kolom numerik dan kategori.',
      'Satu baris data bisa dibayangkan sebagai satu dictionary, dan seluruh tabel sebagai list berisi dictionary.',
    ],
    tugas: `<p>Tulis fungsi <code>hitung_kosong(data, kolom)</code> yang mengembalikan banyaknya baris di <code>data</code> (list of dictionary) yang nilai <code>kolom</code>-nya <code>None</code>. Setelah itu panggil untuk kolom <code>"umur"</code> dan simpan hasilnya di <code>kosong_umur</code>.</p>`,
    starter: `siswa = [
    {"nama": "Ani", "umur": 15},
    {"nama": "Bima", "umur": None},
    {"nama": "Citra", "umur": 16},
    {"nama": "Dodi", "umur": None},
]

def hitung_kosong(data, kolom):
    # tulis logikamu
    return None

kosong_umur = None
print(kosong_umur)
`,
    solution: `siswa = [
    {"nama": "Ani", "umur": 15},
    {"nama": "Bima", "umur": None},
    {"nama": "Citra", "umur": 16},
    {"nama": "Dodi", "umur": None},
]

def hitung_kosong(data, kolom):
    return sum(1 for baris in data if baris[kolom] is None)

kosong_umur = hitung_kosong(siswa, "umur")
print(kosong_umur)
`,
    test: `assert hitung_kosong(siswa, "umur") == 2, "ada 2 umur kosong"
assert hitung_kosong(siswa, "nama") == 0, "nama tidak ada yang kosong"
assert kosong_umur == 2, "simpan hasil pemanggilan di kosong_umur"`,
  }),

  'k1-m3-b2': MATERI_ART({
    tujuan: 'Kamu bisa menjalankan alur pembersihan data dasar: menyeragamkan teks, mengubah tipe, menangani nilai kosong, dan membuang duplikat.',
    isi: `
<h3>Kenapa data hampir selalu perlu dibersihkan</h3>
<p>Data di dunia nyata datang dari manusia yang mengetik di formulir, sistem yang berbeda-beda, dan sensor yang sesekali salah baca. Karena itu data hampir tidak pernah langsung siap dianalisis. Para praktisi sering menyebut bahwa sebagian besar waktu proyek dihabiskan untuk menyiapkan data.</p>
<p>Pembersihan bukan menebak-nebak. Ia mengikuti beberapa langkah yang bisa diulang:</p>
<ol>
<li><b>Menyeragamkan teks</b>: hapus spasi berlebih, samakan huruf besar kecil.</li>
<li><b>Memperbaiki tipe data</b>: angka yang tersimpan sebagai teks ("15000") diubah menjadi bilangan.</li>
<li><b>Menangani nilai kosong</b>: buang baris, atau isi dengan nilai wajar seperti median.</li>
<li><b>Membuang duplikat</b>: baris yang sama persis tidak boleh dihitung dua kali.</li>
<li><b>Memeriksa nilai mustahil</b>: harga negatif, tanggal di masa depan, dan sebagainya.</li>
</ol>
<h3>Contoh: membersihkan data katalog produk</h3>
<pre class="run"><code>mentah = [
    {"produk": "  kopi susu ", "harga": "18000"},
    {"produk": "TEH TARIK", "harga": "15000"},
    {"produk": "kopi susu", "harga": "18000"},     # duplikat setelah dirapikan
    {"produk": "roti bakar", "harga": None},       # harga kosong
]

bersih = []
sudah = set()
for baris in mentah:
    if baris["harga"] is None:
        continue                                   # lewati yang kosong
    produk = baris["produk"].strip().title()       # rapikan teks
    harga = int(baris["harga"])                    # teks -> bilangan
    kunci = (produk, harga)
    if kunci in sudah:
        continue                                   # lewati duplikat
    sudah.add(kunci)
    bersih.append({"produk": produk, "harga": harga})

print(bersih)</code></pre>
<p>Perhatikan urutannya. Duplikat baru ketahuan setelah teks dirapikan: "  kopi susu " dan "kopi susu" tampak berbeda sampai kita memanggil <code>strip()</code>. Kalau urutannya terbalik, duplikat lolos.</p>
<h3>Mengisi nilai kosong dengan median</h3>
<p>Kadang membuang baris terlalu boros, terutama bila data sedikit. Alternatifnya mengisi dengan nilai wajar. Median lebih aman daripada rata-rata karena tidak terpengaruh pencilan.</p>
<pre class="run"><code>import statistics

umur = [24, 31, None, 28, None, 35]
terisi = [u for u in umur if u is not None]
tengah = statistics.median(terisi)

lengkap = [u if u is not None else tengah for u in umur]
print("Median:", tengah)
print(lengkap)</code></pre>
<p>Ekspresi <code>u if u is not None else tengah</code> artinya: pakai <code>u</code> jika ada, kalau tidak pakai <code>tengah</code>. Mengisi nilai kosong mengubah data, jadi catat keputusan itu dalam laporan agar orang lain tahu.</p>
<h3>Studi kasus kecil: dampak membersihkan</h3>
<p>Sebuah toko menghitung rata-rata harga dari data mentah di atas dan mendapat hasil yang tidak masuk akal karena harga bertipe teks dan ada yang kosong. Setelah dibersihkan, ia memperoleh rata-rata dari tiga harga valid. Perbedaan kecil seperti ini bisa mengubah keputusan, misalnya menentukan harga jual yang baru.</p>`,
    ringkasan: [
      'Pembersihan data mengikuti langkah berulang: rapikan teks, perbaiki tipe, tangani kosong, buang duplikat, periksa nilai mustahil.',
      'Urutan penting: rapikan teks dulu agar duplikat yang tersembunyi terlihat.',
      'Mengisi nilai kosong dengan median adalah pilihan aman, dan keputusan ini harus dicatat.',
    ],
    tugas: `<p>Lengkapi fungsi <code>bersihkan(data)</code>. Untuk tiap baris: lewati bila <code>"harga"</code> adalah <code>None</code>, rapikan <code>"produk"</code> dengan <code>strip().title()</code>, ubah <code>"harga"</code> menjadi <code>int</code>, dan lewati baris yang sama persis dengan yang sudah ada. Kembalikan list baris bersih.</p>`,
    starter: `def bersihkan(data):
    hasil = []
    # tulis logikamu
    return hasil

mentah = [
    {"produk": " es teh ", "harga": "5000"},
    {"produk": "Es Teh", "harga": "5000"},
    {"produk": "nasi uduk", "harga": None},
    {"produk": "bakso", "harga": "20000"},
]
print(bersihkan(mentah))
`,
    solution: `def bersihkan(data):
    hasil = []
    sudah = set()
    for baris in data:
        if baris["harga"] is None:
            continue
        produk = baris["produk"].strip().title()
        harga = int(baris["harga"])
        if (produk, harga) in sudah:
            continue
        sudah.add((produk, harga))
        hasil.append({"produk": produk, "harga": harga})
    return hasil

mentah = [
    {"produk": " es teh ", "harga": "5000"},
    {"produk": "Es Teh", "harga": "5000"},
    {"produk": "nasi uduk", "harga": None},
    {"produk": "bakso", "harga": "20000"},
]
print(bersihkan(mentah))
`,
    test: `uji = [
    {"produk": " es teh ", "harga": "5000"},
    {"produk": "Es Teh", "harga": "5000"},
    {"produk": "nasi uduk", "harga": None},
    {"produk": "bakso", "harga": "20000"},
]
assert bersihkan(uji) == [{"produk": "Es Teh", "harga": 5000}, {"produk": "Bakso", "harga": 20000}], "hasil harus 2 baris bersih: Es Teh 5000 dan Bakso 20000"
assert bersihkan([]) == [], "data kosong menghasilkan list kosong"`,
  }),

  'k1-m3-b3': MATERI_ART({
    tujuan: 'Kamu bisa memilih jenis grafik yang sesuai dengan pertanyaan, membaca grafik dengan kritis, dan membuat grafik batang sederhana berbasis teks.',
    isi: `
<h3>Mata lebih cepat dari tabel</h3>
<p>Otak manusia menangkap pola visual jauh lebih cepat daripada deretan angka. Dua puluh baris tabel sulit dibandingkan, sementara satu grafik batang langsung memperlihatkan siapa yang tertinggi. Itulah sebabnya visualisasi menjadi bagian inti EDA dan penyampaian hasil.</p>
<h3>Memilih grafik berdasarkan pertanyaan</h3>
<ul>
<li><b>Membandingkan kategori</b> (omzet per cabang): grafik batang.</li>
<li><b>Perubahan dari waktu ke waktu</b> (penjualan per bulan): grafik garis.</li>
<li><b>Sebaran satu variabel</b> (distribusi umur pelanggan): histogram.</li>
<li><b>Hubungan dua variabel numerik</b> (iklan vs penjualan): scatter plot (diagram pencar).</li>
<li><b>Bagian dari keseluruhan</b> (porsi metode bayar): diagram lingkaran, tetapi hanya untuk sedikit kategori. Untuk banyak kategori batang lebih mudah dibaca.</li>
</ul>
<p>Di kelas-kelas berikutnya kamu akan membuat grafik sungguhan dengan pustaka matplotlib. Untuk sekarang, kita pahami prinsipnya memakai grafik batang yang digambar dari teks.</p>
<h3>Contoh: grafik batang dari teks</h3>
<pre class="run"><code>omzet = {"Jakarta": 80, "Bandung": 45, "Surabaya": 60, "Medan": 30}    # juta rupiah

for kota, nilai in omzet.items():
    batang = "#" * (nilai // 5)          # satu # mewakili 5 juta
    print(f"{kota:10} {batang} {nilai}")</code></pre>
<p><code>{kota:10}</code> melebarkan teks menjadi 10 karakter agar batangnya sejajar, dan <code>"#" * 16</code> mengulang karakter 16 kali. Hanya dengan beberapa baris kita sudah melihat Jakarta unggul dan Medan paling kecil.</p>
<h3>Hati-hati dengan grafik yang menyesatkan</h3>
<p>Grafik bisa dipakai untuk menjelaskan, tetapi juga bisa mengecoh, sengaja atau tidak.</p>
<ul>
<li><b>Sumbu tidak mulai dari nol</b> pada grafik batang membuat selisih kecil terlihat besar.</li>
<li><b>Terlalu banyak warna atau kategori</b> membuat pesan hilang.</li>
<li><b>Tanpa judul dan satuan</b> membuat pembaca menebak-nebak.</li>
<li><b>Potongan waktu yang dipilih-pilih</b> bisa menyembunyikan tren sebenarnya.</li>
</ul>
<pre class="run"><code>a, b = 98, 100
selisih_nyata = (b - a) / a * 100
print("Selisih sebenarnya hanya", round(selisih_nyata, 1), "persen")
# Bila sumbu grafik dimulai dari 97, batang b tampak 3 kali lebih tinggi dari a.
print("Tinggi tampak (sumbu mulai 97):", a - 97, "vs", b - 97)</code></pre>
<h3>Studi kasus kecil: dua grafik, satu data</h3>
<p>Sebuah aplikasi memperlihatkan jumlah pengguna aktif 98 ribu bulan lalu dan 100 ribu bulan ini. Grafik pertama (sumbu mulai dari 0) menampilkan dua batang hampir setara. Grafik kedua (sumbu mulai dari 97 ribu) menampilkan batang kedua tiga kali lebih tinggi. Datanya sama, kesan yang diterima pembaca berbeda jauh. Pegang aturan sederhana: jujurlah pada skala, beri judul dan satuan, dan pilih jenis grafik sesuai pertanyaan.</p>`,
    ringkasan: [
      'Pilih grafik sesuai pertanyaan: batang untuk membandingkan, garis untuk tren, histogram untuk sebaran, scatter untuk hubungan.',
      'Grafik batang sederhana bisa dibuat dari teks dengan mengulang karakter sebanyak nilainya.',
      'Skala, judul, dan satuan yang jujur mencegah grafik menyesatkan pembaca.',
    ],
    tugas: `<p>Buat fungsi <code>baris_batang(nama, nilai)</code> yang mengembalikan teks <code>nama</code>, lalu spasi, lalu <code>"#"</code> sebanyak <code>nilai</code>, lalu spasi dan <code>nilai</code>. Contoh: <code>baris_batang("A", 3)</code> menghasilkan <code>"A ### 3"</code>.</p>`,
    starter: `def baris_batang(nama, nilai):
    # kembalikan teks batangnya
    return None

for nama, nilai in [("Senin", 4), ("Selasa", 2)]:
    print(baris_batang(nama, nilai))
`,
    solution: `def baris_batang(nama, nilai):
    return f"{nama} {'#' * nilai} {nilai}"

for nama, nilai in [("Senin", 4), ("Selasa", 2)]:
    print(baris_batang(nama, nilai))
`,
    test: `assert baris_batang("A", 3) == "A ### 3"
assert baris_batang("Senin", 4) == "Senin #### 4"
assert baris_batang("X", 0) == "X  0", "nilai 0 menghasilkan batang kosong"`,
  }),

  'k1-m3-b4': MATERI_UJIAN([
    { q: 'Tujuan utama exploratory data analysis (EDA) adalah...',
      options: ['Langsung membuat model prediksi', 'Memahami data, menemukan masalah, dan membentuk dugaan', 'Menghapus semua data yang aneh', 'Menyimpan data ke basis data'], answer: 1,
      why: 'EDA adalah tahap berkenalan dengan data sebelum analisis lebih lanjut. Hasilnya adalah pemahaman, daftar masalah data, dan dugaan untuk diuji.' },
    { q: 'Dalam Python, satu baris tabel yang disimpan sebagai dictionary biasanya terdiri dari...',
      options: ['Nomor indeks saja', 'Hanya nilai tanpa nama', 'Pasangan nama kolom dan nilainya', 'Satu angka saja'], answer: 2,
      why: 'Kunci dictionary mewakili nama kolom dan nilainya mewakili isi sel pada baris itu.' },
    { q: 'Mengapa data sebaiknya dirapikan teksnya (misalnya strip dan title) sebelum membuang duplikat?',
      options: ['Supaya kode lebih pendek', 'Karena duplikat tidak boleh dibuang', 'Agar data bertambah banyak', 'Karena duplikat yang tampak berbeda karena spasi atau huruf besar baru terdeteksi setelah dirapikan'], answer: 3,
      why: '"  kopi susu " dan "Kopi Susu" sama secara makna tetapi berbeda sebagai teks. Setelah dirapikan barulah keduanya dikenali sebagai duplikat.' },
    { q: 'Kolom umur berisi [24, 31, None, 28, None, 35]. Cara paling aman mengisi nilai kosong dengan satu angka adalah...',
      options: ['Mengisi dengan median nilai yang ada', 'Mengisi dengan 0', 'Mengisi dengan angka terbesar', 'Mengisi dengan jumlah baris'], answer: 0,
      why: 'Median mewakili nilai tengah dan tidak mudah terpengaruh pencilan. Mengisi 0 akan menurunkan rata-rata umur secara keliru.' },
    { q: 'Untuk melihat perubahan penjualan dari bulan ke bulan, grafik yang paling tepat adalah...',
      options: ['Diagram lingkaran', 'Histogram', 'Grafik garis', 'Tabel tanpa grafik'], answer: 2,
      why: 'Grafik garis memperlihatkan tren dari waktu ke waktu dengan jelas.' },
    { q: 'Untuk melihat hubungan antara biaya iklan dan jumlah penjualan, grafik yang cocok adalah...',
      options: ['Scatter plot', 'Diagram lingkaran', 'Grafik batang kategori', 'Daftar bernomor'], answer: 0,
      why: 'Scatter plot menampilkan pasangan dua variabel numerik sehingga pola hubungan terlihat.' },
    { q: 'Grafik batang dengan sumbu vertikal dimulai dari 97, padahal datanya 98 dan 100, akan...',
      options: ['Menampilkan selisih sesuai kenyataan', 'Membuat selisih kecil tampak sangat besar', 'Membuat data lebih akurat', 'Tidak berpengaruh sama sekali'], answer: 1,
      why: 'Batang menampilkan panjang, dan memotong sumbu mengubah perbandingan tinggi batang sehingga selisih 2 persen tampak seperti 3 kali lipat.' },
    { q: 'Hasil EDA menunjukkan total pesanan minimum bernilai -50000. Tindakan terbaik adalah...',
      options: ['Mengabaikannya', 'Menyelidiki penyebabnya, mungkin retur atau salah catat, lalu memutuskan penanganannya', 'Langsung menghapus seluruh dataset', 'Menganggapnya sebagai hasil terbaik'], answer: 1,
      why: 'Nilai yang tidak masuk akal adalah petunjuk adanya masalah data. Cari tahu sebabnya sebelum memilih cara menanganinya.' },
    { q: 'Urutan langkah EDA yang paling masuk akal adalah...',
      options: ['Buat model, lihat bentuk data, hitung nilai kosong', 'Lihat bentuk data, intip baris, hitung nilai kosong, ringkas kolom', 'Ringkas kolom, hapus data, lihat bentuk', 'Hitung nilai kosong, buat model, intip baris'], answer: 1,
      why: 'Mulai dari gambaran umum (bentuk dan baris awal), lalu masalah (nilai kosong), kemudian ringkasan kolom dan hubungan antar kolom.' },
  ], 'Menjelajahi Analisis Data'),
});
