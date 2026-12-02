// Menurunkan judul butir dari isi materi (judul bagian pertama di dalam artikel). Pemakaian:
//   node tests/judul_materi.js          -> cetak daftar judul usulan
//   node tests/judul_materi.js --tulis  -> tulis ke data/kelas.js
const fs = require('fs');
const path = require('path');
global.window = {};
const root = path.join(__dirname, '..');
require(path.join(root, 'data/kelas.js'));
require(path.join(root, 'materi/helper.js'));
require(path.join(root, 'materi/sql.js'));
Object.assign(global, window);
for (const f of fs.readdirSync(path.join(root, 'materi'))) if (/^k\d/.test(f)) require(path.join(root, 'materi', f));

const bersih = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
// Judul manual untuk artikel yang ditulis dengan ART() tanpa field judul.
const MANUAL = {
  'k6-m1-b1': 'Data Univariat, Bivariat, dan Multivariat',
  'k6-m1-b2': 'Ukuran Pemusatan: Mean, Median, dan Modus',
  'k6-m1-b3': 'Ukuran Sebaran: Varians dan Simpangan Baku',
  'k6-m1-b4': 'Persentil, Kuartil, dan IQR',
  'k6-m1-b5': 'Z-Score dan Standardisasi Data',
  'k6-m1-b6': 'Skewness dan Kurtosis: Bentuk Distribusi',
  'k6-m1-b7': 'Histogram dan Distribusi Frekuensi',
  'k6-m1-b8': 'Kovarians: Arah Hubungan Dua Variabel',
  'k6-m1-b9': 'Korelasi Pearson',
  'k6-m1-b10': 'Korelasi Peringkat Spearman',
  'k6-m1-b11': 'Matriks Korelasi untuk Data Multivariat',
  'k6-m1-b12': 'Regresi Linear Sederhana dengan Kuadrat Terkecil',
  'k6-m1-b13': 'Paradoks Simpson pada Data Multivariat',
  'k6-m2-b1': 'Ruang Sampel, Kejadian, dan Peluang Klasik',
  'k6-m2-b2': 'Aturan Penjumlahan dan Komplemen',
  'k6-m2-b3': 'Peluang Bersyarat',
  'k6-m2-b4': 'Kejadian Independen dan Aturan Perkalian',
  'k6-m2-b5': 'Teorema Bayes',
  'k6-m2-b6': 'Kombinatorik: Permutasi dan Kombinasi',
  'k6-m2-b7': 'Variabel Acak, Nilai Harapan, dan Varians',
  'k6-m2-b8': 'Hukum Bilangan Besar dan Simulasi Peluang',
  'k6-m2-b9': 'Peluang Setidaknya Satu Kejadian',
  'k6-m3-b1': 'Variabel Acak Diskret dan Fungsi Massa Peluang',
  'k6-m3-b2': 'Distribusi Binomial',
  'k6-m3-b3': 'Distribusi Poisson',
  'k6-m3-b4': 'Variabel Acak Kontinu dan Fungsi Kepadatan Peluang',
  'k6-m3-b6': 'Distribusi Normal',
  'k6-m3-b7': 'Z-Score dan Fungsi Distribusi Kumulatif Normal',
  'k6-m3-b8': 'Aturan Empiris 68-95-99.7',
  'k6-m3-b9': 'Distribusi Eksponensial untuk Waktu Tunggu',
  'k6-m3-b10': 'Teorema Limit Pusat dan Uji Normalitas',
  'k6-m4-b1': 'Populasi, Sampel, dan Sampling Acak',
  'k6-m4-b2': 'Standard Error Rata-Rata',
  'k6-m4-b3': 'Interval Kepercayaan',
  'k6-m4-b4': 'Kerangka Uji Hipotesis: H0, H1, dan Alpha',
  'k6-m4-b5': 'Uji Z dan Arti P-Value',
  'k6-m4-b6': 'Error Tipe I, Tipe II, dan Power',
  'k6-m4-b7': 'Uji T Satu Sampel',
  'k6-m4-b8': 'Uji T Dua Sampel Independen (Welch)',
  'k6-m4-b9': 'Uji T Berpasangan',
  'k6-m4-b11': 'Uji Chi-Square',
  'k6-m4-b12': 'ANOVA Satu Arah',
  'k6-m4-b13': 'Bootstrap untuk Interval Kepercayaan',
  'k6-m5-b1': 'Konsep A/B Testing dan Pengacakan',
  'k6-m5-b2': 'Menghitung Konversi dan Lift',
  'k6-m5-b3': 'Menentukan Ukuran Sampel Eksperimen',
  'k6-m5-b4': 'Uji Z Dua Proporsi',
  'k6-m5-b5': 'Interval Kepercayaan Selisih dan Signifikansi Bisnis',
  'k6-m5-b6': 'Jebakan A/B Testing: Peeking, Uji Berganda, dan SRM',
  'k7-m0-b1': 'Tentang Kelas Penerapan Data Science dan Peta Belajarnya',
  'k7-m0-b2': 'Peran dalam Tim Data: Analyst, Scientist, dan Engineer',
  'k7-m0-b3': 'Lingkungan Kerja yang Bisa Diulang: venv dan requirements.txt',
  'k7-m0-b4': 'Struktur Folder Proyek dan Dasar Git',
  'k7-m0-b5': 'Notebook atau Skrip: Kapan Memakai yang Mana',
  'k7-m0-b6': 'Reproducibility: Seed, Versi Paket, dan Versi Data',
  'k7-m0-b7': 'Membangun Portofolio dari Proyek Kelas Ini',
  'k7-m1-b1': 'Siklus Proyek Data Science dengan CRISP-DM',
  'k7-m1-b2': 'Menerjemahkan Masalah Bisnis menjadi Metrik dan Nilai',
  'k7-m1-b4': 'Kolaborasi Tim dengan Git, Branch, dan Pull Request',
  'k7-m1-b5': 'Dokumentasi Proyek: README dan Model Card',
  'k7-m1-b6': 'Prioritas Pekerjaan dengan RICE dan Manajemen Risiko',
  'k7-m2-b1': 'SQL untuk Data Scientist: Agregasi di Basis Data',
  'k7-m2-b2': 'Pembersihan Data dengan pandas yang Terdokumentasi',
  'k7-m2-b5': 'Machine Learning: Metrik Precision, Recall, dan F1',
  'k7-m2-b6': 'Machine Learning: Pipeline scikit-learn',
  'k7-m2-b7': 'Validasi Data dan Unit Test untuk Kode Analisis',
  'k7-m2-b8': 'Data Storytelling: Menyampaikan Temuan kepada Bisnis',
  'k7-m3-b1': 'Menentukan KPI Dashboard dari Pertanyaan Bisnis',
  'k7-m3-b2': 'Menyiapkan Data Dashboard: Tabel Fakta dan Dimensi',
  'k7-m3-b3': 'Agregasi Omzet per Bulan',
  'k7-m3-b4': 'Menghitung Pertumbuhan Bulan ke Bulan (MoM)',
  'k7-m3-b5': 'Memilih Jenis Grafik untuk Dashboard',
  'k7-m3-b6': 'Membuat Grafik Dashboard dengan matplotlib',
  'k7-m4-b1': 'Tujuan Segmentasi Pelanggan dan Segmentasi Berbasis Aturan',
  'k7-m4-b2': 'Menghitung RFM: Recency, Frequency, Monetary',
  'k7-m4-b3': 'Skor RFM Berbasis Kuantil',
  'k7-m4-b4': 'Standardisasi Fitur RFM sebelum Clustering',
  'k7-m4-b5': 'Segmentasi dengan K-Means',
  'k7-m4-b6': 'Memilih Jumlah Segmen dengan Silhouette',
  'k7-m4-b7': 'Profil Segmen dan Strategi Pemasaran',
  'k7-m6-b1': 'Pengantar Credit Scoring dan Debt-to-Income Ratio',
  'k7-m6-b2': 'Definisi Target Default dan Kelas Tidak Seimbang',
  'k7-m6-b3': 'Weight of Evidence dan Information Value',
  'k7-m6-b4': 'Regresi Logistik untuk Probability of Default',
  'k7-m6-b5': 'Membangun Scorecard Kredit',
  'k7-m6-b6': 'Evaluasi Model Kredit dengan AUC dan Gini',
  'k7-m6-b7': 'Ambang Keputusan Berbasis Biaya',
  'k7-m6-b8': 'Pemantauan Model Kredit dengan PSI dan Keadilan',
  'k7-m7-b1': 'Big Data dan Arsitektur Apache Spark',
  'k7-m7-b2': 'DataFrame PySpark dan Skema',
  'k7-m7-b3': 'Lazy Evaluation: Transformation dan Action',
  'k7-m7-b4': 'Agregasi dengan groupBy dan agg di PySpark',
  'k7-m7-b5': 'Partisi, Shuffle, dan Join di PySpark',
  'k7-m7-b6': 'Window Function di PySpark',
  'k7-m7-b7': 'Format Parquet dan Optimasi Pembacaan Data',
  'k7-m8-b1': 'Model Layanan Cloud dan Ekosistem Google Cloud',
  'k7-m8-b2': 'Object Storage: Google Cloud Storage dan Bucket',
  'k7-m8-b3': 'IAM dan Prinsip Least Privilege',
  'k7-m8-b5': 'Menyajikan Model lewat API dengan FastAPI',
  'k7-m8-b6': 'CI/CD untuk Proyek Data Science',
  'k7-m8-b7': 'Konfigurasi dan Rahasia dengan Secret Manager',
  'k7-m8-b8': 'Penjadwalan Pipeline dengan Cron dan Cloud Scheduler',
  'k7-m8-b9': 'Logging dan Monitoring Model di Produksi',
  'k7-m8-b10': 'Mengelola Biaya Cloud',
  'k7-m9-b1': 'Rangkuman Kelas Penerapan Data Science dan Langkah Berikutnya',
};
const hasil = {};
const tanpa = [];
for (const k of window.KELAS) for (const m of k.modul) for (const b of m.butir) {
  if (b.pelajaran) continue;
  const c = window.MATERI[b.id];
  if (!c) continue;
  if (c.judul) { hasil[b.id] = c.judul; continue; }
  if (MANUAL[b.id]) { hasil[b.id] = MANUAL[b.id]; continue; }
  if (b.jenis === 'ujian') { hasil[b.id] = 'Ujian Modul ' + m.nomor; continue; }
  const isi = c.html.replace(/<div class="note">[\s\S]*?<\/div>/, '');
  if (b.jenis === 'artikel') {
    const h = isi.match(/<h3>([\s\S]*?)<\/h3>/);
    if (h) hasil[b.id] = bersih(h[1]); else tanpa.push(b.id);
  } else if (b.jenis === 'kuis coding') {
    const f = c.starter.match(/def\s+([a-zA-Z_0-9]+)/);
    hasil[b.id] = 'Kuis Coding: ' + (f ? f[1].replace(/^_+|_+$/g, '').replace(/_/g, ' ') : m.judul);
  } else if (b.jenis === 'submission') {
    hasil[b.id] = 'Proyek: ' + m.judul;
  }
}
if (!process.argv.includes('--tulis')) {
  console.log('Tanpa judul:', tanpa.length, tanpa.join(' '));
  const dup = {};
  for (const [id, j] of Object.entries(hasil)) { const mod = id.split('-').slice(0, 2).join('-'); (dup[mod + '|' + j] = dup[mod + '|' + j] || []).push(id); }
  console.log('Duplikat dalam modul:', Object.values(dup).filter((x) => x.length > 1).map((x) => x.join(',')).join(' ; '));
  console.log(Object.entries(hasil).map(([i, j]) => i + '  ' + j).join('\n'));
} else {
  const p = path.join(root, 'data/kelas.js');
  let t = fs.readFileSync(p, 'utf8');
  let n = 0;
  t = t.replace(/\{ id: '(k\d-m\d+-b\d+)', judul: '((?:[^'\\]|\\.)*)'/g, (all, id, j) => {
    if (!hasil[id]) return all;
    n++;
    return `{ id: '${id}', judul: '${hasil[id].replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  });
  fs.writeFileSync(p, t);
  console.log('judul diganti:', n);
}
