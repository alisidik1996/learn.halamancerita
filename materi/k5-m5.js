// Kelas 5 Analisis Data, Modul 5: Exploratory Data Analysis.
// Urutan: tujuan & langkah EDA -> univariat -> bivariat -> multivariat -> analisis waktu -> dari temuan ke insight -> ujian.
Object.assign(window.MATERI, {
  'k5-m5-b1': A({
    judul: 'Tujuan dan Langkah Exploratory Data Analysis',
    tujuan: 'Kamu memahami tujuan EDA dan bisa menjalankan langkah-langkahnya secara terstruktur berdasarkan pertanyaan.',
    isi: `<h3>Tujuan EDA</h3>
<p>EDA adalah proses menjelajahi data untuk memahami isinya, menemukan pola, anomali, dan hubungan, serta menguji dugaan awal sebelum menarik kesimpulan atau membangun model.</p>
<h3>Langkah terstruktur</h3>
<ol><li>Tuliskan pertanyaan yang ingin dijawab.</li><li>Kenali data: ukuran, tipe, kosong, rentang.</li><li>Univariat: sebaran setiap variabel.</li><li>Bivariat: hubungan dua variabel, terutama dengan metrik utama.</li><li>Multivariat: hubungan beberapa variabel sekaligus, segmentasi.</li><li>Catat temuan dan pertanyaan baru.</li></ol>
<pre class="run"><code>${DATA_PY.pesanan}
pertanyaan = ["Kota mana omzetnya terbesar?", "Apakah kategori memengaruhi rating?", "Bagaimana tren omzet bulanan?"]
print("1)", pesanan.groupby("kota")["total"].sum().idxmax())
print("2)", pesanan.groupby("kategori")["rating"].mean().round(2).to_dict())
print("3)", pesanan.resample("MS", on="tanggal")["total"].sum().tolist())</code></pre>`,
    ringkasan: ['EDA memahami data, menemukan pola dan anomali sebelum menyimpulkan.', 'Mulai dari pertanyaan, lalu univariat, bivariat, multivariat.', 'Catat temuan dan pertanyaan baru.'],
    tugas: '<p>Tulis fungsi <code>profil_cepat(df)</code> yang mengembalikan dictionary <code>{"baris", "kolom_numerik", "kolom_kategori", "kosong"}</code>: jumlah baris, list kolom numerik, list kolom bertipe object/string atau kategori, dan total sel kosong.</p>',
    starter: 'def profil_cepat(df):\n    return {}\n',
    solution: 'def profil_cepat(df):\n    return {\n        "baris": len(df),\n        "kolom_numerik": list(df.select_dtypes("number").columns),\n        "kolom_kategori": list(df.select_dtypes(exclude=["number", "datetime"]).columns),\n        "kosong": int(df.isna().sum().sum()),\n    }\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, None], "b": ["x", "y"]})\nh = profil_cepat(df)\nassert h == {"baris": 2, "kolom_numerik": ["a"], "kolom_kategori": ["b"], "kosong": 1}',
  }),

  'k5-m5-b2': A({
    judul: 'Analisis Univariat: Mengenal Satu Variabel',
    tujuan: 'Kamu bisa menganalisis satu variabel numerik dan kategori dengan statistik, frekuensi, dan grafik yang tepat.',
    isi: `<h3>Numerik</h3>
<p>Lihat pusat (mean, median), sebaran (std, IQR), bentuk (skewness), dan outlier. Grafik: histogram dan boxplot.</p>
<h3>Kategori</h3>
<p>Lihat frekuensi dan proporsi tiap kategori, jumlah kategori unik, dan kategori langka. Grafik: batang yang diurutkan.</p>
<pre class="run"><code>${DATA_PY.pesanan}
t = pesanan["total"]
print(t.describe().round(0))
print("skew:", round(t.skew(), 2))
print(pesanan["kategori"].value_counts())
print(pesanan["kategori"].value_counts(normalize=True).round(3))
print(pesanan["rating"].value_counts().sort_index())</code></pre>`,
    ringkasan: ['Numerik: pusat, sebaran, bentuk, outlier; grafik histogram dan boxplot.', 'Kategori: frekuensi dan proporsi; grafik batang.', 'Univariat menjadi dasar sebelum melihat hubungan.'],
    tugas: '<p>Tulis fungsi <code>proporsi(seri)</code> yang mengembalikan dictionary proporsi setiap kategori dibulatkan 3 desimal.</p>',
    starter: 'def proporsi(seri):\n    return {}\n',
    solution: 'def proporsi(seri):\n    return {k: round(float(v), 3) for k, v in seri.value_counts(normalize=True).items()}\n',
    test: 'import pandas as pd\nassert proporsi(pd.Series(["a", "a", "b"])) == {"a": 0.667, "b": 0.333}',
  }),

  'k5-m5-b3': A({
    judul: 'Analisis Bivariat: Hubungan Dua Variabel',
    tujuan: 'Kamu bisa menganalisis hubungan numerik-numerik, kategori-numerik, dan kategori-kategori.',
    isi: `<h3>Tiga kombinasi</h3>
<table><thead><tr><th>Kombinasi</th><th>Ringkasan</th><th>Grafik</th></tr></thead><tbody>
<tr><td>Numerik - numerik</td><td>korelasi</td><td>scatter</td></tr>
<tr><td>Kategori - numerik</td><td>groupby mean/median</td><td>batang, boxplot per kategori</td></tr>
<tr><td>Kategori - kategori</td><td>crosstab, proporsi baris</td><td>batang bertumpuk, heatmap</td></tr></tbody></table>
<pre class="run"><code>${DATA_PY.pesanan}
print("korelasi jumlah-total:", round(pesanan["jumlah"].corr(pesanan["total"]), 3))
print(pesanan.groupby("kategori")["total"].agg(["mean", "median"]).round(0))
tabel = pd.crosstab(pesanan["kategori"], pesanan["rating"] >= 4, normalize="index").round(2)
tabel.columns = ["kurang puas", "puas"]
print(tabel)</code></pre>`,
    ringkasan: ['Numerik-numerik: korelasi dan scatter.', 'Kategori-numerik: groupby dan boxplot per kategori.', 'Kategori-kategori: crosstab dengan proporsi.'],
    tugas: '<p>Tulis fungsi <code>persen_puas_per(df, kolom)</code> yang mengembalikan dictionary persentase pesanan dengan rating ≥ 4 per nilai <code>kolom</code>, dibulatkan 1 desimal.</p>',
    starter: 'def persen_puas_per(df, kolom):\n    return {}\n',
    solution: 'def persen_puas_per(df, kolom):\n    return {k: round(100 * float(v), 1) for k, v in (df["rating"] >= 4).groupby(df[kolom]).mean().items()}\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "A", "B"], "rating": [5, 2, 4]})\nassert persen_puas_per(df, "kota") == {"A": 50.0, "B": 100.0}',
  }),

  'k5-m5-b4': A({
    judul: 'Analisis Multivariat dan Segmentasi dengan Pivot Table',
    tujuan: 'Kamu bisa menganalisis tiga variabel atau lebih dengan pivot table dan menemukan segmen yang menonjol.',
    isi: `<h3>Melihat beberapa dimensi sekaligus</h3>
<p>Pertanyaan bisnis sering melibatkan lebih dari dua variabel: "omzet per kota per kategori", "rating per kategori per bulan". Pivot table dengan beberapa indeks atau nilai, ditambah <code>margins=True</code> untuk total, membantu melihat pola. Cari sel yang menonjol jauh dari rata-rata.</p>
<pre class="run"><code>${DATA_PY.pesanan}
p = pesanan.pivot_table(index="kota", columns="kategori", values="total", aggfunc="sum", margins=True, margins_name="Total")
print((p / 1e6).round(1))
porsi = pesanan.pivot_table(index="kota", columns="kategori", values="total", aggfunc="sum")
porsi = porsi.div(porsi.sum(axis=1), axis=0).round(2)
print(porsi)
print("segmen terbesar:", porsi.stack().idxmax())</code></pre>`,
    ringkasan: ['Pivot table dengan beberapa dimensi menunjukkan pola gabungan.', 'margins=True menambah total baris dan kolom.', 'Normalisasi per baris memperlihatkan komposisi tiap segmen.'],
    tugas: '<p>Tulis fungsi <code>segmen_terbesar(df, baris, kolom, nilai)</code> yang mengembalikan tuple <code>(nilai_baris, nilai_kolom)</code> untuk sel pivot table (sum) terbesar.</p>',
    starter: 'def segmen_terbesar(df, baris, kolom, nilai):\n    return (None, None)\n',
    solution: 'def segmen_terbesar(df, baris, kolom, nilai):\n    p = df.pivot_table(index=baris, columns=kolom, values=nilai, aggfunc="sum")\n    return tuple(p.stack().idxmax())\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "A", "B"], "kat": ["x", "y", "x"], "total": [5, 9, 7]})\nassert segmen_terbesar(df, "kota", "kat", "total") == ("A", "y")',
  }),

  'k5-m5-b5': A({
    judul: 'Analisis Deret Waktu: Tren, Musiman, dan Pertumbuhan',
    tujuan: 'Kamu bisa meringkas data per periode dengan resample, menghitung pertumbuhan, dan rata-rata bergerak.',
    isi: `<h3>Alat utama</h3>
<ul><li><code>df.resample("MS", on="tanggal")["total"].sum()</code>: agregasi per bulan (W pekan, D hari).</li>
<li><code>pct_change()</code>: pertumbuhan dibanding periode sebelumnya.</li>
<li><code>rolling(7).mean()</code>: rata-rata bergerak untuk menghaluskan fluktuasi harian.</li>
<li><code>dt.day_name()</code> atau <code>dt.dayofweek</code>: pola mingguan.</li></ul>
<p>Hati-hati dengan periode tidak lengkap (bulan berjalan) dan jumlah hari berbeda antar bulan; bandingkan rata-rata per hari bila perlu.</p>
<pre class="run"><code>${DATA_PY.pesanan}
bulanan = pesanan.resample("MS", on="tanggal")["total"].sum()
print(pd.DataFrame({"omzet_juta": (bulanan / 1e6).round(1), "tumbuh_%": (bulanan.pct_change() * 100).round(1)}))
harian = pesanan.resample("D", on="tanggal")["total"].sum()
print("rata bergerak 7 hari (5 terakhir):", (harian.rolling(7).mean().tail(5) / 1e3).round(0).tolist())
print(pesanan.groupby(pesanan["tanggal"].dt.dayofweek)["total"].mean().round(0))</code></pre>`,
    ringkasan: ['resample meringkas data per periode.', 'pct_change mengukur pertumbuhan, rolling menghaluskan fluktuasi.', 'Waspadai periode tidak lengkap dan jumlah hari berbeda.'],
    tugas: '<p>Tulis fungsi <code>pertumbuhan_bulanan(df)</code> yang mengembalikan list pertumbuhan omzet bulanan dalam persen (dibulatkan 1 desimal), tanpa nilai bulan pertama.</p>',
    starter: 'def pertumbuhan_bulanan(df):\n    return []\n',
    solution: 'def pertumbuhan_bulanan(df):\n    b = df.resample("MS", on="tanggal")["total"].sum()\n    return [round(float(x), 1) for x in (b.pct_change() * 100).dropna()]\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"tanggal": pd.to_datetime(["2024-01-05", "2024-02-03", "2024-03-09"]), "total": [100, 150, 120]})\nassert pertumbuhan_bulanan(df) == [50.0, -20.0]',
  }),

  'k5-m5-b6': A({
    judul: 'Dari Temuan Menjadi Insight dan Rekomendasi',
    tujuan: 'Kamu bisa mengubah temuan EDA menjadi insight yang bermakna dan rekomendasi yang bisa ditindaklanjuti.',
    isi: `<h3>Temuan, insight, rekomendasi</h3>
<ul><li><b>Temuan</b>: fakta dari data. "Rating Elektronik di Medan rata-rata 3.4."</li>
<li><b>Insight</b>: temuan yang dibandingkan dan dijelaskan maknanya. "Rating Elektronik di Medan 0.8 poin di bawah rata-rata kota lain, dan 60% ulasan rendah menyebut pengiriman lambat."</li>
<li><b>Rekomendasi</b>: tindakan spesifik, terukur, dengan pemilik. "Uji mitra kurir lain untuk Medan selama 1 bulan; target rating di atas 4.0."</li></ul>
<p>Cek setiap insight: apakah ukuran sampel cukup? Apakah ada penjelasan lain? Apakah bisa ditindaklanjuti?</p>
<pre class="run"><code>${DATA_PY.pesanan}
r = pesanan.groupby(["kota", "kategori"])["rating"].agg(["mean", "count"])
rata = pesanan["rating"].mean()
r["selisih"] = (r["mean"] - rata).round(2)
cukup = r[r["count"] >= 15].sort_values("selisih")
print("rata-rata keseluruhan:", round(rata, 2))
print(cukup.head(3))</code></pre>`,
    ringkasan: ['Temuan adalah fakta; insight menjelaskan maknanya dengan pembanding.', 'Rekomendasi spesifik, terukur, dan punya pemilik.', 'Periksa ukuran sampel dan penjelasan alternatif.'],
    tugas: '<p>Tulis fungsi <code>segmen_terburuk(df, kolom, metrik, min_n)</code> yang mengembalikan nilai <code>kolom</code> dengan rata-rata metrik terendah di antara kelompok yang jumlah barisnya minimal <code>min_n</code>.</p>',
    starter: 'def segmen_terburuk(df, kolom, metrik, min_n):\n    return df.groupby(kolom)[metrik].mean().idxmin()\n',
    solution: 'def segmen_terburuk(df, kolom, metrik, min_n):\n    g = df.groupby(kolom)[metrik].agg(["mean", "count"])\n    return g[g["count"] >= min_n]["mean"].idxmin()\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["A"] + ["B"] * 5 + ["C"] * 5, "rating": [1] + [3] * 5 + [4] * 5})\nassert segmen_terburuk(df, "kota", "rating", 3) == "B"',
  }),

  'k5-m5-b7': UJI('Exploratory Data Analysis', [
    ['Langkah pertama EDA yang baik adalah...', ['Membuat dashboard', 'Menuliskan pertanyaan yang ingin dijawab', 'Melatih model', 'Menghapus kolom'], 1, 'Pertanyaan mengarahkan eksplorasi.'],
    ['Grafik yang tepat untuk sebaran satu variabel numerik adalah...', ['Pie', 'Histogram atau boxplot', 'Scatter', 'Peta'], 1, 'Keduanya menunjukkan bentuk dan sebaran.'],
    ['Untuk hubungan kategori dan kategori dipakai...', ['Korelasi Pearson', 'crosstab', 'Histogram', 'rolling'], 1, 'crosstab menghitung frekuensi kombinasi kategori.'],
    ['margins=True pada pivot_table berguna untuk...', ['Menghapus kosong', 'Menambah total baris dan kolom', 'Mengurutkan', 'Mengubah tipe'], 1, 'Total membantu membaca kontribusi tiap sel.'],
    ['Fungsi untuk merangkum data harian menjadi bulanan adalah...', ['resample', 'melt', 'merge', 'sample'], 0, 'resample mengelompokkan berdasarkan periode waktu.'],
    ['rolling(7).mean() pada omzet harian dipakai untuk...', ['Menjumlahkan seminggu', 'Menghaluskan fluktuasi harian', 'Menghapus outlier', 'Membuat prediksi pasti'], 1, 'Rata-rata bergerak memperlihatkan tren.'],
    ['Pernyataan yang merupakan insight, bukan sekadar temuan, adalah...', ['Rating Medan 3.4', 'Rating Medan 0.8 poin di bawah kota lain dan banyak ulasan menyebut pengiriman lambat', 'Ada 400 pesanan', 'Kolom total bertipe int'], 1, 'Insight membandingkan dan menjelaskan makna.'],
    ['Sebelum menyampaikan segmen terburuk, sebaiknya diperiksa...', ['Warna grafik', 'Ukuran sampel segmen tersebut', 'Nama kolom', 'Versi pandas'], 1, 'Segmen kecil bisa tampak ekstrem karena kebetulan.'],
  ]),
});
