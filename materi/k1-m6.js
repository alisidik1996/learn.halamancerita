// Kelas 1, Modul 6: Mulailah Mencari Peluang: Eksplorasi Hingga Membuat Portofolio (5 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k1-m6-b1': MATERI_ART({
    tujuan: 'Kamu mengenal peluang karier di bidang data, keterampilan yang dicari, dan bisa memetakan keterampilan yang masih perlu kamu pelajari.',
    isi: `
<h3>Karier yang terbuka</h3>
<p>Hampir semua sektor memakai data: perbankan, e-commerce, logistik, kesehatan, pendidikan, pemerintahan, hingga media. Itu sebabnya jalur kariernya beragam. Beberapa pintu masuk yang umum:</p>
<ul>
<li><b>Data analyst</b>: paling umum sebagai langkah pertama. Fokus pada SQL, spreadsheet, dan dashboard.</li>
<li><b>Business intelligence analyst</b>: membangun laporan dan dashboard untuk manajemen.</li>
<li><b>Data scientist</b>: butuh statistik lebih dalam dan pemodelan.</li>
<li><b>Data engineer</b>: membangun jalur data, lebih dekat ke rekayasa perangkat lunak.</li>
<li><b>Peran di domain lain</b> yang menambahkan keterampilan data, misalnya analis pemasaran atau analis operasional.</li>
</ul>
<h3>Keterampilan yang dicari</h3>
<p>Lowongan berbeda-beda, tetapi inti yang berulang adalah: SQL, Python (atau R), statistik dasar, visualisasi data, kemampuan menjelaskan temuan dengan bahasa awam, dan rasa ingin tahu terhadap bisnis. Keterampilan komunikasi sama pentingnya dengan keterampilan teknis, karena analisis yang tidak bisa dijelaskan sulit dipakai.</p>
<h3>Contoh: memetakan kekurangan keterampilan</h3>
<p>Himpunan (set) cocok untuk membandingkan dua daftar. Operator selisih <code>-</code> menghasilkan elemen yang ada di himpunan pertama tetapi tidak di yang kedua.</p>
<pre class="run"><code>dibutuhkan = {"sql", "python", "statistik", "visualisasi", "komunikasi"}
kuasai = {"python", "statistik"}

kurang = sorted(dibutuhkan - kuasai)
print("Perlu dipelajari:", kurang)
print("Sudah terpenuhi:", len(dibutuhkan &amp; kuasai), "dari", len(dibutuhkan))</code></pre>
<p><code>&amp;</code> menghasilkan irisan dua himpunan (yang dimiliki keduanya). Hasil <code>sorted</code> diurutkan sesuai abjad agar tampil rapi.</p>
<h3>Contoh: persen kecocokan dengan lowongan</h3>
<pre class="run"><code>dibutuhkan = {"sql", "python", "statistik", "visualisasi", "komunikasi"}
kuasai = {"python", "statistik", "visualisasi"}
cocok = len(dibutuhkan &amp; kuasai) / len(dibutuhkan) * 100
print(f"Kecocokan dengan lowongan: {cocok:.0f} persen")</code></pre>
<p>Jangan berkecil hati kalau persentasenya belum 100. Lowongan biasanya berisi daftar impian. Memenuhi sekitar 60 persen sering sudah cukup untuk mulai melamar sambil terus belajar.</p>`,
    ringkasan: [
      'Banyak sektor membutuhkan data, dengan pintu masuk umum seperti data analyst dan BI analyst.',
      'Keterampilan inti: SQL, Python atau R, statistik, visualisasi, dan komunikasi.',
      'Set membantu membandingkan keterampilan yang dibutuhkan dan yang sudah dikuasai.',
    ],
    tugas: `<p>Dari himpunan <code>dibutuhkan</code> dan <code>kuasai</code>, simpan keterampilan yang masih kurang (terurut abjad) di list <code>kurang</code> dan persen kecocokan di <code>persen</code>.</p>`,
    starter: `dibutuhkan = {"sql", "python", "excel", "statistik", "komunikasi"}
kuasai = {"python", "excel"}
kurang = None
persen = None
print(kurang, persen)
`,
    solution: `dibutuhkan = {"sql", "python", "excel", "statistik", "komunikasi"}
kuasai = {"python", "excel"}
kurang = sorted(dibutuhkan - kuasai)
persen = len(dibutuhkan & kuasai) / len(dibutuhkan) * 100
print(kurang, persen)
`,
    test: `assert kurang == ["komunikasi", "sql", "statistik"], "kurang berisi tiga keterampilan, terurut abjad"
assert abs(persen - 40) < 0.001, "2 dari 5 = 40 persen"`,
  }),

  'k1-m6-b2': MATERI_ART({
    tujuan: 'Kamu tahu di mana mencari dataset dan bisa menilai kelayakan sebuah dataset untuk proyek portofolio.',
    isi: `
<h3>Mulai dari pertanyaan yang kamu pedulikan</h3>
<p>Proyek portofolio yang paling menarik biasanya berangkat dari rasa ingin tahu pribadi: harga kos di kotamu, kualitas udara, performa tim sepak bola favorit, atau pola pengeluaran bulananmu. Minat membuat kamu bertahan saat prosesnya sulit, dan membuat ceritamu terdengar tulus saat wawancara.</p>
<h3>Tempat mencari dataset</h3>
<ul>
<li><b>Satu Data Indonesia (data.go.id)</b> dan <b>BPS</b>: data resmi pemerintah, seperti penduduk, inflasi, dan pendidikan.</li>
<li><b>Kaggle</b>: ribuan dataset dan contoh analisis dari komunitas.</li>
<li><b>UCI Machine Learning Repository</b>: dataset klasik untuk latihan ML.</li>
<li><b>Google Dataset Search</b>: mesin pencari khusus dataset.</li>
<li><b>Data sendiri</b>: catatan keuangan, jurnal olahraga, atau hasil survei kecil yang kamu buat.</li>
</ul>
<h3>Menilai kelayakan dataset</h3>
<p>Sebelum menghabiskan waktu berjam-jam, ajukan empat pertanyaan:</p>
<ol>
<li><b>Relevan?</b> Apakah data bisa menjawab pertanyaanku?</li>
<li><b>Cukup?</b> Apakah jumlah barisnya memadai, misalnya ratusan hingga ribuan baris?</li>
<li><b>Terbaru?</b> Apakah masih mencerminkan keadaan sekarang?</li>
<li><b>Boleh dipakai?</b> Apakah lisensinya mengizinkan dipakai dan dipublikasikan, dan apakah ada data pribadi yang harus dihindari?</li>
</ol>
<h3>Contoh: menghitung skor kelayakan</h3>
<pre class="run"><code>def skor_dataset(relevan, cukup, terbaru, boleh_dipakai):
    return sum([relevan, cukup, terbaru, boleh_dipakai])   # True dihitung 1

kandidat = [
    {"nama": "Harga kos Bandung", "skor": skor_dataset(True, True, True, True)},
    {"nama": "Data penjualan 2009", "skor": skor_dataset(True, True, False, True)},
    {"nama": "Data pelanggan bocor", "skor": skor_dataset(True, True, True, False)},
]
terbaik = max(kandidat, key=lambda k: k["skor"])
print(terbaik)</code></pre>
<p><code>lambda k: k["skor"]</code> adalah fungsi mini tanpa nama. Di sini ia memberi tahu <code>max</code> agar membandingkan kandidat berdasarkan nilai kuncinya yaitu skor.</p>
<h3>Contoh: memeriksa lisensi dan data pribadi</h3>
<p>Perhatikan dataset yang memuat nama, nomor telepon, atau alamat. Walau terbuka, menerbitkannya di portofoliomu bisa melanggar privasi. Jika perlu, samarkan atau hapus kolom pribadi sebelum dipublikasikan.</p>
<pre class="run"><code>kolom = ["nama", "nomor_hp", "kota", "total_belanja"]
pribadi = {"nama", "nomor_hp", "alamat"}
aman = [k for k in kolom if k not in pribadi]
print("Kolom yang dipertahankan:", aman)</code></pre>`,
    ringkasan: [
      'Pilih topik dari rasa ingin tahu pribadi supaya proyek terasa bermakna.',
      'Sumber dataset: data.go.id, BPS, Kaggle, UCI, Google Dataset Search, dan data buatan sendiri.',
      'Nilai dataset dari relevansi, kecukupan, kebaruan, dan kebolehan pemakaian (lisensi dan privasi).',
    ],
    tugas: `<p>Dari list <code>kandidat</code>, pilih dataset dengan skor tertinggi dan simpan <em>namanya</em> (teks) di <code>pilihan</code>. Skor adalah jumlah kriteria yang bernilai <code>True</code>.</p>`,
    starter: `kandidat = [
    {"nama": "Kualitas udara Jakarta", "relevan": True, "cukup": True, "terbaru": True, "boleh": True},
    {"nama": "Cuaca 1998", "relevan": True, "cukup": True, "terbaru": False, "boleh": True},
    {"nama": "Data pasien rumah sakit", "relevan": True, "cukup": True, "terbaru": True, "boleh": False},
]
pilihan = None
print(pilihan)
`,
    solution: `kandidat = [
    {"nama": "Kualitas udara Jakarta", "relevan": True, "cukup": True, "terbaru": True, "boleh": True},
    {"nama": "Cuaca 1998", "relevan": True, "cukup": True, "terbaru": False, "boleh": True},
    {"nama": "Data pasien rumah sakit", "relevan": True, "cukup": True, "terbaru": True, "boleh": False},
]
def skor(k):
    return sum([k["relevan"], k["cukup"], k["terbaru"], k["boleh"]])

pilihan = max(kandidat, key=skor)["nama"]
print(pilihan)
`,
    test: `assert pilihan == "Kualitas udara Jakarta", "skor tertinggi (4) dimiliki Kualitas udara Jakarta"`,
  }),

  'k1-m6-b3': MATERI_ART({
    tujuan: 'Kamu bisa mengikuti satu proyek mini dari pertanyaan sampai kesimpulan, sebagai gambaran proyek portofolio pertamamu.',
    isi: `
<h3>Satu proyek, lima langkah</h3>
<p>Ingat alur kerja proyek data: pertanyaan, data, pembersihan, analisis, komunikasi. Berikut contoh utuh dalam skala kecil. Perhatikan bahwa tiap langkah dikerjakan lewat kode yang bisa diulang.</p>
<p><b>Pertanyaan</b>: Di antara tiga kota, mana yang punya rata-rata harga kos tertinggi, dan apakah ada data yang meragukan?</p>
<h3>Langkah 1-2: data dan pemeriksaan</h3>
<pre class="run"><code>kos = [
    {"kota": "Bandung", "harga": 900000},
    {"kota": "Bandung", "harga": 1100000},
    {"kota": "Jakarta", "harga": 1800000},
    {"kota": "Jakarta", "harga": None},
    {"kota": "Jakarta", "harga": 2200000},
    {"kota": "Yogyakarta", "harga": 700000},
    {"kota": "Yogyakarta", "harga": 800000},
    {"kota": "Yogyakarta", "harga": 90000000},   # kemungkinan salah ketik
]
print("Jumlah data:", len(kos))
print("Harga kosong:", sum(1 for k in kos if k["harga"] is None))
print("Harga maksimum:", max(k["harga"] for k in kos if k["harga"] is not None))</code></pre>
<p>Pemeriksaan ini menemukan dua masalah: satu harga kosong, dan satu harga 90 juta yang hampir pasti salah ketik (mungkin 900.000).</p>
<h3>Langkah 3-4: bersihkan dan analisis</h3>
<pre class="run"><code>kos = [
    {"kota": "Bandung", "harga": 900000}, {"kota": "Bandung", "harga": 1100000},
    {"kota": "Jakarta", "harga": 1800000}, {"kota": "Jakarta", "harga": None},
    {"kota": "Jakarta", "harga": 2200000}, {"kota": "Yogyakarta", "harga": 700000},
    {"kota": "Yogyakarta", "harga": 800000}, {"kota": "Yogyakarta", "harga": 90000000},
]
# batas wajar harga kos sebulan: antara 200 ribu dan 10 juta
valid = [k for k in kos if k["harga"] is not None and 200000 &lt;= k["harga"] &lt;= 10000000]

per_kota = {}
for k in valid:
    per_kota.setdefault(k["kota"], []).append(k["harga"])

rata = {kota: sum(h) / len(h) for kota, h in per_kota.items()}
for kota, r in sorted(rata.items(), key=lambda x: x[1], reverse=True):
    print(f"{kota:12} Rp {r:,.0f}")</code></pre>
<p><code>setdefault</code> membuat list kosong bila kota belum ada, lalu kita tambahkan harga ke dalamnya. Hasil akhirnya dictionary rata-rata per kota yang diurutkan dari tertinggi.</p>
<h3>Langkah 5: komunikasikan</h3>
<p>Kesimpulan yang bisa ditulis: "Jakarta memiliki rata-rata harga kos tertinggi (sekitar Rp 2 juta), diikuti Bandung dan Yogyakarta. Satu data di Yogyakarta (Rp 90 juta) dikeluarkan karena diduga salah ketik, dan satu harga kosong di Jakarta dilewati. Jumlah data masih sedikit, sehingga hasil ini bersifat gambaran awal."</p>
<p>Perhatikan bahwa kesimpulan menyebut keputusan pembersihan dan keterbatasannya. Itu tanda analisis yang jujur dan membuat pembaca bisa mempercayainya.</p>`,
    ringkasan: [
      'Proyek mini mengikuti alur: pertanyaan, data, pembersihan, analisis, komunikasi.',
      'Pemeriksaan data bisa menemukan nilai kosong dan angka tidak wajar sebelum analisis.',
      'Kesimpulan yang baik menyebut keputusan pembersihan dan keterbatasan data.',
    ],
    tugas: `<p>Dari list <code>transaksi</code>, kelompokkan total per kota dan simpan di dictionary <code>total_per_kota</code> (jumlah <code>nilai</code> tiap kota). Lalu simpan nama kota dengan total terbesar di <code>kota_teratas</code>.</p>`,
    starter: `transaksi = [
    {"kota": "Medan", "nilai": 120},
    {"kota": "Makassar", "nilai": 90},
    {"kota": "Medan", "nilai": 80},
    {"kota": "Makassar", "nilai": 150},
    {"kota": "Palembang", "nilai": 60},
]
total_per_kota = {}
kota_teratas = None
print(total_per_kota, kota_teratas)
`,
    solution: `transaksi = [
    {"kota": "Medan", "nilai": 120},
    {"kota": "Makassar", "nilai": 90},
    {"kota": "Medan", "nilai": 80},
    {"kota": "Makassar", "nilai": 150},
    {"kota": "Palembang", "nilai": 60},
]
total_per_kota = {}
for t in transaksi:
    total_per_kota[t["kota"]] = total_per_kota.get(t["kota"], 0) + t["nilai"]
kota_teratas = max(total_per_kota, key=total_per_kota.get)
print(total_per_kota, kota_teratas)
`,
    test: `assert total_per_kota == {"Medan": 200, "Makassar": 240, "Palembang": 60}, "jumlah nilai per kota"
assert kota_teratas == "Makassar", "Makassar punya total terbesar (240)"`,
  }),

  'k1-m6-b4': MATERI_ART({
    tujuan: 'Kamu tahu apa yang perlu ada dalam portofolio data, bagaimana menyusun README yang baik, dan menulisnya dengan bantuan kode.',
    isi: `
<h3>Portofolio adalah bukti, bukan klaim</h3>
<p>Di CV kamu bisa menulis "mahir Python". Pewawancara tidak bisa memastikannya. Portofolio memperlihatkannya: sebuah proyek nyata yang bisa dibuka, dibaca, dan dijalankan. Karena itu portofolio sering lebih meyakinkan daripada daftar kursus, terutama bagi pemula tanpa pengalaman kerja.</p>
<h3>Apa yang membuat proyek layak dipajang</h3>
<ul>
<li><b>Pertanyaan jelas</b>: dari awal tertulis apa yang ingin dijawab.</li>
<li><b>Data dijelaskan</b>: sumber, ukuran, dan keterbatasannya.</li>
<li><b>Proses bisa diulang</b>: kode rapi dan berurutan, mudah dijalankan orang lain.</li>
<li><b>Temuan dituliskan</b>: bukan hanya grafik, tetapi apa artinya.</li>
<li><b>Keputusan dijelaskan</b>: mengapa memilih metode tertentu.</li>
</ul>
<p>Tiga sampai lima proyek yang digarap serius lebih berharga daripada dua puluh proyek setengah jadi. Variasikan jenisnya: satu analisis eksplorasi, satu dashboard, dan satu proyek prediksi sederhana.</p>
<h3>Kerangka README</h3>
<p>README adalah halaman depan proyekmu di GitHub. Kerangka yang bisa kamu pakai:</p>
<ol>
<li>Judul dan ringkasan satu kalimat.</li>
<li>Pertanyaan yang ingin dijawab.</li>
<li>Data: sumber dan ukuran.</li>
<li>Temuan utama (3 poin).</li>
<li>Cara menjalankan.</li>
</ol>
<h3>Contoh: membuat README dengan kode</h3>
<pre class="run"><code>def buat_readme(judul, pertanyaan, temuan):
    baris = ["# " + judul, "", "## Pertanyaan", pertanyaan, "", "## Temuan"]
    for t in temuan:
        baris.append("- " + t)
    return "\\n".join(baris)

teks = buat_readme(
    "Harga Kos di Tiga Kota",
    "Kota mana yang rata-rata harga kosnya tertinggi?",
    ["Jakarta tertinggi", "Bandung di tengah", "Yogyakarta terendah"],
)
print(teks)</code></pre>
<p>Fungsi ini menyusun daftar baris lalu menyambungnya dengan karakter baris baru (<code>"\\n"</code>). Tanda <code>#</code> dan <code>-</code> adalah sintaks Markdown yang akan dirender GitHub menjadi judul dan butir daftar.</p>
<h3>Kebiasaan yang membantu</h3>
<ul>
<li>Unggah notebook dengan semua keluaran terlihat (grafik dan tabel).</li>
<li>Beri nama berkas yang jelas, misalnya <code>analisis_harga_kos.ipynb</code>.</li>
<li>Sertakan daftar pustaka yang dipakai.</li>
<li>Jangan unggah data pribadi atau kunci API.</li>
</ul>`,
    ringkasan: [
      'Portofolio memberi bukti nyata kemampuanmu, dan lebih meyakinkan daripada sekadar klaim.',
      'Proyek yang baik punya pertanyaan jelas, data yang dijelaskan, proses yang bisa diulang, dan temuan tertulis.',
      'README adalah halaman depan proyek: judul, pertanyaan, data, temuan, dan cara menjalankan.',
    ],
    tugas: `<p>Lengkapi <code>buat_readme(judul, pertanyaan, temuan)</code> sehingga hasilnya berbaris-baris: <code># judul</code>, baris kosong, <code>## Pertanyaan</code>, isi pertanyaan, baris kosong, <code>## Temuan</code>, lalu satu baris <code>- </code> untuk tiap temuan. Gabungkan dengan karakter baris baru.</p>`,
    starter: `def buat_readme(judul, pertanyaan, temuan):
    return ""

print(buat_readme("Tes", "Apa?", ["a", "b"]))
`,
    solution: `def buat_readme(judul, pertanyaan, temuan):
    baris = ["# " + judul, "", "## Pertanyaan", pertanyaan, "", "## Temuan"]
    for t in temuan:
        baris.append("- " + t)
    return "\\n".join(baris)

print(buat_readme("Tes", "Apa?", ["a", "b"]))
`,
    test: `assert buat_readme("Tes", "Apa?", ["a", "b"]) == "# Tes\\n\\n## Pertanyaan\\nApa?\\n\\n## Temuan\\n- a\\n- b"
assert buat_readme("X", "Y?", []) == "# X\\n\\n## Pertanyaan\\nY?\\n\\n## Temuan"`,
  }),

  'k1-m6-b5': MATERI_ART({
    tujuan: 'Kamu bisa menyampaikan temuan data dengan kalimat yang jelas dan mempersiapkan diri untuk melamar dan wawancara di bidang data.',
    isi: `
<h3>Analisis yang tidak dipahami = analisis yang sia-sia</h3>
<p>Banyak analisis bagus berakhir tidak dipakai karena disampaikan dengan buruk. Bercerita dengan data (data storytelling) berarti mengubah angka menjadi pesan yang bisa dipahami dan ditindaklanjuti. Tiga unsurnya: <b>data</b> sebagai bukti, <b>visual</b> sebagai alat bantu, dan <b>narasi</b> yang menghubungkan keduanya.</p>
<p>Rumus yang praktis untuk satu temuan: <b>apa yang terjadi + seberapa besar + apa artinya + saran tindakan</b>.</p>
<ul>
<li>Buruk: "Rata-rata transaksi 85.000."</li>
<li>Baik: "Rata-rata transaksi naik 21 persen, dari Rp 70.000 menjadi Rp 85.000, setelah paket bundling. Disarankan memperluas paket ke semua cabang."</li>
</ul>
<h3>Contoh: membuat kalimat temuan otomatis</h3>
<pre class="run"><code>def kalimat_temuan(metrik, awal, akhir):
    perubahan = (akhir - awal) / awal * 100
    arah = "naik" if perubahan &gt;= 0 else "turun"
    return f"{metrik} {arah} {abs(perubahan):.1f} persen, dari {awal} menjadi {akhir}."

print(kalimat_temuan("Rata-rata transaksi", 70000, 85000))
print(kalimat_temuan("Keluhan pelanggan", 40, 30))</code></pre>
<p><code>abs()</code> mengambil nilai mutlak agar persentase tidak bertanda minus ketika kita sudah menulis kata "turun". <code>:.1f</code> membulatkan ke satu desimal.</p>
<h3>Tips sebelum melamar</h3>
<ul>
<li><b>CV</b>: satu halaman, tonjolkan proyek dengan hasil terukur ("menganalisis 5.000 transaksi dan menemukan...").</li>
<li><b>LinkedIn dan GitHub</b>: rapikan profil, tautkan proyek terbaik, tulis ringkasan singkat tentang apa yang kamu pelajari.</li>
<li><b>Latihan wawancara</b>: bersiap menjelaskan satu proyek dalam dua menit, mulai dari masalah, data, langkah, hingga hasil. Siapkan juga jawaban atas "apa yang akan kamu lakukan jika data banyak yang kosong?"</li>
<li><b>Tes teknis</b>: biasanya SQL, dasar Python, dan soal studi kasus. Berlatihlah dengan soal sungguhan dan bicaralah keras saat berpikir.</li>
<li><b>Terus belajar</b>: bidang ini bergerak cepat, jadi tunjukkan bahwa kamu terbiasa belajar mandiri.</li>
</ul>
<h3>Contoh: menyiapkan cerita proyek</h3>
<pre class="run"><code>cerita = {
    "masalah": "Pemilik kedai ingin tahu hari apa perlu tambahan pegawai",
    "data": "Catatan kasir 3 bulan",
    "langkah": "Bersihkan data, hitung rata-rata per hari, buat grafik",
    "hasil": "Jumat dan Sabtu 60 persen lebih ramai",
}
for kunci in ["masalah", "data", "langkah", "hasil"]:
    print(kunci.title() + ":", cerita[kunci])</code></pre>`,
    ringkasan: [
      'Temuan yang baik menyebut apa yang terjadi, seberapa besar, artinya, dan saran tindakan.',
      'CV, GitHub, dan LinkedIn sebaiknya menonjolkan proyek dengan hasil terukur.',
      'Siapkan cerita proyek dua menit: masalah, data, langkah, dan hasil.',
    ],
    tugas: `<p>Lengkapi <code>kalimat_temuan(metrik, awal, akhir)</code> agar menghasilkan teks seperti <code>"Penjualan naik 25.0 persen, dari 80 menjadi 100."</code> Gunakan kata <code>naik</code> bila perubahan nol atau positif, dan <code>turun</code> bila negatif (persentase ditulis tanpa tanda minus, satu desimal).</p>`,
    starter: `def kalimat_temuan(metrik, awal, akhir):
    return ""

print(kalimat_temuan("Penjualan", 80, 100))
`,
    solution: `def kalimat_temuan(metrik, awal, akhir):
    perubahan = (akhir - awal) / awal * 100
    arah = "naik" if perubahan >= 0 else "turun"
    return f"{metrik} {arah} {abs(perubahan):.1f} persen, dari {awal} menjadi {akhir}."

print(kalimat_temuan("Penjualan", 80, 100))
`,
    test: `assert kalimat_temuan("Penjualan", 80, 100) == "Penjualan naik 25.0 persen, dari 80 menjadi 100."
assert kalimat_temuan("Keluhan", 40, 30) == "Keluhan turun 25.0 persen, dari 40 menjadi 30."`,
  }),

  'k1-m6-b6': MATERI_UJIAN([
    { q: 'Keterampilan yang paling konsisten dicari dalam lowongan data analyst pemula adalah...',
      options: ['SQL, Python atau R, statistik dasar, visualisasi, dan komunikasi', 'Hanya desain grafis', 'Hanya menguasai satu aplikasi', 'Pemrograman perangkat keras'], answer: 0,
      why: 'Kombinasi alat (SQL, Python/R), pemahaman statistik, visualisasi, dan kemampuan menjelaskan temuan adalah inti yang berulang.' },
    { q: 'Manakah sumber dataset resmi pemerintah Indonesia?',
      options: ['Kaggle', 'UCI Repository', 'data.go.id atau BPS', 'Google Dataset Search'], answer: 2,
      why: 'Satu Data Indonesia (data.go.id) dan BPS adalah penyedia data resmi pemerintah. Pilihan lain adalah sumber internasional atau komunitas.' },
    { q: 'Yang BUKAN merupakan pertimbangan utama dalam menilai kelayakan dataset adalah...',
      options: ['Relevansi terhadap pertanyaan', 'Kecukupan jumlah data', 'Warna sampul laporannya', 'Lisensi dan privasi'], answer: 2,
      why: 'Yang dinilai adalah relevansi, kecukupan, kebaruan, dan kebolehan pemakaian. Tampilan sampul tidak berpengaruh pada kualitas data.' },
    { q: 'Dataset berisi nama dan nomor telepon pelanggan. Sebelum dipublikasikan di portofolio, sebaiknya...',
      options: ['Dipublikasikan apa adanya', 'Ditambah data pribadi lain', 'Diberi judul baru saja', 'Kolom pribadi dihapus atau disamarkan'], answer: 3,
      why: 'Data pribadi tidak boleh dipublikasikan sembarangan. Hapus atau samarkan kolom yang mengidentifikasi orang.' },
    { q: 'Dalam proyek mini harga kos, satu data bernilai Rp 90 juta di antara harga sekitar Rp 800 ribu. Tindakan terbaik adalah...',
      options: ['Menjadikannya patokan utama', 'Menghapus seluruh data kota itu tanpa catatan', 'Menyelidiki, lalu mengeluarkannya bila diduga salah ketik, dan mencatat keputusan itu', 'Mengubahnya menjadi 0'], answer: 2,
      why: 'Nilai ekstrem perlu diperiksa dan keputusan penanganannya dicatat agar analisis tetap jujur dan bisa dipertanggungjawabkan.' },
    { q: 'Isi README proyek portofolio yang baik biasanya mencakup...',
      options: ['Hanya judul proyek', 'Daftar kata sandi', 'Seluruh data mentah', 'Pertanyaan, data, temuan utama, dan cara menjalankan'], answer: 3,
      why: 'README membantu pembaca memahami proyek dengan cepat: apa yang ditanyakan, datanya apa, apa hasilnya, dan bagaimana mengulanginya.' },
    { q: 'Mana yang lebih berharga bagi pemula tanpa pengalaman kerja?',
      options: ['Tiga sampai lima proyek yang digarap serius dan terdokumentasi', 'Dua puluh proyek setengah jadi', 'Tanpa proyek, hanya sertifikat', 'Satu proyek tanpa penjelasan'], answer: 0,
      why: 'Kualitas dan kejelasan proyek lebih meyakinkan daripada jumlah, terutama bila prosesnya bisa diulang dan temuannya dijelaskan.' },
    { q: 'Kalimat temuan yang paling baik adalah...',
      options: ['Rata-rata transaksi 85.000', 'Rata-rata transaksi naik 21 persen setelah paket bundling; disarankan diperluas ke semua cabang', 'Grafik terlampir', 'Ada perubahan'], answer: 1,
      why: 'Kalimat yang baik menyebut perubahan, besarnya, penyebab yang mungkin, dan saran tindakan.' },
    { q: 'Pada wawancara kerja, persiapan yang paling membantu terkait proyek portofolio adalah...',
      options: ['Menghafal semua baris kode', 'Tidak membicarakan proyek', 'Mampu menjelaskan masalah, data, langkah, dan hasil dalam sekitar dua menit', 'Hanya menyebut nama pustaka'], answer: 2,
      why: 'Pewawancara ingin melihat cara berpikirmu. Cerita ringkas yang runtut dari masalah sampai hasil menunjukkan itu.' },
  ], 'Mulailah Mencari Peluang'),
});
