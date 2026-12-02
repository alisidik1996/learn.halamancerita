// Kelas 5 Analisis Data, Modul 8: Penutup (1 artikel + 1 ujian) dan Modul 9: Proyek Akhir (1 submission).
Object.assign(window.MATERI, {
  'k5-m8-b1': A({
    judul: 'Rangkuman Kelas Analisis Data dan Langkah Berikutnya',
    tujuan: 'Kamu bisa merangkum alur analisis data dari pertanyaan sampai dashboard dan merencanakan pengembangan berikutnya.',
    isi: `<h3>Alur yang sudah dikuasai</h3>
<table><thead><tr><th>Tahap</th><th>Teknik</th></tr></thead><tbody>
<tr><td>Pertanyaan</td><td>jenis analisis, proses Ask-Act, KPI, pertanyaan SMART</td></tr>
<tr><td>Statistik deskriptif</td><td>pemusatan, sebaran, persentil, bentuk, korelasi, ringkasan per kelompok</td></tr>
<tr><td>Pertimbangan data</td><td>kualitas, bias, ROCCC, privasi UU PDP, keamanan, etika</td></tr>
<tr><td>Wrangling</td><td>merge, assessing, missing, duplikat, tipe, reshape, transformasi</td></tr>
<tr><td>EDA</td><td>univariat, bivariat, multivariat, deret waktu, insight</td></tr>
<tr><td>Visualisasi</td><td>prinsip, memilih grafik, matplotlib, seaborn, storytelling</td></tr>
<tr><td>Dashboard</td><td>KPI, tata letak, Streamlit, filter, caching, deploy</td></tr></tbody></table>
<h3>Berikutnya</h3>
<ul><li>Statistik inferensial dan A/B testing (Kelas 6).</li><li>SQL lanjutan dan alat BI (Looker Studio, Power BI, Metabase).</li><li>Proyek penerapan dari ujung ke ujung (Kelas 7).</li></ul>
<pre class="run"><code>${DATA_PY.pesanan}
ringkas = pesanan.groupby("kota").agg(omzet=("total", "sum"), puas=("rating", lambda r: (r >= 4).mean()))
ringkas["omzet_jt"] = (ringkas["omzet"] / 1e6).round(1)
print(ringkas[["omzet_jt", "puas"]].round(2).sort_values("omzet_jt", ascending=False))</code></pre>`,
    ringkasan: ['Analisis data: pertanyaan, statistik, kualitas, wrangling, EDA, visualisasi, dashboard.', 'Setiap tahap punya alat dan praktik baik yang jelas.', 'Lanjutkan ke statistik inferensial dan proyek penerapan.'],
    tugas: '<p>Tulis fungsi <code>laporan_kota(df)</code> yang mengembalikan list kalimat <code>"KOTA: Rp X jt"</code> untuk setiap kota diurutkan dari omzet terbesar, dengan X omzet dalam juta 1 desimal.</p>',
    starter: 'def laporan_kota(df):\n    return []\n',
    solution: 'def laporan_kota(df):\n    s = df.groupby("kota")["total"].sum().sort_values(ascending=False)\n    return [f"{k}: Rp {v / 1e6:.1f} jt" for k, v in s.items()]\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "B", "A"], "total": [1_000_000, 3_500_000, 500_000]})\nassert laporan_kota(df) == ["B: Rp 3.5 jt", "A: Rp 1.5 jt"]',
  }),

  'k5-m8-b2': UJI('Penutup Kelas Fundamental Analisis Data', [
    ['Ukuran pemusatan yang paling tepat untuk total belanja yang sangat miring adalah...', ['Mean', 'Median', 'Range', 'Varians'], 1, 'Median tidak terpengaruh nilai ekstrem.'],
    ['Data survei yang hanya diisi pengguna setia rawan...', ['Bias sampel', 'Duplikat', 'Overfitting', 'Kebocoran data'], 0, 'Sampel tidak mewakili seluruh pelanggan.'],
    ['Fungsi pandas untuk menggabungkan pesanan dengan data pelanggan adalah...', ['concat', 'merge', 'melt', 'resample'], 1, 'merge menggabungkan berdasarkan kunci.'],
    ['Grafik untuk hubungan dua variabel numerik adalah...', ['Pie', 'Scatter', 'Batang bertumpuk', 'Kartu KPI'], 1, 'Scatter memperlihatkan pola hubungan.'],
    ['Streamlit menjalankan ulang skrip ketika...', ['Pengguna berinteraksi dengan widget', 'Setiap jam saja', 'Tidak pernah', 'Saat komputer mati'], 0, 'Itu sebabnya caching penting.'],
    ['Rekomendasi yang baik bersifat...', ['Umum dan samar', 'Spesifik, terukur, dan punya pemilik', 'Tanpa data', 'Hanya grafik'], 1, 'Rekomendasi harus bisa ditindaklanjuti dan diukur.'],
  ]),

  'k5-m9-b1': P({
    judul: 'Proyek Akhir: Analisis Data dan Dashboard Interaktif',
    ringkas: 'Analisis sebuah dataset nyata dari pertanyaan sampai rekomendasi, lalu sajikan dalam dashboard Streamlit yang di-deploy.',
    tugas: `<p>Pilih dataset publik dengan minimal 5.000 baris dan beberapa tabel atau kolom kategori, waktu, dan angka (misalnya Brazilian E-Commerce Public Dataset, data penjualan ritel, data transportasi, atau data dari data.go.id). Jawab minimal tiga pertanyaan bisnis dengan analisis yang jujur, lalu bangun dashboard interaktif yang memudahkan orang lain menelusuri jawabanmu.</p>`,
    langkah: [
      'Tulis tiga pertanyaan bisnis SMART dan KPI yang akan menjawabnya.',
      'Gathering: muat dan gabungkan tabel; dokumentasikan sumber dan nilai kredibilitasnya (ROCCC).',
      'Assessing dan cleaning: catat masalah kualitas, tangani nilai kosong, duplikat, tipe, dan nilai tidak konsisten; jaga privasi bila ada data pribadi.',
      'EDA: analisis univariat, bivariat, multivariat, dan deret waktu yang relevan dengan pertanyaan.',
      'Buat visualisasi penjelas untuk setiap pertanyaan dengan judul yang menyatakan pesan.',
      'Tulis kesimpulan per pertanyaan beserta rekomendasi yang spesifik dan batasan analisis.',
      'Bangun dashboard Streamlit: kartu KPI dengan delta, tren, perbandingan segmen, tabel detail, dan filter di sidebar; pakai st.cache_data.',
      'Deploy ke Streamlit Community Cloud, lalu tulis README berisi tujuan, cara menjalankan, tautan dashboard, dan ringkasan temuan.',
    ],
    kriteria: [
      'Pertanyaan bisnis jelas dan setiap pertanyaan terjawab dengan bukti data.',
      'Proses wrangling terdokumentasi dan bisa dijalankan ulang.',
      'EDA dan visualisasi tepat jenisnya, berjudul pesan, dan tidak menyesatkan.',
      'Kesimpulan menyertakan pembanding, batasan, dan rekomendasi yang bisa ditindaklanjuti.',
      'Dashboard berjalan, punya filter yang bekerja, KPI dengan pembanding, dan sudah di-deploy.',
      'Repositori rapi: notebook, app.py, requirements.txt, README; tanpa data pribadi atau rahasia.',
    ],
    contoh: `<p>Contoh ringkasan: "Omzet Januari-Agustus naik 18%, didorong kategori Rumah (+42%). Kota Medan punya waktu kirim rata-rata 2 hari lebih lama dan rating 0.6 poin lebih rendah. Rekomendasi: uji mitra logistik regional di Medan selama 6 pekan dengan target rating 4.2." Dashboard menampilkan empat KPI, tren omzet per bulan, omzet per kategori, peta rating per kota, dan filter periode, kota, serta kategori. Angka ini ilustrasi; hasilmu bergantung pada datamu.</p>`,
  }),
});
