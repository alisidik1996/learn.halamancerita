window.CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM.push({
  title: 'Statistik',
  lessons: [
  // ------------------------------------------------------------------
  {
    id: 'st-1', title: 'Statistik deskriptif',
    html: `
<p><b>Statistik deskriptif</b> meringkas sekumpulan data menjadi beberapa angka yang mudah dipahami. Ada dua pertanyaan utama: <b>di mana pusat data?</b> (ukuran pemusatan) dan <b>seberapa menyebar?</b> (ukuran penyebaran).</p>

<h3>Ukuran pemusatan</h3>
<ul>
<li><b>Mean</b> (rata-rata): jumlah semua nilai dibagi banyaknya nilai. Memakai semua informasi, tetapi mudah ditarik oleh nilai ekstrem.</li>
<li><b>Median</b>: nilai tengah setelah data diurutkan. Tidak terpengaruh nilai ekstrem.</li>
<li><b>Modus</b>: nilai yang paling sering muncul. Berguna untuk data kategori.</li>
</ul>
<pre class="run"><code>import numpy as np

gaji = np.array([4, 5, 5, 6, 6, 7, 7, 8, 9, 40])   # juta rupiah per bulan
print("mean  :", gaji.mean())
print("median:", np.median(gaji))</code></pre>
<p>Satu orang bergaji 40 juta menarik rata-rata ke 9.7, padahal sebagian besar orang bergaji 5 sampai 8 juta. Median (6.5) menggambarkan "orang tipikal" jauh lebih baik. Aturan praktis: <b>pada data yang miring atau punya outlier, laporkan median</b>.</p>

<h3>Ukuran penyebaran</h3>
<ul>
<li><b>Rentang</b> (range): max dikurangi min. Sangat sensitif terhadap outlier.</li>
<li><b>Varians</b> dan <b>standar deviasi</b>: rata-rata jarak kuadrat (dan akarnya) dari mean.</li>
<li><b>IQR</b> (interquartile range): Q3 dikurangi Q1. Lebar bagian tengah 50% data. Tahan terhadap outlier.</li>
</ul>

<h3>Kuartil dan persentil</h3>
<p>Persentil ke-<i>p</i> adalah nilai yang melampaui <i>p</i>% data. Kuartil adalah persentil khusus:</p>
<ul>
<li><b>Q1</b> = persentil 25: seperempat data berada di bawahnya.</li>
<li><b>Q2</b> = persentil 50 = median.</li>
<li><b>Q3</b> = persentil 75: tiga perempat data berada di bawahnya.</li>
</ul>
<pre class="run"><code>import numpy as np

gaji = np.array([4, 5, 5, 6, 6, 7, 7, 8, 9, 40])
q1, q2, q3 = np.percentile(gaji, [25, 50, 75])
iqr = q3 - q1
print("Q1 =", q1, " Q2 =", q2, " Q3 =", q3)
print("IQR =", iqr)
print("Rentang =", gaji.max() - gaji.min())
print("Std     =", gaji.std().round(2))</code></pre>

<h3>Mendeteksi outlier dengan aturan IQR</h3>
<p><b>Outlier</b> adalah nilai yang sangat jauh dari kebanyakan data. Aturan umum (yang juga dipakai boxplot): nilai di bawah <code>Q1 - 1.5 x IQR</code> atau di atas <code>Q3 + 1.5 x IQR</code> dianggap outlier.</p>
<pre class="run"><code>import numpy as np

gaji = np.array([4, 5, 5, 6, 6, 7, 7, 8, 9, 40])
q1, q3 = np.percentile(gaji, [25, 75])
iqr = q3 - q1
batas_bawah = q1 - 1.5 * iqr
batas_atas  = q3 + 1.5 * iqr
print("batas:", batas_bawah, "sampai", batas_atas)
print("outlier:", gaji[(gaji &lt; batas_bawah) | (gaji &gt; batas_atas)])</code></pre>
<p>Menemukan outlier bukan berarti harus membuangnya. Tanyakan dulu: apakah ini kesalahan input (gaji 400 juta padahal maksudnya 4 juta)? Atau nilai asli yang memang langka dan penting (CEO)? Keputusannya bergantung pada tujuan analisis.</p>

<h3>Ringkasan sekaligus dengan pandas</h3>
<pre class="run"><code>import pandas as pd

gaji = pd.Series([4, 5, 5, 6, 6, 7, 7, 8, 9, 40], name="gaji")
print(gaji.describe())
print("modus:", gaji.mode().tolist())
print("skewness:", round(gaji.skew(), 2))   # &gt; 0: miring ke kanan</code></pre>
<p><b>Skewness</b> mengukur kemiringan. Nilai positif besar berarti ekor panjang ke kanan (mean &gt; median), negatif berarti ke kiri, dan sekitar 0 berarti simetris.</p>

<h3>Aturan 68-95-99.7 untuk data berbentuk lonceng</h3>
<p>Jika data berdistribusi normal, kira-kira 68% data berada dalam 1 std dari mean, 95% dalam 2 std, dan 99.7% dalam 3 std. Buktikan dengan simulasi:</p>
<pre class="run"><code>import numpy as np

rng = np.random.default_rng(0)
x = rng.normal(100, 15, 100_000)    # mirip skor IQ
m, s = x.mean(), x.std()

for k in (1, 2, 3):
    persen = ((x &gt; m - k * s) &amp; (x &lt; m + k * s)).mean() * 100
    print(f"dalam {k} std: {persen:.1f}%")</code></pre>
<div class="vis" data-vis="normal-curve" data-title="Distribusi normal dan aturan 68-95-99.7"></div>
<p>Dari sini lahir <b>z-score</b>: <code>z = (x - mean) / std</code>, yaitu "berapa std suatu nilai dari mean". Nilai dengan |z| &gt; 3 sangat jarang pada data normal.</p>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Melaporkan hanya rata-rata tanpa melihat sebaran. Dua dataset dengan mean sama bisa sangat berbeda. Lihat histogram.</li>
<li>Memakai mean untuk data miring seperti pendapatan.</li>
<li>Membuang semua outlier otomatis tanpa memeriksa penyebabnya.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Pusat: mean, median, modus. Median tahan outlier.</li>
<li>Sebaran: std, rentang, IQR. IQR tahan outlier.</li>
<li><code>np.percentile(x, [25, 50, 75])</code> memberi kuartil. Outlier: di luar Q1-1.5IQR atau Q3+1.5IQR.</li>
<li>Pada data normal, 68% data berada dalam 1 std dari mean.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Dari array <code>gaji</code>, hitung <code>median</code>, <code>q1</code> (persentil 25), <code>q3</code> (persentil 75), dan <code>iqr</code> (<code>q3 - q1</code>).</div>`,
    starter: `import numpy as np

gaji = np.array([4, 5, 5, 6, 6, 7, 7, 8, 9, 40])  # juta rupiah

median = None
q1 = None
q3 = None
iqr = None
print(median, q1, q3, iqr)
`,
    solution: `import numpy as np

gaji = np.array([4, 5, 5, 6, 6, 7, 7, 8, 9, 40])
median = np.median(gaji)
q1, q3 = np.percentile(gaji, [25, 75])
iqr = q3 - q1
print(median, q1, q3, iqr)
`,
    test: `import numpy as np
assert abs(median - 6.5) < 1e-9, "median salah"
assert abs(q1 - np.percentile(gaji, 25)) < 1e-9, "q1 salah"
assert abs(q3 - np.percentile(gaji, 75)) < 1e-9, "q3 salah"
assert abs(iqr - (q3 - q1)) < 1e-9, "iqr = q3 - q1"`
  },
  // ------------------------------------------------------------------
  {
    id: 'st-2', title: 'Korelasi',
    html: `
<p>Pertanyaan yang sangat sering muncul: <b>apakah dua variabel berhubungan?</b> Apakah jam belajar berkaitan dengan nilai? Apakah biaya iklan berkaitan dengan penjualan? <b>Korelasi</b> mengukur kekuatan dan arah hubungan <i>linear</i> antara dua variabel numerik.</p>

<h3>Koefisien korelasi Pearson (r)</h3>
<p>Nilai <code>r</code> selalu antara -1 dan +1:</p>
<table>
<tr><th>Nilai r</th><th>Arti</th></tr>
<tr><td>mendekati +1</td><td>hubungan positif kuat: X naik, Y ikut naik</td></tr>
<tr><td>mendekati -1</td><td>hubungan negatif kuat: X naik, Y turun</td></tr>
<tr><td>mendekati 0</td><td>tidak ada hubungan <b>linear</b></td></tr>
</table>
<p>Pedoman kasar untuk |r|: di bawah 0.3 lemah, 0.3 sampai 0.7 sedang, di atas 0.7 kuat. Pedoman ini bergantung bidangnya.</p>
<pre class="run"><code>import numpy as np

rng = np.random.default_rng(3)
jam_belajar = rng.uniform(0, 10, 50)
nilai = 40 + 5 * jam_belajar + rng.normal(0, 5, 50)

r = np.corrcoef(jam_belajar, nilai)[0, 1]
print("r =", round(r, 3))</code></pre>
<p><code>np.corrcoef</code> menghasilkan <b>matriks korelasi</b> 2x2: diagonal selalu 1 (variabel dengan dirinya sendiri), dan <code>[0, 1]</code> adalah korelasi antara variabel pertama dan kedua.</p>

<h3>Melihat korelasi dengan mata</h3>
<p>Selalu gambar scatter plot. Angka <code>r</code> yang sama bisa berasal dari pola yang sangat berbeda.</p>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(5)
x = rng.uniform(-3, 3, 200)

kasus = {
    "Positif kuat": x + rng.normal(0, 0.5, 200),
    "Negatif sedang": -x + rng.normal(0, 2, 200),
    "Tanpa hubungan": rng.normal(0, 2, 200),
    "Kurva (non-linear)": x ** 2 + rng.normal(0, 0.3, 200),
}

fig, axes = plt.subplots(1, 4, figsize=(14, 3))
for ax, (judul, y) in zip(axes, kasus.items()):
    r = np.corrcoef(x, y)[0, 1]
    ax.scatter(x, y, s=8)
    ax.set_title(f"{judul}\\nr = {r:.2f}")
fig.tight_layout()
plt.show()</code></pre>
<p>Perhatikan grafik keempat: ada hubungan yang jelas (Y adalah kuadrat X), tetapi <code>r</code> mendekati 0 karena hubungannya bukan garis lurus. Korelasi Pearson hanya menangkap hubungan <b>linear</b>.</p>

<div class="vis" data-vis="corr-scatter" data-title="Seperti apa korelasi r itu? Geser dan amati"></div>

<h3>Matriks korelasi di pandas</h3>
<pre class="run"><code>import numpy as np
import pandas as pd

rng = np.random.default_rng(1)
n = 200
luas = rng.uniform(30, 200, n)
kamar = (luas / 40 + rng.normal(0, 0.6, n)).round()
jarak_kota = rng.uniform(1, 30, n)
harga = 200 + 8 * luas + 30 * kamar - 15 * jarak_kota + rng.normal(0, 80, n)

df = pd.DataFrame({"harga": harga, "luas": luas, "kamar": kamar, "jarak_kota": jarak_kota})
print(df.corr().round(2))
print()
print(df.corr()["harga"].sort_values(ascending=False).round(2))</code></pre>
<p>Matriks ini simetris. Baca kolom <code>harga</code> untuk tahu variabel mana yang paling berkaitan dengan harga. Di machine learning, ini membantu memilih fitur. Perhatikan juga korelasi antar fitur sendiri (misalnya <code>luas</code> dan <code>kamar</code>): fitur yang sangat berkorelasi membawa informasi yang mirip.</p>

<h3>Korelasi bukan sebab-akibat</h3>
<p>Ini peringatan paling penting di bab ini. Dua variabel bisa berkorelasi karena:</p>
<ol>
<li>X menyebabkan Y.</li>
<li>Y menyebabkan X.</li>
<li><b>Faktor ketiga</b> (confounder) menyebabkan keduanya. Contoh klasik: penjualan es krim berkorelasi dengan jumlah orang tenggelam. Penyebabnya adalah cuaca panas.</li>
<li>Kebetulan semata, terutama dengan data sedikit.</li>
</ol>
<pre class="run"><code>import numpy as np

rng = np.random.default_rng(8)
suhu = rng.uniform(20, 36, 120)                       # faktor ketiga
es_krim = 10 * suhu + rng.normal(0, 25, 120)
tenggelam = 0.3 * suhu + rng.normal(0, 1.5, 120)

print("r (es krim, tenggelam):", np.corrcoef(es_krim, tenggelam)[0, 1].round(2))
print("r (suhu, es krim)     :", np.corrcoef(suhu, es_krim)[0, 1].round(2))
print("r (suhu, tenggelam)   :", np.corrcoef(suhu, tenggelam)[0, 1].round(2))</code></pre>
<p>Membuktikan sebab-akibat memerlukan eksperimen terkontrol (misalnya uji A/B) atau metode inferensi kausal khusus, bukan sekadar korelasi.</p>

<h3>Korelasi peringkat (Spearman)</h3>
<p>Pearson peka terhadap outlier dan hanya menangkap hubungan linear. <b>Spearman</b> menghitung korelasi pada <i>peringkat</i> data, sehingga menangkap hubungan yang selalu naik (monoton) walau melengkung.</p>
<pre class="run"><code>import numpy as np
import pandas as pd

x = np.arange(1, 21)
y = np.exp(x / 4)          # naik terus, tapi melengkung
df = pd.DataFrame({"x": x, "y": y})
print("Pearson :", df["x"].corr(df["y"]).round(3))
print("Spearman:", df["x"].corr(df["y"], method="spearman").round(3))</code></pre>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Menyimpulkan "X menyebabkan Y" hanya dari <code>r</code> yang besar.</li>
<li>Menganggap <code>r = 0</code> berarti tidak ada hubungan sama sekali. Mungkin hubungannya non-linear.</li>
<li>Tidak melihat scatter plot, sehingga outlier atau pola melengkung tidak terdeteksi.</li>
<li><code>df.corr()</code> pada kolom teks menghasilkan error di pandas versi baru. Tambahkan <code>numeric_only=True</code>.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Pearson <code>r</code> mengukur hubungan linear, dari -1 sampai +1.</li>
<li><code>np.corrcoef(x, y)[0, 1]</code> atau <code>df.corr()</code>.</li>
<li>Selalu lihat scatter plot. <code>r</code> tidak menangkap hubungan melengkung.</li>
<li>Korelasi bukan sebab-akibat. Waspadai faktor ketiga.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Hitung koefisien korelasi Pearson antara <code>jam_belajar</code> dan <code>nilai</code>, lalu simpan satu angka tersebut di variabel <code>r</code>.</div>`,
    starter: `import numpy as np

rng = np.random.default_rng(3)
jam_belajar = rng.uniform(0, 10, 50)
nilai = 40 + 5 * jam_belajar + rng.normal(0, 5, 50)

r = None
print(r)
`,
    solution: `import numpy as np

rng = np.random.default_rng(3)
jam_belajar = rng.uniform(0, 10, 50)
nilai = 40 + 5 * jam_belajar + rng.normal(0, 5, 50)
r = np.corrcoef(jam_belajar, nilai)[0, 1]
print(r)
`,
    test: `import numpy as np
assert abs(r - np.corrcoef(jam_belajar, nilai)[0, 1]) < 1e-9, "r harus berupa satu angka korelasi (np.corrcoef(...)[0, 1])"`
  },
  // ------------------------------------------------------------------
  {
    id: 'st-3', title: 'Uji hipotesis (t-test)',
    html: `
<p>Misalkan kamu menguji dua tampilan halaman web. Tampilan B rata-rata menghasilkan pembelian lebih tinggi daripada tampilan A. Apakah B benar-benar lebih baik, atau selisih itu hanya kebetulan karena variasi acak? <b>Uji hipotesis</b> adalah cara terstruktur untuk menjawab pertanyaan semacam ini.</p>

<h3>Kerangka berpikirnya</h3>
<ol>
<li><b>Hipotesis nol (H0)</b>: "tidak ada perbedaan sebenarnya." Selisih yang teramati hanya kebetulan.</li>
<li><b>Hipotesis alternatif (H1)</b>: "ada perbedaan yang sebenarnya."</li>
<li>Hitung seberapa mungkin kita melihat selisih sebesar yang teramati <i>jika H0 benar</i>. Peluang itu adalah <b>p-value</b>.</li>
<li>Jika p-value sangat kecil (biasanya &lt; 0.05), data sulit dijelaskan oleh kebetulan, sehingga kita <b>menolak H0</b>.</li>
</ol>
<p>Batas 0.05 disebut <b>tingkat signifikansi</b> (alpha). Artinya kita menerima risiko 5% menyimpulkan ada perbedaan padahal sebenarnya tidak ada.</p>

<h3>Apa sebenarnya p-value?</h3>
<p>Mari buktikan lewat simulasi. Kita ambil dua kelompok dari populasi yang <b>sama</b> (H0 benar) berulang kali, dan lihat seberapa sering selisih rata-ratanya besar secara kebetulan.</p>
<pre class="run"><code>import numpy as np

rng = np.random.default_rng(0)
selisih = []
for _ in range(5000):
    a = rng.normal(70, 10, 40)   # kedua kelompok dari populasi yang sama
    b = rng.normal(70, 10, 40)
    selisih.append(b.mean() - a.mean())
selisih = np.array(selisih)

print("selisih terbesar karena kebetulan:", np.abs(selisih).max().round(2))
print("peluang selisih &gt;= 4 secara kebetulan:", (np.abs(selisih) &gt;= 4).mean())</code></pre>
<p>Jika selisih yang kamu amati ternyata 8, padahal secara kebetulan hampir tidak pernah melebihi 5, maka kebetulan bukan penjelasan yang baik. Itulah logika p-value.</p>

<div class="vis" data-vis="pvalue" data-title="Apa itu p-value? Geser selisih yang diamati dan lihat area peluangnya"></div>

<h3>t-test dua sampel independen</h3>
<p>Membandingkan rata-rata <b>dua kelompok yang terpisah</b> (misalnya kelas A vs kelas B, atau grup kontrol vs perlakuan). Pustaka <code>scipy.stats</code> menyediakannya:</p>
<pre class="run"><code>import numpy as np
from scipy import stats

rng = np.random.default_rng(7)
kelompok_a = rng.normal(70, 10, 40)
kelompok_b = rng.normal(78, 10, 40)

print("rata A:", kelompok_a.mean().round(2))
print("rata B:", kelompok_b.mean().round(2))

hasil = stats.ttest_ind(kelompok_a, kelompok_b)
print("t       :", round(hasil.statistic, 3))
print("p-value :", hasil.pvalue)

if hasil.pvalue &lt; 0.05:
    print("Signifikan: perbedaan sulit dijelaskan oleh kebetulan.")
else:
    print("Tidak signifikan: data belum cukup untuk menyimpulkan ada perbedaan.")</code></pre>
<p>Statistik <code>t</code> adalah selisih rata-rata dibagi galat bakunya. Semakin jauh dari 0, semakin kuat bukti adanya perbedaan.</p>

<h3>Cara menafsirkan hasil dengan benar</h3>
<div class="warn"><b>Kesalahan tafsir yang sangat umum</b>
<ul>
<li>p-value <b>bukan</b> peluang bahwa H0 benar.</li>
<li>p &gt; 0.05 <b>bukan</b> bukti bahwa tidak ada perbedaan. Artinya bukti belum cukup. Bisa jadi sampelnya terlalu kecil.</li>
<li>"Signifikan secara statistik" <b>bukan</b> berarti "penting secara praktis". Dengan sampel jutaan, selisih yang sangat kecil dan tidak berguna pun bisa signifikan. Selalu lihat <b>besar selisihnya</b>, bukan hanya p-value.</li>
</ul></div>

<h3>Ukuran efek dan selang kepercayaan</h3>
<p>Laporkan selisih rata-rata beserta ketidakpastiannya. Cohen's d adalah ukuran efek yang umum: selisih rata-rata dibagi std gabungan. Pedoman kasar: 0.2 kecil, 0.5 sedang, 0.8 besar.</p>
<pre class="run"><code>import numpy as np

rng = np.random.default_rng(7)
a = rng.normal(70, 10, 40)
b = rng.normal(78, 10, 40)

selisih = b.mean() - a.mean()
std_gabungan = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)
d = selisih / std_gabungan
print("selisih rata-rata:", selisih.round(2))
print("Cohen's d        :", d.round(2))

# Selang kepercayaan 95% lewat bootstrap: ambil ulang sampel berkali-kali
boot = [rng.choice(b, 40).mean() - rng.choice(a, 40).mean() for _ in range(5000)]
print("95% CI selisih   :", np.percentile(boot, [2.5, 97.5]).round(2))</code></pre>
<p>Selang kepercayaan 95% memberi rentang nilai selisih yang masuk akal. Jika rentang itu tidak mencakup 0, itu konsisten dengan hasil signifikan.</p>

<h3>Asumsi t-test</h3>
<ul>
<li>Pengamatan saling bebas.</li>
<li>Data tiap kelompok kira-kira berdistribusi normal, atau sampelnya cukup besar (di atas 30 per kelompok biasanya aman).</li>
<li>Untuk varians yang tidak sama, gunakan <code>stats.ttest_ind(a, b, equal_var=False)</code> (Welch).</li>
<li>Untuk data berpasangan (sebelum dan sesudah pada orang yang sama) gunakan <code>stats.ttest_rel</code>.</li>
<li>Untuk data yang sangat miring, pertimbangkan uji non-parametrik <code>stats.mannwhitneyu</code>.</li>
</ul>

<h3>Berhati-hati dengan banyak uji</h3>
<p>Jika kamu menguji 20 hal berbeda dengan ambang 0.05, rata-rata satu di antaranya akan "signifikan" hanya karena kebetulan. Menjalankan banyak uji lalu hanya melaporkan yang signifikan disebut <i>p-hacking</i> dan menghasilkan temuan palsu. Tentukan hipotesis sebelum melihat data, atau koreksi ambangnya (misalnya Bonferroni: bagi 0.05 dengan jumlah uji).</p>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>H0 = tidak ada perbedaan. p-value = peluang melihat data seekstrem ini jika H0 benar.</li>
<li>p &lt; 0.05: tolak H0 (signifikan). p besar: bukti belum cukup, bukan bukti tidak ada beda.</li>
<li><code>stats.ttest_ind(a, b)</code> untuk dua kelompok independen.</li>
<li>Laporkan juga besar efek dan selang kepercayaan, bukan p-value saja.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Lakukan t-test antara <code>kelompok_a</code> dan <code>kelompok_b</code> dengan <code>stats.ttest_ind</code>. Simpan p-value ke <code>p_value</code>, dan simpan di <code>signifikan</code> nilai <code>True</code> jika <code>p_value &lt; 0.05</code> (selain itu <code>False</code>).</div>`,
    starter: `import numpy as np
from scipy import stats

rng = np.random.default_rng(7)
kelompok_a = rng.normal(70, 10, 40)
kelompok_b = rng.normal(78, 10, 40)

p_value = None
signifikan = None
print(p_value, signifikan)
`,
    solution: `import numpy as np
from scipy import stats

rng = np.random.default_rng(7)
kelompok_a = rng.normal(70, 10, 40)
kelompok_b = rng.normal(78, 10, 40)
t, p_value = stats.ttest_ind(kelompok_a, kelompok_b)
signifikan = bool(p_value < 0.05)
print(p_value, signifikan)
`,
    test: `from scipy import stats
exp = stats.ttest_ind(kelompok_a, kelompok_b).pvalue
assert abs(p_value - exp) < 1e-9, "p_value salah (stats.ttest_ind)"
assert bool(signifikan) == bool(exp < 0.05), "signifikan harus True jika p < 0.05"`
  },
  ]
});
