// Kelas 1 Belajar Dasar Data Science, Modul 6: Mulailah Mencari Peluang: Eksplorasi Hingga Membuat Portofolio.
// Urutan: peluang karier -> menemukan dataset & pertanyaan -> mini proyek ujung ke ujung -> portofolio -> CV, wawancara, rencana -> ujian.
Object.assign(window.MATERI, {
  'k1-m6-b1': A({
    judul: 'Peluang Karier di Bidang Data',
    tujuan: 'Kamu mengenal jalur karier data, keterampilan yang dicari di tiap jenjang, dan cara memilih titik masuk yang realistis.',
    isi: `<h3>Jalur yang umum</h3>
<table><thead><tr><th>Posisi awal</th><th>Keterampilan utama yang dicari</th><th>Arah pengembangan</th></tr></thead><tbody>
<tr><td>Data Analyst</td><td>SQL, spreadsheet, visualisasi, statistik deskriptif, komunikasi</td><td>Senior Analyst, Analytics Engineer, Data Scientist</td></tr>
<tr><td>Business Intelligence Analyst</td><td>SQL, Power BI/Tableau/Looker, pemodelan data</td><td>BI Engineer, Analytics Manager</td></tr>
<tr><td>Junior Data Scientist</td><td>Python, statistik, machine learning dasar</td><td>Data Scientist, ML Engineer</td></tr>
<tr><td>Junior Data Engineer</td><td>SQL, Python, pipeline, cloud</td><td>Data Engineer, Platform Engineer</td></tr></tbody></table>
<p>Industri yang banyak merekrut: e-commerce, fintech dan perbankan, telekomunikasi, transportasi daring, ritel, kesehatan, dan instansi pemerintah. Jalur masuk yang paling banyak lowongannya biasanya <b>Data Analyst</b>, karena keterampilannya bisa dipelajari lebih cepat dan dipakai di hampir semua industri.</p>
<h3>Membaca lowongan</h3>
<p>Kumpulkan beberapa lowongan dan hitung keterampilan yang paling sering diminta. Itulah prioritas belajarmu.</p>
<pre class="run"><code>from collections import Counter
lowongan = [
    "SQL, Excel, Tableau, komunikasi",
    "SQL, Python, statistik",
    "Python, SQL, Power BI",
]
c = Counter(s.strip() for l in lowongan for s in l.split(","))
print(c.most_common(3))</code></pre>`,
    ringkasan: ['Posisi awal umum: data analyst, BI analyst, junior data scientist, junior data engineer.', 'Data analyst biasanya titik masuk dengan lowongan terbanyak.', 'Hitung keterampilan yang paling sering diminta lowongan untuk menentukan prioritas belajar.'],
    tugas: '<p>Jalankan kode yang menghitung keterampilan paling sering diminta di tiga lowongan. Keterampilan apa yang paling sering muncul? Isi <code>jawaban</code>.</p>',
    ...JAWAB({ kode: 'from collections import Counter\nlowongan = ["SQL, Excel, Tableau, komunikasi", "SQL, Python, statistik", "Python, SQL, Power BI"]\nhitung = Counter(s.strip() for l in lowongan for s in l.split(","))\nprint(hitung.most_common(3))', isian: '"SQL"', cek: 'assert str(jawaban).strip().upper() == "SQL", "lihat urutan pertama"' }),
  }),

  'k1-m6-b2': A({
    judul: 'Menemukan Dataset dan Pertanyaan Proyek yang Baik',
    tujuan: 'Kamu bisa mencari dataset terbuka dan merumuskan pertanyaan proyek yang spesifik, terukur, dan bisa dijawab dengan data itu.',
    isi: `<h3>Tempat mencari dataset</h3>
<ul><li><b>Satu Data Indonesia</b> (data.go.id) dan <b>BPS</b> (bps.go.id): kependudukan, ekonomi, pendidikan, kesehatan.</li>
<li><b>Kaggle Datasets</b>: ribuan dataset beragam, sering dengan contoh notebook.</li>
<li><b>UCI Machine Learning Repository</b>: dataset klasik untuk latihan ML.</li>
<li><b>Data milik sendiri</b>: catatan keuangan pribadi, data olahraga, data usaha keluarga (anonimkan bila perlu).</li></ul>
<h3>Ciri pertanyaan yang baik</h3>
<ul><li><b>Spesifik</b>: "Provinsi mana yang angka partisipasi sekolah SMA-nya naik paling cepat 2018 sampai 2023?" lebih baik daripada "Bagaimana pendidikan di Indonesia?"</li>
<li><b>Bisa dijawab dengan data yang ada</b>: kolom dan rentang waktunya tersedia.</li>
<li><b>Bermakna</b>: jawabannya berguna bagi seseorang.</li></ul>
<h3>Memeriksa kecukupan dataset</h3>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"provinsi": ["A", "B", "C"], "tahun": [2018, 2018, 2023], "partisipasi": [70.1, None, 80.5]})
dibutuhkan = ["provinsi", "tahun", "partisipasi"]
print("Kolom lengkap:", all(k in df.columns for k in dibutuhkan))
print("Rentang tahun:", df["tahun"].min(), "-", df["tahun"].max())
print("Persen kosong:", round(100 * df["partisipasi"].isna().mean(), 1))</code></pre>`,
    ringkasan: ['data.go.id, BPS, Kaggle, dan UCI adalah sumber dataset terbuka yang umum.', 'Pertanyaan yang baik spesifik, bisa dijawab dengan data, dan bermakna.', 'Periksa kolom, rentang waktu, dan nilai kosong sebelum memilih dataset.'],
    tugas: '<p>Jalankan kode pemeriksaan dataset. Apakah persentase nilai kosong kolom <code>partisipasi</code> lebih dari 20%? Isi <code>jawaban</code> dengan <code>True</code> atau <code>False</code> (tanpa tanda kutip).</p>',
    ...JAWAB({ kode: 'import pandas as pd\ndf = pd.DataFrame({"provinsi": ["A", "B", "C"], "tahun": [2018, 2018, 2023], "partisipasi": [70.1, None, 80.5]})\npersen = round(100 * df["partisipasi"].isna().mean(), 1)\nprint("Persen kosong:", persen)', isian: 'True', cek: 'assert jawaban is True, "33.3 persen lebih dari 20 persen"' }),
  }),

  'k1-m6-b3': A({
    judul: 'Mini Proyek: Analisis dari Awal sampai Akhir',
    tujuan: 'Kamu bisa menjalankan satu proyek analisis kecil secara utuh: pertanyaan, data, pembersihan, analisis, dan kesimpulan.',
    isi: `<h3>Kerangka proyek</h3>
<ol><li><b>Pertanyaan</b>: Pada hari apa omzet toko kopi paling besar, dan produk apa yang mendominasi hari itu?</li>
<li><b>Data</b>: dataset transaksi toko.</li>
<li><b>Persiapan</b>: ubah tanggal menjadi tipe tanggal dan ambil nama hari.</li>
<li><b>Analisis</b>: hitung omzet per hari dan per produk.</li>
<li><b>Kesimpulan dan rekomendasi</b>.</li></ol>
<pre class="run"><code>${DATA_PY.toko}
toko["tanggal"] = pd.to_datetime(toko["tanggal"])
nama_hari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
toko["hari"] = toko["tanggal"].dt.dayofweek.map(lambda i: nama_hari[i])
per_hari = toko.groupby("hari")["omzet"].sum().sort_values(ascending=False)
print(per_hari)
teramai = per_hari.index[0]
print("Hari dengan omzet terbesar:", teramai)
print(toko[toko["hari"] == teramai].groupby("produk")["omzet"].sum())</code></pre>
<h3>Menulis kesimpulan</h3>
<p>Kesimpulan menyebut jawaban, bukti, dan batasan: "Jumat adalah hari dengan omzet terbesar (Rp250.000 dari Rp786.000), terutama dari kopi. Batasan: hanya 12 transaksi selama dua bulan, perlu data lebih panjang sebelum mengubah jadwal pegawai."</p>`,
    ringkasan: ['Proyek utuh: pertanyaan, data, persiapan, analisis, kesimpulan.', 'Fitur waktu seperti nama hari diturunkan dari kolom tanggal.', 'Kesimpulan menyebut jawaban, bukti, dan batasan data.'],
    tugas: '<p>Jalankan mini proyek. Hari apa yang omzetnya paling besar? Isi <code>jawaban</code> dengan nama harinya.</p>',
    ...JAWAB({ kode: `${DATA_PY.toko}
toko["tanggal"] = pd.to_datetime(toko["tanggal"])
nama_hari = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]
toko["hari"] = toko["tanggal"].dt.dayofweek.map(lambda i: nama_hari[i])
print(toko.groupby("hari")["omzet"].sum().sort_values(ascending=False))`, isian: '"Jumat"', cek: 'assert str(jawaban).strip().lower() == "jumat", "lihat urutan teratas"' }),
  }),

  'k1-m6-b4': A({
    judul: 'Membangun Portofolio: GitHub, README, dan Kaggle',
    tujuan: 'Kamu tahu isi portofolio data yang meyakinkan dan bisa menyusun README proyek yang baik.',
    isi: `<h3>Isi portofolio</h3>
<ul><li><b>2 sampai 4 proyek</b> yang dikerjakan tuntas dan dijelaskan baik, lebih kuat daripada banyak proyek setengah jadi.</li>
<li>Variasi: satu analisis dan dashboard, satu proyek SQL, satu model machine learning.</li>
<li>Topik yang relevan dengan industri incaranmu.</li></ul>
<h3>Struktur README</h3>
<ol><li><b>Judul dan ringkasan</b> satu paragraf: masalah dan hasil utama.</li>
<li><b>Data</b>: sumber, ukuran, periode, batasan.</li>
<li><b>Metode</b>: langkah yang dilakukan.</li>
<li><b>Hasil</b>: temuan dengan angka dan gambar.</li>
<li><b>Cara menjalankan</b>: instalasi dan perintah.</li></ol>
<h3>Tempat menampilkan</h3>
<p>GitHub untuk kode, Kaggle untuk notebook publik dan kompetisi, LinkedIn atau blog untuk tulisan singkat tentang proyek. Tulisan yang menjelaskan proses berpikir sering lebih menarik bagi perekrut daripada kode saja.</p>
<pre class="run"><code>readme = """# Analisis Penjualan Toko Kopi
## Data
## Metode
## Hasil
## Cara menjalankan"""
bagian = [b[3:] for b in readme.splitlines() if b.startswith("## ")]
print(bagian)</code></pre>`,
    ringkasan: ['Sedikit proyek yang tuntas lebih kuat daripada banyak proyek setengah jadi.', 'README memuat ringkasan, data, metode, hasil, dan cara menjalankan.', 'Tampilkan kode di GitHub dan ceritakan prosesnya di LinkedIn atau blog.'],
    tugas: '<p>README di editor belum punya bagian <b>Hasil</b>. Tambahkan baris <code>## Hasil</code> di dalam teks README (di antara baris lain), jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: 'readme = """# Analisis Penjualan Toko Kopi\n## Data\n## Metode\n## Cara menjalankan"""\nbagian = [b[3:] for b in readme.splitlines() if b.startswith("## ")]\nprint(bagian)', akhir: 'readme = """# Analisis Penjualan Toko Kopi\n## Data\n## Metode\n## Hasil\n## Cara menjalankan"""\nbagian = [b[3:] for b in readme.splitlines() if b.startswith("## ")]\nprint(bagian)', cek: 'assert "Hasil" in bagian, "tambahkan baris ## Hasil"\nassert {"Data", "Metode", "Cara menjalankan"} <= set(bagian)' }),
  }),

  'k1-m6-b5': A({
    judul: 'CV, Wawancara, dan Rencana Belajar Lanjutan',
    tujuan: 'Kamu bisa menulis poin pengalaman berbasis dampak, menyiapkan wawancara data, dan menyusun rencana belajar.',
    isi: `<h3>Menulis CV yang berbasis dampak</h3>
<p>Gunakan pola <b>kata kerja + apa yang dikerjakan + hasil terukur</b>. Bandingkan:</p>
<ul><li>Kurang kuat: "Membuat dashboard penjualan."</li>
<li>Lebih kuat: "Membangun dashboard penjualan dengan SQL dan Looker Studio yang memangkas waktu laporan mingguan dari 4 jam menjadi 15 menit."</li></ul>
<h3>Bentuk wawancara data</h3>
<ul><li><b>Teknis</b>: soal SQL (JOIN, GROUP BY), pandas, statistik dasar.</li>
<li><b>Studi kasus</b>: "Penjualan turun 10%, bagaimana kamu menyelidikinya?" Jawab terstruktur: klarifikasi metrik, pecah per segmen, cari penyebab, usulkan tindakan.</li>
<li><b>Presentasi proyek</b>: jelaskan masalah, pendekatan, hasil, dan apa yang akan kamu lakukan berbeda.</li></ul>
<h3>Rencana belajar lanjutan</h3>
<p>Urutan kelas berikutnya di platform ini: SQL (Kelas 2), Python (Kelas 3), Machine Learning (Kelas 4), Analisis Data (Kelas 5), Matematika (Kelas 6), dan Penerapan Data Science (Kelas 7).</p>
<pre class="run"><code>poin = "Membangun dashboard penjualan yang memangkas waktu laporan dari 4 jam menjadi 15 menit"
ada_angka = any(ch.isdigit() for ch in poin)
print("Ada hasil terukur:", ada_angka)</code></pre>`,
    ringkasan: ['Poin CV: kata kerja, apa yang dikerjakan, hasil terukur.', 'Wawancara data meliputi soal teknis, studi kasus, dan presentasi proyek.', 'Lanjutkan belajar SQL, Python, ML, analisis data, matematika, dan penerapan.'],
    tugas: '<p>Tulis ulang <code>poin</code> CV agar lebih kuat: diawali kata kerja (misalnya <i>Membangun</i>) dan memuat hasil terukur berupa angka. Jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: 'poin = "Membuat dashboard"      # tulis ulang dengan hasil terukur\nada_angka = any(ch.isdigit() for ch in poin)\nprint("Ada hasil terukur:", ada_angka)', akhir: 'poin = "Membangun dashboard penjualan yang memangkas waktu laporan dari 4 jam menjadi 15 menit"\nada_angka = any(ch.isdigit() for ch in poin)\nprint("Ada hasil terukur:", ada_angka)', cek: 'assert ada_angka, "tambahkan angka hasil, misalnya waktu yang dihemat"\nassert len(poin.split()) >= 6, "tulis kalimat yang lebih lengkap"' }),
  }),

  'k1-m6-b6': UJI('Mulailah Mencari Peluang', [
    ['Posisi awal yang biasanya paling banyak lowongannya adalah...', ['Chief Data Officer', 'Data Analyst', 'Research Scientist', 'Kepala Tim AI'], 1, 'Keterampilan data analyst dibutuhkan di hampir semua industri dan lebih cepat dipelajari.'],
    ['Cara menentukan prioritas belajar dari lowongan adalah...', ['Memilih alat paling baru', 'Menghitung keterampilan yang paling sering diminta', 'Memilih secara acak', 'Mengikuti teman'], 1, 'Frekuensi di lowongan menunjukkan kebutuhan pasar.'],
    ['Pertanyaan proyek yang paling baik adalah...', ['Bagaimana ekonomi Indonesia?', 'Provinsi mana yang partisipasi sekolah SMA-nya naik tercepat 2018 sampai 2023?', 'Apakah data itu penting?', 'Apa itu statistik?'], 1, 'Spesifik, terukur, dan bisa dijawab dengan data yang tersedia.'],
    ['Kesimpulan analisis yang baik memuat...', ['Hanya angka', 'Jawaban, bukti, dan batasan data', 'Seluruh kode', 'Pendapat tanpa data'], 1, 'Batasan membuat pembaca tidak menarik kesimpulan berlebihan.'],
    ['Portofolio yang meyakinkan berisi...', ['Puluhan proyek setengah jadi', 'Beberapa proyek tuntas yang dijelaskan dengan baik', 'Hanya sertifikat', 'Hanya kode tanpa penjelasan'], 1, 'Perekrut menilai kedalaman dan kejelasan, bukan jumlah.'],
    ['Poin CV yang paling kuat adalah...', ['Membuat laporan', 'Bertanggung jawab atas data', 'Mengotomatiskan laporan mingguan sehingga waktu pengerjaan turun dari 4 jam menjadi 15 menit', 'Paham Excel'], 2, 'Ada kata kerja, apa yang dikerjakan, dan hasil terukur.'],
    ['Saat menjawab studi kasus "penjualan turun 10%", langkah pertama yang tepat adalah...', ['Langsung menyalahkan pemasaran', 'Mengklarifikasi metrik dan periodenya', 'Melatih model deep learning', 'Mengabaikan pertanyaan'], 1, 'Memastikan definisi masalah mencegah analisis ke arah yang salah.'],
  ]),
});
