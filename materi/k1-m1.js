// Kelas 1 Belajar Dasar Data Science, Modul 1: The Power of Data.
// Urutan: data-informasi-pengetahuan -> jenis & skala data -> struktur data -> sumber data -> big data -> kualitas data -> keputusan berbasis data -> ujian.
Object.assign(window.MATERI, {
  'k1-m1-b1': A({
    judul: 'Data, Informasi, dan Pengetahuan',
    tujuan: 'Kamu bisa membedakan data, informasi, pengetahuan, dan kebijaksanaan (piramida DIKW) dan memberi contoh masing-masing.',
    isi: `<h3>Piramida DIKW</h3>
<ul><li><b>Data</b>: fakta mentah tanpa konteks. Contoh: <code>2024-01-03, Bandung, Kopi, 3, 25000</code>.</li>
<li><b>Informasi</b>: data yang sudah diolah dan diberi konteks. Contoh: "Omzet kopi cabang Bandung di Januari Rp75.000."</li>
<li><b>Pengetahuan</b>: pola yang dipahami dari banyak informasi. Contoh: "Kopi selalu menjadi produk terlaris di semua cabang."</li>
<li><b>Kebijaksanaan</b>: keputusan yang diambil berdasarkan pengetahuan. Contoh: "Tambah stok kopi dan buat promo paket kopi dan roti."</li></ul>
<p>Data science bekerja menaiki piramida ini: dari baris-baris transaksi sampai keputusan bisnis. Semakin ke atas, nilainya semakin besar, tetapi butuh pengolahan dan pemahaman konteks.</p>
<h3>Contoh: dari data menjadi informasi</h3>
<pre class="run"><code>${DATA_PY.toko}
# Data: baris transaksi
print(toko.head(3))
# Informasi: omzet per produk
print(toko.groupby("produk")["omzet"].sum())
# Pengetahuan: produk dengan omzet terbesar
print("Terlaris:", toko.groupby("produk")["omzet"].sum().idxmax())</code></pre>`,
    ringkasan: ['Data adalah fakta mentah, informasi adalah data yang diolah dan diberi konteks.', 'Pengetahuan adalah pola dari banyak informasi, kebijaksanaan adalah keputusan berdasarkan pengetahuan.', 'Data science mengubah data mentah menjadi keputusan.'],
    tugas: '<p>Kode mengubah data transaksi menjadi informasi omzet per kota. Jalankan, lalu isi <code>jawaban</code> dengan nama kota yang omzetnya terbesar.</p>',
    ...JAWAB({ kode: `${DATA_PY.toko}
print(toko.groupby("kota")["omzet"].sum())`, isian: '"Jakarta"', cek: 'assert str(jawaban).strip().lower() == "jakarta", "bandingkan angka omzet tiap kota"' }),
  }),

  'k1-m1-b2': A({
    judul: 'Jenis Data: Kuantitatif, Kualitatif, dan Skala Pengukuran',
    tujuan: 'Kamu bisa menggolongkan kolom data ke kuantitatif atau kualitatif dan ke skala nominal, ordinal, interval, atau rasio.',
    isi: `<h3>Kuantitatif dan kualitatif</h3>
<ul><li><b>Kuantitatif</b> (numerik): bisa dihitung atau diukur. <i>Diskrit</i> bila berupa hitungan (jumlah barang), <i>kontinu</i> bila bisa bernilai pecahan (berat, suhu).</li>
<li><b>Kualitatif</b> (kategorik): berupa label atau kategori (kota, produk, tingkat kepuasan).</li></ul>
<h3>Empat skala pengukuran</h3>
<table><thead><tr><th>Skala</th><th>Ciri</th><th>Contoh</th><th>Operasi yang masuk akal</th></tr></thead><tbody>
<tr><td>Nominal</td><td>Label tanpa urutan</td><td>kota, jenis kelamin</td><td>hitung frekuensi, modus</td></tr>
<tr><td>Ordinal</td><td>Kategori berurutan, jarak tidak sama</td><td>kepuasan (rendah, sedang, tinggi)</td><td>urutkan, median</td></tr>
<tr><td>Interval</td><td>Angka dengan jarak sama, nol tidak mutlak</td><td>suhu °C, tahun</td><td>selisih, rata-rata</td></tr>
<tr><td>Rasio</td><td>Angka dengan nol mutlak</td><td>harga, berat, jumlah</td><td>semua, termasuk perbandingan "dua kali lipat"</td></tr></tbody></table>
<p>Jenis data menentukan analisis yang boleh dilakukan. Rata-rata nomor kode pos tidak bermakna karena kode pos adalah nominal, walaupun ditulis dengan angka.</p>
<pre class="run"><code>${DATA_PY.toko}
print(toko.dtypes)
print("Modus kota:", toko["kota"].mode()[0])     # nominal: modus
print("Rata-rata jumlah:", toko["jumlah"].mean())   # rasio: rata-rata bermakna</code></pre>`,
    ringkasan: ['Data kuantitatif bisa diukur (diskrit atau kontinu), kualitatif berupa kategori.', 'Skala nominal, ordinal, interval, dan rasio menentukan operasi yang bermakna.', 'Angka belum tentu kuantitatif; kode pos dan nomor HP adalah nominal.'],
    tugas: '<p>Kolom <code>kepuasan</code> berisi nilai rendah, sedang, dan tinggi. Termasuk skala pengukuran apa: nominal, ordinal, interval, atau rasio? Isi <code>jawaban</code> dengan teks.</p>',
    ...JAWAB({ kode: 'kepuasan = ["rendah", "tinggi", "sedang", "tinggi"]\nprint(sorted(set(kepuasan)))', isian: '"ordinal"', cek: 'assert str(jawaban).strip().lower() == "ordinal", "kategorinya berurutan tetapi jaraknya tidak pasti"' }),
  }),

  'k1-m1-b3': A({
    judul: 'Data Terstruktur, Semi-Terstruktur, dan Tidak Terstruktur',
    tujuan: 'Kamu bisa mengenali bentuk data dan tahu cara umum mengolah masing-masing.',
    isi: `<h3>Tiga bentuk data</h3>
<table><thead><tr><th>Bentuk</th><th>Ciri</th><th>Contoh</th><th>Alat umum</th></tr></thead><tbody>
<tr><td><b>Terstruktur</b></td><td>Baris dan kolom dengan skema tetap</td><td>tabel transaksi, spreadsheet, tabel SQL</td><td>SQL, pandas</td></tr>
<tr><td><b>Semi-terstruktur</b></td><td>Punya penanda (kunci, tag) tetapi skema lentur</td><td>JSON dari API, XML, log server</td><td>parser JSON, pandas.json_normalize</td></tr>
<tr><td><b>Tidak terstruktur</b></td><td>Tanpa skema</td><td>teks ulasan, gambar, suara, video</td><td>NLP, computer vision</td></tr></tbody></table>
<p>Diperkirakan sebagian besar data di dunia tidak terstruktur. Tugas awal data scientist sering mengubah data semi atau tidak terstruktur menjadi tabel yang bisa dianalisis.</p>
<h3>Contoh: JSON dari aplikasi menjadi tabel</h3>
<pre class="run"><code>import json
import pandas as pd
teks = '[{"id": 1, "pelanggan": {"nama": "Ani", "kota": "Bandung"}, "total": 75000},' \\
       ' {"id": 2, "pelanggan": {"nama": "Budi", "kota": "Jakarta"}, "total": 50000}]'
data = json.loads(teks)            # semi-terstruktur
tabel = pd.json_normalize(data)    # menjadi terstruktur
print(tabel)</code></pre>`,
    ringkasan: ['Data terstruktur berupa tabel dengan skema tetap.', 'Data semi-terstruktur seperti JSON punya kunci tetapi skemanya lentur.', 'Data tidak terstruktur (teks, gambar, suara) perlu diolah menjadi fitur sebelum dianalisis.'],
    tugas: '<p>Jalankan kode yang mengubah data JSON dari aplikasi menjadi tabel. Data JSON seperti ini termasuk bentuk data apa: terstruktur, semi-terstruktur, atau tidak terstruktur?</p>',
    ...JAWAB({ kode: 'import json\nimport pandas as pd\nteks = \'[{"id": 1, "pelanggan": {"nama": "Ani", "kota": "Bandung"}, "total": 75000}]\'\nprint(pd.json_normalize(json.loads(teks)))', isian: '"semi-terstruktur"', cek: 'assert str(jawaban).strip().lower().replace(" ", "-") == "semi-terstruktur", "JSON punya kunci tetapi skemanya lentur"' }),
  }),

  'k1-m1-b4': A({
    judul: 'Sumber Data dan Cara Mengumpulkannya',
    tujuan: 'Kamu mengenal sumber data primer dan sekunder serta metode pengumpulan data yang umum.',
    isi: `<h3>Primer dan sekunder</h3>
<ul><li><b>Data primer</b>: dikumpulkan sendiri untuk tujuan tertentu. Contoh: survei kepuasan pelanggan, eksperimen A/B, wawancara.</li>
<li><b>Data sekunder</b>: sudah dikumpulkan pihak lain. Contoh: statistik BPS, laporan industri, dataset Kaggle.</li></ul>
<h3>Metode pengumpulan</h3>
<table><thead><tr><th>Metode</th><th>Contoh</th><th>Perhatian</th></tr></thead><tbody>
<tr><td>Sistem transaksi internal</td><td>kasir, aplikasi pemesanan</td><td>akurat, tetapi hanya mencatat yang terjadi di sistem</td></tr>
<tr><td>Survei dan kuesioner</td><td>Google Form</td><td>bias responden, pertanyaan yang menggiring</td></tr>
<tr><td>Sensor dan IoT</td><td>GPS, suhu mesin</td><td>volume besar, data hilang saat sensor mati</td></tr>
<tr><td>API</td><td>data cuaca, kurs</td><td>batas jumlah permintaan, format JSON</td></tr>
<tr><td>Web scraping</td><td>harga di situs belanja</td><td>patuhi syarat layanan dan robots.txt</td></tr>
<tr><td>Data terbuka pemerintah</td><td>data.go.id, BPS</td><td>cek tahun dan definisi variabel</td></tr></tbody></table>
<h3>Contoh: menggabungkan data internal dengan data eksternal</h3>
<pre class="run"><code>import pandas as pd
penjualan = pd.DataFrame({"kota": ["Bandung", "Jakarta", "Surabaya"], "omzet": [215000, 359000, 212000]})
penduduk = pd.DataFrame({"kota": ["Bandung", "Jakarta", "Surabaya"], "penduduk_juta": [2.5, 10.7, 3.0]})  # contoh data sekunder
gabung = penjualan.merge(penduduk, on="kota")
gabung["omzet_per_juta_penduduk"] = gabung["omzet"] / gabung["penduduk_juta"]
print(gabung)</code></pre>
<p>Data internal saja menunjukkan Jakarta terbesar. Setelah digabung dengan jumlah penduduk (data sekunder), kita melihat gambaran yang berbeda per kapita.</p>`,
    ringkasan: ['Data primer dikumpulkan sendiri, data sekunder berasal dari pihak lain.', 'Setiap metode pengumpulan punya kelebihan dan risiko bias tersendiri.', 'Menggabungkan sumber internal dan eksternal sering memberi wawasan baru.'],
    tugas: '<p>Sebuah toko membuat survei kepuasan sendiri lewat Google Form. Data hasil survei itu termasuk data <b>primer</b> atau <b>sekunder</b>?</p>',
    ...JAWAB({ isian: '"primer"', cek: 'assert str(jawaban).strip().lower() == "primer", "data dikumpulkan sendiri untuk tujuan tertentu"' }),
  }),

  'k1-m1-b5': A({
    judul: 'Big Data dan Karakteristik 5V',
    tujuan: 'Kamu bisa menjelaskan big data melalui lima karakteristiknya dan mengenali kapan data disebut big data.',
    isi: `<h3>Lima V</h3>
<table><thead><tr><th>V</th><th>Arti</th><th>Contoh</th></tr></thead><tbody>
<tr><td><b>Volume</b></td><td>Ukuran sangat besar, dari terabita sampai petabita</td><td>riwayat transaksi marketplace bertahun-tahun</td></tr>
<tr><td><b>Velocity</b></td><td>Kecepatan data datang dan harus diproses</td><td>posisi pengemudi ojek daring setiap detik</td></tr>
<tr><td><b>Variety</b></td><td>Ragam bentuk: tabel, teks, gambar, suara</td><td>ulasan, foto produk, rekaman layanan pelanggan</td></tr>
<tr><td><b>Veracity</b></td><td>Tingkat kebenaran dan keandalan</td><td>akun palsu, sensor rusak</td></tr>
<tr><td><b>Value</b></td><td>Nilai bisnis yang bisa diambil</td><td>rekomendasi produk yang menaikkan penjualan</td></tr></tbody></table>
<p>Data disebut big data bila alat biasa (satu laptop, spreadsheet) tidak lagi sanggup menyimpan atau memprosesnya tepat waktu. Solusinya penyimpanan dan pemrosesan terdistribusi seperti Hadoop, Spark, atau gudang data cloud (BigQuery).</p>
<h3>Contoh: memperkirakan volume</h3>
<pre class="run"><code>transaksi_per_hari = 2_000_000
byte_per_transaksi = 500
hari = 365
total_gb = transaksi_per_hari * byte_per_transaksi * hari / 1024**3
print(f"Sekitar {total_gb:.0f} GB per tahun")</code></pre>`,
    ringkasan: ['Big data dicirikan oleh volume, velocity, variety, veracity, dan value.', 'Data disebut big data bila alat biasa tidak sanggup mengolahnya tepat waktu.', 'Big data diolah dengan sistem terdistribusi seperti Spark atau gudang data cloud.'],
    tugas: '<p>Ubah <code>transaksi_per_hari</code> menjadi <code>5_000_000</code>, jalankan, lalu isi <code>jawaban</code> dengan perkiraan ukuran data per tahun dalam GB yang tercetak (angka bulat).</p>',
    ...JAWAB({ kode: 'transaksi_per_hari = 2_000_000     # ubah menjadi 5_000_000\nbyte_per_transaksi = 500\ntotal_gb = transaksi_per_hari * byte_per_transaksi * 365 / 1024 ** 3\nprint(f"Sekitar {total_gb:.0f} GB per tahun")', isian: '850', ubah: ['transaksi_per_hari = 2_000_000', 'transaksi_per_hari = 5_000_000'], cek: 'assert transaksi_per_hari == 5_000_000, "ubah dulu transaksi_per_hari"\nassert jawaban == round(total_gb), "salin angka GB yang tercetak"' }),
  }),

  'k1-m1-b6': A({
    judul: 'Kualitas Data: Akurat, Lengkap, Konsisten, dan Tepat Waktu',
    tujuan: 'Kamu bisa menilai kualitas data dengan dimensi kualitas yang umum dan mendeteksi masalahnya dengan pandas.',
    isi: `<h3>Garbage in, garbage out</h3>
<p>Model atau dashboard secanggih apa pun akan menyesatkan bila datanya buruk. Dimensi kualitas data yang umum:</p>
<ul><li><b>Akurasi</b>: nilai sesuai kenyataan (harga tidak negatif, umur tidak 200).</li>
<li><b>Kelengkapan</b>: tidak banyak nilai kosong pada kolom penting.</li>
<li><b>Konsistensi</b>: format seragam ("Jakarta", bukan campuran "jakarta" dan "JKT").</li>
<li><b>Keunikan</b>: tidak ada transaksi yang tercatat dua kali.</li>
<li><b>Ketepatan waktu</b>: data cukup baru untuk keputusan yang diambil.</li></ul>
<h3>Mendeteksi masalah dengan pandas</h3>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "kota": ["Jakarta", "jakarta", "Bandung", None, "Bandung"],
    "jumlah": [2, 2, -1, 3, 4],
})
print("Nilai kosong per kolom:\\n", df.isna().sum())
print("Jumlah negatif:", (df["jumlah"] < 0).sum())
print("Variasi penulisan kota:", df["kota"].dropna().unique())
print("Setelah dinormalkan:", df["kota"].str.lower().dropna().unique())</code></pre>`,
    ringkasan: ['Data buruk menghasilkan kesimpulan buruk (garbage in, garbage out).', 'Dimensi kualitas: akurasi, kelengkapan, konsistensi, keunikan, ketepatan waktu.', 'isna, unique, dan filter kondisi membantu menemukan masalah kualitas.'],
    tugas: '<p>Jalankan kode pemeriksaan kualitas data. Ada berapa nilai <code>jumlah</code> yang tidak masuk akal (negatif)? Isi <code>jawaban</code> dengan angkanya.</p>',
    ...JAWAB({ kode: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["Jakarta", "jakarta", "Bandung", None, "Bandung"], "jumlah": [2, 2, -1, 3, -4]})\nprint("Nilai kosong:", df.isna().sum().to_dict())\nprint("Jumlah negatif:", (df["jumlah"] < 0).sum())\nprint("Penulisan kota:", df["kota"].dropna().unique())', isian: '2', cek: 'assert jawaban == 2, "lihat baris Jumlah negatif"' }),
  }),

  'k1-m1-b7': A({
    judul: 'Keputusan Berbasis Data: Studi Kasus Toko Kopi',
    tujuan: 'Kamu bisa menjalankan alur pertanyaan, data, analisis, dan rekomendasi untuk satu keputusan bisnis.',
    isi: `<h3>Dari intuisi ke data</h3>
<p>Pemilik toko merasa "Jakarta paling laris, jadi promosi difokuskan ke Jakarta." Keputusan berbasis data (<i>data-driven decision making</i>) menguji perasaan itu dengan data sebelum bertindak. Alurnya:</p>
<ol><li><b>Pertanyaan</b>: cabang mana yang pertumbuhannya paling lambat dari Januari ke Februari?</li>
<li><b>Data</b>: transaksi per cabang per bulan.</li>
<li><b>Analisis</b>: hitung omzet per kota per bulan dan perubahannya.</li>
<li><b>Rekomendasi</b>: arahkan promosi ke cabang yang menurun, bukan yang sudah tinggi.</li></ol>
<pre class="run"><code>${DATA_PY.toko}
toko["bulan"] = toko["tanggal"].str[:7]
tabel = toko.pivot_table(index="kota", columns="bulan", values="omzet", aggfunc="sum")
tabel["perubahan_%"] = (tabel["2024-02"] - tabel["2024-01"]) / tabel["2024-01"] * 100
print(tabel.round(1))</code></pre>
<p>Jakarta memang omzetnya tertinggi di Januari, tetapi turun tajam di Februari, sedangkan Bandung dan Surabaya justru naik. Keputusan berbasis data: selidiki dulu penyebab penurunan di Jakarta (stok, pesaing baru, jam buka), alih-alih memusatkan promosi ke Jakarta hanya karena angkanya terbesar.</p>`,
    ringkasan: ['Keputusan berbasis data menguji intuisi dengan data sebelum bertindak.', 'Alurnya: pertanyaan, data, analisis, rekomendasi.', 'Data sering mengungkap hal berbeda dari dugaan awal.'],
    tugas: '<p>Jalankan tabel omzet per kota per bulan. Kota mana yang omzetnya <b>turun</b> dari Januari ke Februari? Isi <code>jawaban</code> dengan nama kotanya.</p>',
    ...JAWAB({ kode: `${DATA_PY.toko}
toko["bulan"] = toko["tanggal"].str[:7]
tabel = toko.pivot_table(index="kota", columns="bulan", values="omzet", aggfunc="sum")
tabel["perubahan_%"] = ((tabel["2024-02"] - tabel["2024-01"]) / tabel["2024-01"] * 100).round(1)
print(tabel)`, isian: '"Jakarta"', cek: 'assert str(jawaban).strip().lower() == "jakarta", "cari perubahan yang bernilai negatif"' }),
  }),

  'k1-m1-b8': UJI('The Power of Data', [
    ['"Omzet cabang Bandung bulan Januari Rp90.000" termasuk...', ['Data mentah', 'Informasi', 'Kebijaksanaan', 'Sensor'], 1, 'Data transaksi sudah diolah dan diberi konteks waktu serta tempat, sehingga menjadi informasi.'],
    ['Kolom tingkat kepuasan (rendah, sedang, tinggi) berskala...', ['Nominal', 'Ordinal', 'Interval', 'Rasio'], 1, 'Kategorinya berurutan tetapi jarak antar kategori tidak pasti sama, jadi ordinal.'],
    ['Mengapa rata-rata kode pos tidak bermakna?', ['Kode pos terlalu panjang', 'Kode pos adalah data nominal walau ditulis angka', 'Kode pos selalu kosong', 'Kode pos berskala rasio'], 1, 'Angka pada kode pos hanya label, tidak menyatakan besaran.'],
    ['Respons JSON dari sebuah API termasuk data...', ['Terstruktur', 'Semi-terstruktur', 'Tidak terstruktur', 'Bukan data'], 1, 'JSON punya kunci sebagai penanda tetapi skemanya lentur.'],
    ['Survei kepuasan yang dibuat sendiri oleh toko adalah sumber data...', ['Sekunder', 'Primer', 'Publik', 'Sintetis'], 1, 'Data dikumpulkan sendiri untuk tujuan tertentu sehingga termasuk data primer.'],
    ['Karakteristik big data yang berkaitan dengan kecepatan data datang adalah...', ['Volume', 'Variety', 'Velocity', 'Value'], 2, 'Velocity menggambarkan kecepatan data dihasilkan dan harus diproses.'],
    ['Kolom kota berisi "Jakarta", "jakarta", dan "JKT". Dimensi kualitas yang bermasalah adalah...', ['Konsistensi', 'Ketepatan waktu', 'Volume', 'Keunikan'], 0, 'Penulisan nilai yang sama tidak seragam, jadi datanya tidak konsisten.'],
    ['Langkah pertama keputusan berbasis data adalah...', ['Membuat grafik', 'Merumuskan pertanyaan yang jelas', 'Melatih model', 'Membeli server'], 1, 'Pertanyaan menentukan data dan analisis apa yang dibutuhkan.'],
    ['Data mana yang paling tepat disebut tidak terstruktur?', ['Tabel transaksi kasir', 'File log berformat JSON', 'Rekaman suara layanan pelanggan', 'Spreadsheet stok'], 2, 'Rekaman suara tidak punya baris, kolom, atau kunci, sehingga perlu diolah dulu menjadi fitur.'],
    ['Istilah "garbage in, garbage out" berarti...', ['Data besar selalu lebih baik', 'Data buruk menghasilkan hasil analisis yang buruk', 'Sampah harus dibuang dari server', 'Model memperbaiki data otomatis'], 1, 'Kualitas keluaran analisis dibatasi oleh kualitas data masukan.'],
  ]),
});
