// Kelas 6 (Matematika), Modul 8: Proyek Akhir (1 submission).
Object.assign(window.MATERI, {
  'k6-m8-b1': PROYEK({
    ringkas: 'Gabungkan statistik inferensial, A/B testing, dan matematika model dalam satu laporan analisis.',
    tugas: `<p>Kamu analis data di sebuah aplikasi belanja. Tim produk menjalankan eksperimen A/B untuk tombol "Beli sekarang" versi baru. Buat dataset eksperimen sendiri (simulasi dengan Python, misalnya 4.000 pengguna per kelompok, konversi dasar 10% dan versi baru 11.5%) atau gunakan data eksperimen publik. Tugasmu: menilai apakah versi baru layak diluncurkan, dan membuktikan bahwa kamu memahami angka di balik keputusan itu.</p>
<p>Sertakan satu bagian tambahan tentang matematika model: latih sebuah regresi logistik sederhana (satu neuron) dengan gradient descent buatanmu sendiri untuk memprediksi pembelian dari satu fitur, lalu bandingkan dengan scikit-learn.</p>`,
    langkah: [
      'Rumuskan hipotesis (H0 dan H1), metrik utama, α, dan hitung ukuran sampel yang dibutuhkan dengan rumus dua proporsi.',
      'Simulasikan atau muat data, bagi pengguna secara acak, dan periksa keseimbangan kelompok (SRM).',
      'Hitung konversi per kelompok, lift relatif, statistik z dua proporsi, p-value, dan interval kepercayaan 95% untuk selisih.',
      'Validasi hasil dengan bootstrap atau simulasi, dan hitung power eksperimenmu.',
      'Tulis satu neuron (sigmoid) dan latih dengan gradient descent pada satu fitur sintetis; gambarkan kurva loss tiap epoch.',
      'Bandingkan bobot hasil latihanmu dengan LogisticRegression dari scikit-learn.',
      'Tulis rekomendasi akhir satu halaman untuk manajer produk: luncurkan, tunda, atau perpanjang eksperimen, lengkap dengan alasan dan batasannya.',
      'Unggah notebook dan README ke repositori GitHub.',
    ],
    kriteria: [
      'Hipotesis, α, dan perhitungan ukuran sampel dituliskan dengan jelas.',
      'Statistik uji, p-value, dan interval kepercayaan dihitung benar dan ditafsirkan tanpa kesalahan umum (misalnya menganggap p-value sebagai peluang H0 benar).',
      'Ada pembahasan efek praktis (lift dan selisih absolut) selain signifikansi statistik.',
      'Implementasi neuron dan gradient descent berjalan, kurva loss menurun, dan hasilnya dibandingkan dengan scikit-learn.',
      'Rekomendasi bisnis eksplisit, menyebut ketidakpastian dan batasan eksperimen.',
      'Kode rapi, dapat dijalankan ulang (seed tetap), dan terdokumentasi di README.',
    ],
    contoh: `<p>Contoh kerangka laporan: (1) Ringkasan keputusan, (2) Desain eksperimen, (3) Hasil: konversi A 10.1% dan B 11.6%, z ≈ 2.2, p ≈ 0.03, interval selisih 95% sekitar +0.2 sampai +2.8 poin persentase, (4) Validasi bootstrap, (5) Bagian neuron: bobot hasil latihan dekat dengan LogisticRegression, (6) Rekomendasi: luncurkan bertahap dengan pemantauan, karena batas bawah interval masih kecil. Angka di atas hanya ilustrasi; hasilmu akan berbeda sesuai data.</p>`,
  }),
});
