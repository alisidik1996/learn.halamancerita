// Kelas 7 (Penerapan Data Science), Modul 1: Manajemen Proyek Data Science (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k7-m1-b1': ART(
    'Kamu mengenal tahapan proyek data science menurut CRISP-DM dan urutannya.',
    `<h3>CRISP-DM</h3>
<p>CRISP-DM adalah kerangka kerja proyek data yang banyak dipakai. Enam fasenya:</p>
<ol><li><b>Business Understanding</b>: tujuan bisnis dan ukuran sukses.</li><li><b>Data Understanding</b>: kumpulkan dan jelajahi data.</li><li><b>Data Preparation</b>: bersihkan, gabungkan, bentuk fitur.</li><li><b>Modeling</b>: pilih dan latih model.</li><li><b>Evaluation</b>: nilai terhadap tujuan bisnis, bukan hanya skor model.</li><li><b>Deployment</b>: pasang, pantau, dan rawat.</li></ol>
<p>Prosesnya iteratif: temuan di fase evaluasi sering mengirimmu kembali ke fase sebelumnya.</p>
<pre class="run"><code>fase = ["Business Understanding", "Data Understanding", "Data Preparation", "Modeling", "Evaluation", "Deployment"]
print(fase.index("Modeling") + 1)</code></pre>`,
    ['CRISP-DM punya enam fase dari Business Understanding sampai Deployment.', 'Evaluasi dilakukan terhadap tujuan bisnis, bukan hanya skor model.', 'Proyek berjalan iteratif, bukan garis lurus.'],
    '<p>Tulis <code>fase_berikut(fase)</code> yang mengembalikan fase setelah <code>fase</code> sesuai urutan di atas, atau <code>None</code> bila fase terakhir atau tidak dikenal.</p>',
    'FASE = ["Business Understanding", "Data Understanding", "Data Preparation", "Modeling", "Evaluation", "Deployment"]\n\ndef fase_berikut(fase):\n    return ""\n\nprint(fase_berikut("Modeling"))\n',
    'FASE = ["Business Understanding", "Data Understanding", "Data Preparation", "Modeling", "Evaluation", "Deployment"]\n\ndef fase_berikut(fase):\n    if fase not in FASE or fase == FASE[-1]:\n        return None\n    return FASE[FASE.index(fase) + 1]\n\nprint(fase_berikut("Modeling"))\n',
    'assert fase_berikut("Modeling") == "Evaluation"\nassert fase_berikut("Business Understanding") == "Data Understanding"\nassert fase_berikut("Deployment") is None\nassert fase_berikut("Lainnya") is None'),

  'k7-m1-b2': ART(
    'Kamu bisa menerjemahkan masalah bisnis menjadi nilai uang dari hasil model.',
    `<h3>Dari masalah bisnis ke metrik</h3>
<p>Skor model seperti akurasi tidak otomatis berarti uang. Hubungkan hasil prediksi dengan konsekuensi bisnis. Contoh kampanye retensi: bila model menandai pelanggan yang akan pergi, tiap prediksi benar (TP) menyelamatkan pelanggan dan memberi keuntungan, tiap alarm palsu (FP) menghabiskan biaya promosi sia-sia, dan tiap pelanggan pergi yang terlewat (FN) adalah kerugian.</p>
<p><code>nilai = TP·untung - FP·biaya_FP - FN·biaya_FN</code>. Dengan rumus ini kamu bisa membandingkan dua model atau memilih ambang keputusan berdasarkan nilai bisnis.</p>
<pre class="run"><code>tp, fp, fn = 80, 20, 10
print(tp * 100 - fp * 10 - fn * 50)</code></pre>`,
    ['Hubungkan hasil model dengan keuntungan dan biaya nyata.', 'FP dan FN biasanya punya biaya berbeda.', 'Nilai bisnis dapat dipakai untuk memilih model dan ambang keputusan.'],
    '<p>Tulis <code>nilai_bisnis(tp, fp, fn, untung_tp, biaya_fp, biaya_fn)</code> yang mengembalikan <code>tp·untung_tp - fp·biaya_fp - fn·biaya_fn</code>.</p>',
    'def nilai_bisnis(tp, fp, fn, untung_tp, biaya_fp, biaya_fn):\n    return 0\n\nprint(nilai_bisnis(80, 20, 10, 100, 10, 50))\n',
    'def nilai_bisnis(tp, fp, fn, untung_tp, biaya_fp, biaya_fn):\n    return tp * untung_tp - fp * biaya_fp - fn * biaya_fn\n\nprint(nilai_bisnis(80, 20, 10, 100, 10, 50))\n',
    'assert nilai_bisnis(80, 20, 10, 100, 10, 50) == 7300\nassert nilai_bisnis(0, 0, 0, 100, 10, 50) == 0\nassert nilai_bisnis(10, 100, 0, 100, 10, 50) == 0'),

  'k7-m1-b3': A({
    judul: 'Agile dan Scrum untuk Proyek Data Science',
    tujuan: 'Kamu memahami prinsip Agile, peran dan ritual Scrum, serta cara menyesuaikannya untuk proyek data yang penuh ketidakpastian.',
    isi: `<h3>Kenapa Agile</h3>
<p>Proyek data penuh ketidakpastian: data ternyata kotor, hipotesis gagal, kebutuhan bisnis berubah. Agile bekerja dalam iterasi pendek, menghasilkan sesuatu yang bisa dicoba pengguna di setiap iterasi, lalu menyesuaikan rencana berdasarkan umpan balik.</p>
<h3>Scrum</h3>
<table><thead><tr><th>Unsur</th><th>Isi</th></tr></thead><tbody>
<tr><td>Peran</td><td>Product Owner (prioritas bisnis), Scrum Master (memperlancar proses), tim pengembang (analyst, scientist, engineer)</td></tr>
<tr><td>Artefak</td><td>product backlog, sprint backlog, increment (hasil yang bisa dipakai)</td></tr>
<tr><td>Ritual</td><td>sprint planning, daily stand-up, sprint review, retrospective</td></tr></tbody></table>
<p>Penyesuaian untuk data: tulis item backlog sebagai pertanyaan atau eksperimen ("apakah fitur riwayat keluhan menaikkan recall?"), batasi waktu eksplorasi (time-box), dan definisikan "selesai" dengan jelas (misalnya model dievaluasi di data uji dan didokumentasikan). Kanban cocok untuk tim yang banyak menerima permintaan analisis ad hoc.</p>
<pre class="run"><code>backlog = [("dashboard churn", 5), ("bersihkan data CRM", 3), ("eksperimen fitur keluhan", 8), ("laporan bulanan", 2)]
kapasitas = 10      # story point per sprint
sprint, total = [], 0
for item, poin in backlog:
    if total + poin <= kapasitas:
        sprint.append(item); total += poin
print(sprint, total)</code></pre>`,
    ringkasan: ['Agile bekerja dalam iterasi pendek dengan umpan balik rutin.', 'Scrum punya peran, artefak, dan ritual yang jelas.', 'Untuk data, tulis backlog sebagai pertanyaan atau eksperimen dan batasi waktu eksplorasi.'],
    tugas: '<p>Tulis fungsi <code>isi_sprint(backlog, kapasitas)</code> yang menerima list tuple <code>(item, poin)</code> terurut prioritas dan mengembalikan list item yang masuk sprint: ambil berurutan, lewati item yang tidak muat, berhenti setelah semua diperiksa.</p>',
    starter: 'def isi_sprint(backlog, kapasitas):\n    return [i for i, _ in backlog]\n',
    solution: 'def isi_sprint(backlog, kapasitas):\n    hasil, total = [], 0\n    for item, poin in backlog:\n        if total + poin <= kapasitas:\n            hasil.append(item)\n            total += poin\n    return hasil\n',
    test: 'assert isi_sprint([("a", 5), ("b", 3), ("c", 8), ("d", 2)], 10) == ["a", "b", "d"] and isi_sprint([("x", 20)], 10) == []',
  }),

  'k7-m1-b4': ART(
    'Kamu bisa berkolaborasi dengan Git memakai branch dengan penamaan yang konsisten.',
    `<h3>Kolaborasi dengan Git</h3>
<p>Alur kerja umum: cabang <code>main</code> selalu stabil. Tiap pekerjaan baru dibuat pada <b>branch</b> sendiri, lalu digabungkan lewat <b>pull request</b> setelah direviu. Nama branch yang konsisten memudahkan pelacakan, misalnya <code>tipe/deskripsi-singkat</code>: <code>feat/segmentasi-pelanggan</code>, <code>fix/null-di-data</code>.</p>
<p>Kebiasaan baik: commit kecil dengan pesan jelas, tarik perubahan terbaru sebelum mulai, dan jangan commit notebook dengan keluaran sangat besar.</p>
<pre class="run"><code>import re
print(re.sub(r"[^a-z0-9]+", "-", "segmentasi pelanggan"))</code></pre>`,
    ['Kerjakan pada branch terpisah dan gabungkan lewat pull request.', 'Penamaan branch tipe/deskripsi memudahkan pelacakan.', 'Commit kecil dengan pesan jelas lebih mudah ditinjau.'],
    '<p>Tulis <code>nama_branch(tipe, deskripsi)</code> yang mengembalikan <code>tipe + "/" + slug</code>. Slug adalah deskripsi huruf kecil dengan setiap rangkaian karakter selain huruf dan angka diganti satu tanda minus, tanpa minus di awal atau akhir.</p>',
    'import re\n\ndef nama_branch(tipe, deskripsi):\n    return ""\n\nprint(nama_branch("feat", "Segmentasi Pelanggan"))\n',
    'import re\n\ndef nama_branch(tipe, deskripsi):\n    slug = re.sub(r"[^a-z0-9]+", "-", deskripsi.lower()).strip("-")\n    return tipe + "/" + slug\n\nprint(nama_branch("feat", "Segmentasi Pelanggan"))\n',
    'assert nama_branch("feat", "Segmentasi Pelanggan") == "feat/segmentasi-pelanggan"\nassert nama_branch("fix", "Bug  Null di Data!") == "fix/bug-null-di-data"'),

  'k7-m1-b5': ART(
    'Kamu bisa menulis dokumentasi proyek yang memudahkan orang lain memahami dan menjalankannya.',
    `<h3>Dokumentasi proyek</h3>
<p>README adalah dokumentasi pertama yang dibaca. Minimal berisi bagian <b>Tujuan</b> (masalah apa yang dipecahkan), <b>Data</b> (sumber, ukuran, dan batasan), <b>Cara menjalankan</b> (instalasi dan perintah), dan <b>Hasil</b> (temuan utama dengan angka dan gambar). Untuk model, tambahkan ringkasan <i>model card</i>: data latih, metrik, batasan, dan risiko penggunaan.</p>
<p>Tulis dokumentasi untuk dirimu enam bulan lagi: kamu pasti sudah lupa detailnya.</p>
<pre class="run"><code>readme = "## Tujuan\\nIsi\\n## Data\\nIsi"
print([b[3:] for b in readme.splitlines() if b.startswith("## ")])</code></pre>`,
    ['README memuat tujuan, data, cara menjalankan, dan hasil.', 'Model card mencatat data latih, metrik, batasan, dan risiko.', 'Tulis dokumentasi untuk pembaca yang belum mengenal proyekmu.'],
    '<p>Tulis <code>bagian_hilang(readme)</code> yang mengembalikan list bagian wajib yang belum ada, dalam urutan <code>["Tujuan", "Data", "Cara menjalankan", "Hasil"]</code>. Sebuah bagian dianggap ada bila ada baris yang tepat bernama <code>"## " + nama</code>.</p>',
    'def bagian_hilang(readme):\n    return []\n\nprint(bagian_hilang("## Tujuan\\nIsi"))\n',
    'def bagian_hilang(readme):\n    baris = {b.strip() for b in readme.splitlines()}\n    return [n for n in ["Tujuan", "Data", "Cara menjalankan", "Hasil"] if "## " + n not in baris]\n\nprint(bagian_hilang("## Tujuan\\nIsi"))\n',
    'assert bagian_hilang("## Tujuan\\nx\\n## Data\\ny") == ["Cara menjalankan", "Hasil"]\nassert bagian_hilang("## Tujuan\\n## Data\\n## Cara menjalankan\\n## Hasil") == []\nassert bagian_hilang("") == ["Tujuan", "Data", "Cara menjalankan", "Hasil"]'),

  'k7-m1-b6': ART(
    'Kamu bisa memprioritaskan ide proyek dengan skor RICE dan memahami pengelolaan risiko.',
    `<h3>Prioritas dan risiko</h3>
<p>Daftar ide selalu lebih panjang daripada waktu yang ada. Skor <b>RICE</b> membantu memilih: <code>(Reach × Impact × Confidence) / Effort</code>. Reach: berapa pengguna terdampak; Impact: besar dampak per pengguna (misalnya 0.5 sampai 3); Confidence: keyakinan estimasi (0 sampai 1); Effort: orang-bulan atau minggu.</p>
<p>Risiko proyek data yang umum: data tidak tersedia atau kualitasnya buruk, tujuan bisnis berubah, model bagus di notebook tetapi sulit dipasang, dan data berubah setelah model dipakai (drift). Catat tiap risiko dengan dampak, kemungkinan, dan rencana penanganannya.</p>
<pre class="run"><code>print(1000 * 2 * 0.8 / 4)</code></pre>`,
    ['RICE = Reach × Impact × Confidence / Effort.', 'Skor tinggi berarti dampak besar dengan usaha kecil dan keyakinan tinggi.', 'Catat risiko beserta rencana penanganannya sejak awal.'],
    '<p>Tulis <code>skor_rice(reach, impact, confidence, effort)</code> yang mengembalikan skor RICE dibulatkan 2 desimal, dan <code>ide_terbaik(ide)</code> yang menerima dict <code>{nama: (reach, impact, confidence, effort)}</code> lalu mengembalikan nama dengan skor tertinggi.</p>',
    'def skor_rice(reach, impact, confidence, effort):\n    return 0.0\n\ndef ide_terbaik(ide):\n    return ""\n\nprint(skor_rice(1000, 2, 0.8, 4))\n',
    'def skor_rice(reach, impact, confidence, effort):\n    return round(reach * impact * confidence / effort, 2)\n\ndef ide_terbaik(ide):\n    return max(ide, key=lambda n: skor_rice(*ide[n]))\n\nprint(skor_rice(1000, 2, 0.8, 4))\n',
    'assert skor_rice(1000, 2, 0.8, 4) == 400.0\nassert skor_rice(500, 3, 0.5, 5) == 150.0\nassert ide_terbaik({"a": (1000, 2, 0.8, 4), "b": (500, 3, 0.5, 5), "c": (100, 1, 1, 1)}) == "a"'),

  'k7-m1-b7': UJI('Manajemen Proyek Data Science', [
    ['Fase CRISP-DM yang pertama adalah...', ['Modeling', 'Business Understanding', 'Deployment', 'Evaluation'], 1, 'Proyek dimulai dari memahami tujuan bisnis dan ukuran suksesnya.'],
    ['Alasan menghitung nilai bisnis dari TP, FP, dan FN adalah...', ['Akurasi selalu salah', 'Kesalahan model punya biaya nyata yang berbeda-beda', 'Agar model lebih cepat', 'Agar data lebih bersih'], 1, 'Biaya alarm palsu dan kegagalan mendeteksi biasanya berbeda, dan keputusan bisnis bergantung pada selisihnya.'],
    ['Durasi minimum proyek ditentukan oleh...', ['Tugas terpendek', 'Jalur kritis', 'Jumlah anggota tim', 'Jumlah tugas'], 1, 'Jalur kritis adalah rantai tugas berurutan terpanjang yang tidak bisa dipersingkat dengan paralelisasi.'],
    ['Praktik Git yang baik untuk pekerjaan baru adalah...', ['Langsung commit ke main', 'Membuat branch dan menggabungkannya lewat pull request', 'Menyalin folder proyek', 'Menghapus riwayat'], 1, 'Branch memisahkan pekerjaan dan pull request memungkinkan reviu sebelum digabung.'],
    ['Yang BUKAN bagian umum README proyek data adalah...', ['Tujuan', 'Cara menjalankan', 'Hasil utama', 'Kata sandi basis data'], 3, 'Rahasia tidak boleh ditulis di dokumentasi atau repositori.'],
    ['Skor RICE yang lebih tinggi menunjukkan...', ['Usaha lebih besar', 'Prioritas yang lebih tinggi', 'Risiko lebih besar', 'Data lebih sedikit'], 1, 'Reach, impact, dan confidence yang tinggi dengan effort rendah menghasilkan skor tinggi.'],
    ['Data drift setelah model dipakai berarti...', ['Model berhenti otomatis', 'Sebaran data baru berubah dari data latih sehingga performa bisa turun', 'Data hilang', 'Model menjadi lebih akurat'], 1, 'Perubahan perilaku pengguna atau pasar membuat model yang dilatih pada data lama kurang akurat.'],
  ]),
});
