// Kelas 5 Analisis Data, Modul 1: Dasar-Dasar Analisis Data.
// Urutan: jenis analisis -> proses analisis -> pertanyaan & KPI -> jenis data -> populasi & sampel -> pola berpikir analitis -> ujian.
Object.assign(window.MATERI, {
  'k5-m1-b1': A({
    judul: 'Apa Itu Analisis Data dan Empat Jenisnya',
    tujuan: 'Kamu bisa menjelaskan analisis data dan membedakan analisis deskriptif, diagnostik, prediktif, dan preskriptif.',
    isi: `<h3>Analisis data</h3>
<p>Analisis data adalah proses memeriksa, membersihkan, mengubah, dan memodelkan data untuk menemukan informasi yang berguna, menarik kesimpulan, dan mendukung keputusan.</p>
<table><thead><tr><th>Jenis</th><th>Pertanyaan</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Deskriptif</td><td>Apa yang terjadi?</td><td>omzet Juni Rp120 juta</td></tr>
<tr><td>Diagnostik</td><td>Mengapa terjadi?</td><td>omzet turun karena pesanan Elektronik di Medan anjlok</td></tr>
<tr><td>Prediktif</td><td>Apa yang akan terjadi?</td><td>perkiraan omzet Juli</td></tr>
<tr><td>Preskriptif</td><td>Apa yang sebaiknya dilakukan?</td><td>berapa diskon optimal untuk menaikkan pesanan</td></tr></tbody></table>
<p>Kelas ini berfokus pada analisis deskriptif dan diagnostik, fondasi yang dibutuhkan sebelum prediksi.</p>
<pre class="run"><code>${DATA_PY.pesanan}
bulanan = pesanan.groupby(pesanan["tanggal"].dt.month)["total"].sum()
print("deskriptif:\\n", bulanan)
bulan_min = bulanan.idxmin()
print("diagnostik, bulan terendah per kategori:\\n", pesanan[pesanan["tanggal"].dt.month == bulan_min].groupby("kategori")["total"].sum())</code></pre>`,
    ringkasan: ['Analisis data mengubah data menjadi informasi untuk keputusan.', 'Deskriptif dan diagnostik menjelaskan apa dan mengapa.', 'Prediktif dan preskriptif menjawab apa yang akan terjadi dan apa yang harus dilakukan.'],
    tugas: '<p>Tulis fungsi <code>jenis_analisis(pertanyaan)</code>: <code>"preskriptif"</code> bila mengandung "sebaiknya", <code>"prediktif"</code> bila mengandung "akan", <code>"diagnostik"</code> bila diawali "Mengapa", selain itu <code>"deskriptif"</code>.</p>',
    starter: 'def jenis_analisis(pertanyaan):\n    return "deskriptif"\n',
    solution: 'def jenis_analisis(pertanyaan):\n    if "sebaiknya" in pertanyaan:\n        return "preskriptif"\n    if "akan" in pertanyaan:\n        return "prediktif"\n    if pertanyaan.startswith("Mengapa"):\n        return "diagnostik"\n    return "deskriptif"\n',
    test: 'assert jenis_analisis("Mengapa omzet turun?") == "diagnostik" and jenis_analisis("Berapa omzet yang akan dicapai?") == "prediktif"\nassert jenis_analisis("Diskon berapa yang sebaiknya diberikan?") == "preskriptif" and jenis_analisis("Berapa omzet Juni?") == "deskriptif"',
  }),

  'k5-m1-b2': A({
    judul: 'Proses Analisis Data: Ask, Prepare, Process, Analyze, Share, Act',
    tujuan: 'Kamu bisa menjalankan enam tahap proses analisis data dan tahu keluaran tiap tahap.',
    isi: `<h3>Enam tahap</h3>
<table><thead><tr><th>Tahap</th><th>Kegiatan</th><th>Keluaran</th></tr></thead><tbody>
<tr><td>Ask</td><td>pahami masalah dan pemangku kepentingan</td><td>pertanyaan analisis</td></tr>
<tr><td>Prepare</td><td>kumpulkan data, periksa sumber</td><td>dataset dan kamus data</td></tr>
<tr><td>Process</td><td>bersihkan dan rapikan</td><td>data bersih, catatan pembersihan</td></tr>
<tr><td>Analyze</td><td>hitung, kelompokkan, cari pola</td><td>temuan</td></tr>
<tr><td>Share</td><td>visualisasi dan cerita</td><td>laporan atau dashboard</td></tr>
<tr><td>Act</td><td>rekomendasi dan tindak lanjut</td><td>keputusan</td></tr></tbody></table>
<p>Proses ini iteratif: temuan di Analyze sering memunculkan pertanyaan baru di Ask.</p>
<pre class="run"><code>${DATA_PY.pesanan}
# Ask: kota mana yang rating rata-ratanya terendah?
# Process: buang rating kosong (tidak ada di data ini) dan pastikan tipe benar
# Analyze:
r = pesanan.groupby("kota")["rating"].agg(["mean", "count"]).sort_values("mean").round(2)
print(r)
# Share/Act: laporkan kota terendah ke tim layanan pelanggan</code></pre>`,
    ringkasan: ['Proses analisis: Ask, Prepare, Process, Analyze, Share, Act.', 'Setiap tahap punya keluaran yang jelas.', 'Prosesnya iteratif.'],
    tugas: '<p>Tulis fungsi <code>tahap_berikut(tahap)</code> yang mengembalikan tahap setelahnya dari urutan <code>["Ask", "Prepare", "Process", "Analyze", "Share", "Act"]</code>; untuk "Act" kembalikan "Ask" (siklus).</p>',
    starter: 'def tahap_berikut(tahap):\n    return tahap\n',
    solution: 'def tahap_berikut(tahap):\n    t = ["Ask", "Prepare", "Process", "Analyze", "Share", "Act"]\n    return t[(t.index(tahap) + 1) % len(t)]\n',
    test: 'assert tahap_berikut("Ask") == "Prepare" and tahap_berikut("Analyze") == "Share" and tahap_berikut("Act") == "Ask"',
  }),

  'k5-m1-b3': A({
    judul: 'Pertanyaan Bisnis, Metrik, dan KPI',
    tujuan: 'Kamu bisa menurunkan metrik dan KPI dari tujuan bisnis dan menghitungnya dengan pandas.',
    isi: `<h3>Metrik dan KPI</h3>
<p><b>Metrik</b> adalah ukuran kuantitatif (jumlah pesanan, rating). <b>KPI</b> (Key Performance Indicator) adalah metrik terpilih yang langsung mengukur kemajuan terhadap tujuan, biasanya dengan target.</p>
<table><thead><tr><th>Tujuan</th><th>KPI</th><th>Rumus</th></tr></thead><tbody>
<tr><td>Menaikkan pendapatan</td><td>omzet, AOV</td><td>Σ total; omzet / jumlah pesanan</td></tr>
<tr><td>Kepuasan pelanggan</td><td>rating rata-rata, % rating ≥ 4</td><td>mean(rating)</td></tr>
<tr><td>Pertumbuhan</td><td>pertumbuhan bulan ke bulan</td><td>(bulan ini - bulan lalu) / bulan lalu</td></tr></tbody></table>
<pre class="run"><code>${DATA_PY.pesanan}
kpi = {
    "omzet": int(pesanan["total"].sum()),
    "pesanan": len(pesanan),
    "aov": round(pesanan["total"].mean()),
    "puas_%": round(100 * (pesanan["rating"] >= 4).mean(), 1),
}
print(kpi)
bulanan = pesanan.resample("MS", on="tanggal")["total"].sum()
print((bulanan.pct_change() * 100).round(1))</code></pre>`,
    ringkasan: ['Metrik adalah ukuran; KPI adalah metrik utama yang terkait tujuan.', 'AOV = omzet / jumlah pesanan.', 'KPI pertumbuhan memakai perubahan persentase antar periode.'],
    tugas: '<p>Tulis fungsi <code>kpi_utama(df)</code> yang mengembalikan dictionary <code>{"omzet", "aov", "puas_persen"}</code>: omzet int, AOV dibulatkan ke bilangan bulat, persen rating ≥ 4 dibulatkan 1 desimal.</p>',
    starter: 'def kpi_utama(df):\n    return {}\n',
    solution: 'def kpi_utama(df):\n    return {"omzet": int(df["total"].sum()), "aov": round(df["total"].mean()), "puas_persen": round(100 * (df["rating"] >= 4).mean(), 1)}\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"total": [100, 200, 300], "rating": [5, 3, 4]})\nassert kpi_utama(df) == {"omzet": 600, "aov": 200, "puas_persen": 66.7}',
  }),

  'k5-m1-b4': A({
    judul: 'Jenis Data dan Skala Pengukuran dalam Analisis',
    tujuan: 'Kamu bisa menentukan jenis dan skala data setiap kolom serta ringkasan yang sesuai.',
    isi: `<h3>Jenis menentukan ringkasan</h3>
<table><thead><tr><th>Skala</th><th>Contoh kolom</th><th>Ringkasan yang tepat</th></tr></thead><tbody>
<tr><td>Nominal</td><td>kota, kategori</td><td>frekuensi, modus, proporsi</td></tr>
<tr><td>Ordinal</td><td>rating 1-5, tingkat pendidikan</td><td>median, distribusi frekuensi</td></tr>
<tr><td>Interval</td><td>suhu °C, tahun</td><td>rata-rata, selisih</td></tr>
<tr><td>Rasio</td><td>jumlah, harga, total</td><td>rata-rata, median, rasio, persentase perubahan</td></tr></tbody></table>
<p>Rating sering dirata-rata, padahal jarak antar rating belum tentu sama. Laporkan juga distribusi atau persentase rating tinggi agar lebih jujur.</p>
<pre class="run"><code>${DATA_PY.pesanan}
print("modus kota:", pesanan["kota"].mode()[0])
print("median rating:", pesanan["rating"].median())
print(pesanan["rating"].value_counts(normalize=True).sort_index().round(3))
print("rata-rata total:", round(pesanan["total"].mean()))</code></pre>`,
    ringkasan: ['Nominal dan ordinal diringkas dengan frekuensi, modus, median.', 'Interval dan rasio bisa dirata-rata.', 'Untuk rating, laporkan distribusi selain rata-rata.'],
    tugas: '<p>Tulis fungsi <code>ringkasan_sesuai(skala)</code> yang mengembalikan <code>"modus"</code> untuk nominal, <code>"median"</code> untuk ordinal, dan <code>"rata-rata"</code> untuk interval atau rasio.</p>',
    starter: 'def ringkasan_sesuai(skala):\n    return "rata-rata"\n',
    solution: 'def ringkasan_sesuai(skala):\n    return {"nominal": "modus", "ordinal": "median"}.get(skala, "rata-rata")\n',
    test: 'assert ringkasan_sesuai("nominal") == "modus" and ringkasan_sesuai("ordinal") == "median" and ringkasan_sesuai("rasio") == "rata-rata"',
  }),

  'k5-m1-b5': A({
    judul: 'Populasi, Sampel, dan Teknik Sampling',
    tujuan: 'Kamu bisa membedakan populasi dan sampel serta mengambil sampel acak dan bertingkat dengan pandas.',
    isi: `<h3>Populasi dan sampel</h3>
<p><b>Populasi</b> adalah seluruh objek yang ingin disimpulkan (semua pelanggan). <b>Sampel</b> adalah bagian yang diamati. Sampel dipakai karena populasi terlalu besar atau mahal untuk diukur seluruhnya.</p>
<ul><li><b>Acak sederhana</b>: setiap anggota peluangnya sama (<code>df.sample(n, random_state=...)</code>).</li>
<li><b>Bertingkat (stratified)</b>: ambil proporsional dari setiap kelompok agar kelompok kecil tetap terwakili.</li>
<li><b>Sistematis</b>: setiap baris ke-k.</li>
<li>Sampel <b>kemudahan</b> (yang mudah dijangkau) rawan bias.</li></ul>
<pre class="run"><code>${DATA_PY.pesanan}
acak = pesanan.sample(80, random_state=1)
bertingkat = pesanan.groupby("kota", group_keys=False).sample(frac=0.2, random_state=1)
print("populasi:", pesanan["kota"].value_counts(normalize=True).round(2).to_dict())
print("acak:", acak["kota"].value_counts(normalize=True).round(2).to_dict())
print("bertingkat:", bertingkat["kota"].value_counts(normalize=True).round(2).to_dict())</code></pre>`,
    ringkasan: ['Populasi adalah keseluruhan, sampel adalah bagian yang diamati.', 'Sampling bertingkat menjaga proporsi kelompok.', 'Sampel kemudahan rawan bias.'],
    tugas: '<p>Tulis fungsi <code>sampel_bertingkat(df, kolom, frac, seed)</code> yang mengembalikan sampel bertingkat memakai <code>groupby(kolom, group_keys=False).sample(frac=frac, random_state=seed)</code>.</p>',
    starter: 'def sampel_bertingkat(df, kolom, frac, seed):\n    return df.head(int(len(df) * frac))\n',
    solution: 'def sampel_bertingkat(df, kolom, frac, seed):\n    return df.groupby(kolom, group_keys=False).sample(frac=frac, random_state=seed)\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"g": ["a"] * 80 + ["b"] * 20, "v": range(100)})\ns = sampel_bertingkat(df, "g", 0.1, 0)\nassert len(s) == 10 and (s["g"] == "b").sum() == 2',
  }),

  'k5-m1-b6': A({
    judul: 'Pola Berpikir Analitis: Perbandingan, Segmentasi, dan Tren',
    tujuan: 'Kamu bisa memakai tiga pola dasar analisis untuk menggali makna dari angka.',
    isi: `<h3>Angka butuh pembanding</h3>
<p>"Omzet Rp45 juta" tidak bermakna tanpa pembanding. Tiga pola dasar:</p>
<ul><li><b>Perbandingan</b>: terhadap target, periode lalu, atau rata-rata.</li>
<li><b>Segmentasi</b>: pecah angka total per kelompok (kota, kategori, pelanggan baru/lama). Rata-rata keseluruhan sering menyembunyikan perbedaan besar antar segmen.</li>
<li><b>Tren</b>: lihat perubahan dari waktu ke waktu, bukan satu titik.</li></ul>
<pre class="run"><code>${DATA_PY.pesanan}
pesanan["bulan"] = pesanan["tanggal"].dt.to_period("M")
print("perbandingan dengan rata-rata kota:")
per_kota = pesanan.groupby("kota")["total"].sum()
print((per_kota / per_kota.mean()).round(2))
print("segmentasi rating per kategori:")
print(pesanan.groupby("kategori")["rating"].mean().round(2))
print("tren:")
print(pesanan.groupby("bulan")["total"].sum())</code></pre>`,
    ringkasan: ['Angka butuh pembanding: target, periode lalu, atau rata-rata.', 'Segmentasi mengungkap perbedaan yang tersembunyi di total.', 'Tren menunjukkan arah perubahan dari waktu ke waktu.'],
    tugas: '<p>Tulis fungsi <code>indeks_terhadap_rata(nilai)</code> yang menerima dictionary <code>{segmen: angka}</code> dan mengembalikan dictionary <code>{segmen: angka / rata_rata}</code> dibulatkan 2 desimal.</p>',
    starter: 'def indeks_terhadap_rata(nilai):\n    return nilai\n',
    solution: 'def indeks_terhadap_rata(nilai):\n    rata = sum(nilai.values()) / len(nilai)\n    return {k: round(v / rata, 2) for k, v in nilai.items()}\n',
    test: 'assert indeks_terhadap_rata({"A": 50, "B": 150}) == {"A": 0.5, "B": 1.5}',
  }),

  'k5-m1-b7': UJI('Dasar-Dasar Analisis Data', [
    ['"Mengapa omzet Juni turun?" termasuk analisis...', ['Deskriptif', 'Diagnostik', 'Prediktif', 'Preskriptif'], 1, 'Pertanyaan "mengapa" mencari penyebab.'],
    ['Tahap proses analisis untuk membersihkan data adalah...', ['Ask', 'Process', 'Share', 'Act'], 1, 'Process merapikan data sebelum dianalisis.'],
    ['AOV dihitung dengan...', ['Omzet dikali pesanan', 'Omzet dibagi jumlah pesanan', 'Jumlah pesanan dibagi pelanggan', 'Rating rata-rata'], 1, 'AOV adalah rata-rata nilai per pesanan.'],
    ['Ringkasan yang paling tepat untuk kolom kota adalah...', ['Rata-rata', 'Modus dan proporsi', 'Simpangan baku', 'Korelasi'], 1, 'Kota adalah data nominal.'],
    ['Sampling yang menjaga proporsi setiap kelompok adalah...', ['Acak sederhana', 'Bertingkat (stratified)', 'Kemudahan', 'Sistematis'], 1, 'Setiap kelompok diambil sesuai proporsinya.'],
    ['Survei yang hanya disebar ke pengikut media sosial perusahaan berisiko...', ['Bias sampel', 'Overfitting', 'Data terlalu bersih', 'Tidak ada risiko'], 0, 'Pengikut tidak mewakili seluruh pelanggan.'],
    ['Angka omzet perlu dibandingkan dengan...', ['Tidak perlu', 'Target, periode lalu, atau rata-rata segmen', 'Warna grafik', 'Jumlah kolom'], 1, 'Pembanding memberi makna pada angka.'],
    ['KPI berbeda dari metrik biasa karena...', ['Selalu berupa persen', 'Langsung mengukur kemajuan terhadap tujuan utama', 'Tidak bisa dihitung', 'Hanya untuk keuangan'], 1, 'KPI adalah metrik terpilih yang terkait tujuan.'],
  ]),
});
