// Kelas 1, Modul 7: Penutup (1 artikel + 1 ujian akhir).
Object.assign(window.MATERI, {
  'k1-m7-b1': MATERI_ART({
    tujuan: 'Kamu bisa merangkum seluruh isi kelas ini lewat satu studi kasus utuh, dan menyusun rencana belajar untuk kelas-kelas berikutnya.',
    isi: `
<h3>Perjalanan yang sudah kamu tempuh</h3>
<p>Dari modul pertama sampai sekarang, kamu sudah melewati banyak hal. Mari kita ringkas jalurnya:</p>
<ul>
<li><b>Persiapan</b>: cara belajar efektif, peran di dunia data, dan alur kerja proyek.</li>
<li><b>The Power of Data</b>: jenis, bentuk, sumber, dan kualitas data, serta tanggung jawab etisnya.</li>
<li><b>Fundamental</b>: siklus proyek, statistik deskriptif, peluang, dan empat jenis analitik.</li>
<li><b>Analisis data</b>: EDA, pembersihan, dan visualisasi yang jujur.</li>
<li><b>Perangkat</b>: Python, SQL, notebook, Git, cloud, dan dashboard.</li>
<li><b>Machine learning</b>: supervised dan unsupervised, regresi dan klasifikasi, overfitting, dan evaluasi.</li>
<li><b>Peluang</b>: karier, dataset, proyek mini, dan portofolio.</li>
</ul>
<h3>Studi kasus penutup: Kedai Kopi Nusantara</h3>
<p>Pemilik kedai ingin tahu: "Berapa cangkir yang perlu disiapkan besok?" Kita lewati satu siklus lengkap dengan alat yang sudah kamu kenal.</p>
<p><b>Langkah 1: data dan pemeriksaan.</b> Catatan 10 hari terakhir. Ada dua masalah yang bisa kamu kenali dari modul sebelumnya: satu hari kosong, dan satu angka mencurigakan.</p>
<pre class="run"><code>penjualan = [42, 38, None, 55, 47, 60, 52, 480, 49, 58]   # cangkir per hari

print("Jumlah hari:", len(penjualan))
print("Hari kosong:", penjualan.count(None))
print("Nilai terbesar:", max(p for p in penjualan if p is not None))</code></pre>
<p>Angka 480 jauh di luar kebiasaan (sekitar 40 sampai 60). Setelah bertanya ke pemilik, ternyata salah ketik dari 48.</p>
<p><b>Langkah 2: bersihkan dan ringkas.</b></p>
<pre class="run"><code>import statistics

penjualan = [42, 38, None, 55, 47, 60, 52, 480, 49, 58]
penjualan[7] = 48                                   # perbaiki salah ketik yang sudah dikonfirmasi
bersih = [p for p in penjualan if p is not None]    # buang hari kosong

print("Rata-rata:", round(statistics.mean(bersih), 1))
print("Median   :", statistics.median(bersih))
print("Simpangan baku:", round(statistics.pstdev(bersih), 1))</code></pre>
<p><b>Langkah 3: prediksi sederhana.</b> Kita memakai model paling dasar: rata-rata tiga hari terakhir sebagai perkiraan besok. Bukan machine learning yang canggih, tetapi prinsip evaluasinya sama.</p>
<pre class="run"><code>import statistics

data = [42, 38, 55, 47, 60, 52, 48, 49, 58]   # data bersih berurutan

def prediksi_besok(riwayat, jendela=3):
    return statistics.mean(riwayat[-jendela:])

# Uji pada data yang sudah ada: tebak hari ke-i dari tiga hari sebelumnya
selisih = []
for i in range(3, len(data)):
    tebakan = prediksi_besok(data[:i])
    selisih.append(abs(tebakan - data[i]))

print("Rata-rata kesalahan:", round(statistics.mean(selisih), 1), "cangkir")
print("Perkiraan besok:", round(prediksi_besok(data), 1), "cangkir")</code></pre>
<p>Perhatikan caranya: saat menebak hari ke-<code>i</code>, kita hanya memakai data <b>sebelum</b> hari itu (<code>data[:i]</code>). Ini sama dengan prinsip data latih dan data uji: jangan mengintip jawaban saat menguji.</p>
<p><b>Langkah 4: komunikasikan.</b> "Rata-rata penjualan sekitar 50 cangkir per hari. Perkiraan besok sekitar 52 cangkir, dengan rata-rata kesalahan sekitar 6 cangkir. Saran: siapkan 55 cangkir untuk berjaga. Catatan: ada satu hari tanpa data dan satu angka yang dikoreksi setelah dikonfirmasi pemilik."</p>
<p>Lihat betapa banyak konsep kelas ini bertemu dalam satu kasus kecil: pemeriksaan kualitas data, statistik deskriptif, model sederhana, evaluasi kesalahan, dan komunikasi yang jujur.</p>
<h3>Langkah selanjutnya</h3>
<p>Kelas ini adalah peta. Kelas berikutnya mengisi detailnya:</p>
<ul>
<li><b>SQL</b> untuk mengambil data dari basis data.</li>
<li><b>Python</b> secara mendalam, termasuk fungsi, struktur data, dan pustaka.</li>
<li><b>Machine learning untuk pemula</b> dengan scikit-learn.</li>
<li><b>Analisis data</b> dengan pandas dan visualisasi.</li>
<li><b>Matematika</b> yang mendasari statistik dan model.</li>
</ul>
<p>Saran urutan: SQL dan Python dasar dulu (karena dipakai di semua kelas lain), lalu analisis data, lalu machine learning. Kerjakan satu proyek kecil sepanjang perjalanan. Jadwal rutin yang kecil (misalnya 5 jam seminggu) lebih ampuh daripada maraton sesekali.</p>
<h3>Menghitung rencanamu</h3>
<pre class="run"><code>import math

kelas = {"SQL": 11, "Python": 60, "Machine Learning": 90}    # jam
jam_per_minggu = 10

total = sum(kelas.values())
minggu = math.ceil(total / jam_per_minggu)
print("Total:", total, "jam, sekitar", minggu, "minggu")</code></pre>`,
    ringkasan: [
      'Kelas ini membahas siklus lengkap: pertanyaan, data, pembersihan, analisis, model sederhana, evaluasi, dan komunikasi.',
      'Saat menguji prediksi, hanya pakai data sebelum titik yang diuji, jangan mengintip jawabannya.',
      'Langkah berikutnya: SQL dan Python dasar, lalu analisis data, kemudian machine learning, sambil mengerjakan satu proyek kecil.',
    ],
    tugas: `<p>Hitung rencana belajarmu. Jumlahkan jam semua kelas di <code>kelas_jam</code> ke <code>total_jam</code>, lalu hitung berapa minggu yang dibutuhkan bila belajar 8 jam per minggu (dibulatkan ke atas) di <code>minggu</code>.</p>`,
    starter: `import math

kelas_jam = {"Analisis Data": 70, "Matematika": 70, "Machine Learning": 90}
jam_per_minggu = 8
total_jam = None
minggu = None
print(total_jam, minggu)
`,
    solution: `import math

kelas_jam = {"Analisis Data": 70, "Matematika": 70, "Machine Learning": 90}
jam_per_minggu = 8
total_jam = sum(kelas_jam.values())
minggu = math.ceil(total_jam / jam_per_minggu)
print(total_jam, minggu)
`,
    test: `assert total_jam == 230, "70 + 70 + 90 = 230 jam"
assert minggu == 29, "230 / 8 = 28,75 dibulatkan ke atas menjadi 29 minggu"`,
  }),

  'k1-m7-b2': MATERI_UJIAN([
    { q: 'Urutan alur kerja proyek data yang paling tepat adalah...',
      options: ['Kumpulkan data, buat model, tentukan pertanyaan, komunikasikan', 'Tentukan pertanyaan, kumpulkan data, bersihkan data, analisis, komunikasikan', 'Analisis, bersihkan, kumpulkan, tentukan pertanyaan', 'Komunikasikan, analisis, kumpulkan data, bersihkan'], answer: 1,
      why: 'Proyek dimulai dari pertanyaan, lalu data dikumpulkan dan dibersihkan, dianalisis, dan hasilnya dikomunikasikan.' },
    { q: 'Tinggi badan 165,4 cm dan tingkat kepuasan (buruk, cukup, baik) berturut-turut termasuk jenis data...',
      options: ['Kategorikal nominal dan numerik diskret', 'Numerik kontinu dan kategorikal ordinal', 'Numerik diskret dan kategorikal nominal', 'Kategorikal ordinal dan numerik kontinu'], answer: 1,
      why: 'Tinggi badan hasil pengukuran berupa pecahan, yaitu kontinu. Tingkat kepuasan adalah kategori berurutan, yaitu ordinal.' },
    { q: 'Data gaji: 5, 5, 6, 6, 6, 7, 40 (juta). Ukuran pemusatan yang paling mewakili "orang biasa" adalah...',
      options: ['Rata-rata', 'Maksimum', 'Median', 'Rentang'], answer: 2,
      why: 'Nilai 40 menarik rata-rata ke atas. Median (6) tidak terpengaruh pencilan.' },
    { q: 'Data respons API berformat JSON termasuk data...',
      options: ['Tidak terstruktur', 'Terstruktur penuh', 'Semi-terstruktur', 'Hanya data primer'], answer: 2,
      why: 'JSON punya label (kunci) tetapi tiap catatan bisa berbeda isinya, sehingga digolongkan semi-terstruktur.' },
    { q: 'Mengapa urutan membersihkan teks harus sebelum membuang duplikat?',
      options: ['Agar kode lebih pendek', 'Karena duplikat yang tersembunyi oleh spasi atau huruf besar baru terlihat setelah dirapikan', 'Karena duplikat tidak penting', 'Agar data menjadi numerik'], answer: 1,
      why: '" kopi susu" dan "Kopi Susu" baru dikenali sebagai data yang sama setelah teksnya diseragamkan.' },
    { q: 'Grafik yang paling tepat untuk melihat tren penjualan dari bulan ke bulan adalah...',
      options: ['Diagram lingkaran', 'Histogram', 'Grafik batang kategori dengan banyak warna', 'Grafik garis'], answer: 3,
      why: 'Grafik garis menonjolkan perubahan dari waktu ke waktu.' },
    { q: 'Memprediksi apakah pelanggan akan berhenti berlangganan (ya atau tidak) berdasarkan riwayat yang sudah berlabel adalah...',
      options: ['Klasifikasi (supervised learning)', 'Regresi (unsupervised learning)', 'Clustering', 'Reinforcement learning'], answer: 0,
      why: 'Ada label berupa kategori yang ingin diprediksi, jadi ini klasifikasi pada supervised learning.' },
    { q: 'Akurasi latih 98 persen dan akurasi uji 60 persen menandakan...',
      options: ['Model ideal', 'Underfitting', 'Overfitting', 'Data uji lebih mudah'], answer: 2,
      why: 'Selisih besar menandakan model menghafal data latih dan buruk menggeneralisasi: overfitting.' },
    { q: 'Dari 100 transaksi hanya 1 penipuan. Model yang selalu menjawab "bukan penipuan" akan memiliki...',
      options: ['Akurasi 99 persen tetapi recall 0', 'Akurasi 50 persen', 'Recall 100 persen', 'Presisi 100 persen untuk penipuan'], answer: 0,
      why: 'Model benar pada 99 transaksi tetapi tidak menangkap satu penipuan pun, sehingga recall 0. Akurasi saja menipu pada data tidak seimbang.' },
    { q: 'Ketika menguji prediksi "tebak hari ini dari data sebelumnya", yang benar adalah...',
      options: ['Memakai seluruh data termasuk hari yang diuji', 'Hanya memakai data sebelum hari yang diuji', 'Memakai data hari sesudahnya saja', 'Mengacak seluruh data tanpa batas'], answer: 1,
      why: 'Mengintip jawaban membuat evaluasi tidak jujur. Pengujian harus memakai hanya informasi yang tersedia sebelum titik yang diprediksi.' },
  ], 'akhir Belajar Dasar Data Science'),
});
