// Kelas 1, Modul 2: Fundamental Data Science (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k1-m2-b1': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan apa itu data science, tiga keahlian yang membentuknya, dan bedanya dengan bidang yang sering tertukar dengannya.',
    isi: `
<h3>Definisi singkat</h3>
<p><b>Data science</b> adalah bidang yang memadukan statistik, pemrograman, dan pemahaman bidang usaha untuk mengambil wawasan dari data. Tujuannya bukan sekadar menghitung, tetapi menjawab pertanyaan nyata: kenapa penjualan turun, pelanggan mana yang akan berhenti berlangganan, rute mana yang paling hemat.</p>
<h3>Tiga keahlian yang beririsan</h3>
<ul>
<li><b>Matematika dan statistik</b>: memastikan kesimpulan masuk akal dan tidak kebetulan.</li>
<li><b>Pemrograman</b>: mengolah data berukuran besar secara otomatis dan bisa diulang.</li>
<li><b>Pengetahuan domain</b>: memahami konteks usahanya. Angka penjualan apotek berbeda cara bacanya dengan angka penjualan restoran.</li>
</ul>
<p>Bayangkan tiga lingkaran yang saling tumpang tindih. Orang yang hanya jago pemrograman bisa membuat model yang rapi tetapi tidak relevan. Orang yang hanya paham bisnis sulit memanfaatkan data berukuran besar. Data scientist bekerja di tengah irisan ketiganya.</p>
<h3>Bidang yang sering tertukar</h3>
<ul>
<li><b>Business intelligence (BI)</b>: fokus pada laporan dan dashboard atas apa yang sudah terjadi.</li>
<li><b>Data science</b>: ikut menjelaskan sebabnya dan memprediksi yang akan datang.</li>
<li><b>Machine learning</b>: salah satu alat dalam data science, yaitu membuat komputer belajar pola dari data.</li>
<li><b>Kecerdasan buatan (AI)</b>: payung yang lebih luas, termasuk machine learning di dalamnya.</li>
</ul>
<h3>Contoh: memeriksa kelengkapan keahlian</h3>
<pre class="run"><code>keahlian = {"statistik": True, "pemrograman": True, "domain": False}

lengkap = all(keahlian.values())              # True bila semuanya True
kurang = [k for k, v in keahlian.items() if not v]

print("Sudah lengkap?", lengkap)
print("Perlu dipelajari:", kurang)</code></pre>
<p><code>all()</code> bernilai True hanya bila semua elemennya True. <code>.items()</code> memberi pasangan (kunci, nilai) yang bisa kita periksa satu per satu.</p>
<pre class="run"><code>bidang = {"BI": "laporan hal yang sudah terjadi", "Data science": "wawasan dan prediksi", "ML": "komputer belajar dari data"}
for nama, fokus in bidang.items():
    print(nama, "->", fokus)</code></pre>`,
    ringkasan: [
      'Data science memadukan statistik, pemrograman, dan pemahaman domain untuk menjawab pertanyaan dari data.',
      'Ketiga keahlian itu saling melengkapi, dan kekurangan salah satunya membuat hasil kurang bermanfaat.',
      'Machine learning adalah alat di dalam data science, sedangkan AI adalah payung yang lebih luas.',
    ],
    tugas: `<p>Dari dictionary <code>keahlian</code> milikmu, simpan di <code>kurang</code> daftar keahlian yang masih bernilai <code>False</code>.</p>`,
    starter: `keahlian = {"statistik": False, "pemrograman": True, "domain": False}
kurang = None
print(kurang)
`,
    solution: `keahlian = {"statistik": False, "pemrograman": True, "domain": False}
kurang = [k for k, v in keahlian.items() if not v]
print(kurang)
`,
    test: `assert kurang == ["statistik", "domain"], "kurang berisi kunci yang nilainya False, urutan sesuai dictionary"`,
  }),

  'k1-m2-b2': MATERI_ART({
    tujuan: 'Kamu hafal tahapan siklus hidup proyek data science (CRISP-DM) dan paham mengapa tahapnya berulang.',
    isi: `
<h3>Satu kerangka kerja yang dipakai luas</h3>
<p>Agar proyek data tidak berjalan serampangan, banyak tim memakai kerangka <b>CRISP-DM</b> (Cross-Industry Standard Process for Data Mining). Isinya enam tahap:</p>
<ol>
<li><b>Business understanding</b> (memahami masalah): apa tujuan usaha dan seperti apa hasil yang disebut sukses?</li>
<li><b>Data understanding</b> (memahami data): data apa yang tersedia, seberapa lengkap, dan apa keterbatasannya?</li>
<li><b>Data preparation</b> (menyiapkan data): membersihkan, menggabungkan, dan mengubah bentuk data. Tahap ini biasanya paling lama.</li>
<li><b>Modeling</b> (membuat model): memilih dan melatih metode analisis atau prediksi.</li>
<li><b>Evaluation</b> (evaluasi): apakah hasilnya benar-benar menjawab tujuan usaha, bukan hanya akurat di atas kertas?</li>
<li><b>Deployment</b> (penerapan): menyajikan hasil atau memasang model agar dipakai.</li>
</ol>
<h3>Bukan garis lurus</h3>
<p>Panah di diagram CRISP-DM berputar. Saat evaluasi, kamu mungkin sadar bahwa pertanyaannya kurang tepat sehingga harus kembali ke tahap pertama. Setelah penerapan pun, data baru datang dan siklus dimulai lagi.</p>
<h3>Contoh: menyimpan tahapan dalam list</h3>
<pre class="run"><code>tahap = ["memahami masalah", "memahami data", "menyiapkan data",
         "membuat model", "evaluasi", "penerapan"]

for nomor, nama in enumerate(tahap, start=1):
    print(nomor, nama)</code></pre>
<p><code>enumerate</code> memberi nomor urut pada tiap elemen. Argumen <code>start=1</code> membuat penomoran mulai dari 1, bukan 0.</p>
<h3>Contoh: mencari tahap berikutnya</h3>
<pre class="run"><code>tahap = ["memahami masalah", "memahami data", "menyiapkan data",
         "membuat model", "evaluasi", "penerapan"]

def tahap_berikutnya(sekarang):
    i = tahap.index(sekarang)            # posisi tahap saat ini
    if i + 1 &lt; len(tahap):
        return tahap[i + 1]
    return "mulai siklus baru"

print(tahap_berikutnya("menyiapkan data"))
print(tahap_berikutnya("penerapan"))</code></pre>`,
    ringkasan: [
      'CRISP-DM punya enam tahap: memahami masalah, memahami data, menyiapkan data, membuat model, evaluasi, penerapan.',
      'Menyiapkan data biasanya memakan waktu paling lama dalam proyek.',
      'Siklus berputar: temuan di satu tahap bisa mengembalikanmu ke tahap sebelumnya.',
    ],
    tugas: `<p>Buat fungsi <code>tahap_sebelumnya(sekarang)</code> yang mengembalikan nama tahap sebelum <code>sekarang</code>. Untuk tahap pertama, kembalikan <code>"belum ada"</code>.</p>`,
    starter: `tahap = ["memahami masalah", "memahami data", "menyiapkan data",
         "membuat model", "evaluasi", "penerapan"]

def tahap_sebelumnya(sekarang):
    # tulis logikamu
    return None

print(tahap_sebelumnya("evaluasi"))
`,
    solution: `tahap = ["memahami masalah", "memahami data", "menyiapkan data",
         "membuat model", "evaluasi", "penerapan"]

def tahap_sebelumnya(sekarang):
    i = tahap.index(sekarang)
    if i == 0:
        return "belum ada"
    return tahap[i - 1]

print(tahap_sebelumnya("evaluasi"))
`,
    test: `assert tahap_sebelumnya("evaluasi") == "membuat model"
assert tahap_sebelumnya("penerapan") == "evaluasi"
assert tahap_sebelumnya("memahami masalah") == "belum ada", "tahap pertama tidak punya tahap sebelumnya"`,
  }),

  'k1-m2-b3': MATERI_ART({
    tujuan: 'Kamu bisa menghitung rata-rata, median, dan modus, serta memilih ukuran pemusatan yang tepat untuk data tertentu.',
    isi: `
<h3>Meringkas data dengan satu angka</h3>
<p>Ratusan angka sulit dibaca. <b>Statistik deskriptif</b> meringkasnya menjadi beberapa angka kunci. Yang pertama adalah ukuran pemusatan: di mana "tengah" data berada.</p>
<ul>
<li><b>Rata-rata (mean)</b>: jumlah semua nilai dibagi banyaknya.</li>
<li><b>Median</b>: nilai tengah setelah data diurutkan. Separuh data ada di bawahnya, separuh di atasnya.</li>
<li><b>Modus</b>: nilai yang paling sering muncul.</li>
</ul>
<h3>Contoh: gaji di sebuah kantor kecil</h3>
<pre class="run"><code>import statistics

gaji = [5, 5, 6, 6, 6, 7, 40]     # dalam juta rupiah per bulan

print("Rata-rata:", statistics.mean(gaji))
print("Median   :", statistics.median(gaji))
print("Modus    :", statistics.mode(gaji))</code></pre>
<p>Rata-ratanya sekitar 10,7 juta, padahal enam dari tujuh orang bergaji 7 juta atau kurang. Satu gaji direktur 40 juta menarik rata-rata ke atas. Median 6 juta lebih mewakili kondisi "orang biasa".</p>
<h3>Kapan memakai yang mana?</h3>
<ul>
<li>Data cenderung simetris dan tanpa pencilan: rata-rata cocok.</li>
<li>Ada pencilan atau data miring (gaji, harga rumah, waktu tunggu): median lebih adil.</li>
<li>Data berupa kategori (warna favorit, merek): hanya modus yang masuk akal.</li>
</ul>
<h3>Contoh: modus pada data kategori</h3>
<pre class="run"><code>import statistics

menu = ["bakso", "soto", "bakso", "gado-gado", "bakso", "soto"]
print("Menu terlaris:", statistics.mode(menu))</code></pre>
<p>Laporan yang jujur sering menampilkan rata-rata dan median sekaligus. Jika keduanya berjauhan, itu tanda data miring atau punya pencilan.</p>`,
    ringkasan: [
      'Rata-rata, median, dan modus adalah tiga ukuran pemusatan dengan sifat berbeda.',
      'Rata-rata mudah tertarik pencilan, sedangkan median lebih tahan.',
      'Jika rata-rata dan median berjauhan, curigai data miring atau pencilan.',
    ],
    tugas: `<p>Waktu tunggu antrean (menit) tercatat di <code>tunggu</code>. Hitung <code>rata</code>, <code>tengah</code> (median), dan <code>sering</code> (modus) memakai modul <code>statistics</code>.</p>`,
    starter: `import statistics

tunggu = [3, 5, 4, 5, 6, 5, 30]
rata = None
tengah = None
sering = None
print(rata, tengah, sering)
`,
    solution: `import statistics

tunggu = [3, 5, 4, 5, 6, 5, 30]
rata = statistics.mean(tunggu)
tengah = statistics.median(tunggu)
sering = statistics.mode(tunggu)
print(rata, tengah, sering)
`,
    test: `assert abs(rata - 58 / 7) < 0.001, "rata-rata = 58/7"
assert tengah == 5, "median dari data terurut adalah 5"
assert sering == 5, "5 muncul paling sering"`,
  }),

  'k1-m2-b4': MATERI_ART({
    tujuan: 'Kamu bisa mengukur seberapa tersebar data memakai rentang dan simpangan baku, serta memahami arti korelasi secara intuitif.',
    isi: `
<h3>Rata-rata saja tidak cukup</h3>
<p>Dua kelas bisa sama-sama punya rata-rata nilai 75. Di kelas A semua siswa bernilai 70 sampai 80. Di kelas B ada yang 30 dan ada yang 100. Rata-ratanya sama, tetapi kenyataannya sangat berbeda. Untuk menangkap perbedaan itu kita butuh ukuran <b>sebaran</b>.</p>
<ul>
<li><b>Rentang</b>: nilai terbesar dikurangi nilai terkecil. Mudah, tetapi hanya melihat dua titik.</li>
<li><b>Varians</b>: rata-rata kuadrat selisih tiap nilai terhadap rata-rata.</li>
<li><b>Simpangan baku (standar deviasi)</b>: akar dari varians, sehingga satuannya sama dengan datanya. Makin besar, makin tersebar.</li>
</ul>
<h3>Contoh: dua kelas, rata-rata sama</h3>
<pre class="run"><code>import statistics

kelas_a = [72, 75, 78, 74, 76, 75]
kelas_b = [30, 100, 55, 95, 70, 100]

for nama, nilai in [("A", kelas_a), ("B", kelas_b)]:
    print("Kelas", nama,
          "| rata-rata:", round(statistics.mean(nilai), 1),
          "| rentang:", max(nilai) - min(nilai),
          "| simpangan baku:", round(statistics.pstdev(nilai), 1))</code></pre>
<p>Simpangan baku kelas B jauh lebih besar. Artinya nilai siswa di kelas B sangat beragam, jadi pengajar perlu pendekatan berbeda untuk yang tertinggal dan yang unggul.</p>
<h3>Korelasi: apakah dua hal bergerak bersama?</h3>
<p><b>Korelasi</b> mengukur apakah dua variabel cenderung naik atau turun bersama. Nilainya antara -1 dan 1.</p>
<ul>
<li>Mendekati <b>1</b>: ketika yang satu naik, yang lain cenderung naik (jam belajar dan nilai).</li>
<li>Mendekati <b>-1</b>: ketika yang satu naik, yang lain cenderung turun (harga dan jumlah pembeli).</li>
<li>Mendekati <b>0</b>: tidak ada hubungan garis lurus yang jelas.</li>
</ul>
<p>Ingat: korelasi tidak membuktikan sebab-akibat.</p>
<pre class="run"><code>import statistics

jam_belajar = [1, 2, 3, 4, 5]
nilai = [55, 62, 68, 77, 84]
print("Korelasi:", round(statistics.correlation(jam_belajar, nilai), 3))</code></pre>`,
    ringkasan: [
      'Rata-rata sama belum tentu data sama: sebaran menunjukkan keragamannya.',
      'Simpangan baku adalah ukuran sebaran yang satuannya sama dengan data.',
      'Korelasi bernilai -1 sampai 1 dan menunjukkan arah serta kekuatan hubungan, bukan sebab-akibat.',
    ],
    tugas: `<p>Hitung rentang data <code>suhu</code> di <code>rentang</code> dan simpangan baku populasinya (<code>statistics.pstdev</code>) di <code>sebaran</code>.</p>`,
    starter: `import statistics

suhu = [4, 8, 6, 5, 3, 7]
rentang = None
sebaran = None
print(rentang, sebaran)
`,
    solution: `import statistics

suhu = [4, 8, 6, 5, 3, 7]
rentang = max(suhu) - min(suhu)
sebaran = statistics.pstdev(suhu)
print(rentang, sebaran)
`,
    test: `import math
assert rentang == 5, "rentang = 8 - 3"
assert abs(sebaran - math.sqrt(17.5 / 6)) < 0.001, "simpangan baku populasi sekitar 1,708"`,
  }),

  'k1-m2-b5': MATERI_ART({
    tujuan: 'Kamu memahami peluang sebagai perbandingan kejadian, membedakan populasi dan sampel, dan tahu mengapa sampel acak penting.',
    isi: `
<h3>Peluang</h3>
<p><b>Peluang</b> suatu kejadian adalah ukuran seberapa mungkin kejadian itu terjadi, bernilai dari 0 (mustahil) sampai 1 (pasti). Untuk kejadian yang hasilnya sama-sama mungkin, hitungannya sederhana:</p>
<p style="text-align:center"><b>peluang = banyak hasil yang kita inginkan / banyak seluruh hasil</b></p>
<p>Melempar dadu: peluang muncul angka genap adalah 3 dari 6 kemungkinan, jadi 0,5. Dalam data, kita bisa memperkirakan peluang dari frekuensi kejadian di masa lalu: bila 30 dari 200 pengunjung toko membeli sesuatu, peluang pengunjung membeli kira-kira 0,15.</p>
<h3>Populasi dan sampel</h3>
<p><b>Populasi</b> adalah seluruh kelompok yang ingin dipelajari, misalnya semua pelanggan aplikasi. <b>Sampel</b> adalah sebagian kecil yang benar-benar diperiksa. Memeriksa seluruh populasi sering mustahil atau mahal, jadi kita mengambil sampel lalu menyimpulkan hal tentang populasi.</p>
<p>Agar kesimpulan bisa dipercaya, sampel harus <b>acak</b> dan cukup besar. Mengambil sampel hanya dari pelanggan yang paling sering bertransaksi akan menghasilkan gambaran yang bengkok.</p>
<h3>Contoh: peluang dari data</h3>
<pre class="run"><code>kunjungan = ["beli", "tidak", "tidak", "beli", "tidak", "tidak", "tidak", "beli", "tidak", "tidak"]

peluang_beli = kunjungan.count("beli") / len(kunjungan)
print("Peluang membeli:", peluang_beli)
print("Dari 500 pengunjung, perkiraan pembeli:", peluang_beli * 500)</code></pre>
<h3>Contoh: mengambil sampel acak</h3>
<pre class="run"><code>import random

random.seed(7)                      # supaya hasilnya bisa diulang
pelanggan = list(range(1, 101))     # 100 nomor pelanggan
sampel = random.sample(pelanggan, 5)

print("Sampel:", sampel)
print("Banyaknya:", len(sampel))</code></pre>
<p><code>random.seed</code> mengunci urutan acak sehingga siapa pun yang menjalankan kode ini mendapat angka yang sama. Kebiasaan ini penting agar hasil analisis bisa direproduksi.</p>`,
    ringkasan: [
      'Peluang adalah hasil yang diinginkan dibagi seluruh hasil, bernilai 0 sampai 1.',
      'Populasi adalah keseluruhan, sampel adalah sebagian yang diperiksa.',
      'Sampel yang acak dan cukup besar membuat kesimpulan lebih dapat dipercaya.',
    ],
    tugas: `<p>Dari 8 hasil ujian di <code>hasil</code>, hitung peluang lulus di <code>peluang_lulus</code>, lalu perkirakan jumlah yang lulus dari 400 peserta di <code>perkiraan</code>.</p>`,
    starter: `hasil = ["lulus", "lulus", "gagal", "lulus", "lulus", "gagal", "lulus", "lulus"]
peluang_lulus = None
perkiraan = None
print(peluang_lulus, perkiraan)
`,
    solution: `hasil = ["lulus", "lulus", "gagal", "lulus", "lulus", "gagal", "lulus", "lulus"]
peluang_lulus = hasil.count("lulus") / len(hasil)
perkiraan = peluang_lulus * 400
print(peluang_lulus, perkiraan)
`,
    test: `assert abs(peluang_lulus - 0.75) < 0.001, "6 dari 8 lulus = 0,75"
assert abs(perkiraan - 300) < 0.001, "0,75 * 400 = 300"`,
  }),

  'k1-m2-b6': MATERI_ART({
    tujuan: 'Kamu bisa membedakan empat jenis analitik data dan menentukan jenis yang dibutuhkan oleh sebuah pertanyaan.',
    isi: `
<h3>Empat pertanyaan, empat jenis analitik</h3>
<p>Kebutuhan analisis dapat dikelompokkan menurut pertanyaan yang ingin dijawab. Urutannya makin sulit dan makin bernilai:</p>
<ol>
<li><b>Deskriptif</b>: <i>Apa yang terjadi?</i> Contoh: omzet bulan lalu Rp 80 juta, naik 5 persen. Alatnya laporan, tabel, dan grafik.</li>
<li><b>Diagnostik</b>: <i>Mengapa itu terjadi?</i> Contoh: omzet naik karena promo di dua cabang. Alatnya membandingkan kelompok dan mencari penyebab.</li>
<li><b>Prediktif</b>: <i>Apa yang akan terjadi?</i> Contoh: perkiraan permintaan bulan depan. Alatnya model statistik dan machine learning.</li>
<li><b>Preskriptif</b>: <i>Apa yang sebaiknya dilakukan?</i> Contoh: berapa stok optimal tiap cabang agar rugi sekecil mungkin. Alatnya optimasi dan simulasi.</li>
</ol>
<p>Kebanyakan organisasi mulai dari deskriptif karena paling mudah, lalu bertahap naik. Jangan melompat ke prediksi bila data dasarnya belum bisa dipercaya.</p>
<h3>Contoh: mengenali jenis dari kata kuncinya</h3>
<pre class="run"><code>def jenis_analitik(pertanyaan):
    p = pertanyaan.lower()
    if "sebaiknya" in p:
        return "preskriptif"
    if "akan" in p:
        return "prediktif"
    if "mengapa" in p:
        return "diagnostik"
    return "deskriptif"

print(jenis_analitik("Berapa omzet bulan lalu?"))
print(jenis_analitik("Mengapa omzet turun di Juni?"))
print(jenis_analitik("Berapa omzet bulan depan akan menjadi?"))</code></pre>
<p>Tentu saja ini hanya penyederhanaan. Dalam praktik, kamu menilai jenis analitik dari tujuan pertanyaannya, bukan dari kata tertentu. Tetapi kebiasaan menanyakan "ini pertanyaan jenis apa?" sangat membantu memilih alat.</p>
<h3>Studi kasus kecil: toko sepatu online</h3>
<ul>
<li>Deskriptif: sepatu lari terjual 320 pasang bulan ini.</li>
<li>Diagnostik: penjualan naik karena iklan di media sosial menjangkau anak muda.</li>
<li>Prediktif: bulan depan diperkirakan terjual 380 pasang.</li>
<li>Preskriptif: sebaiknya tambah stok ukuran 40-42 dan jalankan iklan lagi pada minggu kedua.</li>
</ul>`,
    ringkasan: [
      'Deskriptif menjawab apa yang terjadi, diagnostik menjawab mengapa.',
      'Prediktif menjawab apa yang akan terjadi, preskriptif menjawab apa yang sebaiknya dilakukan.',
      'Mulailah dari deskriptif yang andal sebelum naik ke prediktif dan preskriptif.',
    ],
    tugas: `<p>Lengkapi <code>jenis_analitik</code> agar mengenali kata kunci: <code>"mengapa"</code> menjadi <code>"diagnostik"</code>, <code>"akan"</code> menjadi <code>"prediktif"</code>, <code>"sebaiknya"</code> menjadi <code>"preskriptif"</code>, dan selain itu <code>"deskriptif"</code>.</p>`,
    starter: `def jenis_analitik(pertanyaan):
    p = pertanyaan.lower()
    # tulis aturanmu di sini
    return None

print(jenis_analitik("Mengapa pelanggan berhenti?"))
`,
    solution: `def jenis_analitik(pertanyaan):
    p = pertanyaan.lower()
    if "sebaiknya" in p:
        return "preskriptif"
    if "akan" in p:
        return "prediktif"
    if "mengapa" in p:
        return "diagnostik"
    return "deskriptif"

print(jenis_analitik("Mengapa pelanggan berhenti?"))
`,
    test: `assert jenis_analitik("Mengapa pelanggan berhenti?") == "diagnostik"
assert jenis_analitik("Berapa penjualan akan naik?") == "prediktif"
assert jenis_analitik("Stok sebaiknya berapa?") == "preskriptif"
assert jenis_analitik("Berapa pelanggan kemarin?") == "deskriptif"`,
  }),

  'k1-m2-b7': MATERI_UJIAN([
    { q: 'Tiga keahlian yang beririsan dalam data science adalah...',
      options: ['Desain grafis, akuntansi, dan jaringan', 'Statistik/matematika, pemrograman, dan pengetahuan domain', 'Hanya pemrograman dan kecerdasan buatan', 'Basis data, hardware, dan manajemen proyek'], answer: 1,
      why: 'Data science memadukan statistik, pemrograman, dan pemahaman domain usaha. Tanpa salah satunya hasil analisis kurang andal atau kurang relevan.' },
    { q: 'Tahap CRISP-DM yang biasanya memakan waktu paling lama adalah...',
      options: ['Penerapan', 'Evaluasi', 'Menyiapkan data', 'Memahami masalah'], answer: 2,
      why: 'Membersihkan, menggabungkan, dan membentuk ulang data memerlukan banyak usaha, sehingga tahap penyiapan data umumnya paling lama.' },
    { q: 'Setelah tahap evaluasi, tim menyadari tujuan proyek ternyata kurang tepat. Yang paling masuk akal dilakukan adalah...',
      options: ['Tetap menerapkan model karena sudah selesai', 'Kembali ke tahap memahami masalah', 'Menghapus seluruh data', 'Membuat model lebih rumit saja'], answer: 1,
      why: 'Siklus CRISP-DM berulang. Bila tujuan keliru, kembali ke pemahaman masalah lebih baik daripada menerapkan hasil yang tidak menjawab kebutuhan.' },
    { q: 'Data gaji: 5, 5, 6, 6, 6, 7, 40 (juta). Ukuran yang paling mewakili gaji "orang biasa" adalah...',
      options: ['Median', 'Rata-rata', 'Nilai maksimum', 'Rentang'], answer: 0,
      why: 'Nilai 40 adalah pencilan yang menarik rata-rata ke atas. Median (6) tidak terpengaruh dan lebih mewakili.' },
    { q: 'Dua kelas punya rata-rata nilai yang sama, tetapi simpangan baku kelas B jauh lebih besar. Artinya...',
      options: ['Kelas B lebih pintar', 'Nilai di kelas B lebih beragam atau tersebar', 'Kelas A pasti lebih besar', 'Data kelas B salah'], answer: 1,
      why: 'Simpangan baku mengukur sebaran data. Nilai yang lebih besar berarti nilai-nilai lebih jauh dari rata-rata.' },
    { q: 'Korelasi dua variabel bernilai -0,9. Tafsir yang paling tepat...',
      options: ['Tidak ada hubungan sama sekali', 'Ketika satu naik, yang lain cenderung turun dengan kuat', 'Variabel pertama menyebabkan variabel kedua', 'Ketika satu naik, yang lain ikut naik dengan kuat'], answer: 1,
      why: 'Tanda negatif berarti arah berlawanan, dan mendekati -1 berarti hubungannya kuat. Korelasi tetap tidak membuktikan sebab-akibat.' },
    { q: 'Dari 40 pelanggan yang disurvei, 10 menyatakan akan berlangganan lagi. Perkiraan peluang berlangganan lagi adalah...',
      options: ['0,10', '0,40', '0,25', '0,75'], answer: 2,
      why: 'Peluang = 10 dibagi 40 = 0,25.' },
    { q: 'Agar kesimpulan dari sampel dapat dipercaya mewakili populasi, sampel sebaiknya...',
      options: ['Diambil dari orang terdekat saja', 'Diambil secara acak dan cukup besar', 'Hanya berisi data terbaik', 'Sekecil mungkin supaya cepat'], answer: 1,
      why: 'Sampel acak mengurangi bias, dan ukuran yang cukup mengurangi kebetulan.' },
    { q: 'Pertanyaan "Mengapa penjualan turun di bulan Juni?" termasuk analitik jenis...',
      options: ['Deskriptif', 'Prediktif', 'Preskriptif', 'Diagnostik'], answer: 3,
      why: 'Pertanyaan "mengapa" mencari penyebab dari sesuatu yang sudah terjadi, yaitu analitik diagnostik.' },
    { q: 'Hubungan paling tepat antara AI, machine learning, dan data science adalah...',
      options: ['Ketiganya identik', 'Machine learning adalah bagian dari AI dan juga salah satu alat dalam data science', 'Data science adalah bagian dari machine learning', 'AI hanya ada di robot'], answer: 1,
      why: 'AI adalah payung luas, machine learning adalah cabangnya, dan data science memakai machine learning sebagai salah satu alat.' },
  ], 'Fundamental Data Science'),
});
