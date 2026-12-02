window.CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM.push({
  title: 'Visualisasi',
  lessons: [
  // ------------------------------------------------------------------
  {
    id: 'viz-1', title: 'Grafik garis & batang',
    html: `
<h3>Mengapa visualisasi penting?</h3>
<p>Tabel berisi ratusan angka sulit dibaca, sedangkan satu grafik bisa menunjukkan tren, perbandingan, dan keanehan dalam beberapa detik. Visualisasi dipakai di dua tahap: <b>eksplorasi</b> (kamu memahami data) dan <b>komunikasi</b> (kamu menjelaskan temuan kepada orang lain). Pustaka dasarnya adalah <b>matplotlib</b>, dan hampir semua pustaka grafik Python lain (seaborn, pandas plot) dibangun di atasnya.</p>
<pre><code>import matplotlib.pyplot as plt</code></pre>

<h3>Memilih jenis grafik</h3>
<table>
<tr><th>Pertanyaan</th><th>Grafik</th><th>Perintah</th></tr>
<tr><td>Bagaimana perubahan dari waktu ke waktu?</td><td>Garis</td><td><code>plt.plot</code></td></tr>
<tr><td>Bagaimana perbandingan antar kategori?</td><td>Batang</td><td><code>plt.bar</code>, <code>plt.barh</code></td></tr>
<tr><td>Bagaimana sebaran satu variabel?</td><td>Histogram</td><td><code>plt.hist</code></td></tr>
<tr><td>Apakah dua variabel berhubungan?</td><td>Scatter</td><td><code>plt.scatter</code></td></tr>
</table>

<div class="vis" data-vis="chart-guide" data-title="Panduan memilih grafik berdasarkan pertanyaan"></div>

<h3>Grafik garis</h3>
<p>Cocok untuk data berurutan, terutama waktu. Titik-titik dihubungkan agar tren terlihat.</p>
<pre class="run"><code>import matplotlib.pyplot as plt

bulan = ["Jan", "Feb", "Mar", "Apr", "Mei"]
penjualan = [120, 135, 150, 145, 180]

plt.plot(bulan, penjualan, marker="o")
plt.title("Penjualan Bulanan 2024")
plt.xlabel("Bulan")
plt.ylabel("Penjualan (juta Rp)")
plt.show()</code></pre>
<p>Argumen pertama untuk sumbu X, kedua untuk sumbu Y. <code>marker="o"</code> memberi titik pada setiap data. <code>plt.show()</code> menampilkan grafik; di halaman ini grafik muncul di panel Output.</p>

<h3>Beberapa garis dan legenda</h3>
<p>Beri <code>label</code> pada setiap garis lalu panggil <code>plt.legend()</code> agar pembaca tahu garis mana yang mana.</p>
<pre class="run"><code>import matplotlib.pyplot as plt

bulan = ["Jan", "Feb", "Mar", "Apr", "Mei"]
produk_a = [120, 135, 150, 145, 180]
produk_b = [100, 110, 95, 130, 125]

plt.plot(bulan, produk_a, marker="o", color="tab:blue", label="Produk A")
plt.plot(bulan, produk_b, marker="s", linestyle="--", color="tab:orange", label="Produk B")
plt.title("Perbandingan Penjualan")
plt.xlabel("Bulan")
plt.ylabel("Juta Rp")
plt.legend()
plt.grid(alpha=0.3)
plt.show()</code></pre>

<h3>Grafik batang</h3>
<p>Dipakai untuk membandingkan nilai antar kategori. Urutkan batang dari terbesar agar mudah dibandingkan.</p>
<pre class="run"><code>import matplotlib.pyplot as plt

kota = ["Jakarta", "Bandung", "Surabaya", "Medan"]
omzet = [320, 180, 210, 90]

plt.bar(kota, omzet, color="steelblue")
plt.title("Omzet per Kota")
plt.ylabel("Juta Rp")
plt.show()

# batang horizontal: nyaman bila nama kategori panjang
plt.figure()    # mulai kanvas baru agar tidak menimpa grafik pertama
plt.barh(kota, omzet, color="seagreen")
plt.title("Omzet per Kota (horizontal)")
plt.xlabel("Juta Rp")
plt.show()</code></pre>
<p>Sumbu Y pada grafik batang sebaiknya <b>mulai dari 0</b>. Memotong sumbu membuat selisih kecil tampak sangat besar dan menyesatkan.</p>

<h3>Ukuran grafik dan subplot</h3>
<p>Pendekatan yang lebih fleksibel adalah membuat objek <code>fig</code> (kanvas) dan <code>ax</code> (area gambar), lalu menggambar lewat <code>ax</code>. Dengan cara ini kamu bisa menaruh beberapa grafik dalam satu gambar.</p>
<pre class="run"><code>import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))   # 1 baris, 2 kolom

ax1.plot(x, [v ** 2 for v in x], marker="o")
ax1.set_title("Kuadrat")
ax1.set_xlabel("x")
ax1.set_ylabel("x kuadrat")

ax2.bar(x, [v * 3 for v in x], color="tomato")
ax2.set_title("Kelipatan 3")
ax2.set_xlabel("x")

fig.tight_layout()   # cegah teks saling bertumpuk
plt.show()</code></pre>
<p>Pada pendekatan <code>ax</code>, nama metode memakai awalan <code>set_</code>: <code>ax.set_title</code>, <code>ax.set_xlabel</code>, <code>ax.set_ylabel</code>.</p>

<h3>Grafik langsung dari pandas</h3>
<pre class="run"><code>import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "kategori": ["ATK", "Fashion", "Elektronik"],
    "omzet": [190, 370, 520],
})
df.plot(x="kategori", y="omzet", kind="bar", legend=False, color="slateblue")
plt.title("Omzet per Kategori")
plt.ylabel("Juta Rp")
plt.xticks(rotation=0)
plt.show()</code></pre>

<h3>Ciri grafik yang baik</h3>
<ul>
<li><b>Judul</b> yang menyatakan isi atau temuan grafik.</li>
<li><b>Label sumbu</b> beserta satuannya.</li>
<li><b>Legenda</b> bila ada lebih dari satu seri.</li>
<li>Pilih jenis grafik yang sesuai pertanyaan. Hindari grafik lingkaran untuk banyak kategori karena sulit dibandingkan.</li>
<li>Sederhana: buang elemen yang tidak membantu pembaca.</li>
</ul>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Panjang X dan Y harus sama: <code>ValueError: x and y must have same first dimension</code>.</li>
<li>Lupa <code>plt.show()</code> sehingga grafik tidak tampil.</li>
<li>Label sumbu X saling menumpuk. Putar dengan <code>plt.xticks(rotation=45)</code>.</li>
<li>Menggambar beberapa grafik tanpa <code>plt.show()</code> di antaranya, sehingga semuanya tertumpuk pada satu gambar.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Pilih grafik dari pertanyaan: garis (tren), batang (perbandingan), histogram (sebaran), scatter (hubungan).</li>
<li>Selalu beri judul, label sumbu, dan legenda bila perlu.</li>
<li><code>plt.subplots</code> untuk beberapa grafik dalam satu gambar.</li>
<li>Mulai sumbu batang dari 0.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Gambar grafik garis dari <code>bulan</code> dan <code>penjualan</code> dengan <code>plt.plot</code>, lalu tambahkan <b>judul</b> (<code>plt.title</code>), <b>label sumbu X</b> (<code>plt.xlabel</code>), dan <b>label sumbu Y</b> (<code>plt.ylabel</code>).</div>`,
    starter: `import matplotlib.pyplot as plt

bulan = ["Jan", "Feb", "Mar", "Apr", "Mei"]
penjualan = [120, 135, 150, 145, 180]

# gambar grafik di sini

plt.show()
`,
    solution: `import matplotlib.pyplot as plt

bulan = ["Jan", "Feb", "Mar", "Apr", "Mei"]
penjualan = [120, 135, 150, 145, 180]
plt.plot(bulan, penjualan, marker="o")
plt.title("Penjualan Bulanan")
plt.xlabel("Bulan")
plt.ylabel("Penjualan")
plt.show()
`,
    test: `import matplotlib.pyplot as plt
ax = plt.gcf().axes[0]
assert len(ax.lines) > 0, "belum ada garis (pakai plt.plot)"
assert ax.get_title(), "tambahkan judul (plt.title)"
assert ax.get_xlabel() and ax.get_ylabel(), "tambahkan label sumbu X dan Y"`
  },
  // ------------------------------------------------------------------
  {
    id: 'viz-2', title: 'Histogram & scatter plot',
    html: `
<p>Dua grafik ini adalah alat utama untuk <b>eksplorasi data</b>. Histogram memperlihatkan bagaimana satu variabel tersebar. Scatter plot memperlihatkan hubungan antara dua variabel.</p>

<h3>Histogram: melihat sebaran</h3>
<p>Histogram membagi rentang nilai menjadi beberapa <b>bin</b> (kotak), lalu menghitung berapa data yang jatuh di tiap bin. Tinggi batang adalah jumlah datanya.</p>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
tinggi = rng.normal(165, 8, 500)

plt.hist(tinggi, bins=20, color="steelblue", edgecolor="white")
plt.title("Sebaran Tinggi Badan")
plt.xlabel("Tinggi (cm)")
plt.ylabel("Jumlah orang")
plt.show()</code></pre>
<p>Dari histogram kamu bisa membaca:</p>
<ul>
<li><b>Bentuk</b>: simetris seperti lonceng (distribusi normal), atau miring ke kanan/kiri (skewed).</li>
<li><b>Pusat</b>: di mana mayoritas data berkumpul.</li>
<li><b>Sebaran</b>: lebar atau sempit.</li>
<li><b>Outlier</b>: batang kecil yang terpisah jauh dari yang lain.</li>
<li><b>Banyak puncak</b>: dua puncak sering menandakan dua kelompok berbeda yang tercampur.</li>
</ul>
<p>Jumlah <code>bins</code> mempengaruhi tampilan. Terlalu sedikit menyembunyikan bentuk, terlalu banyak membuat grafik bergerigi. Coba beberapa nilai.</p>

<div class="vis" data-vis="hist-bins" data-title="Histogram: pengaruh jumlah bin terhadap bentuk grafik"></div>

<h3>Data miring (skewed)</h3>
<p>Pendapatan, harga rumah, dan jumlah klik biasanya miring ke kanan: kebanyakan nilai kecil, sedikit sekali yang sangat besar. Pada data seperti ini rata-rata lebih besar dari median. Transformasi <code>np.log</code> sering dipakai agar lebih simetris.</p>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
gaji = rng.lognormal(mean=2.0, sigma=0.7, size=1000)   # juta rupiah

fig, (a, b) = plt.subplots(1, 2, figsize=(10, 3.5))
a.hist(gaji, bins=40, color="tomato")
a.set_title("Gaji (miring ke kanan)")
a.axvline(gaji.mean(), color="black", linestyle="--", label="rata-rata")
a.axvline(np.median(gaji), color="blue", linestyle="--", label="median")
a.legend()

b.hist(np.log(gaji), bins=40, color="seagreen")
b.set_title("log(Gaji): lebih simetris")
fig.tight_layout()
plt.show()</code></pre>

<h3>Scatter plot: melihat hubungan</h3>
<p>Setiap titik mewakili satu pengamatan, dengan posisi ditentukan oleh dua nilai: satu untuk sumbu X, satu untuk sumbu Y.</p>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(2)
jam_belajar = rng.uniform(0, 10, 80)
nilai = 40 + 5 * jam_belajar + rng.normal(0, 6, 80)

plt.scatter(jam_belajar, nilai, alpha=0.7)
plt.title("Jam Belajar vs Nilai Ujian")
plt.xlabel("Jam belajar per hari")
plt.ylabel("Nilai ujian")
plt.show()</code></pre>
<p>Cara membaca pola titik:</p>
<table>
<tr><th>Pola</th><th>Arti</th></tr>
<tr><td>Naik dari kiri bawah ke kanan atas</td><td>hubungan positif: X naik, Y cenderung naik</td></tr>
<tr><td>Turun dari kiri atas ke kanan bawah</td><td>hubungan negatif</td></tr>
<tr><td>Awan tanpa pola</td><td>tidak ada hubungan jelas</td></tr>
<tr><td>Lengkungan</td><td>hubungan tidak linear</td></tr>
</table>
<p>Parameter <code>alpha</code> membuat titik transparan sehingga titik yang bertumpuk tetap terlihat. Hubungan yang tampak di scatter plot <b>belum tentu sebab-akibat</b>.</p>

<div class="vis" data-vis="corr-scatter" data-title="Pola scatter plot. Geser korelasi dan lihat awan titik berubah"></div>

<h3>Menambah dimensi: warna dan ukuran</h3>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(3)
n = 60
umur = rng.integers(20, 60, n)
gaji = 3 + 0.15 * umur + rng.normal(0, 1.5, n)
pria = rng.random(n) &gt; 0.5

plt.scatter(umur[pria], gaji[pria], color="tab:blue", label="Pria", alpha=0.7)
plt.scatter(umur[~pria], gaji[~pria], color="tab:red", label="Wanita", alpha=0.7)
plt.title("Umur vs Gaji menurut jenis kelamin")
plt.xlabel("Umur")
plt.ylabel("Gaji (juta Rp)")
plt.legend()
plt.show()</code></pre>

<h3>Boxplot: ringkasan sebaran per kelompok</h3>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(4)
a = rng.normal(70, 8, 100)
b = rng.normal(78, 12, 100)
c = rng.normal(65, 5, 100)

plt.boxplot([a, b, c])
plt.xticks([1, 2, 3], ["Kelas A", "Kelas B", "Kelas C"])
plt.title("Sebaran nilai per kelas")
plt.ylabel("Nilai")
plt.show()</code></pre>
<p>Kotak menunjukkan Q1 sampai Q3 (50% data di tengah), garis di dalam kotak adalah median, "kumis" menunjukkan jangkauan wajar, dan titik di luar kumis adalah kandidat outlier.</p>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Menggunakan histogram untuk data kategori. Untuk kategori pakai grafik batang.</li>
<li>Titik scatter bertumpuk sehingga pola tersembunyi: kecilkan ukuran titik atau gunakan <code>alpha</code>.</li>
<li>Menyimpulkan sebab-akibat dari scatter plot.</li>
<li>Satu outlier ekstrem membuat sumbu "tertarik" sehingga data utama terlihat menggumpal. Pertimbangkan skala log atau tangani outlier.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Histogram: bentuk, pusat, dan sebaran satu variabel. Atur <code>bins</code>.</li>
<li>Scatter: hubungan dua variabel numerik. Gunakan <code>alpha</code> dan warna untuk kategori.</li>
<li>Boxplot: bandingkan sebaran antar kelompok.</li>
<li>Selalu cek bentuk sebaran sebelum menghitung statistik.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Buat scatter plot <code>tinggi</code> (sumbu X) terhadap <code>berat</code> (sumbu Y) menggunakan <code>plt.scatter</code>, lengkap dengan judul dan label kedua sumbu.</div>`,
    starter: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
tinggi = rng.normal(165, 8, 100)
berat = 0.9 * tinggi - 90 + rng.normal(0, 5, 100)

# buat scatter plot

plt.show()
`,
    solution: `import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
tinggi = rng.normal(165, 8, 100)
berat = 0.9 * tinggi - 90 + rng.normal(0, 5, 100)
plt.scatter(tinggi, berat, alpha=0.6)
plt.title("Tinggi vs Berat")
plt.xlabel("Tinggi (cm)")
plt.ylabel("Berat (kg)")
plt.show()
`,
    test: `import matplotlib.pyplot as plt
ax = plt.gcf().axes[0]
assert len(ax.collections) > 0, "belum ada scatter (pakai plt.scatter)"
assert ax.get_title(), "tambahkan judul"
assert ax.get_xlabel() and ax.get_ylabel(), "tambahkan label sumbu"`
  },
  ]
});
