// Kelas 7 (Penerapan Data Science), Modul 9: Penutup (1 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k7-m9-b1': ART(
    'Kamu merangkum seluruh kelas penerapan data science dan menyusun rencana belajar lanjutan berdasarkan kelemahanmu.',
    `<h3>Yang sudah kamu kerjakan</h3>
<ul><li><b>Manajemen proyek</b>: CRISP-DM, nilai bisnis, jalur kritis, kolaborasi dengan Git, dan dokumentasi.</li>
<li><b>Keterampilan teknis</b>: SQL, pembersihan data, EDA, rekayasa fitur, metrik, pipeline, validasi, dan komunikasi temuan.</li>
<li><b>Studi kasus</b>: dashboard bisnis, segmentasi pelanggan dengan RFM dan K-Means, serta credit scoring dengan WoE, regresi logistik, AUC, dan PSI.</li>
<li><b>Skala dan produksi</b>: konsep Spark untuk data besar, serta cloud: penyimpanan, IAM, Docker, API model, CI/CD, konfigurasi, penjadwalan, pemantauan, dan biaya.</li></ul>
<h3>Setelah kelas ini</h3>
<p>Skill baru cepat memudar bila tidak dipakai. Pilih satu topik yang masih terasa goyah, ambil proyek nyata yang kamu minati, dan selesaikan dari ujung ke ujung, lalu tulis tentangnya. Bangun portofolio berisi dua sampai tiga proyek yang dijelaskan dengan baik, daripada sepuluh yang setengah jadi.</p>
<pre class="run"><code>skill = {"sql": 4, "ml": 2}
print(min(skill, key=skill.get))</code></pre>`,
    ['Proyek nyata mencakup bisnis, data, model, dan penerapan, bukan hanya model.', 'Skill dipertahankan dengan dipakai pada proyek nyata.', 'Portofolio berisi sedikit proyek yang dijelaskan baik lebih kuat daripada banyak proyek setengah jadi.'],
    '<p>Tulis <code>fokus_belajar(skor)</code> yang menerima dict <code>{nama_skill: skor 1-5}</code> dan mengembalikan nama skill dengan skor terendah. Bila seri, pilih nama yang lebih dulu secara abjad.</p>',
    'def fokus_belajar(skor):\n    return ""\n\nprint(fokus_belajar({"sql": 4, "ml": 2}))\n',
    'def fokus_belajar(skor):\n    return min(sorted(skor), key=lambda k: skor[k])\n\nprint(fokus_belajar({"sql": 4, "ml": 2}))\n',
    'assert fokus_belajar({"sql": 4, "ml": 2, "cloud": 3}) == "ml"\nassert fokus_belajar({"sql": 2, "ml": 2, "cloud": 3}) == "ml"\nassert fokus_belajar({"b": 1, "a": 1}) == "a"'),

  'k7-m9-b2': UJI('Penutup Kelas Penerapan Data Science', [
    ['Hal yang paling membedakan proyek data science nyata dari latihan adalah...', ['Hanya memakai satu algoritma', 'Harus terhubung ke tujuan bisnis dan bisa dipakai pengguna', 'Tidak butuh dokumentasi', 'Tidak perlu data'], 1, 'Nilai proyek ditentukan oleh dampaknya pada keputusan bisnis dan pemakaian hasilnya.'],
    ['Alasan menetapkan seed dan mencatat versi paket adalah...', ['Agar kode lebih pendek', 'Agar hasil dapat diulang dan diperiksa orang lain', 'Agar model lebih akurat otomatis', 'Agar tidak perlu Git'], 1, 'Reproducibility membuat analisis bisa dipercaya dan diperbaiki.'],
    ['Sebelum model dipasang ke produksi, hal yang perlu dipastikan adalah...', ['Hanya skor akurasi', 'Uji lolos, pemantauan aktif, dan rencana rollback', 'Nama proyek bagus', 'Warna dashboard'], 1, 'Pemasangan yang aman membutuhkan pengujian, pemantauan, dan jalan kembali bila bermasalah.'],
    ['Cara terbaik mempertahankan skill setelah kelas adalah...', ['Berhenti belajar', 'Mengerjakan proyek nyata dan menuliskannya', 'Menghafal sintaks', 'Menghindari data nyata'], 1, 'Penerapan berulang pada masalah nyata membangun pemahaman dan portofolio.'],
    ['Saat menyampaikan hasil ke pemangku kepentingan non-teknis, sebaiknya...', ['Mulai dari detail algoritma', 'Mulai dari kesimpulan dan rekomendasi', 'Hindari angka', 'Tunjukkan semua kode'], 1, 'Mereka butuh inti pesan dan keputusan yang diharapkan lebih dulu.'],
  ]),
});
