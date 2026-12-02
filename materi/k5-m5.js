// Kelas 5 (Analisis Data), Modul 5: Exploratory Data Analysis (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k5-m5-b1': ART(
    'Kamu memahami tujuan EDA dan bisa menjalankan checklist pemeriksaan awal pada sebuah dataset.',
    `<h3>EDA: mengenal data sebelum menyimpulkan</h3>
<p>Exploratory Data Analysis memahami struktur, pola, anomali, dan hubungan dalam data sebelum pemodelan atau pelaporan. Checklist awal: ukuran data, tipe kolom, nilai kosong, duplikat, ringkasan statistik, distribusi tiap variabel, hubungan antar variabel, dan tren waktu.</p>
<pre class="run"><code>import pandas as pd, numpy as np
df = pd.DataFrame({"a": [1, 2, 2, None], "b": ["x", "y", "y", "z"]})
print(df.shape, int(df.duplicated().sum()), df.isna().sum().to_dict())</code></pre>`,
    ['EDA memahami struktur, pola, anomali, dan hubungan data.', 'Checklist: ukuran, tipe, nilai kosong, duplikat, statistik, distribusi, hubungan, tren.', 'Lakukan EDA sebelum pemodelan atau pelaporan.'],
    '<p>Tulis <code>checklist_eda(df)</code> yang mengembalikan dictionary <code>baris</code>, <code>kolom</code>, <code>duplikat</code> (jumlah baris duplikat), dan <code>kolom_kosong</code> (list nama kolom yang punya nilai kosong, urutan kolom).</p>',
    'import pandas as pd\n\ndef checklist_eda(df):\n    return {}\n\nprint(checklist_eda(pd.DataFrame({"a": [1]})))\n',
    'import pandas as pd\n\ndef checklist_eda(df):\n    return {"baris": int(df.shape[0]), "kolom": int(df.shape[1]), "duplikat": int(df.duplicated().sum()), "kolom_kosong": [k for k in df.columns if df[k].isna().any()]}\n\nprint(checklist_eda(pd.DataFrame({"a": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3, None], "b": ["x", "y", "y", "z"], "c": [1, 1, 1, 1]})\nassert checklist_eda(df) == {"baris": 4, "kolom": 3, "duplikat": 0, "kolom_kosong": ["a"]}\nassert checklist_eda(pd.DataFrame({"a": [1, 1]}))["duplikat"] == 1'),

  'k5-m5-b2': ART(
    'Kamu bisa menganalisis satu variabel (univariat): numerik dengan statistik dan histogram, kategori dengan frekuensi.',
    `<h3>Satu variabel pada satu waktu</h3>
<p><b>Numerik</b>: statistik ringkas, bentuk distribusi (histogram), pencilan. <b>Kategorik</b>: frekuensi dan proporsi tiap kategori, kategori langka, dan kategori yang dominan.</p>
<pre class="run"><code>import pandas as pd
kota = pd.Series(["A", "B", "A", "A", "C", "B"])
print(kota.value_counts())
print(kota.value_counts(normalize=True).round(2).to_dict())
print(pd.Series([3, 5, 7, 9, 100]).describe().round(1).to_dict())</code></pre>`,
    ['Variabel numerik: statistik, histogram, dan pencilan.', 'Variabel kategorik: frekuensi dan proporsi tiap kategori.', 'value_counts(normalize=True) memberi proporsi.'],
    '<p>Tulis <code>proporsi(s)</code> yang mengembalikan dictionary kategori ke proporsi (dibulatkan 3 desimal), urutan dari yang tersering.</p>',
    'import pandas as pd\n\ndef proporsi(s):\n    return {}\n\nprint(proporsi(pd.Series(["a"])))\n',
    'import pandas as pd\n\ndef proporsi(s):\n    return {k: round(float(v), 3) for k, v in s.value_counts(normalize=True).items()}\n\nprint(proporsi(pd.Series(["a"])))\n',
    'import pandas as pd\nh = proporsi(pd.Series(["A", "B", "A", "A", "C", "B"]))\nassert h == {"A": 0.5, "B": 0.333, "C": 0.167} and list(h) == ["A", "B", "C"]'),

  'k5-m5-b3': ART(
    'Kamu bisa menganalisis dua variabel (bivariat): numerik dengan numerik lewat korelasi, kategori dengan numerik lewat perbandingan kelompok.',
    `<h3>Hubungan dua variabel</h3>
<ul><li><b>Numerik vs numerik</b>: scatter plot dan korelasi.</li><li><b>Kategori vs numerik</b>: bandingkan rata-rata atau distribusi per kategori (boxplot, bar).</li><li><b>Kategori vs kategori</b>: tabel silang (<code>pd.crosstab</code>).</li></ul>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kota": ["A", "B", "A", "B", "C"], "omzet": [10, 20, 14, 26, 5], "metode": ["tunai", "kartu", "kartu", "kartu", "tunai"]})
print(df.groupby("kota")["omzet"].mean().sort_values(ascending=False))
print(pd.crosstab(df["kota"], df["metode"]))</code></pre>`,
    ['Pilih analisis bivariat sesuai tipe kedua variabel.', 'Bandingkan rata-rata per kategori untuk kategori vs numerik.', 'crosstab menghitung frekuensi silang dua variabel kategori.'],
    '<p>Tulis <code>rata_per_kategori(df, kategori, numerik)</code> yang mengembalikan dictionary kategori ke rata-rata <code>numerik</code> (2 desimal), terurut dari rata-rata terbesar.</p>',
    'import pandas as pd\n\ndef rata_per_kategori(df, kategori, numerik):\n    return {}\n\nprint(rata_per_kategori(pd.DataFrame({"k": ["a"], "n": [1]}), "k", "n"))\n',
    'import pandas as pd\n\ndef rata_per_kategori(df, kategori, numerik):\n    h = df.groupby(kategori)[numerik].mean().sort_values(ascending=False)\n    return {k: round(float(v), 2) for k, v in h.items()}\n\nprint(rata_per_kategori(pd.DataFrame({"k": ["a"], "n": [1]}), "k", "n"))\n',
    'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "B", "A", "B", "C"], "omzet": [10, 20, 14, 26, 5]})\nh = rata_per_kategori(df, "kota", "omzet")\nassert h == {"B": 23.0, "A": 12.0, "C": 5.0} and list(h) == ["B", "A", "C"]'),

  'k5-m5-b4': ART(
    'Kamu bisa menganalisis banyak variabel sekaligus dengan matriks korelasi dan menemukan pasangan yang berkorelasi kuat.',
    `<h3>Multivariat</h3>
<p>Matriks korelasi (<code>df.corr()</code>) menampilkan korelasi semua pasangan variabel numerik; heatmap membuatnya mudah dibaca. Cari pasangan berkorelasi kuat (kandidat redundansi atau hubungan menarik), tetapi ingat bahwa korelasi bukan sebab-akibat dan bahwa variabel ketiga (confounder) bisa menjelaskan hubungan.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"iklan": [1, 2, 3, 4, 5], "kunjungan": [10, 22, 29, 41, 50], "retur": [5, 1, 4, 2, 3]})
print(df.corr().round(2))</code></pre>`,
    ['Matriks korelasi meringkas hubungan semua pasangan variabel numerik.', 'Pasangan berkorelasi kuat bisa redundan atau menarik.', 'Waspadai variabel pengganggu (confounder).'],
    '<p>Tulis <code>pasangan_kuat(df, batas)</code> yang mengembalikan list tuple <code>(kolom_a, kolom_b, korelasi)</code> (korelasi 2 desimal) untuk pasangan unik (a sebelum b dalam urutan kolom) dengan <code>|korelasi| &gt;= batas</code>.</p>',
    'import pandas as pd\n\ndef pasangan_kuat(df, batas):\n    return []\n\nprint(pasangan_kuat(pd.DataFrame({"a": [1, 2], "b": [1, 2]}), 0.5))\n',
    'import pandas as pd\n\ndef pasangan_kuat(df, batas):\n    c = df.corr()\n    kol = list(df.columns)\n    return [(a, b, round(float(c.loc[a, b]), 2)) for i, a in enumerate(kol) for b in kol[i + 1:] if abs(c.loc[a, b]) >= batas]\n\nprint(pasangan_kuat(pd.DataFrame({"a": [1, 2], "b": [1, 2]}), 0.5))\n',
    'import pandas as pd\ndf = pd.DataFrame({"iklan": [1, 2, 3, 4, 5], "kunjungan": [10, 22, 29, 41, 50], "retur": [5, 1, 4, 2, 3]})\nassert pasangan_kuat(df, 0.9) == [("iklan", "kunjungan", 1.0)]\nassert pasangan_kuat(df, 0.99) == [("iklan", "kunjungan", 1.0)]\nassert len(pasangan_kuat(df, 0.0)) == 3'),

  'k5-m5-b5': ART(
    'Kamu bisa menemukan pola dengan melihat tren waktu, pertumbuhan, dan perbandingan segmen.',
    `<h3>Mencari pola</h3>
<p>Pola yang sering dicari: <b>tren</b> (naik atau turun), <b>musiman</b> (hari atau bulan tertentu), <b>perbedaan segmen</b>, dan <b>titik balik</b>. Hitung pertumbuhan persentase antar periode dengan <code>pct_change</code> agar perubahan mudah dibandingkan.</p>
<pre class="run"><code>import pandas as pd
omzet = pd.Series([100, 110, 99, 130])
print((omzet.pct_change() * 100).round(1).tolist())</code></pre>`,
    ['Cari tren, musiman, perbedaan segmen, dan titik balik.', 'pct_change menghitung pertumbuhan persentase antar periode.', 'Perubahan persentase memudahkan perbandingan antar periode.'],
    '<p>Tulis <code>pertumbuhan(nilai)</code> yang mengembalikan list pertumbuhan persen antar periode berurutan (<code>(baru - lama) / lama * 100</code>) dibulatkan 1 desimal; panjangnya <code>len(nilai) - 1</code>.</p>',
    'def pertumbuhan(nilai):\n    return []\n\nprint(pertumbuhan([100, 110]))\n',
    'def pertumbuhan(nilai):\n    return [round((b - a) / a * 100, 1) for a, b in zip(nilai, nilai[1:])]\n\nprint(pertumbuhan([100, 110]))\n',
    'assert pertumbuhan([100, 110, 99, 130]) == [10.0, -10.0, 31.3]\nassert pertumbuhan([5]) == []'),

  'k5-m5-b6': ART(
    'Kamu bisa mendokumentasikan hasil EDA menjadi insight yang jelas, terukur, dan dapat ditindaklanjuti.',
    `<h3>Dari temuan menjadi insight</h3>
<p>Temuan baru menjadi <b>insight</b> bila disertai konteks dan implikasi. Rumus kalimat: <i>apa yang terjadi + seberapa besar + mungkin penyebab + saran tindakan</i>. Contoh: "Omzet akhir pekan 38 persen lebih tinggi daripada hari kerja; pertimbangkan menambah staf pada Sabtu." Catat juga asumsi dan keterbatasan.</p>
<pre class="run"><code>def kalimat(metrik, awal, akhir):
    persen = (akhir - awal) / awal * 100
    arah = "naik" if persen &gt;= 0 else "turun"
    return f"{metrik} {arah} {abs(persen):.1f} persen, dari {awal} menjadi {akhir}."
print(kalimat("Omzet", 100, 138))</code></pre>`,
    ['Insight = temuan + besar + penyebab yang mungkin + saran tindakan.', 'Catat asumsi dan keterbatasan.', 'Kalimat yang jelas dan terukur lebih mudah ditindaklanjuti.'],
    '<p>Tulis <code>kalimat_temuan(metrik, awal, akhir)</code> yang menghasilkan teks seperti <code>"Omzet naik 38.0 persen, dari 100 menjadi 138."</code> (<code>naik</code> bila perubahan nol atau positif, <code>turun</code> bila negatif).</p>',
    'def kalimat_temuan(metrik, awal, akhir):\n    return ""\n\nprint(kalimat_temuan("Omzet", 100, 138))\n',
    'def kalimat_temuan(metrik, awal, akhir):\n    persen = (akhir - awal) / awal * 100\n    arah = "naik" if persen >= 0 else "turun"\n    return f"{metrik} {arah} {abs(persen):.1f} persen, dari {awal} menjadi {akhir}."\n\nprint(kalimat_temuan("Omzet", 100, 138))\n',
    'assert kalimat_temuan("Omzet", 100, 138) == "Omzet naik 38.0 persen, dari 100 menjadi 138."\nassert kalimat_temuan("Keluhan", 40, 30) == "Keluhan turun 25.0 persen, dari 40 menjadi 30."'),

  'k5-m5-b7': UJI('Exploratory Data Analysis', [
    ['Tujuan utama EDA adalah...', ['Langsung membuat model', 'Memahami data, menemukan pola dan anomali', 'Menghapus semua pencilan', 'Menyimpan data'], 1, 'EDA mengenali struktur, pola, anomali, dan hubungan sebelum langkah berikutnya.'],
    ['Untuk memahami variabel kategorik tunggal, yang dihitung adalah...', ['Korelasi', 'Frekuensi dan proporsi tiap kategori', 'Simpangan baku', 'Kuartil'], 1, 'value_counts memberi frekuensi tiap kategori.'],
    ['Membandingkan rata-rata omzet antar kota termasuk analisis...', ['Univariat numerik', 'Bivariat kategori vs numerik', 'Multivariat saja', 'Tidak ada'], 1, 'Satu variabel kategori (kota) dibandingkan dengan satu numerik (omzet).'],
    ['crosstab dipakai untuk...', ['Tabel silang dua variabel kategori', 'Menghapus duplikat', 'Mengganti tipe', 'Menggabungkan tabel'], 0, 'crosstab menghitung frekuensi kombinasi dua kategori.'],
    ['Matriks korelasi yang tinggi antara dua fitur berarti...', ['Sebab-akibat pasti', 'Keduanya bergerak bersama secara linear, belum tentu sebab-akibat', 'Data salah', 'Salah satu harus dihapus selalu'], 1, 'Korelasi tidak membuktikan sebab-akibat; mungkin ada variabel pengganggu.'],
    ['pct_change berguna untuk...', ['Menghitung pertumbuhan persentase antar periode', 'Membagi data', 'Mengacak data', 'Mengubah tipe'], 0, 'Mengukur perubahan relatif dari periode sebelumnya.'],
    ['Insight yang baik mengandung...', ['Hanya angka', 'Temuan, besarnya, dan implikasi atau saran tindakan', 'Hanya grafik', 'Kode program'], 1, 'Insight menghubungkan temuan dengan keputusan.'],
    ['Pola yang berulang pada hari atau bulan tertentu disebut...', ['Pencilan', 'Musiman', 'Bias', 'Duplikat'], 1, 'Musiman adalah pola periodik yang berulang.'],
    ['Setelah menemukan korelasi menarik, langkah bijak berikutnya adalah...', ['Menyimpulkan sebab-akibat', 'Memeriksa variabel pengganggu dan memverifikasi dengan analisis lain', 'Menghapus variabel', 'Mengabaikannya'], 1, 'Konfirmasi dengan analisis tambahan sebelum menyimpulkan.'],
    ['Mengapa mencatat asumsi dan keterbatasan penting?', ['Agar laporan lebih panjang', 'Agar pembaca menilai seberapa andal kesimpulan', 'Tidak penting', 'Agar tidak perlu data'], 1, 'Transparansi membantu pengambil keputusan menimbang temuan.'],
  ]),
});
