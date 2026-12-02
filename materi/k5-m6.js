// Kelas 5 Analisis Data, Modul 6: Data Visualization.
// Urutan: prinsip -> memilih grafik -> matplotlib dasar -> seaborn -> perbandingan & komposisi -> distribusi & hubungan -> storytelling -> ujian.
const AGG = 'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n';
Object.assign(window.MATERI, {
  'k5-m6-b1': A({
    judul: 'Prinsip Visualisasi Data yang Efektif',
    tujuan: 'Kamu memahami prinsip visualisasi: satu pesan, rasio data-tinta, sumbu jujur, dan aksesibilitas warna.',
    isi: `<h3>Prinsip</h3>
<ul><li><b>Satu grafik, satu pesan</b>; judul menyatakan pesan ("Omzet Jakarta tertinggi, 35% dari total").</li>
<li><b>Kurangi kekacauan</b>: buang garis grid berlebih, efek 3D, dan legenda yang tidak perlu (rasio data-tinta tinggi).</li>
<li><b>Sumbu jujur</b>: batang dimulai dari nol; skala konsisten.</li>
<li><b>Urutkan</b> kategori dari besar ke kecil kecuali ada urutan alami (bulan, rating).</li>
<li><b>Warna bermakna</b>: satu warna penekanan untuk yang penting, abu-abu untuk sisanya; ramah buta warna.</li>
<li><b>Label langsung</b> pada data lebih mudah dibaca daripada legenda.</li></ul>
<pre class="run"><code>${AGG}${DATA_PY.pesanan}
omzet = pesanan.groupby("kota")["total"].sum().sort_values()
warna = ["#bbbbbb"] * (len(omzet) - 1) + ["#2a7f62"]
fig, ax = plt.subplots(figsize=(6, 3))
ax.barh(omzet.index, omzet.values / 1e6, color=warna)
ax.set_title(f"{omzet.idxmax()} menyumbang {omzet.max() / omzet.sum():.0%} omzet")
ax.set_xlabel("Omzet (juta Rp)")
for s in ["top", "right"]:
    ax.spines[s].set_visible(False)
print(ax.get_title())
plt.close(fig)</code></pre>`,
    ringkasan: ['Satu grafik satu pesan, dengan judul yang menyatakannya.', 'Kurangi kekacauan, sumbu jujur, urutkan kategori.', 'Gunakan warna penekanan secukupnya dan label langsung.'],
    tugas: '<p>Tulis fungsi <code>judul_pesan(seri)</code> yang menerima Series omzet per kota dan mengembalikan judul <code>"KOTA menyumbang P% omzet"</code> dengan P persen bulat kota terbesar.</p>',
    starter: 'def judul_pesan(seri):\n    return "Omzet"\n',
    solution: 'def judul_pesan(seri):\n    return f"{seri.idxmax()} menyumbang {round(100 * seri.max() / seri.sum())}% omzet"\n',
    test: 'import pandas as pd\nassert judul_pesan(pd.Series({"Jakarta": 35, "Bandung": 65})) == "Bandung menyumbang 65% omzet"',
  }),

  'k5-m6-b2': A({
    judul: 'Memilih Jenis Grafik Sesuai Pertanyaan',
    tujuan: 'Kamu bisa memilih jenis grafik berdasarkan tujuan: perbandingan, komposisi, distribusi, hubungan, atau tren.',
    isi: `<h3>Panduan memilih</h3>
<table><thead><tr><th>Tujuan</th><th>Grafik</th><th>Hindari</th></tr></thead><tbody>
<tr><td>Perbandingan kategori</td><td>batang (horizontal bila label panjang)</td><td>pie dengan banyak irisan</td></tr>
<tr><td>Tren waktu</td><td>garis</td><td>batang untuk deret panjang</td></tr>
<tr><td>Komposisi</td><td>batang bertumpuk 100%, pie maksimal 3-4 irisan</td><td>donat 3D</td></tr>
<tr><td>Distribusi</td><td>histogram, boxplot, violin</td><td>rata-rata saja</td></tr>
<tr><td>Hubungan</td><td>scatter, heatmap korelasi</td><td>garis untuk data tanpa urutan</td></tr>
<tr><td>Satu angka penting</td><td>kartu KPI besar</td><td>grafik yang tidak perlu</td></tr></tbody></table>
<pre class="run"><code>panduan = {"perbandingan": "batang", "tren": "garis", "komposisi": "batang bertumpuk", "distribusi": "histogram", "hubungan": "scatter"}
for tujuan in ["tren", "hubungan", "distribusi"]:
    print(f"{tujuan:12} -> {panduan[tujuan]}")</code></pre>`,
    ringkasan: ['Batang untuk perbandingan, garis untuk tren, scatter untuk hubungan.', 'Histogram dan boxplot untuk distribusi; batang bertumpuk untuk komposisi.', 'Hindari pie dengan banyak irisan dan efek 3D.'],
    tugas: '<p>Tulis fungsi <code>rekomendasi_grafik(sumbu_x, sumbu_y)</code> dengan tipe <code>"waktu"</code>, <code>"kategori"</code>, atau <code>"numerik"</code>: waktu+numerik → <code>"garis"</code>, kategori+numerik → <code>"batang"</code>, numerik+numerik → <code>"scatter"</code>, numerik dengan y <code>None</code> → <code>"histogram"</code>; lainnya <code>"tabel"</code>.</p>',
    starter: 'def rekomendasi_grafik(sumbu_x, sumbu_y):\n    return "batang"\n',
    solution: 'def rekomendasi_grafik(sumbu_x, sumbu_y):\n    peta = {("waktu", "numerik"): "garis", ("kategori", "numerik"): "batang", ("numerik", "numerik"): "scatter", ("numerik", None): "histogram"}\n    return peta.get((sumbu_x, sumbu_y), "tabel")\n',
    test: 'assert rekomendasi_grafik("waktu", "numerik") == "garis" and rekomendasi_grafik("numerik", "numerik") == "scatter"\nassert rekomendasi_grafik("numerik", None) == "histogram" and rekomendasi_grafik("kategori", "kategori") == "tabel"',
  }),

  'k5-m6-b3': A({
    judul: 'matplotlib Dasar: Figure, Axes, dan Anotasi',
    tujuan: 'Kamu bisa membuat grafik dengan pola fig, ax lengkap dengan judul, label, batas sumbu, anotasi, dan beberapa subplot.',
    isi: `<h3>Anatomi</h3>
<ul><li><b>Figure</b>: kanvas. <b>Axes</b>: satu area grafik. <code>fig, axes = plt.subplots(1, 2, figsize=(10, 4))</code>.</li>
<li>Label: <code>set_title</code>, <code>set_xlabel</code>, <code>set_ylabel</code>; batas: <code>set_ylim(0, ...)</code>.</li>
<li>Anotasi: <code>ax.annotate("puncak", xy=(x, y), xytext=(...), arrowprops=...)</code> atau <code>ax.text</code>.</li>
<li>Format angka sumbu: <code>ax.yaxis.set_major_formatter(...)</code>.</li>
<li>Simpan: <code>fig.savefig("grafik.png", dpi=150, bbox_inches="tight")</code>.</li></ul>
<pre class="run"><code>${AGG}${DATA_PY.pesanan}
bulanan = pesanan.resample("MS", on="tanggal")["total"].sum() / 1e6
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 3.5))
a1.plot(bulanan.index.strftime("%b"), bulanan.values, marker="o")
puncak = bulanan.idxmax()
a1.annotate("tertinggi", xy=(puncak.strftime("%b"), bulanan.max()), xytext=(0, 10), textcoords="offset points", ha="center")
a1.set_title("Omzet bulanan"); a1.set_ylabel("juta Rp"); a1.set_ylim(0, bulanan.max() * 1.2)
a2.hist(pesanan["total"] / 1e3, bins=15); a2.set_title("Sebaran nilai pesanan"); a2.set_xlabel("ribu Rp")
fig.tight_layout(); fig.savefig("omzet.png", dpi=100)
print(len(a1.lines), len(a2.patches))
plt.close(fig)</code></pre>`,
    ringkasan: ['fig, ax = plt.subplots() adalah pola dasar; subplots untuk beberapa grafik.', 'Beri judul, label, batas sumbu, dan anotasi pada titik penting.', 'Simpan dengan savefig dan bbox_inches="tight".'],
    tugas: '<p>Tulis fungsi <code>grafik_garis(x, y, judul, label_y)</code> yang membuat grafik garis, mengatur judul dan label sumbu y, menutup figure, lalu mengembalikan tuple <code>(judul, label_y, jumlah_titik)</code> dibaca dari objek ax.</p>',
    starter: `${AGG}\ndef grafik_garis(x, y, judul, label_y):\n    return ("", "", 0)\n`,
    solution: `${AGG}\ndef grafik_garis(x, y, judul, label_y):\n    fig, ax = plt.subplots()\n    garis, = ax.plot(x, y)\n    ax.set_title(judul)\n    ax.set_ylabel(label_y)\n    hasil = (ax.get_title(), ax.get_ylabel(), len(garis.get_xdata()))\n    plt.close(fig)\n    return hasil\n`,
    test: 'assert grafik_garis([1, 2, 3], [4, 5, 6], "Tren", "juta Rp") == ("Tren", "juta Rp", 3)',
  }),

  'k5-m6-b4': A({
    judul: 'seaborn: Grafik Statistik dengan Sedikit Kode',
    tujuan: 'Kamu mengenal fungsi seaborn utama dan cara memakainya dengan DataFrame format panjang.',
    isi: `<h3>seaborn</h3>
<p>seaborn dibangun di atas matplotlib dan bekerja langsung dengan DataFrame. Parameter <code>x</code>, <code>y</code>, <code>hue</code> (warna per kategori), dan <code>col</code> (panel terpisah) memudahkan grafik multivariat.</p>
<table><thead><tr><th>Fungsi</th><th>Grafik</th></tr></thead><tbody>
<tr><td><code>sns.histplot</code>, <code>sns.kdeplot</code></td><td>distribusi</td></tr>
<tr><td><code>sns.boxplot</code>, <code>sns.violinplot</code></td><td>distribusi per kategori</td></tr>
<tr><td><code>sns.barplot</code>, <code>sns.countplot</code></td><td>rata-rata atau frekuensi per kategori</td></tr>
<tr><td><code>sns.scatterplot</code>, <code>sns.regplot</code></td><td>hubungan</td></tr>
<tr><td><code>sns.lineplot</code></td><td>tren</td></tr>
<tr><td><code>sns.heatmap</code></td><td>matriks (korelasi, pivot)</td></tr></tbody></table>
<pre><code>import seaborn as sns
sns.boxplot(data=pesanan, x="kategori", y="total")
sns.heatmap(pesanan[["jumlah", "harga", "total", "rating"]].corr(), annot=True, cmap="RdBu", vmin=-1, vmax=1)
sns.lineplot(data=bulanan_per_kota, x="bulan", y="omzet", hue="kota")</code></pre>
<p>Editor di platform ini mungkin belum menyediakan seaborn; contoh di bawah membuat heatmap korelasi dengan matplotlib saja.</p>
<pre class="run"><code>${AGG}${DATA_PY.pesanan}
kor = pesanan[["jumlah", "harga", "total", "rating"]].corr().round(2)
fig, ax = plt.subplots()
im = ax.imshow(kor, cmap="RdBu", vmin=-1, vmax=1)
ax.set_xticks(range(4), kor.columns); ax.set_yticks(range(4), kor.columns)
for i in range(4):
    for j in range(4):
        ax.text(j, i, kor.iloc[i, j], ha="center", va="center")
print(kor)
plt.close(fig)</code></pre>`,
    ringkasan: ['seaborn bekerja langsung dengan DataFrame dan parameter x, y, hue.', 'Ada fungsi untuk distribusi, kategori, hubungan, tren, dan heatmap.', 'seaborn memakai matplotlib di belakangnya.'],
    tugas: '<p>Tulis fungsi <code>pasangan_korelasi_terkuat(df)</code> yang mengembalikan tuple dua nama kolom numerik (urut abjad) dengan korelasi absolut terbesar, tanpa pasangan kolom dengan dirinya sendiri.</p>',
    starter: 'def pasangan_korelasi_terkuat(df):\n    return ()\n',
    solution: 'import itertools\n\ndef pasangan_korelasi_terkuat(df):\n    kor = df.select_dtypes("number").corr().abs()\n    pasangan = itertools.combinations(kor.columns, 2)\n    a, b = max(pasangan, key=lambda p: kor.loc[p[0], p[1]])\n    return tuple(sorted([a, b]))\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3, 4], "b": [2, 4, 6, 8.5], "c": [4, 1, 3, 2]})\nassert pasangan_korelasi_terkuat(df) == ("a", "b")',
  }),

  'k5-m6-b5': A({
    judul: 'Grafik Perbandingan dan Komposisi',
    tujuan: 'Kamu bisa membuat grafik batang terurut, batang berkelompok, dan batang bertumpuk 100% untuk membandingkan dan menunjukkan komposisi.',
    isi: `<h3>Pilihan</h3>
<ul><li><b>Batang terurut</b>: membandingkan satu metrik antar kategori.</li>
<li><b>Batang berkelompok</b>: membandingkan dua dimensi (kota × kategori); cocok untuk sedikit kelompok.</li>
<li><b>Batang bertumpuk 100%</b>: komposisi tiap kelompok (porsi kategori di setiap kota).</li></ul>
<p>pandas memudahkan: <code>pivot.plot(kind="bar", stacked=True, ax=ax)</code>.</p>
<pre class="run"><code>${AGG}${DATA_PY.pesanan}
p = pesanan.pivot_table(index="kota", columns="kategori", values="total", aggfunc="sum")
porsi = p.div(p.sum(axis=1), axis=0)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 3.5))
p.sum(axis=1).sort_values(ascending=False).div(1e6).plot(kind="bar", ax=a1, title="Omzet per kota (juta)")
porsi.plot(kind="barh", stacked=True, ax=a2, title="Komposisi kategori per kota", legend=False)
a2.set_xlim(0, 1)
print(porsi.round(2))
plt.close(fig)</code></pre>`,
    ringkasan: ['Batang terurut untuk satu metrik antar kategori.', 'Batang berkelompok untuk dua dimensi, bertumpuk 100% untuk komposisi.', 'pandas plot dengan stacked=True mempercepat pembuatan.'],
    tugas: '<p>Tulis fungsi <code>komposisi(df, baris, kolom, nilai)</code> yang mengembalikan pivot table sum yang dinormalisasi per baris (setiap baris berjumlah 1), dibulatkan 2 desimal.</p>',
    starter: 'def komposisi(df, baris, kolom, nilai):\n    return df.pivot_table(index=baris, columns=kolom, values=nilai, aggfunc="sum")\n',
    solution: 'def komposisi(df, baris, kolom, nilai):\n    p = df.pivot_table(index=baris, columns=kolom, values=nilai, aggfunc="sum", fill_value=0)\n    return p.div(p.sum(axis=1), axis=0).round(2)\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "A", "B"], "kat": ["x", "y", "x"], "total": [30, 70, 5]})\nk = komposisi(df, "kota", "kat", "total")\nassert k.loc["A", "x"] == 0.3 and k.loc["A", "y"] == 0.7 and k.loc["B", "x"] == 1.0',
  }),

  'k5-m6-b6': A({
    judul: 'Grafik Distribusi dan Hubungan',
    tujuan: 'Kamu bisa membuat histogram, boxplot per kelompok, dan scatter dengan garis tren untuk menunjukkan distribusi dan hubungan.',
    isi: `<h3>Distribusi</h3>
<p>Histogram memperlihatkan bentuk sebaran (atur <code>bins</code>); boxplot berdampingan membandingkan sebaran antar kelompok.</p>
<h3>Hubungan</h3>
<p>Scatter memperlihatkan pola dua variabel numerik. Tambahkan garis tren dengan <code>np.polyfit</code>, dan <code>alpha</code> transparan bila titik banyak bertumpuk.</p>
<pre class="run"><code>${AGG}import numpy as np
rng = np.random.default_rng(1)
iklan = rng.uniform(1, 10, 80); omzet = 20 + 5 * iklan + rng.normal(0, 6, 80)
b, a = np.polyfit(iklan, omzet, 1)
fig, (a1, a2) = plt.subplots(1, 2, figsize=(10, 3.5))
a1.scatter(iklan, omzet, alpha=0.6)
xs = np.linspace(1, 10, 10); a1.plot(xs, a + b * xs, color="red")
a1.set_title(f"Tiap tambah Rp1 juta iklan, omzet naik ±Rp{b:.1f} juta"); a1.set_xlabel("iklan (juta)"); a1.set_ylabel("omzet (juta)")
a2.boxplot([omzet[iklan < 5], omzet[iklan >= 5]]); a2.set_xticks([1, 2], ["iklan < 5", "iklan ≥ 5"]); a2.set_title("Sebaran omzet per kelompok iklan")
print(round(b, 2), round(a, 2))
plt.close(fig)</code></pre>`,
    ringkasan: ['Histogram dan boxplot menunjukkan distribusi.', 'Scatter dengan garis tren menunjukkan hubungan.', 'Transparansi alpha membantu saat titik bertumpuk.'],
    tugas: '<p>Tulis fungsi <code>garis_tren(x, y)</code> yang memakai <code>np.polyfit</code> derajat 1 dan mengembalikan tuple <code>(kemiringan, intersep)</code> dibulatkan 2 desimal.</p>',
    starter: 'import numpy as np\n\ndef garis_tren(x, y):\n    return (0.0, 0.0)\n',
    solution: 'import numpy as np\n\ndef garis_tren(x, y):\n    b, a = np.polyfit(x, y, 1)\n    return (round(float(b), 2), round(float(a), 2))\n',
    test: 'assert garis_tren([1, 2, 3, 4], [3, 5, 7, 9]) == (2.0, 1.0)',
  }),

  'k5-m6-b7': A({
    judul: 'Data Storytelling: Menyusun Cerita dengan Grafik',
    tujuan: 'Kamu bisa menyusun presentasi temuan dengan alur konteks, temuan, dan rekomendasi yang didukung grafik.',
    isi: `<h3>Struktur cerita</h3>
<ol><li><b>Konteks</b>: masalah dan mengapa penting ("rating turun dari 4.3 ke 3.9").</li>
<li><b>Temuan</b>: 2-3 bukti utama, masing-masing satu grafik dengan judul pesan.</li>
<li><b>Rekomendasi</b>: tindakan, dampak yang diharapkan, dan cara mengukur.</li></ol>
<h3>Teknik</h3>
<ul><li>Mulai dari kesimpulan (piramida terbalik).</li><li>Sorot elemen penting dengan warna; abu-abukan sisanya.</li><li>Tambahkan anotasi yang menjelaskan "kenapa".</li><li>Sesuaikan detail dengan audiens: manajer butuh dampak, tim teknis butuh metode.</li></ul>
<pre class="run"><code>${DATA_PY.pesanan}
puas = (pesanan["rating"] >= 4).groupby(pesanan["kategori"]).mean()
terendah = puas.idxmin()
cerita = [
    f"Konteks: {100 * (pesanan['rating'] >= 4).mean():.0f}% pesanan Jan-Jun 2024 mendapat rating 4-5.",
    f"Temuan: kategori {terendah} paling rendah dengan {100 * puas.min():.0f}% pesanan puas.",
    f"Rekomendasi: periksa ulasan {terendah} untuk menemukan penyebab utama, target naik 5 poin dalam 2 bulan.",
]
print("\\n".join(cerita))</code></pre>`,
    ringkasan: ['Cerita data: konteks, temuan, rekomendasi.', 'Mulai dari kesimpulan dan sorot elemen penting.', 'Sesuaikan detail dengan audiens.'],
    tugas: '<p>Tulis fungsi <code>kalimat_temuan(segmen, nilai, rata)</code> yang mengembalikan <code>"SEGMEN X% di atas rata-rata."</code> atau <code>"SEGMEN X% di bawah rata-rata."</code> dengan X persen selisih absolut terhadap rata (bulat), atau <code>"SEGMEN sama dengan rata-rata."</code>.</p>',
    starter: 'def kalimat_temuan(segmen, nilai, rata):\n    return ""\n',
    solution: 'def kalimat_temuan(segmen, nilai, rata):\n    if nilai == rata:\n        return f"{segmen} sama dengan rata-rata."\n    arah = "di atas" if nilai > rata else "di bawah"\n    return f"{segmen} {round(abs(nilai - rata) / rata * 100)}% {arah} rata-rata."\n',
    test: 'assert kalimat_temuan("Jakarta", 120, 100) == "Jakarta 20% di atas rata-rata." and kalimat_temuan("Medan", 75, 100) == "Medan 25% di bawah rata-rata."\nassert kalimat_temuan("A", 5, 5) == "A sama dengan rata-rata."',
  }),

  'k5-m6-b8': UJI('Data Visualization', [
    ['Judul grafik yang paling baik adalah...', ['Grafik 1', 'Omzet per kota', 'Jakarta menyumbang 35% omzet', 'Data'], 2, 'Judul yang menyatakan pesan langsung menyampaikan temuan.'],
    ['Grafik yang tepat untuk tren omzet 12 bulan adalah...', ['Pie', 'Garis', 'Histogram', 'Scatter'], 1, 'Garis menonjolkan perubahan berurutan.'],
    ['Pie chart sebaiknya dihindari bila...', ['Hanya 2 irisan', 'Irisannya banyak dan mirip besarnya', 'Data persen', 'Ada judul'], 1, 'Sudut sulit dibandingkan mata manusia.'],
    ['Sumbu y grafik batang sebaiknya...', ['Dimulai dari nol', 'Dimulai dari nilai terkecil', 'Disembunyikan', 'Logaritmik selalu'], 0, 'Panjang batang mewakili besaran dari nol.'],
    ['Pada matplotlib, objek area grafik tempat memanggil set_title adalah...', ['Figure', 'Axes', 'Legend', 'Canvas'], 1, 'Axes adalah satu area plot di dalam figure.'],
    ['Parameter seaborn untuk mewarnai menurut kategori adalah...', ['color', 'hue', 'bins', 'alpha'], 1, 'hue memisahkan warna per nilai kategori.'],
    ['Untuk komposisi kategori di setiap kota, grafik yang tepat adalah...', ['Batang bertumpuk 100%', 'Histogram', 'Scatter', 'Garis'], 0, 'Setiap batang menunjukkan porsi yang berjumlah 100%.'],
    ['Struktur cerita data yang dianjurkan adalah...', ['Metode, kode, kesimpulan', 'Konteks, temuan, rekomendasi', 'Grafik acak', 'Tabel mentah'], 1, 'Audiens memahami masalah, bukti, dan tindakan.'],
  ]),
});
