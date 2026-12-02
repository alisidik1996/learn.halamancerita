// Kelas 1, Modul 0: Persiapan Belajar (8 artikel singkat).
Object.assign(window.MATERI, {
  'k1-m0-b1': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan dengan kalimat sendiri apa itu data science dan apa yang akan dipelajari di kelas ini.',
    isi: `
<h3>Selamat datang di dunia data</h3>
<p>Setiap hari kita meninggalkan jejak data: transaksi di toko online, rute ojek, jumlah langkah di jam tangan, bahkan lagu yang kamu putar. <b>Data science</b> adalah cara memeriksa data semacam itu secara sistematis untuk menjawab pertanyaan dan membantu orang mengambil keputusan yang lebih baik.</p>
<p>Bayangkan pemilik warung yang ingin tahu menu apa yang paling laku di hari Jumat. Ia bisa menebak, atau ia bisa membuka catatan penjualan, menghitung, lalu membandingkan. Cara kedua itulah inti data science, hanya dengan alat yang lebih kuat.</p>
<h3>Apa yang akan kamu pelajari</h3>
<p>Kelas ini terdiri dari 8 modul: dasar-dasar data, siklus kerja data science, analisis data, perangkat yang dipakai, pengenalan machine learning, hingga cara mencari peluang karier. Kamu tidak perlu pengalaman sebelumnya. Kita mulai dari nol.</p>
<pre class="run"><code>kelas = "Belajar Dasar Data Science"
jumlah_modul = 8
print("Kelas:", kelas)
print("Jumlah modul:", jumlah_modul)</code></pre>
<p>Kode di atas menyimpan dua nilai ke dalam <b>variabel</b> (<code>kelas</code> dan <code>jumlah_modul</code>), lalu menampilkannya dengan <code>print</code>. Tekan tombol <b>Jalankan contoh</b> untuk melihat hasilnya.</p>`,
    ringkasan: [
      'Data science memakai data untuk menjawab pertanyaan dan mendukung keputusan.',
      'Kelas ini membahas dasar-dasarnya dari nol, tanpa syarat pengalaman.',
      'Kita belajar dengan membaca, lalu langsung mencoba kode di editor.',
    ],
    tugas: `<p>Misalkan kamu sudah menyelesaikan 2 dari 8 modul. Hitung persentase kemajuanmu dan simpan di variabel <code>persen</code>.</p>`,
    starter: `modul_selesai = 2
total_modul = 8
persen = None   # ganti None dengan rumus: modul_selesai dibagi total_modul, dikali 100
print("Kemajuan:", persen, "%")
`,
    solution: `modul_selesai = 2
total_modul = 8
persen = modul_selesai / total_modul * 100
print("Kemajuan:", persen, "%")
`,
    test: `assert persen is not None, "isi variabel persen"
assert abs(persen - 25) < 0.001, "2 dari 8 modul = 25 persen"`,
  }),

  'k1-m0-b2': MATERI_ART({
    tujuan: 'Kamu tahu cara belajar yang efektif di kelas ini dan bisa memperkirakan jumlah sesi belajar dari waktu luangmu.',
    isi: `
<h3>Baca sedikit, coba langsung</h3>
<p>Otak belajar paling baik saat dipakai, bukan hanya dibaca. Pola yang disarankan untuk tiap butir: baca penjelasannya, jalankan contoh kodenya, ubah sedikit nilainya, lalu kerjakan latihan di bagian <b>Coba sendiri</b>. Kalau hasilnya aneh, itu bagus: kamu baru menemukan sesuatu untuk dipahami.</p>
<h3>Teknik Pomodoro</h3>
<p>Belajar 2 jam tanpa jeda biasanya membuat fokus menurun. Teknik Pomodoro memecahnya menjadi sesi pendek: <b>25 menit fokus</b> lalu <b>5 menit istirahat</b>. Aplikasi ini punya pengatur waktu Pomodoro di pojok kanan atas.</p>
<pre class="run"><code>menit_tersedia = 120
satu_siklus = 25 + 5            # fokus + istirahat
jumlah_siklus = menit_tersedia // satu_siklus   # // = pembagian bulat
sisa_menit = menit_tersedia % satu_siklus       # % = sisa bagi
print("Siklus penuh:", jumlah_siklus)
print("Sisa waktu:", sisa_menit, "menit")</code></pre>
<p>Operator <code>//</code> membuang pecahan sehingga hasilnya hanya sesi yang benar-benar penuh, sedangkan <code>%</code> memberi sisa waktunya.</p>
<h3>Tips tambahan</h3>
<p>Catat hal yang membingungkan di panel catatan, ulangi materi yang terasa sulit esok harinya, dan jangan menunggu paham 100 persen sebelum lanjut. Banyak konsep baru terasa jelas setelah kamu melihatnya dipakai di modul berikutnya.</p>`,
    ringkasan: [
      'Belajar efektif = baca sedikit, langsung coba, lalu ulangi.',
      'Pomodoro memecah belajar menjadi sesi 25 menit fokus dan 5 menit istirahat.',
      'Catat hal yang membingungkan dan ulangi esok hari, bukan memaksa paham sekaligus.',
    ],
    tugas: `<p>Kamu punya 100 menit untuk belajar. Hitung berapa siklus Pomodoro penuh (25 menit fokus + 5 menit istirahat) yang muat, simpan di <code>jumlah_siklus</code>, dan sisa menitnya di <code>sisa_menit</code>.</p>`,
    starter: `menit_tersedia = 100
satu_siklus = 25 + 5
jumlah_siklus = None
sisa_menit = None
print(jumlah_siklus, sisa_menit)
`,
    solution: `menit_tersedia = 100
satu_siklus = 25 + 5
jumlah_siklus = menit_tersedia // satu_siklus
sisa_menit = menit_tersedia % satu_siklus
print(jumlah_siklus, sisa_menit)
`,
    test: `assert jumlah_siklus == 3, "100 // 30 = 3 siklus penuh"
assert sisa_menit == 10, "100 % 30 = 10 menit sisa"`,
  }),

  'k1-m0-b3': MATERI_ART({
    tujuan: 'Kamu bisa membedakan peran-peran utama di dunia data dan tahu tugas masing-masing.',
    isi: `
<h3>Bukan hanya satu jabatan</h3>
<p>Istilah "data scientist" sering dipakai untuk semua pekerjaan berbau data. Padahal di perusahaan, pekerjaannya dibagi ke beberapa peran yang saling melengkapi. Bayangkan dapur restoran: ada yang membeli bahan, ada yang memasak, ada yang menyajikan.</p>
<ul>
<li><b>Data analyst</b>: menjawab pertanyaan bisnis lewat laporan, dashboard, dan analisis tabel.</li>
<li><b>Data scientist</b>: membangun analisis lebih mendalam dan model prediksi.</li>
<li><b>Data engineer</b>: membangun jalur yang mengalirkan dan menyimpan data agar siap dipakai.</li>
<li><b>Machine learning engineer</b>: membawa model ke produk nyata agar berjalan stabil.</li>
</ul>
<pre class="run"><code>peran = {
    "data analyst": "membuat laporan dan dashboard",
    "data scientist": "membangun analisis dan model prediksi",
    "data engineer": "membangun jalur data",
}
print(peran["data engineer"])
print(len(peran), "peran")</code></pre>
<p>Struktur <code>{kunci: nilai}</code> disebut <b>dictionary</b>. Cocok untuk pasangan seperti nama peran dan tugasnya. Mengambil nilai memakai kunci di dalam kurung siku.</p>`,
    ringkasan: [
      'Pekerjaan data dibagi ke beberapa peran: analyst, scientist, engineer, dan ML engineer.',
      'Peran-peran itu bekerja berurutan dan saling bergantung pada data yang sama.',
      'Dictionary menyimpan pasangan kunci dan nilai, misalnya peran dan tugasnya.',
    ],
    tugas: `<p>Tambahkan satu pasangan ke dictionary <code>peran</code>: kunci <code>"machine learning engineer"</code>, nilainya deskripsi singkat tugasnya (teks bebas).</p>`,
    starter: `peran = {
    "data analyst": "membuat laporan dan dashboard",
    "data scientist": "membangun analisis dan model prediksi",
    "data engineer": "membangun jalur data",
}
# tambahkan machine learning engineer di sini

print(len(peran), "peran")
`,
    solution: `peran = {
    "data analyst": "membuat laporan dan dashboard",
    "data scientist": "membangun analisis dan model prediksi",
    "data engineer": "membangun jalur data",
}
peran["machine learning engineer"] = "membawa model ke produk nyata"

print(len(peran), "peran")
`,
    test: `assert "machine learning engineer" in peran, "tambahkan kunci machine learning engineer"
assert isinstance(peran["machine learning engineer"], str) and peran["machine learning engineer"].strip(), "nilainya harus teks tidak kosong"
assert len(peran) == 4, "sekarang harus ada 4 peran"`,
  }),

  'k1-m0-b4': MATERI_ART({
    tujuan: 'Kamu hafal urutan alur kerja proyek data dan bisa mengambil elemen dari sebuah list.',
    isi: `
<h3>Alur kerja yang berulang</h3>
<p>Hampir semua proyek data mengikuti pola yang sama. Memahaminya membuat kamu tahu "sekarang aku ada di tahap mana" dan tidak tersesat.</p>
<ol>
<li><b>Tentukan pertanyaan</b>. Contoh: "Produk apa yang paling sering dikembalikan pembeli?"</li>
<li><b>Kumpulkan data</b> dari basis data, file, atau survei.</li>
<li><b>Bersihkan data</b>: tangani nilai kosong, duplikat, dan format yang tidak konsisten.</li>
<li><b>Analisis</b> dengan hitungan, grafik, atau model.</li>
<li><b>Komunikasikan hasil</b> supaya bisa dipakai pengambil keputusan.</li>
</ol>
<p>Alur ini jarang lurus. Saat membersihkan data, kamu bisa sadar bahwa pertanyaannya kurang tepat dan kembali ke langkah 1.</p>
<pre class="run"><code>langkah = ["tentukan pertanyaan", "kumpulkan data", "bersihkan data",
           "analisis", "komunikasikan hasil"]
print("Langkah pertama:", langkah[0])
print("Langkah terakhir:", langkah[-1])
print("Jumlah langkah:", len(langkah))</code></pre>
<p>Pada list, nomor urut (indeks) dimulai dari <b>0</b>, bukan 1. Indeks negatif menghitung dari belakang, jadi <code>-1</code> adalah elemen terakhir.</p>`,
    ringkasan: [
      'Alur umum: tentukan pertanyaan, kumpulkan, bersihkan, analisis, komunikasikan.',
      'Alur ini sering berulang karena temuan baru bisa mengubah pertanyaan awal.',
      'Indeks list dimulai dari 0, dan indeks -1 menunjuk elemen terakhir.',
    ],
    tugas: `<p>Dari list <code>langkah</code>, ambil langkah ketiga ke dalam variabel <code>ketiga</code> dan langkah terakhir ke dalam <code>terakhir</code>.</p>`,
    starter: `langkah = ["tentukan pertanyaan", "kumpulkan data", "bersihkan data",
           "analisis", "komunikasikan hasil"]
ketiga = None
terakhir = None
print(ketiga, "|", terakhir)
`,
    solution: `langkah = ["tentukan pertanyaan", "kumpulkan data", "bersihkan data",
           "analisis", "komunikasikan hasil"]
ketiga = langkah[2]
terakhir = langkah[-1]
print(ketiga, "|", terakhir)
`,
    test: `assert ketiga == "bersihkan data", "langkah ketiga ada di indeks 2"
assert terakhir == "komunikasikan hasil", "gunakan indeks -1"`,
  }),

  'k1-m0-b5': MATERI_ART({
    tujuan: 'Kamu mengenal fitur-fitur aplikasi belajar ini dan bisa menjalankan serta memeriksa kode sendiri.',
    isi: `
<h3>Peta aplikasi</h3>
<p>Halaman belajar dibagi dua. <b>Kiri</b> berisi materi. <b>Kanan</b> berisi editor Python, tempat kamu menulis kode. Semuanya berjalan langsung di browser, jadi tidak ada yang perlu dipasang.</p>
<ul>
<li><b>Jalankan</b>: menjalankan kode di editor dan menampilkan hasilnya di panel Output.</li>
<li><b>Periksa Jawaban</b>: menjalankan kode lalu mengujinya dengan aturan latihan. Kalau benar, kamu mendapat XP.</li>
<li><b>Solusi</b>: menampilkan contoh jawaban. Coba sendiri dulu sebelum mengintip.</li>
<li><b>Reset</b>: mengembalikan editor ke kode awal.</li>
<li><b>Catatan</b>: tempat menulis hal yang ingin kamu ingat. Catatan tersimpan otomatis.</li>
<li><b>Pomodoro</b>: pengatur waktu belajar di header.</li>
</ul>
<p>Progresmu, kode, dan catatan tersimpan di server aplikasi sehingga aman saat halaman dimuat ulang.</p>
<h3>Contoh: f-string</h3>
<p>Saat menjalankan kode, kamu sering ingin menggabungkan teks dan nilai variabel. Cara paling rapi adalah f-string: awali teks dengan huruf <code>f</code> dan taruh variabel di dalam kurung kurawal.</p>
<pre class="run"><code>nama = "Dewi"
sapaan = f"Halo, {nama}! Siap belajar data?"
print(sapaan)</code></pre>`,
    ringkasan: [
      'Kiri berisi materi, kanan berisi editor Python yang jalan di browser.',
      'Jalankan untuk mencoba, Periksa Jawaban untuk dinilai, Solusi bila buntu.',
      'F-string menyisipkan nilai variabel ke dalam teks dengan kurung kurawal.',
    ],
    tugas: `<p>Buat variabel <code>sapaan</code> memakai f-string sehingga isinya <code>Halo, Rina! Selamat belajar.</code> (nilai <code>nama</code> sudah tersedia). Lalu tekan <b>Periksa Jawaban</b>.</p>`,
    starter: `nama = "Rina"
sapaan = ""   # tulis f-string di sini
print(sapaan)
`,
    solution: `nama = "Rina"
sapaan = f"Halo, {nama}! Selamat belajar."
print(sapaan)
`,
    test: `assert sapaan == "Halo, Rina! Selamat belajar.", "teks harus persis: Halo, Rina! Selamat belajar."`,
  }),

  'k1-m0-b6': MATERI_ART({
    tujuan: 'Kamu memahami empat tipe data dasar Python dan bisa melakukan hitungan sederhana dengan variabel.',
    isi: `
<h3>Empat tipe dasar</h3>
<p>Python membedakan jenis nilai. Empat yang paling sering muncul:</p>
<ul>
<li><code>int</code>: bilangan bulat, misalnya <code>12</code>.</li>
<li><code>float</code>: bilangan desimal, misalnya <code>3.5</code>.</li>
<li><code>str</code>: teks, ditulis dalam tanda kutip, misalnya <code>"Jakarta"</code>.</li>
<li><code>bool</code>: benar atau salah, yaitu <code>True</code> atau <code>False</code>.</li>
</ul>
<pre class="run"><code>harga = 25000          # int
diskon = 0.1           # float (10 persen)
kota = "Bandung"       # str
ada_stok = True        # bool
print(type(harga), type(diskon), type(kota), type(ada_stok))</code></pre>
<h3>Menghitung dengan variabel</h3>
<p>Operator dasarnya: <code>+</code> <code>-</code> <code>*</code> <code>/</code>. Hasil pembagian <code>/</code> selalu bertipe float. Kurung dipakai untuk mengatur urutan hitung, seperti di matematika.</p>
<pre class="run"><code>harga = 25000
diskon = 0.1
jumlah = 3
total = harga * jumlah * (1 - diskon)
print("Total bayar:", total)</code></pre>`,
    ringkasan: [
      'Tipe dasar Python: int, float, str, dan bool.',
      'Fungsi type() menunjukkan tipe sebuah nilai.',
      'Kurung mengatur urutan hitung, dan pembagian menghasilkan float.',
    ],
    tugas: `<p>Harga satu buku Rp 25.000, kamu beli 3 buah dan dapat diskon 10%. Hitung total yang dibayar dan simpan di <code>total_bayar</code>.</p>`,
    starter: `harga = 25000
jumlah = 3
diskon = 0.1
total_bayar = None
print(total_bayar)
`,
    solution: `harga = 25000
jumlah = 3
diskon = 0.1
total_bayar = harga * jumlah * (1 - diskon)
print(total_bayar)
`,
    test: `assert total_bayar is not None, "isi total_bayar"
assert abs(total_bayar - 67500) < 0.001, "25000 * 3 * 0.9 = 67500"`,
  }),

  'k1-m0-b7': MATERI_ART({
    tujuan: 'Kamu mengenal kebiasaan kerja yang membedakan analisis data yang dapat dipercaya dari yang asal jadi.',
    isi: `
<h3>Skeptis itu sehat</h3>
<p>Angka yang keluar dari komputer tidak otomatis benar. Data scientist yang baik membiasakan beberapa hal:</p>
<ul>
<li><b>Bertanya dulu</b>: apa sebenarnya yang ingin diketahui, dan keputusan apa yang akan diambil dari jawabannya?</li>
<li><b>Memeriksa data</b>: apakah ada nilai kosong, angka mustahil (usia 250 tahun), atau satuan yang tercampur?</li>
<li><b>Mencatat asumsi</b>: misalnya "data bulan Maret dianggap lengkap".</li>
<li><b>Membuat ulang hasil</b>: orang lain harus bisa menjalankan langkahmu dan mendapat angka yang sama.</li>
<li><b>Jujur soal keterbatasan</b>: sampaikan apa yang tidak bisa disimpulkan dari data.</li>
</ul>
<pre class="run"><code>checklist = {
    "pertanyaan jelas": True,
    "data diperiksa": True,
    "asumsi dicatat": False,
}
sudah = sum(checklist.values())     # True dihitung 1, False dihitung 0
print(sudah, "dari", len(checklist), "butir terpenuhi")</code></pre>
<p>Di Python, <code>True</code> bernilai 1 dan <code>False</code> bernilai 0 saat dijumlahkan. Trik ini praktis untuk menghitung berapa banyak kondisi yang terpenuhi.</p>`,
    ringkasan: [
      'Mulai dari pertanyaan yang jelas dan periksa data sebelum menganalisis.',
      'Catat asumsi agar hasil bisa ditelusuri dan diulang orang lain.',
      'sum() pada nilai True/False menghitung berapa yang bernilai True.',
    ],
    tugas: `<p>Daftar periksa proyekmu berisi 5 butir dan baru 3 yang selesai. Hitung jumlah yang selesai di <code>sudah</code> dan persentasenya di <code>persen_siap</code>.</p>`,
    starter: `checklist = {
    "pertanyaan jelas": True,
    "data diperiksa": True,
    "asumsi dicatat": True,
    "hasil bisa diulang": False,
    "keterbatasan ditulis": False,
}
sudah = None
persen_siap = None
print(sudah, persen_siap)
`,
    solution: `checklist = {
    "pertanyaan jelas": True,
    "data diperiksa": True,
    "asumsi dicatat": True,
    "hasil bisa diulang": False,
    "keterbatasan ditulis": False,
}
sudah = sum(checklist.values())
persen_siap = sudah / len(checklist) * 100
print(sudah, persen_siap)
`,
    test: `assert sudah == 3, "sudah = jumlah nilai True (3)"
assert abs(persen_siap - 60) < 0.001, "3 dari 5 = 60 persen"`,
  }),

  'k1-m0-b8': MATERI_ART({
    tujuan: 'Kamu bisa menyusun rencana belajar yang realistis dan menghitung perkiraan lama menyelesaikan kelas ini.',
    isi: `
<h3>Target yang bisa diukur</h3>
<p>"Ingin jago data science" terlalu kabur. Target yang baik bersifat spesifik dan terukur, misalnya: "Menyelesaikan Kelas 1 dalam 4 minggu dengan belajar 3 jam per minggu." Dengan begitu kamu tahu kapan kamu terlambat dan kapan sudah berhasil.</p>
<p>Langkah menyusunnya:</p>
<ol>
<li>Tuliskan tujuanmu (karier baru, naik jabatan, atau sekadar penasaran).</li>
<li>Pilih waktu belajar tetap yang jujur dengan jadwalmu.</li>
<li>Hitung lamanya dari total jam materi dibagi jam per minggu.</li>
<li>Tinjau tiap minggu dan sesuaikan bila perlu.</li>
</ol>
<pre class="run"><code>import math

total_jam = 11            # durasi kelas ini
jam_per_minggu = 4
minggu = math.ceil(total_jam / jam_per_minggu)   # dibulatkan ke atas
print("Perkiraan selesai dalam", minggu, "minggu")</code></pre>
<p>Kita memakai <code>math.ceil</code> karena sisa kerja yang kurang dari satu minggu tetap butuh satu minggu penuh di kalender.</p>`,
    ringkasan: [
      'Target belajar yang baik spesifik, terukur, dan punya tenggat.',
      'Lama belajar = total jam dibagi jam per minggu, dibulatkan ke atas.',
      'Tinjau rencana tiap minggu dan sesuaikan dengan keadaan nyata.',
    ],
    tugas: `<p>Kelas ini 11 jam dan kamu hanya bisa belajar 3 jam per minggu. Hitung berapa minggu yang dibutuhkan (dibulatkan ke atas) di variabel <code>minggu</code>.</p>`,
    starter: `import math

total_jam = 11
jam_per_minggu = 3
minggu = None
print(minggu)
`,
    solution: `import math

total_jam = 11
jam_per_minggu = 3
minggu = math.ceil(total_jam / jam_per_minggu)
print(minggu)
`,
    test: `assert minggu == 4, "11 / 3 = 3,67 dan dibulatkan ke atas menjadi 4 minggu"`,
  }),
});
