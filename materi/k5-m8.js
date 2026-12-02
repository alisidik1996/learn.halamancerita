// Kelas 5 (Analisis Data), Modul 8: Penutup dan Modul 9: Proyek Akhir.
Object.assign(window.MATERI, {
  'k5-m8-b1': ART(
    'Kamu bisa menjalankan analisis data utuh dari data mentah yang kotor sampai ringkasan temuan, dan merencanakan langkah belajar berikutnya.',
    `<h3>Studi kasus penutup: laporan penjualan Kedai</h3>
<p>Pemilik kedai punya catatan penjualan Mei dan Juni yang kotor: nama produk tidak konsisten, harga berupa teks "Rp 18.000", ada baris ganda, dan ada baris tanpa jumlah. Ia bertanya: <i>berapa omzetnya, produk apa terlaris, dan bulan mana lebih baik?</i> Kita lewati enam tahap: ask, prepare, process, analyze, share, act.</p>
<h3>Tahap process: membersihkan</h3>
<pre class="run"><code>import io
import pandas as pd

CSV = """tanggal,produk,kota,jumlah,harga
2024-05-01,kopi ,Bandung,3,Rp 18.000
2024-05-01,Teh,Jakarta,2,Rp 15.000
2024-05-02,Kopi,Jakarta,5,Rp 18.000
2024-05-02,Kopi,Jakarta,5,Rp 18.000
2024-06-03,Roti,Bandung,,Rp 20.000
2024-06-04,Roti,Bandung,4,Rp 20.000
2024-06-05,teh,Bandung,7,Rp 15.000
"""
df = pd.read_csv(io.StringIO(CSV))
df["produk"] = df["produk"].str.strip().str.title()
df["harga"] = pd.to_numeric(df["harga"].str.replace(r"\\D", "", regex=True))
df["tanggal"] = pd.to_datetime(df["tanggal"])
df = df.dropna(subset=["jumlah"]).drop_duplicates()
df["jumlah"] = df["jumlah"].astype(int)
df["omzet"] = df["jumlah"] * df["harga"]
print(len(df), "baris valid dari 7")
print(df[["tanggal", "produk", "jumlah", "omzet"]])</code></pre>
<h3>Tahap analyze: menjawab pertanyaan</h3>
<pre class="run"><code>import io
import pandas as pd

CSV = """tanggal,produk,kota,jumlah,harga
2024-05-01,kopi ,Bandung,3,Rp 18.000
2024-05-01,Teh,Jakarta,2,Rp 15.000
2024-05-02,Kopi,Jakarta,5,Rp 18.000
2024-05-02,Kopi,Jakarta,5,Rp 18.000
2024-06-03,Roti,Bandung,,Rp 20.000
2024-06-04,Roti,Bandung,4,Rp 20.000
2024-06-05,teh,Bandung,7,Rp 15.000
"""
df = pd.read_csv(io.StringIO(CSV))
df["produk"] = df["produk"].str.strip().str.title()
df["harga"] = pd.to_numeric(df["harga"].str.replace(r"\\D", "", regex=True))
df = df.dropna(subset=["jumlah"]).drop_duplicates()
df["omzet"] = df["jumlah"] * df["harga"]
bulan = pd.to_datetime(df["tanggal"]).dt.strftime("%Y-%m")
print("Omzet:", int(df["omzet"].sum()))
print("Terlaris:", df.groupby("produk")["jumlah"].sum().idxmax())
print(df.groupby(bulan)["omzet"].sum().to_dict())</code></pre>
<h3>Tahap share dan act</h3>
<p>Sampaikan hasil dalam kalimat yang jelas: "Omzet Mei-Juni Rp 359.000 dari 5 transaksi valid. Teh adalah produk terlaris (9 cangkir). Juni (Rp 185.000) mengungguli Mei (Rp 174.000)." Sertakan catatan: satu baris ganda dan satu baris tanpa jumlah dibuang. Rekomendasi: pastikan input kasir mewajibkan jumlah, dan pertimbangkan promosi teh karena permintaannya naik.</p>
<h3>Kebiasaan analis yang baik</h3>
<ul><li>Tulis setiap langkah dalam kode agar bisa diulang.</li><li>Catat keputusan pembersihan dan alasannya.</li><li>Periksa kewajaran hasil dengan hitungan manual pada sampel kecil.</li><li>Sampaikan keterbatasan: data hanya dua bulan dan satu kedai.</li></ul>
<h3>Langkah berikutnya</h3>
<ul><li><b>Matematika untuk Data Science</b>: probabilitas dan statistik inferensial untuk menguji dugaan.</li><li><b>Machine Learning untuk Pemula</b>: dari menjelaskan data ke memprediksi.</li><li><b>Penerapan Data Science</b>: proyek dan dashboard skala nyata.</li><li><b>SQL</b>: mengambil data langsung dari basis data perusahaan.</li></ul>`,
    ['Analisis utuh melewati ask, prepare, process, analyze, share, dan act.', 'Bersihkan data secara terdokumentasi, jawab pertanyaan dengan agregasi, dan sampaikan temuan beserta keterbatasannya.', 'Langkah berikutnya: statistik inferensial, machine learning, penerapan data science, dan SQL.'],
    '<p>Tulis <code>analisis_lengkap(teks_csv)</code> untuk CSV berkolom <code>tanggal,produk,kota,jumlah,harga</code> (harga bertuliskan seperti <code>Rp 18.000</code>). Bersihkan seperti contoh (rapikan produk dengan <code>strip().title()</code>, ubah harga ke angka, buang baris yang <code>jumlah</code>-nya kosong, buang baris duplikat setelah dirapikan) lalu kembalikan dictionary: <code>baris_valid</code>, <code>omzet</code> (int), <code>terlaris</code> (produk dengan total jumlah terbanyak), dan <code>bulan_terbaik</code> (<code>YYYY-MM</code> dengan omzet terbesar).</p>',
    'import io\nimport pandas as pd\n\ndef analisis_lengkap(teks_csv):\n    return {"baris_valid": 0, "omzet": 0, "terlaris": None, "bulan_terbaik": None}\n\nprint(analisis_lengkap("tanggal,produk,kota,jumlah,harga\\n"))\n',
    'import io\nimport pandas as pd\n\ndef analisis_lengkap(teks_csv):\n    df = pd.read_csv(io.StringIO(teks_csv))\n    df["produk"] = df["produk"].str.strip().str.title()\n    df["harga"] = pd.to_numeric(df["harga"].astype(str).str.replace(r"\\D", "", regex=True))\n    df = df.dropna(subset=["jumlah"]).drop_duplicates()\n    df["omzet"] = df["jumlah"].astype(int) * df["harga"]\n    if df.empty:\n        return {"baris_valid": 0, "omzet": 0, "terlaris": None, "bulan_terbaik": None}\n    bulan = pd.to_datetime(df["tanggal"]).dt.strftime("%Y-%m")\n    return {\n        "baris_valid": int(len(df)),\n        "omzet": int(df["omzet"].sum()),\n        "terlaris": df.groupby("produk")["jumlah"].sum().idxmax(),\n        "bulan_terbaik": df.groupby(bulan)["omzet"].sum().idxmax(),\n    }\n\nprint(analisis_lengkap("tanggal,produk,kota,jumlah,harga\\n"))\n',
    'csv = "tanggal,produk,kota,jumlah,harga\\n2024-05-01,kopi ,Bandung,3,Rp 18.000\\n2024-05-01,Teh,Jakarta,2,Rp 15.000\\n2024-05-02,Kopi,Jakarta,5,Rp 18.000\\n2024-05-02,Kopi,Jakarta,5,Rp 18.000\\n2024-06-03,Roti,Bandung,,Rp 20.000\\n2024-06-04,Roti,Bandung,4,Rp 20.000\\n2024-06-05,teh,Bandung,7,Rp 15.000\\n"\nassert analisis_lengkap(csv) == {"baris_valid": 5, "omzet": 359000, "terlaris": "Teh", "bulan_terbaik": "2024-06"}\nk = analisis_lengkap("tanggal,produk,kota,jumlah,harga\\n")\nassert k == {"baris_valid": 0, "omzet": 0, "terlaris": None, "bulan_terbaik": None}'),

  'k5-m8-b2': UJI('akhir Belajar Fundamental Analisis Data', [
    ['Urutan tahap analisis data yang benar adalah...', ['Analyze, ask, process', 'Ask, prepare, process, analyze, share, act', 'Share, ask, act', 'Process, share, ask'], 1, 'Mulai dari pertanyaan, siapkan dan olah data, analisis, sampaikan, lalu tindak lanjuti.'],
    ['Ukuran pemusatan yang paling tepat untuk data gaji yang sangat miring adalah...', ['Mean', 'Median', 'Maksimum', 'Rentang'], 1, 'Median tidak terpengaruh nilai ekstrem.'],
    ['Untuk membuang baris ganda yang berbeda penulisan, langkah yang benar adalah...', ['drop_duplicates langsung', 'Seragamkan penulisan dulu lalu drop_duplicates', 'Hapus kolom', 'Urutkan data'], 1, 'Penulisan harus seragam agar duplikat terdeteksi.'],
    ['pd.to_numeric(..., errors="coerce") menghasilkan...', ['Error bila tidak valid', 'NaN untuk nilai tidak valid', 'Nol', 'Teks asli'], 1, 'Nilai yang gagal dikonversi menjadi NaN.'],
    ['Untuk menggabungkan pesanan dengan data pelanggan dan mempertahankan semua pesanan, gunakan...', ['merge how="left" dengan pesanan di kiri', 'concat axis=1', 'merge how="inner" saja', 'drop'], 0, 'Left merge menjaga semua baris tabel kiri.'],
    ['Matriks korelasi yang tinggi antar dua kolom menunjukkan...', ['Sebab-akibat pasti', 'Hubungan linear yang kuat, belum tentu sebab-akibat', 'Data salah', 'Nilai kosong'], 1, 'Korelasi tidak membuktikan sebab-akibat.'],
    ['Grafik yang tepat untuk tren penjualan per bulan adalah...', ['Pie', 'Garis', 'Heatmap', 'Boxplot'], 1, 'Garis menampilkan perubahan dari waktu ke waktu.'],
    ['Sumbu grafik batang yang tidak mulai dari nol...', ['Membuat grafik lebih jujur', 'Dapat melebih-lebihkan selisih', 'Tidak berpengaruh', 'Wajib dilakukan'], 1, 'Tinggi batang tidak lagi sebanding dengan nilainya.'],
    ['Kartu KPI yang baik menampilkan...', ['Hanya angka', 'Nilai dan pembanding dengan periode lalu atau target', 'Hanya warna', 'Kode program'], 1, 'Pembanding memberi makna pada angka.'],
    ['Insight yang baik mencakup...', ['Hanya temuan mentah', 'Temuan, besarnya, penyebab yang mungkin, dan saran tindakan', 'Hanya grafik', 'Hanya kode'], 1, 'Insight mengarahkan pada keputusan yang dapat ditindaklanjuti.'],
  ]),

  'k5-m9-b1': PROYEK({
    ringkas: 'Melakukan analisis data utuh pada dataset pilihanmu dan menyampaikannya dalam laporan serta dashboard sederhana.',
    tugas: `<p>Pilih satu dataset tabular nyata (Kaggle, data.go.id, BPS, atau data milikmu sendiri) berukuran minimal 1.000 baris dan 8 kolom, dengan kombinasi kolom numerik, kategori, dan tanggal. Lakukan analisis lengkap untuk menjawab 3 sampai 5 pertanyaan bisnis yang kamu rumuskan sendiri. Hasil akhir: notebook analisis, minimal lima visualisasi, ringkasan eksekutif satu halaman, dan dashboard sederhana (Streamlit, Looker Studio, atau gambar panel matplotlib).</p>`,
    langkah: [
      'Rumuskan konteks, audiens, dan 3 sampai 5 pertanyaan bisnis yang spesifik.',
      'Muat data, periksa struktur dan kualitasnya, dan buat data dictionary.',
      'Bersihkan data (nilai kosong, duplikat, tipe, pencilan, konsistensi) dan catat setiap keputusan beserta alasannya.',
      'Lakukan EDA: univariat, bivariat, dan multivariat, termasuk tren waktu atau segmentasi.',
      'Jawab tiap pertanyaan dengan agregasi dan statistik yang tepat.',
      'Buat minimal lima visualisasi yang jujur (judul berisi temuan, label, satuan, dan sumbu yang benar).',
      'Susun dashboard sederhana berisi KPI utama dan 2 sampai 4 grafik dengan satu filter.',
      'Tulis ringkasan eksekutif: temuan utama, rekomendasi, dan keterbatasan, lalu unggah semuanya ke GitHub dengan README.',
    ],
    kriteria: [
      'Pertanyaan bisnis spesifik dan terjawab dengan bukti dari data.',
      'Pembersihan data terdokumentasi dan masuk akal, dengan data dictionary.',
      'EDA mencakup univariat, bivariat, dan setidaknya satu analisis tren atau segmen.',
      'Minimal lima visualisasi yang jujur dan mudah dibaca, tanpa grafik menyesatkan.',
      'Dashboard menampilkan KPI dengan pembanding dan memiliki setidaknya satu filter atau pembagian yang bermakna.',
      'Ringkasan eksekutif jelas, berisi rekomendasi dan keterbatasan, dan proyek dapat dijalankan ulang.',
    ],
    contoh: `<p>Bentuk keluaran yang diharapkan (bukan jawaban jadi):</p>
<ul><li><b>README.md</b>: tujuan, sumber data, pertanyaan bisnis, ringkasan temuan, dan cara menjalankan.</li><li><b>analisis.ipynb</b>: bagian pembersihan, EDA, jawaban per pertanyaan, dan visualisasi.</li><li><b>dashboard</b>: tangkapan layar atau berkas aplikasi dengan KPI, grafik, dan filter.</li><li><b>ringkasan_eksekutif.md</b>: satu halaman berisi 3 temuan utama, rekomendasi, dan keterbatasan.</li></ul>`,
  }),
});
