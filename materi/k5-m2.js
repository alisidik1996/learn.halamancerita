// Kelas 5 Analisis Data, Modul 2: Penerapan Dasar-Dasar Descriptive Statistics.
// Urutan: pemusatan -> sebaran -> persentil & boxplot -> bentuk distribusi -> korelasi -> ringkasan per kelompok -> ujian.
Object.assign(window.MATERI, {
  'k5-m2-b1': A({
    judul: 'Ukuran Pemusatan: Mean, Median, dan Modus',
    tujuan: 'Kamu bisa menghitung mean, median, modus, dan trimmed mean serta memilih yang paling mewakili data.',
    isi: `<h3>Tiga ukuran</h3>
<ul><li><b>Mean</b>: jumlah dibagi n; peka nilai ekstrem.</li><li><b>Median</b>: nilai tengah; tahan nilai ekstrem.</li><li><b>Modus</b>: nilai tersering; untuk kategori.</li>
<li><b>Trimmed mean</b>: rata-rata setelah membuang persentase terkecil dan terbesar (<code>scipy.stats.trim_mean</code>).</li></ul>
<p>Bila mean jauh lebih besar dari median, data miring ke kanan (beberapa nilai sangat besar). Pada total pesanan, median lebih mewakili "pesanan biasa".</p>
<pre class="run"><code>${DATA_PY.pesanan}
from scipy import stats
t = pesanan["total"]
print("mean", round(t.mean()), "median", t.median(), "modus", t.mode()[0])
print("trimmed mean 10%:", round(stats.trim_mean(t, 0.1)))</code></pre>`,
    ringkasan: ['Mean peka nilai ekstrem, median tahan nilai ekstrem.', 'Modus untuk data kategori atau nilai tersering.', 'Mean jauh di atas median menandakan data miring ke kanan.'],
    tugas: '<p>Tulis fungsi <code>pemusatan(data)</code> yang mengembalikan dictionary <code>{"mean", "median", "modus"}</code> dengan mean dibulatkan 2 desimal, memakai modul statistics.</p>',
    starter: 'def pemusatan(data):\n    return {}\n',
    solution: 'import statistics\n\ndef pemusatan(data):\n    return {"mean": round(statistics.mean(data), 2), "median": statistics.median(data), "modus": statistics.mode(data)}\n',
    test: 'assert pemusatan([1, 2, 2, 3, 10]) == {"mean": 3.6, "median": 2, "modus": 2}',
  }),

  'k5-m2-b2': A({
    judul: 'Ukuran Sebaran: Range, Varians, Simpangan Baku, dan IQR',
    tujuan: 'Kamu bisa mengukur seberapa beragam data dan menafsirkan koefisien variasi.',
    isi: `<h3>Ukuran sebaran</h3>
<table><thead><tr><th>Ukuran</th><th>Rumus</th><th>Catatan</th></tr></thead><tbody>
<tr><td>Range</td><td>max - min</td><td>sangat peka outlier</td></tr>
<tr><td>Varians</td><td>rata-rata kuadrat selisih dari mean</td><td>satuan kuadrat</td></tr>
<tr><td>Simpangan baku</td><td>√varians</td><td>satuan sama dengan data</td></tr>
<tr><td>IQR</td><td>Q3 - Q1</td><td>tahan outlier</td></tr>
<tr><td>Koefisien variasi</td><td>std / mean</td><td>membandingkan sebaran antar skala berbeda</td></tr></tbody></table>
<p>pandas memakai pembagi n-1 (sampel) untuk <code>var</code> dan <code>std</code>; NumPy memakai n kecuali <code>ddof=1</code>.</p>
<pre class="run"><code>${DATA_PY.pesanan}
t = pesanan["total"]
q1, q3 = t.quantile([0.25, 0.75])
print("range", t.max() - t.min(), "std", round(t.std()), "IQR", q3 - q1)
cv = pesanan.groupby("kota")["total"].agg(lambda s: s.std() / s.mean()).round(2)
print("koefisien variasi per kota:\\n", cv)</code></pre>`,
    ringkasan: ['Range, varians, std, dan IQR mengukur keragaman.', 'IQR tahan outlier; std satuannya sama dengan data.', 'Koefisien variasi membandingkan sebaran antar skala.'],
    tugas: '<p>Tulis fungsi <code>sebaran(data)</code> yang mengembalikan tuple <code>(range, std_sampel, cv)</code> dengan std dan cv dibulatkan 2 desimal, memakai modul statistics.</p>',
    starter: 'def sebaran(data):\n    return (0, 0.0, 0.0)\n',
    solution: 'import statistics\n\ndef sebaran(data):\n    s = statistics.stdev(data)\n    return (max(data) - min(data), round(s, 2), round(s / statistics.mean(data), 2))\n',
    test: 'assert sebaran([2, 4, 4, 4, 5, 5, 7, 9]) == (7, 2.14, 0.43)',
  }),

  'k5-m2-b3': A({
    judul: 'Persentil, Kuartil, dan Boxplot',
    tujuan: 'Kamu bisa menghitung persentil dan kuartil, membaca boxplot, dan mendeteksi outlier.',
    isi: `<h3>Persentil</h3>
<p>Persentil ke-p adalah nilai yang membatasi p% data terbawah. Kuartil: Q1 (25%), Q2 = median (50%), Q3 (75%). Persentil berguna untuk ambang bisnis, misalnya "10% pelanggan dengan belanja tertinggi" (persentil 90).</p>
<h3>Boxplot</h3>
<p>Kotak dari Q1 sampai Q3 dengan garis median; kumis sampai nilai terjauh dalam 1.5 × IQR; titik di luar kumis adalah outlier. Boxplot berdampingan cepat membandingkan sebaran antar kelompok.</p>
<pre class="run"><code>${DATA_PY.pesanan}
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
t = pesanan["total"]
print(t.quantile([0.1, 0.25, 0.5, 0.75, 0.9]))
q1, q3 = t.quantile([0.25, 0.75]); iqr = q3 - q1
print("outlier:", ((t < q1 - 1.5 * iqr) | (t > q3 + 1.5 * iqr)).sum())
fig, ax = plt.subplots()
pesanan.boxplot(column="total", by="kategori", ax=ax)
print(len(ax.get_xticklabels()), "kotak")
plt.close("all")</code></pre>`,
    ringkasan: ['Persentil ke-p membatasi p% data terbawah; kuartil membagi data menjadi empat.', 'Boxplot menampilkan median, IQR, kumis, dan outlier.', 'Outlier IQR berada di luar Q1 - 1.5 IQR atau Q3 + 1.5 IQR.'],
    tugas: '<p>Tulis fungsi <code>pelanggan_teratas(df, kolom, persen)</code> yang mengembalikan banyaknya baris dengan nilai kolom di atas persentil <code>100 - persen</code>.</p>',
    starter: 'def pelanggan_teratas(df, kolom, persen):\n    return 0\n',
    solution: 'def pelanggan_teratas(df, kolom, persen):\n    batas = df[kolom].quantile(1 - persen / 100)\n    return int((df[kolom] > batas).sum())\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"belanja": list(range(1, 101))})\nassert pelanggan_teratas(df, "belanja", 10) == 10',
  }),

  'k5-m2-b4': A({
    judul: 'Bentuk Distribusi: Histogram, Skewness, dan Kurtosis',
    tujuan: 'Kamu bisa menggambarkan bentuk distribusi dengan histogram dan menafsirkan skewness serta kurtosis.',
    isi: `<h3>Bentuk distribusi</h3>
<ul><li><b>Simetris</b>: mean ≈ median, skewness ≈ 0 (tinggi badan).</li>
<li><b>Miring kanan</b>: ekor panjang ke kanan, mean &gt; median, skewness &gt; 0 (pendapatan, total belanja).</li>
<li><b>Miring kiri</b>: skewness &lt; 0 (nilai ujian yang mudah).</li>
<li><b>Kurtosis</b>: tebal tipisnya ekor; kurtosis tinggi berarti nilai ekstrem lebih sering.</li>
<li><b>Bimodal</b>: dua puncak, tanda ada dua kelompok berbeda dalam data.</li></ul>
<pre class="run"><code>${DATA_PY.pesanan}
import numpy as np
t = pesanan["total"]
print("skew", round(t.skew(), 2), "kurtosis", round(t.kurt(), 2))
hitung, tepi = np.histogram(t, bins=6)
for h, a, b in zip(hitung, tepi[:-1], tepi[1:]):
    print(f"{a:>9,.0f} - {b:>9,.0f} | {'#' * (h // 5)} {h}")</code></pre>`,
    ringkasan: ['Histogram menggambarkan bentuk distribusi.', 'Skewness positif berarti miring kanan; mean lebih besar dari median.', 'Kurtosis tinggi berarti ekor tebal; dua puncak menandakan dua kelompok.'],
    tugas: '<p>Tulis fungsi <code>arah_miring(data)</code> yang mengembalikan <code>"kanan"</code> bila skewness pandas &gt; 0.5, <code>"kiri"</code> bila &lt; -0.5, selain itu <code>"simetris"</code>.</p>',
    starter: 'def arah_miring(data):\n    return "simetris"\n',
    solution: 'import pandas as pd\n\ndef arah_miring(data):\n    s = pd.Series(data).skew()\n    if s > 0.5:\n        return "kanan"\n    if s < -0.5:\n        return "kiri"\n    return "simetris"\n',
    test: 'assert arah_miring([1, 1, 2, 2, 3, 20]) == "kanan" and arah_miring([1, 18, 19, 19, 20, 20]) == "kiri" and arah_miring([1, 2, 3, 4, 5]) == "simetris"',
  }),

  'k5-m2-b5': A({
    judul: 'Korelasi dan Kovarians',
    tujuan: 'Kamu bisa mengukur hubungan dua variabel numerik dengan kovarians, korelasi Pearson, dan Spearman.',
    isi: `<h3>Mengukur hubungan</h3>
<ul><li><b>Kovarians</b>: arah hubungan (positif/negatif), besarnya bergantung satuan.</li>
<li><b>Korelasi Pearson</b> r: kekuatan hubungan <b>linear</b>, -1 sampai 1.</li>
<li><b>Spearman</b>: berbasis peringkat, untuk hubungan monoton atau data ordinal/berpencilan.</li></ul>
<p>Pedoman kasar |r|: &lt; 0.3 lemah, 0.3-0.7 sedang, &gt; 0.7 kuat. Ingat: korelasi bukan sebab-akibat, dan r ≈ 0 tidak berarti tidak ada hubungan (bisa melengkung).</p>
<pre class="run"><code>import numpy as np
import pandas as pd
rng = np.random.default_rng(0)
iklan = rng.uniform(1, 10, 50)
df = pd.DataFrame({"iklan_juta": iklan, "omzet_juta": 20 + 5 * iklan + rng.normal(0, 5, 50), "suhu": rng.uniform(25, 33, 50)})
print(df.cov().round(1))
print(df.corr(method="pearson").round(2))
print(df.corr(method="spearman").round(2).loc["iklan_juta"])</code></pre>`,
    ringkasan: ['Kovarians menunjukkan arah, korelasi menunjukkan arah dan kekuatan.', 'Pearson untuk hubungan linear, Spearman untuk monoton atau berpencilan.', 'Korelasi bukan sebab-akibat.'],
    tugas: '<p>Tulis fungsi <code>kekuatan_korelasi(r)</code> yang mengembalikan <code>"lemah"</code> bila |r| &lt; 0.3, <code>"sedang"</code> bila &lt; 0.7, selain itu <code>"kuat"</code>.</p>',
    starter: 'def kekuatan_korelasi(r):\n    return "kuat"\n',
    solution: 'def kekuatan_korelasi(r):\n    a = abs(r)\n    if a < 0.3:\n        return "lemah"\n    if a < 0.7:\n        return "sedang"\n    return "kuat"\n',
    test: 'assert kekuatan_korelasi(0.1) == "lemah" and kekuatan_korelasi(-0.5) == "sedang" and kekuatan_korelasi(-0.9) == "kuat"',
  }),

  'k5-m2-b6': A({
    judul: 'Statistik Deskriptif per Kelompok dengan groupby dan describe',
    tujuan: 'Kamu bisa membuat tabel ringkasan statistik per kelompok dengan groupby, agg, dan describe.',
    isi: `<h3>Ringkasan per kelompok</h3>
<ul><li><code>df.describe()</code>: count, mean, std, min, kuartil, max untuk kolom numerik; <code>include="object"</code> untuk kategori.</li>
<li><code>df.groupby("kota")["total"].describe()</code>: statistik per kelompok.</li>
<li><code>agg</code> dengan nama kolom hasil: <code>agg(omzet=("total", "sum"), median=("total", "median"))</code>.</li></ul>
<pre class="run"><code>${DATA_PY.pesanan}
print(pesanan[["jumlah", "total", "rating"]].describe().round(1))
ringkas = pesanan.groupby("kategori").agg(
    pesanan=("id_pesanan", "count"), omzet=("total", "sum"),
    median_total=("total", "median"), rating=("rating", "mean"),
).sort_values("omzet", ascending=False)
print(ringkas.round(2))</code></pre>`,
    ringkasan: ['describe memberi ringkasan statistik cepat.', 'groupby + describe atau agg meringkas per kelompok.', 'Named aggregation memberi nama kolom hasil yang jelas.'],
    tugas: '<p>Tulis fungsi <code>ringkas_kategori(df)</code> yang mengembalikan DataFrame indeks kategori dengan kolom <code>pesanan</code> (count), <code>omzet</code> (sum total), dan <code>rating</code> (mean, dibulatkan 2 desimal).</p>',
    starter: 'def ringkas_kategori(df):\n    return df\n',
    solution: 'def ringkas_kategori(df):\n    h = df.groupby("kategori").agg(pesanan=("total", "count"), omzet=("total", "sum"), rating=("rating", "mean"))\n    h["rating"] = h["rating"].round(2)\n    return h\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kategori": ["A", "A", "B"], "total": [10, 20, 5], "rating": [4, 5, 3]})\nh = ringkas_kategori(df)\nassert h.loc["A", "pesanan"] == 2 and h.loc["A", "omzet"] == 30 and h.loc["A", "rating"] == 4.5 and h.loc["B", "rating"] == 3.0',
  }),

  'k5-m2-b7': UJI('Statistik Deskriptif', [
    ['Data total belanja yang mean-nya jauh di atas median berarti...', ['Simetris', 'Miring ke kanan', 'Miring ke kiri', 'Tidak ada sebaran'], 1, 'Beberapa nilai sangat besar menarik mean ke atas.'],
    ['Ukuran sebaran yang tahan outlier adalah...', ['Range', 'IQR', 'Varians', 'Mean'], 1, 'IQR hanya memakai kuartil 1 dan 3.'],
    ['Untuk membandingkan sebaran gaji (juta) dan tinggi badan (cm), dipakai...', ['Range', 'Koefisien variasi', 'Modus', 'Kovarians'], 1, 'CV tidak bergantung satuan.'],
    ['Persentil 90 adalah nilai yang...', ['Dilampaui 90% data', 'Membatasi 90% data terbawah', 'Sama dengan median', 'Selalu outlier'], 1, '90% data berada di bawahnya.'],
    ['Skewness negatif berarti...', ['Ekor panjang ke kiri', 'Ekor panjang ke kanan', 'Simetris', 'Bimodal'], 0, 'Beberapa nilai sangat kecil menarik mean ke bawah.'],
    ['Korelasi Pearson mengukur hubungan...', ['Apa pun bentuknya', 'Linear', 'Sebab-akibat', 'Kategori'], 1, 'Hubungan melengkung bisa memberi r mendekati nol.'],
    ['r = -0.85 berarti...', ['Hubungan positif kuat', 'Hubungan negatif kuat', 'Tidak ada hubungan', 'Hubungan lemah'], 1, 'Tanda negatif menunjukkan arah, besarnya menunjukkan kekuatan.'],
    ['Fungsi pandas untuk ringkasan count, mean, std, min, kuartil, max adalah...', ['info()', 'describe()', 'head()', 'value_counts()'], 1, 'describe memberi statistik deskriptif lengkap.'],
  ]),
});
