// Kelas 7 (Penerapan Data Science), Modul 10: Proyek Akhir (1 submission).
Object.assign(window.MATERI, {
  'k7-m10-b1': PROYEK({
    ringkas: 'Bangun solusi data science dari ujung ke ujung: scoring risiko kredit dengan laporan bisnis, pemantauan, dan paket yang siap dipasang.',
    tugas: `<p>Kamu data scientist di sebuah fintech pinjaman online. Tim risiko ingin model yang membantu memutuskan persetujuan pinjaman, lengkap dengan laporan untuk manajemen dan paket yang siap dipasang ke lingkungan cloud. Gunakan dataset kredit publik (misalnya Give Me Some Credit atau German Credit) atau data simulasi minimal 10.000 baris dengan target gagal bayar.</p>
<p>Proyek akhir ini menguji seluruh kelas: perumusan masalah, penyiapan data, pemodelan, evaluasi berbasis biaya, pemantauan, dan penerapan.</p>`,
    langkah: [
      'Tulis rumusan masalah bisnis, definisi target default, metrik keberhasilan, dan perkiraan biaya FN dan FP (boleh asumsi yang dijelaskan).',
      'Lakukan EDA dan pembersihan data, dokumentasikan keputusan, dan cek ketidakseimbangan kelas serta potensi kebocoran data.',
      'Bagi data berstratifikasi (latih, validasi, uji) dan bangun pipeline scikit-learn dengan praproses dan regresi logistik; bandingkan dengan satu model lain.',
      'Hitung AUC, Gini, dan KS, pilih ambang keputusan berdasarkan total biaya pada data validasi, dan laporkan hasil akhir pada data uji.',
      'Ubah skor menjadi scorecard dengan skala yang kamu tentukan (skor dasar dan PDO), dan ringkas fitur terpenting beserta penjelasannya.',
      'Hitung PSI antara data latih dan data uji (atau data simulasi pergeseran) dan periksa perbedaan tingkat persetujuan antar kelompok yang relevan.',
      'Bungkus model sebagai API sederhana (FastAPI atau Flask) dengan validasi masukan, tulis Dockerfile, dan siapkan konfigurasi lewat environment variable.',
      'Tulis README, model card, dan satu halaman rekomendasi untuk manajemen; unggah semuanya ke GitHub, tambahkan alur CI sederhana yang menjalankan uji.',
    ],
    kriteria: [
      'Rumusan masalah, target, dan asumsi biaya tertulis jelas dan masuk akal.',
      'Pembagian data berstratifikasi tanpa kebocoran, hasil dapat diulang (seed dan versi paket tercatat).',
      'Evaluasi memakai AUC, Gini, KS, dan pemilihan ambang berbasis biaya pada data validasi, dengan hasil akhir dilaporkan pada data uji.',
      'Scorecard dan penjelasan fitur dapat dipahami nonteknis; PSI dan pemeriksaan keadilan dilaporkan beserta tafsirannya.',
      'API memvalidasi masukan, tidak menyimpan rahasia di kode, dan Dockerfile dapat dibangun.',
      'README, model card, dan rekomendasi satu halaman lengkap; ada uji otomatis dan alur CI.',
    ],
    contoh: `<p>Contoh struktur repositori: <code>README.md</code>, <code>notebooks/01_eda.ipynb</code>, <code>src/fitur.py</code>, <code>src/model.py</code>, <code>api/main.py</code>, <code>tests/</code>, <code>Dockerfile</code>, <code>.github/workflows/ci.yml</code>, <code>MODEL_CARD.md</code>. Contoh ringkasan hasil: AUC uji 0.79, Gini 0.58, KS 0.44; ambang 0.18 meminimalkan biaya dengan asumsi biaya FN lima kali biaya FP; PSI skor 0.06 (stabil). Angka ini ilustrasi; hasilmu bergantung pada datamu.</p>`,
  }),
});
