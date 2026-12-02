// Kelas 7 (Penerapan Data Science), Modul 5: Proyek Pertama (1 submission).
Object.assign(window.MATERI, {
  'k7-m5-b1': PROYEK({
    ringkas: 'Kerjakan proyek pertamamu: dashboard KPI penjualan dan segmentasi pelanggan RFM dari data transaksi toko online.',
    tugas: `<p>Kamu bergabung sebagai data analyst di sebuah toko online. Manajer meminta dua hal dalam satu laporan: (1) dashboard KPI untuk memantau kesehatan bisnis, dan (2) segmentasi pelanggan agar tim pemasaran bisa menyasar kelompok yang tepat.</p>
<p>Gunakan dataset transaksi publik (misalnya Online Retail dari UCI atau dataset e-commerce dari Kaggle) atau buat data simulasi minimal 5.000 baris dengan kolom pelanggan, tanggal, produk, kuantitas, dan harga. Seluruh langkah harus dapat dijalankan ulang dari awal sampai akhir.</p>`,
    langkah: [
      'Rumuskan tiga pertanyaan bisnis yang akan dijawab dan definisikan KPI-nya secara tertulis (omzet, jumlah pesanan, AOV, pelanggan unik, pertumbuhan MoM).',
      'Bersihkan data: normalkan teks, tangani nilai kosong, hapus duplikat, dan dokumentasikan setiap keputusan pembersihan beserta alasannya.',
      'Hitung KPI per bulan dan buat minimal empat grafik yang tepat (tren omzet, perbandingan kategori atau negara, distribusi nilai pesanan, pertumbuhan MoM) dengan judul yang menyatakan pesan.',
      'Hitung RFM tiap pelanggan dengan tanggal acuan tetap, lalu beri skor kuantil.',
      'Standarkan fitur RFM, jalankan K-Means, pilih k dengan silhouette dan pertimbangan bisnis, lalu beri nama tiap segmen.',
      'Buat profil tiap segmen (rata-rata RFM dan jumlah pelanggan) dan tulis satu rekomendasi tindakan per segmen.',
      'Rangkum dalam laporan satu halaman untuk manajer: temuan utama, rekomendasi, dan batasan analisis.',
      'Unggah notebook, README, dan gambar grafik ke repositori GitHub.',
    ],
    kriteria: [
      'Pertanyaan bisnis dan definisi KPI dituliskan dengan jelas.',
      'Pembersihan data terdokumentasi dan notebook bisa dijalankan ulang tanpa galat (seed tetap).',
      'Grafik tepat jenisnya, berjudul pesan, bersumbu berlabel, dan tidak menyesatkan.',
      'RFM dihitung benar dengan tanggal acuan tetap, fitur distandarkan sebelum K-Means.',
      'Pemilihan k didukung metrik dan alasan bisnis, tiap segmen diberi nama dan rekomendasi yang berbeda.',
      'Laporan satu halaman menyebut temuan, rekomendasi, dan batasan dengan bahasa yang dipahami non-teknis.',
    ],
    contoh: `<p>Contoh keluaran yang diharapkan: tabel KPI bulanan, empat grafik, tabel profil segmen seperti <i>Juara</i> (recency rendah, frekuensi dan belanja tinggi, 12% pelanggan), <i>Berisiko</i> (recency tinggi, dulu bernilai, 18%), <i>Baru</i> (30%), <i>Hemat</i> (40%), dan satu halaman rekomendasi seperti "kirim program loyalitas kepada Juara dan kampanye aktivasi ulang kepada Berisiko". Angka di atas ilustrasi; hasilmu bergantung pada datamu.</p>`,
  }),
});
