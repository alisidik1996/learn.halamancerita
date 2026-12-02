// Kelas 5 (Analisis Data), Modul 4: Data Wrangling (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k5-m4-b1': ART(
    'Kamu bisa memilih kolom dan baris dengan loc, iloc, dan syarat boolean, serta memakai query untuk penyaringan yang mudah dibaca.',
    `<h3>Memilih data</h3>
<ul><li><code>df["kolom"]</code> atau <code>df[["a", "b"]]</code>: pilih kolom.</li><li><code>df.loc[baris, kolom]</code>: berdasarkan <b>label</b>.</li><li><code>df.iloc[i, j]</code>: berdasarkan <b>posisi</b>.</li><li><code>df[syarat]</code>: baris yang memenuhi syarat boolean. Gabungkan dengan <code>&amp;</code>, <code>|</code>, <code>~</code> dan beri kurung.</li></ul>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kota": ["A", "B", "A", "C"], "jumlah": [3, 5, 8, 2], "harga": [10, 12, 9, 15]})
print(df[(df["kota"] == "A") &amp; (df["jumlah"] &gt; 3)])
print(df.query("jumlah &gt;= 5 and harga &lt; 13"))
print(df.loc[df["kota"] == "A", ["jumlah", "harga"]])</code></pre>`,
    ['loc memilih berdasarkan label, iloc berdasarkan posisi.', 'Gabungkan syarat dengan &, |, dan ~ lengkap dengan kurung.', 'query menulis penyaringan dengan sintaks yang lebih mudah dibaca.'],
    '<p>Tulis <code>filter_jual(df, kota, min_jumlah)</code> yang mengembalikan DataFrame baris dengan <code>kota</code> sama dan <code>jumlah &gt;= min_jumlah</code>, indeks direset (<code>drop=True</code>).</p>',
    'import pandas as pd\n\ndef filter_jual(df, kota, min_jumlah):\n    return df\n\nprint(filter_jual(pd.DataFrame({"kota": ["A"], "jumlah": [1]}), "A", 1))\n',
    'import pandas as pd\n\ndef filter_jual(df, kota, min_jumlah):\n    return df[(df["kota"] == kota) & (df["jumlah"] >= min_jumlah)].reset_index(drop=True)\n\nprint(filter_jual(pd.DataFrame({"kota": ["A"], "jumlah": [1]}), "A", 1))\n',
    'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "B", "A", "C"], "jumlah": [3, 5, 8, 2]})\nh = filter_jual(df, "A", 4)\nassert h["jumlah"].tolist() == [8] and list(h.index) == [0]\nassert filter_jual(df, "A", 3)["jumlah"].tolist() == [3, 8]\nassert len(filter_jual(df, "Z", 1)) == 0'),

  'k5-m4-b2': ART(
    'Kamu bisa membersihkan tipe data: mengubah teks menjadi angka dan tanggal serta merapikan string.',
    `<h3>Tipe dan string</h3>
<p>Data dari berkas sering bertipe teks: "Rp 18.000" bukan angka, "2024-05-01" bukan tanggal. Bersihkan dengan <code>str.replace</code>, <code>str.strip</code>, lalu <code>pd.to_numeric</code> dan <code>pd.to_datetime</code>. Gunakan <code>errors="coerce"</code> agar nilai yang gagal menjadi kosong (NaN), bukan error.</p>
<pre class="run"><code>import pandas as pd
harga = pd.Series(["Rp 18.000", " Rp 15.000", "n/a"])
bersih = harga.str.replace(r"\\D", "", regex=True)
print(pd.to_numeric(bersih, errors="coerce").tolist())
print(pd.to_datetime(pd.Series(["2024-05-01", "tidak valid"]), errors="coerce").tolist())</code></pre>`,
    ['Ubah teks menjadi angka dan tanggal dengan to_numeric dan to_datetime.', 'errors="coerce" mengubah nilai gagal menjadi NaN.', 'Rapikan string dengan str.strip, str.replace, dan str.title.'],
    '<p>Tulis <code>bersihkan_harga(s)</code> yang menerima Series teks seperti <code>"Rp 18.000"</code>, membuang semua karakter bukan digit, dan mengembalikan list angka (float) dengan <code>NaN</code> untuk yang kosong atau tidak valid.</p>',
    'import pandas as pd\n\ndef bersihkan_harga(s):\n    return []\n\nprint(bersihkan_harga(pd.Series(["Rp 1.000"])))\n',
    'import pandas as pd\n\ndef bersihkan_harga(s):\n    return pd.to_numeric(s.str.replace(r"\\D", "", regex=True), errors="coerce").tolist()\n\nprint(bersihkan_harga(pd.Series(["Rp 1.000"])))\n',
    'import pandas as pd, math\nh = bersihkan_harga(pd.Series(["Rp 18.000", " Rp 15.000", "n/a"]))\nassert h[:2] == [18000.0, 15000.0] and math.isnan(h[2])'),

  'k5-m4-b3': ART(
    'Kamu bisa membuat kolom baru dengan hitungan, np.where, map, dan pengelompokan nilai (cut).',
    `<h3>Transformasi kolom</h3>
<pre class="run"><code>import pandas as pd, numpy as np
df = pd.DataFrame({"harga": [8000, 15000, 22000, 45000], "kota": ["A", "B", "A", "C"]})
df["ppn"] = df["harga"] * 0.11                                  # hitungan antar kolom
df["mahal"] = np.where(df["harga"] &gt;= 20000, "ya", "tidak")     # kondisi
df["wilayah"] = df["kota"].map({"A": "Jawa", "B": "Sumatra"})  # pemetaan (tak terpetakan: NaN)
df["kelas"] = pd.cut(df["harga"], [0, 10000, 30000, float("inf")], labels=["murah", "sedang", "mahal"])
print(df)</code></pre>
<p><code>apply</code> menjalankan fungsi per baris atau elemen, tetapi lebih lambat daripada operasi vektor; pakai hanya bila perlu.</p>`,
    ['Kolom baru dibuat dari hitungan antar kolom, np.where, map, atau pd.cut.', 'map memetakan nilai, dan nilai tak terpetakan menjadi NaN.', 'Utamakan operasi vektor daripada apply yang lebih lambat.'],
    '<p>Tulis <code>kelas_harga(s)</code> yang menerima Series harga dan mengembalikan list kelas: <code>"murah"</code> (&lt;= 10000), <code>"sedang"</code> (&lt;= 30000), selain itu <code>"mahal"</code>, memakai <code>pd.cut</code> (batas kanan inklusif bawaan).</p>',
    'import pandas as pd\n\ndef kelas_harga(s):\n    return []\n\nprint(kelas_harga(pd.Series([5000])))\n',
    'import pandas as pd\n\ndef kelas_harga(s):\n    return [str(v) for v in pd.cut(s, [0, 10000, 30000, float("inf")], labels=["murah", "sedang", "mahal"])]\n\nprint(kelas_harga(pd.Series([5000])))\n',
    'import pandas as pd\nassert kelas_harga(pd.Series([8000, 10000, 15000, 30000, 45000])) == ["murah", "murah", "sedang", "sedang", "mahal"]'),

  'k5-m4-b4': ART(
    'Kamu bisa menggabungkan tabel dengan merge dan concat serta memilih jenis join yang sesuai.',
    `<h3>Menggabungkan data</h3>
<ul><li><code>pd.concat([a, b])</code>: menumpuk baris (atau kolom dengan <code>axis=1</code>).</li><li><code>a.merge(b, on="kunci", how="left")</code>: menggabungkan berdasarkan kolom kunci. <code>how</code>: <code>inner</code> (hanya yang ada di keduanya), <code>left</code>, <code>right</code>, <code>outer</code>.</li></ul>
<p>Periksa jumlah baris sebelum dan sesudah merge: lonjakan tak terduga menandakan kunci duplikat.</p>
<pre class="run"><code>import pandas as pd
pesanan = pd.DataFrame({"id_pelanggan": [1, 2, 1, 3], "nilai": [100, 50, 70, 30]})
pelanggan = pd.DataFrame({"id_pelanggan": [1, 2], "nama": ["Ani", "Budi"]})
print(pesanan.merge(pelanggan, on="id_pelanggan", how="left"))</code></pre>`,
    ['concat menumpuk tabel, merge menggabungkan berdasarkan kolom kunci.', 'Pilih how: inner, left, right, atau outer sesuai kebutuhan.', 'Periksa jumlah baris setelah merge untuk menemukan kunci duplikat.'],
    '<p>Tulis <code>gabung_pelanggan(pesanan, pelanggan)</code> yang melakukan left merge pada <code>id_pelanggan</code> dan mengembalikan list nama pelanggan per pesanan (<code>None</code> bila tidak ada).</p>',
    'import pandas as pd\n\ndef gabung_pelanggan(pesanan, pelanggan):\n    return []\n\nprint(gabung_pelanggan(pd.DataFrame({"id_pelanggan": [1]}), pd.DataFrame({"id_pelanggan": [1], "nama": ["A"]})))\n',
    'import pandas as pd\n\ndef gabung_pelanggan(pesanan, pelanggan):\n    h = pesanan.merge(pelanggan, on="id_pelanggan", how="left")\n    return [None if pd.isna(n) else n for n in h["nama"]]\n\nprint(gabung_pelanggan(pd.DataFrame({"id_pelanggan": [1]}), pd.DataFrame({"id_pelanggan": [1], "nama": ["A"]})))\n',
    'import pandas as pd\np = pd.DataFrame({"id_pelanggan": [1, 2, 1, 3], "nilai": [100, 50, 70, 30]})\nk = pd.DataFrame({"id_pelanggan": [1, 2], "nama": ["Ani", "Budi"]})\nassert gabung_pelanggan(p, k) == ["Ani", "Budi", "Ani", None]'),

  'k5-m4-b5': ART(
    'Kamu bisa meringkas data dengan groupby, agg, dan pivot_table.',
    `<h3>Agregasi</h3>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kota": ["A", "A", "B", "B"], "produk": ["kopi", "teh", "kopi", "kopi"], "omzet": [10, 5, 8, 12]})
print(df.groupby("kota")["omzet"].sum())
print(df.groupby(["kota", "produk"])["omzet"].agg(["sum", "count"]))
print(df.pivot_table(index="kota", columns="produk", values="omzet", aggfunc="sum", fill_value=0))</code></pre>
<p><code>pivot_table</code> menyusun ringkasan dua dimensi (baris dan kolom) seperti tabel pivot di spreadsheet.</p>`,
    ['groupby dengan agg meringkas data per kelompok.', 'pivot_table membuat ringkasan dua dimensi.', 'fill_value mengisi sel kosong hasil pivot.'],
    '<p>Tulis <code>omzet_pivot(df)</code> yang mengembalikan dictionary bersarang <code>{kota: {produk: total_omzet}}</code> dari pivot_table (<code>fill_value=0</code>), nilai int.</p>',
    'import pandas as pd\n\ndef omzet_pivot(df):\n    return {}\n\nprint(omzet_pivot(pd.DataFrame({"kota": ["A"], "produk": ["x"], "omzet": [1]})))\n',
    'import pandas as pd\n\ndef omzet_pivot(df):\n    p = df.pivot_table(index="kota", columns="produk", values="omzet", aggfunc="sum", fill_value=0)\n    return {k: {c: int(v) for c, v in baris.items()} for k, baris in p.iterrows()}\n\nprint(omzet_pivot(pd.DataFrame({"kota": ["A"], "produk": ["x"], "omzet": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "A", "B", "B"], "produk": ["kopi", "teh", "kopi", "kopi"], "omzet": [10, 5, 8, 12]})\nassert omzet_pivot(df) == {"A": {"kopi": 10, "teh": 5}, "B": {"kopi": 20, "teh": 0}}'),

  'k5-m4-b6': ART(
    'Kamu bisa bekerja dengan data waktu: mengekstrak komponen tanggal dan meringkas per bulan.',
    `<h3>Data deret waktu</h3>
<p>Setelah kolom diubah menjadi tanggal, aksesor <code>.dt</code> memberi komponen: <code>dt.year</code>, <code>dt.month</code>, <code>dt.dayofweek</code>, <code>dt.to_period("M")</code>. Dengan itu kita meringkas per bulan atau per hari dalam seminggu. <code>melt</code> mengubah tabel lebar menjadi panjang, dan <code>pivot</code> sebaliknya.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"tanggal": pd.to_datetime(["2024-05-03", "2024-05-20", "2024-06-01"]), "omzet": [10, 20, 5]})
print(df.groupby(df["tanggal"].dt.to_period("M"))["omzet"].sum())
print(df["tanggal"].dt.dayofweek.tolist())</code></pre>`,
    ['Aksesor .dt mengekstrak komponen tanggal.', 'to_period("M") mengelompokkan per bulan.', 'melt dan pivot mengubah bentuk tabel lebar dan panjang.'],
    '<p>Tulis <code>omzet_bulanan(df)</code> untuk DataFrame berkolom <code>tanggal</code> (teks <code>YYYY-MM-DD</code>) dan <code>omzet</code>, yang mengembalikan dictionary <code>"YYYY-MM"</code> ke total omzet (int).</p>',
    'import pandas as pd\n\ndef omzet_bulanan(df):\n    return {}\n\nprint(omzet_bulanan(pd.DataFrame({"tanggal": ["2024-05-01"], "omzet": [1]})))\n',
    'import pandas as pd\n\ndef omzet_bulanan(df):\n    t = pd.to_datetime(df["tanggal"])\n    h = df.groupby(t.dt.strftime("%Y-%m"))["omzet"].sum()\n    return {k: int(v) for k, v in h.items()}\n\nprint(omzet_bulanan(pd.DataFrame({"tanggal": ["2024-05-01"], "omzet": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"tanggal": ["2024-05-03", "2024-05-20", "2024-06-01"], "omzet": [10, 20, 5]})\nassert omzet_bulanan(df) == {"2024-05": 30, "2024-06": 5}'),

  'k5-m4-b7': UJI('Data Wrangling', [
    ['loc dan iloc berbeda karena...', ['loc berdasarkan label dan iloc berdasarkan posisi', 'Tidak ada beda', 'iloc untuk kolom saja', 'loc untuk angka saja'], 0, 'loc memakai label indeks dan kolom, sedangkan iloc memakai posisi integer.'],
    ['Cara menggabungkan syarat boolean pada DataFrame adalah...', ['and dan or', 'Operator & dan | dengan kurung', 'Tanda plus', 'Tidak bisa'], 1, 'Operator and/or tidak bekerja per elemen; gunakan & dan | dengan tiap syarat dalam kurung.'],
    ['errors="coerce" pada to_numeric akan...', ['Menghentikan program', 'Mengubah nilai tidak valid menjadi NaN', 'Menghapus baris', 'Mengubahnya menjadi 0'], 1, 'Nilai yang gagal dikonversi menjadi NaN sehingga bisa ditangani kemudian.'],
    ['Untuk membagi harga menjadi kelas murah, sedang, mahal, fungsi yang cocok adalah...', ['pd.cut', 'pd.merge', 'df.drop', 'df.sort'], 0, 'pd.cut mengelompokkan nilai numerik ke dalam rentang berlabel.'],
    ['Left merge mempertahankan...', ['Hanya baris yang ada di kedua tabel', 'Semua baris tabel kiri', 'Semua baris tabel kanan saja', 'Tidak ada baris'], 1, 'how="left" menjaga semua baris tabel kiri dan mengisi NaN bila tidak ada pasangan.'],
    ['Lonjakan jumlah baris setelah merge biasanya menandakan...', ['Merge sukses', 'Kunci duplikat di salah satu tabel', 'Data bersih', 'Tidak ada arti'], 1, 'Kunci yang berulang menggandakan baris hasil gabungan.'],
    ['pivot_table cocok untuk...', ['Menghapus pencilan', 'Ringkasan dua dimensi (baris dan kolom)', 'Mengubah tipe', 'Membaca CSV'], 1, 'Mirip tabel pivot di spreadsheet.'],
    ['Aksesor yang dipakai untuk mengambil bulan dari kolom tanggal adalah...', ['.str.month', '.dt.month', '.map.month', '.cut.month'], 1, 'Aksesor .dt memberi komponen tanggal dan waktu.'],
    ['Mengapa operasi vektor lebih baik daripada apply per baris?', ['Lebih cepat dan ringkas', 'Lebih lambat', 'Tidak bisa dipakai', 'Hanya untuk teks'], 0, 'Operasi vektor dijalankan di tingkat array yang dioptimalkan.'],
    ['melt mengubah tabel...', ['Panjang menjadi lebar', 'Lebar menjadi panjang', 'Menjadi grafik', 'Menjadi teks'], 1, 'melt melelehkan banyak kolom menjadi pasangan variabel dan nilai.'],
  ]),
});
