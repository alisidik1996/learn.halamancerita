// Kelas 1 Belajar Dasar Data Science, Modul 3: Menjelajahi Analisis Data.
// Urutan: proses analisis & EDA -> pembersihan data -> visualisasi & komunikasi -> ujian.
Object.assign(window.MATERI, {
  'k1-m3-b1': A({
    judul: 'Proses Analisis Data dan Exploratory Data Analysis (EDA)',
    tujuan: 'Kamu bisa menjalankan langkah analisis data dari pertanyaan sampai kesimpulan dan melakukan EDA dasar dengan pandas.',
    isi: `<h3>Enam langkah analisis data</h3>
<ol><li><b>Tanya</b>: rumuskan pertanyaan yang spesifik dan terukur.</li>
<li><b>Siapkan</b>: kumpulkan data yang relevan dan pahami kamus datanya.</li>
<li><b>Proses</b>: bersihkan dan rapikan data.</li>
<li><b>Analisis</b>: hitung, kelompokkan, bandingkan, cari pola.</li>
<li><b>Bagikan</b>: sampaikan temuan lewat tabel atau grafik.</li>
<li><b>Bertindak</b>: rekomendasi dan keputusan.</li></ol>
<h3>Exploratory Data Analysis</h3>
<p>EDA adalah tahap mengenal data sebelum menyimpulkan apa pun. Pertanyaan yang dijawab EDA:</p>
<ul><li>Berapa baris dan kolom, apa tipe tiap kolom? (<code>shape</code>, <code>dtypes</code>, <code>info()</code>)</li>
<li>Bagaimana sebaran kolom angka? (<code>describe()</code>)</li>
<li>Berapa frekuensi tiap kategori? (<code>value_counts()</code>)</li>
<li>Bagaimana hubungan antar kolom? (<code>groupby</code>, <code>pivot_table</code>, korelasi)</li></ul>
<pre class="run"><code>${DATA_PY.toko}
print(toko.shape)
print(toko.dtypes)
print(toko.describe())
print(toko["produk"].value_counts())
print(toko.groupby("produk")[["jumlah", "omzet"]].sum().sort_values("omzet", ascending=False))</code></pre>
<p>Dari EDA singkat ini kita tahu: 12 transaksi, kopi paling sering dibeli dan menyumbang omzet terbesar, dan jumlah per transaksi berkisar 1 sampai 6 barang.</p>`,
    ringkasan: ['Analisis data: tanya, siapkan, proses, analisis, bagikan, bertindak.', 'EDA mengenal ukuran, tipe, sebaran, kategori, dan hubungan antar kolom.', 'describe, value_counts, dan groupby adalah alat EDA utama di pandas.'],
    tugas: '<p>Jalankan ringkasan EDA. Produk apa yang paling banyak terjual (kolom <code>jumlah</code>)? Isi <code>jawaban</code> dengan nama produknya.</p>',
    ...JAWAB({ kode: `${DATA_PY.toko}
print(toko.groupby("produk")[["jumlah", "omzet"]].sum())`, isian: '"Kopi"', cek: 'assert str(jawaban).strip().lower() == "kopi", "bandingkan kolom jumlah"' }),
  }),

  'k1-m3-b2': A({
    judul: 'Membersihkan Data: Nilai Kosong, Duplikat, dan Format',
    tujuan: 'Kamu bisa menangani nilai kosong, baris duplikat, penulisan tidak seragam, dan tipe data yang salah.',
    isi: `<h3>Masalah yang paling sering</h3>
<table><thead><tr><th>Masalah</th><th>Cara mendeteksi</th><th>Cara menangani</th></tr></thead><tbody>
<tr><td>Nilai kosong</td><td><code>df.isna().sum()</code></td><td>hapus baris (<code>dropna</code>) atau isi (<code>fillna</code> dengan median/modus)</td></tr>
<tr><td>Duplikat</td><td><code>df.duplicated().sum()</code></td><td><code>drop_duplicates()</code></td></tr>
<tr><td>Penulisan tidak seragam</td><td><code>df["kota"].unique()</code></td><td><code>.str.strip().str.title()</code></td></tr>
<tr><td>Tipe salah</td><td><code>df.dtypes</code></td><td><code>pd.to_numeric</code>, <code>pd.to_datetime</code></td></tr>
<tr><td>Nilai tidak masuk akal</td><td>filter, misalnya jumlah &lt; 0</td><td>perbaiki dari sumber atau hapus</td></tr></tbody></table>
<h3>Urutan yang aman</h3>
<p>Rapikan teks dulu, baru hapus duplikat, karena " jakarta" dan "Jakarta" baru terdeteksi sama setelah dirapikan. Selalu kerjakan pada salinan dan catat setiap keputusan.</p>
<pre class="run"><code>import pandas as pd
kotor = pd.DataFrame({
    "kota": [" jakarta", "Jakarta", "BANDUNG", None],
    "jumlah": ["2", "2", "3", "1"],
})
bersih = kotor.copy()
bersih["kota"] = bersih["kota"].str.strip().str.title().fillna("Tidak Diketahui")
bersih["jumlah"] = pd.to_numeric(bersih["jumlah"])
bersih = bersih.drop_duplicates().reset_index(drop=True)
print(bersih)
print(bersih.dtypes)</code></pre>`,
    ringkasan: ['Masalah umum: nilai kosong, duplikat, penulisan tidak seragam, tipe salah, nilai tak masuk akal.', 'Rapikan teks sebelum menghapus duplikat.', 'Bersihkan pada salinan dan dokumentasikan keputusan.'],
    tugas: '<p>Baris penghapus duplikat di editor masih dinonaktifkan dengan tanda <code>#</code>. Hapus tanda <code>#</code> di depan <code>bersih = bersih.drop_duplicates()</code>, jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: 'import pandas as pd\nkotor = pd.DataFrame({"kota": [" jakarta", "Jakarta", "BANDUNG"], "jumlah": [2, 2, 3]})\nbersih = kotor.copy()\nbersih["kota"] = bersih["kota"].str.strip().str.title()\n# bersih = bersih.drop_duplicates()\nprint(bersih)\nprint("jumlah baris:", len(bersih))', akhir: 'import pandas as pd\nkotor = pd.DataFrame({"kota": [" jakarta", "Jakarta", "BANDUNG"], "jumlah": [2, 2, 3]})\nbersih = kotor.copy()\nbersih["kota"] = bersih["kota"].str.strip().str.title()\nbersih = bersih.drop_duplicates()\nprint(bersih)\nprint("jumlah baris:", len(bersih))', cek: 'assert len(bersih) == 2, "setelah duplikat dihapus harus tersisa 2 baris"' }),
  }),

  'k1-m3-b3': A({
    judul: 'Visualisasi Data dan Menyampaikan Temuan',
    tujuan: 'Kamu bisa memilih jenis grafik yang tepat, membuatnya dengan matplotlib, dan menulis kesimpulan yang jelas.',
    isi: `<h3>Pilih grafik sesuai pesan</h3>
<table><thead><tr><th>Pesan</th><th>Grafik</th></tr></thead><tbody>
<tr><td>Membandingkan kategori</td><td>batang (bar)</td></tr>
<tr><td>Perubahan dari waktu ke waktu</td><td>garis (line)</td></tr>
<tr><td>Sebaran satu variabel</td><td>histogram, boxplot</td></tr>
<tr><td>Hubungan dua variabel angka</td><td>scatter</td></tr>
<tr><td>Komposisi dengan sedikit bagian</td><td>batang bertumpuk (hindari pie dengan banyak irisan)</td></tr></tbody></table>
<h3>Ciri grafik yang baik</h3>
<ul><li>Judul menyatakan pesan, misalnya "Kopi menyumbang 57% omzet", bukan sekadar "Omzet".</li>
<li>Sumbu diberi label dan satuan.</li><li>Batang diurutkan, sumbu y dimulai dari nol.</li><li>Satu grafik, satu pesan.</li></ul>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
${DATA_PY.toko}
per_produk = toko.groupby("produk")["omzet"].sum().sort_values(ascending=False)
fig, ax = plt.subplots()
ax.bar(per_produk.index, per_produk.values)
ax.set_title("Kopi menyumbang omzet terbesar")
ax.set_ylabel("Omzet (Rp)")
print(per_produk)
plt.close(fig)</code></pre>
<h3>Menulis temuan</h3>
<p>Gunakan pola: <b>kesimpulan, bukti, tindakan</b>. Contoh: "Kopi menyumbang 57% omzet Januari sampai Februari (Rp450.000 dari Rp786.000). Disarankan menjaga stok kopi dan menguji paket kopi dan roti."</p>`,
    ringkasan: ['Pilih grafik sesuai pesan: batang untuk perbandingan, garis untuk tren, scatter untuk hubungan.', 'Grafik yang baik punya judul berisi pesan, label sumbu, dan urutan yang jelas.', 'Sampaikan temuan dengan pola kesimpulan, bukti, tindakan.'],
    tugas: '<p>Judul grafik masih <code>"Omzet"</code>. Ganti teks <code>judul</code> dengan kalimat yang menyatakan pesan grafik, misalnya menyebut produk dengan omzet terbesar. Jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
${DATA_PY.toko}
per_produk = toko.groupby("produk")["omzet"].sum().sort_values(ascending=False)
print(per_produk)
judul = "Omzet"      # ganti dengan kalimat yang menyatakan pesan
fig, ax = plt.subplots()
ax.bar(per_produk.index, per_produk.values)
ax.set_title(judul)
plt.close(fig)`, akhir: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
${DATA_PY.toko}
per_produk = toko.groupby("produk")["omzet"].sum().sort_values(ascending=False)
print(per_produk)
judul = "Kopi menyumbang omzet terbesar"
fig, ax = plt.subplots()
ax.bar(per_produk.index, per_produk.values)
ax.set_title(judul)
plt.close(fig)`, cek: 'assert "kopi" in judul.lower(), "sebutkan produk dengan omzet terbesar di judul"\nassert len(judul.split()) >= 3, "tulis judul berupa kalimat pendek"' }),
  }),

  'k1-m3-b4': UJI('Menjelajahi Analisis Data', [
    ['Langkah pertama analisis data adalah...', ['Membuat grafik', 'Merumuskan pertanyaan yang spesifik', 'Melatih model', 'Menghapus data'], 1, 'Pertanyaan menentukan data dan analisis yang dibutuhkan.'],
    ['Tujuan utama EDA adalah...', ['Membuat model final', 'Mengenal isi, sebaran, dan pola data sebelum menyimpulkan', 'Mengenkripsi data', 'Menghapus kolom'], 1, 'EDA memberi pemahaman awal yang mencegah kesimpulan keliru.'],
    ['Perintah pandas untuk melihat statistik ringkas kolom angka adalah...', ['df.describe()', 'df.drop()', 'df.merge()', 'df.to_csv()'], 0, 'describe menampilkan jumlah, rata-rata, simpangan baku, minimum, kuartil, dan maksimum.'],
    ['Mengapa teks perlu dirapikan sebelum menghapus duplikat?', ['Agar file lebih kecil', 'Agar penulisan berbeda dari nilai yang sama terdeteksi sebagai duplikat', 'Agar grafik berwarna', 'Tidak ada alasan'], 1, '" jakarta" dan "Jakarta" baru sama setelah dirapikan.'],
    ['Kolom jumlah tersimpan sebagai teks. Fungsi yang tepat untuk mengubahnya adalah...', ['pd.to_numeric', 'pd.to_datetime', 'str.upper', 'drop_duplicates'], 0, 'to_numeric mengubah teks angka menjadi tipe numerik.'],
    ['Untuk menunjukkan tren omzet bulanan, grafik yang paling tepat adalah...', ['Pie', 'Garis', 'Scatter', 'Histogram'], 1, 'Grafik garis menonjolkan perubahan dari waktu ke waktu.'],
    ['Judul grafik yang paling baik adalah...', ['Grafik 1', 'Omzet', 'Kopi menyumbang omzet terbesar', 'Data'], 2, 'Judul yang menyatakan pesan membuat pembaca langsung menangkap temuannya.'],
    ['Pola penulisan temuan yang dianjurkan adalah...', ['Tindakan, bukti, kesimpulan', 'Kesimpulan, bukti, tindakan', 'Kode, grafik, kode', 'Hanya angka'], 1, 'Pembaca bisnis butuh inti pesan lebih dulu, lalu dasar dan langkah selanjutnya.'],
  ]),
});
