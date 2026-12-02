// Kelas 5 Analisis Data, Modul 4: Data Wrangling.
// Urutan: gathering (merge, concat) -> assessing -> cleaning missing -> cleaning duplikat/tipe/inkonsisten -> reshape -> transformasi -> ujian.
Object.assign(window.MATERI, {
  'k5-m4-b1': A({
    judul: 'Gathering Data: Menggabungkan Tabel dengan merge dan concat',
    tujuan: 'Kamu bisa menggabungkan beberapa sumber data dengan merge (berbagai jenis join) dan concat.',
    isi: `<h3>merge</h3>
<p><code>pd.merge(kiri, kanan, on="kunci", how=...)</code> menggabungkan berdasarkan kolom kunci, seperti JOIN di SQL.</p>
<table><thead><tr><th>how</th><th>Hasil</th></tr></thead><tbody>
<tr><td>inner</td><td>hanya kunci yang ada di kedua tabel</td></tr>
<tr><td>left</td><td>semua baris kiri, kanan bila cocok</td></tr>
<tr><td>right</td><td>semua baris kanan</td></tr>
<tr><td>outer</td><td>semua baris kedua tabel</td></tr></tbody></table>
<p><code>indicator=True</code> menambah kolom asal baris, berguna mencari data yang tidak cocok. <code>validate="many_to_one"</code> memastikan kunci tabel kanan unik.</p>
<h3>concat</h3>
<p><code>pd.concat([jan, feb])</code> menumpuk tabel dengan kolom yang sama (misalnya laporan per bulan).</p>
<pre class="run"><code>import pandas as pd
pesanan = pd.DataFrame({"id": [1, 2, 3, 4], "pelanggan_id": [10, 11, 10, 99], "total": [100, 250, 80, 60]})
pelanggan = pd.DataFrame({"pelanggan_id": [10, 11, 12], "kota": ["Bandung", "Jakarta", "Medan"]})
g = pesanan.merge(pelanggan, on="pelanggan_id", how="left", indicator=True, validate="many_to_one")
print(g)
print("tidak cocok:", g.loc[g["_merge"] == "left_only", "id"].tolist())
jan = pd.DataFrame({"bulan": ["Jan"], "omzet": [500]}); feb = pd.DataFrame({"bulan": ["Feb"], "omzet": [620]})
print(pd.concat([jan, feb], ignore_index=True))</code></pre>`,
    ringkasan: ['merge menggabungkan tabel berdasarkan kunci dengan inner, left, right, atau outer.', 'indicator dan validate membantu memeriksa hasil gabungan.', 'concat menumpuk tabel berkolom sama.'],
    tugas: '<p>Tulis fungsi <code>pesanan_tanpa_pelanggan(pesanan, pelanggan)</code> yang mengembalikan list <code>id</code> pesanan yang <code>pelanggan_id</code>-nya tidak ada di tabel pelanggan.</p>',
    starter: 'def pesanan_tanpa_pelanggan(pesanan, pelanggan):\n    return []\n',
    solution: 'def pesanan_tanpa_pelanggan(pesanan, pelanggan):\n    g = pesanan.merge(pelanggan[["pelanggan_id"]], on="pelanggan_id", how="left", indicator=True)\n    return g.loc[g["_merge"] == "left_only", "id"].tolist()\n',
    test: 'import pandas as pd\np = pd.DataFrame({"id": [1, 2, 3], "pelanggan_id": [10, 99, 11]})\nc = pd.DataFrame({"pelanggan_id": [10, 11], "kota": ["A", "B"]})\nassert pesanan_tanpa_pelanggan(p, c) == [2]',
  }),

  'k5-m4-b2': A({
    judul: 'Assessing Data: Memeriksa Struktur dan Masalah Data',
    tujuan: 'Kamu bisa memeriksa struktur, tipe, nilai kosong, duplikat, dan nilai janggal secara sistematis sebelum membersihkan.',
    isi: `<h3>Daftar periksa</h3>
<ol><li><code>df.shape</code>, <code>df.info()</code>: ukuran dan tipe kolom. Angka yang terbaca <code>object</code> menandakan ada teks di dalamnya.</li>
<li><code>df.isna().sum()</code>: nilai kosong per kolom.</li>
<li><code>df.duplicated().sum()</code> dan duplikat kunci.</li>
<li><code>df.describe()</code>: nilai minimum/maksimum janggal (umur -3, harga 0).</li>
<li><code>df["kolom"].unique()</code> atau <code>value_counts()</code> untuk kategori: penulisan tidak seragam.</li></ol>
<p>Catat setiap masalah dalam daftar <b>masalah kualitas</b> dan <b>masalah kerapian</b> sebelum memperbaikinya, agar pembersihan terarah dan terdokumentasi.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "tanggal": ["2024-01-05", "2024-01-05", "05/01/2024", None],
    "kota": ["Jakarta", "Jakarta", "jakarta ", "Bandung"],
    "total": ["150000", "150000", "75.000", "-20000"],
})
print(df.dtypes)
print("kosong:", df.isna().sum().to_dict())
print("duplikat:", int(df.duplicated().sum()))
print("kota unik:", df["kota"].unique())
print("total bukan angka:", pd.to_numeric(df["total"], errors="coerce").isna().sum())</code></pre>`,
    ringkasan: ['Periksa ukuran, tipe, kosong, duplikat, rentang, dan penulisan kategori.', 'Tipe object pada kolom angka menandakan ada teks.', 'Catat masalah sebelum membersihkan.'],
    tugas: '<p>Tulis fungsi <code>kolom_angka_tercemar(df, kolom)</code> yang mengembalikan banyaknya nilai tidak kosong di kolom yang tidak bisa diubah menjadi angka dengan <code>pd.to_numeric(errors="coerce")</code>.</p>',
    starter: 'def kolom_angka_tercemar(df, kolom):\n    return 0\n',
    solution: 'import pandas as pd\n\ndef kolom_angka_tercemar(df, kolom):\n    asli = df[kolom]\n    hasil = pd.to_numeric(asli, errors="coerce")\n    return int((hasil.isna() & asli.notna()).sum())\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"total": ["150000", "75.000", None, "abc", "10"]})\nassert kolom_angka_tercemar(df, "total") == 1',
  }),

  'k5-m4-b3': A({
    judul: 'Cleaning: Menangani Nilai Kosong',
    tujuan: 'Kamu bisa memilih strategi menghapus atau mengisi nilai kosong, termasuk mengisi per kelompok dan untuk deret waktu.',
    isi: `<h3>Strategi</h3>
<table><thead><tr><th>Situasi</th><th>Strategi</th></tr></thead><tbody>
<tr><td>Baris kosong sedikit dan acak</td><td><code>dropna(subset=[...])</code></td></tr>
<tr><td>Numerik</td><td>isi median, atau median per kelompok (<code>groupby().transform("median")</code>)</td></tr>
<tr><td>Kategori</td><td>isi modus atau "Tidak diketahui"</td></tr>
<tr><td>Deret waktu</td><td><code>ffill</code> (nilai sebelumnya) atau <code>interpolate</code></td></tr>
<tr><td>Kosong bermakna</td><td>isi 0 bila memang berarti nol (tidak ada transaksi)</td></tr></tbody></table>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kategori": ["Fashion", "Fashion", "Elektronik", "Elektronik", "Fashion"], "harga": [50000, None, 300000, None, 70000], "kota": ["A", None, "B", "B", "A"]})
df["harga"] = df["harga"].fillna(df.groupby("kategori")["harga"].transform("median"))
df["kota"] = df["kota"].fillna("Tidak diketahui")
print(df)
suhu = pd.Series([30.0, None, 32.0, None, None, 35.0])
print(suhu.ffill().tolist(), suhu.interpolate().tolist())</code></pre>`,
    ringkasan: ['Hapus bila sedikit dan acak, isi bila ingin mempertahankan data.', 'Isi median per kelompok lebih cermat daripada median global.', 'Deret waktu diisi dengan ffill atau interpolasi.'],
    tugas: '<p>Tulis fungsi <code>isi_per_kelompok(df, kolom, kelompok)</code> yang mengembalikan salinan df dengan nilai kosong di <code>kolom</code> diisi median per <code>kelompok</code>.</p>',
    starter: 'def isi_per_kelompok(df, kolom, kelompok):\n    return df\n',
    solution: 'def isi_per_kelompok(df, kolom, kelompok):\n    d = df.copy()\n    d[kolom] = d[kolom].fillna(d.groupby(kelompok)[kolom].transform("median"))\n    return d\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"k": ["a", "a", "b", "b"], "v": [10, None, 100, None]})\nassert isi_per_kelompok(df, "v", "k")["v"].tolist() == [10.0, 10.0, 100.0, 100.0] and df["v"].isna().sum() == 2',
  }),

  'k5-m4-b4': A({
    judul: 'Cleaning: Duplikat, Tipe Data, dan Nilai Tidak Konsisten',
    tujuan: 'Kamu bisa menghapus duplikat, memperbaiki tipe data angka dan tanggal, serta menyeragamkan nilai kategori.',
    isi: `<h3>Langkah</h3>
<ol><li>Rapikan teks: <code>str.strip()</code>, <code>str.title()</code>, <code>replace</code> untuk sinonim ("DKI Jakarta" → "Jakarta").</li>
<li>Perbaiki angka: buang pemisah ribuan lalu <code>astype(int)</code> atau <code>pd.to_numeric</code>.</li>
<li>Perbaiki tanggal: <code>pd.to_datetime(..., format=..., errors="coerce")</code>; format campuran ditangani terpisah.</li>
<li>Hapus duplikat setelah teks rapi: <code>drop_duplicates(subset=[kunci], keep="last")</code>.</li>
<li>Tangani nilai mustahil: ganti NaN atau hapus.</li></ol>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"id": [1, 1, 2, 3], "kota": [" jakarta", "Jakarta", "DKI Jakarta", "bandung"], "total": ["150.000", "150.000", "75.000", "-1"], "tgl": ["2024-01-05", "2024-01-05", "2024-01-06", "2024-13-01"]})
d = df.copy()
d["kota"] = d["kota"].str.strip().str.title().replace({"Dki Jakarta": "Jakarta"})
d["total"] = pd.to_numeric(d["total"].str.replace(".", "", regex=False))
d.loc[d["total"] < 0, "total"] = None
d["tgl"] = pd.to_datetime(d["tgl"], format="%Y-%m-%d", errors="coerce")
d = d.drop_duplicates(subset=["id"], keep="last")
print(d)
print(d.dtypes)</code></pre>`,
    ringkasan: ['Rapikan teks dan seragamkan sinonim sebelum menghapus duplikat.', 'to_numeric dan to_datetime dengan errors="coerce" memperbaiki tipe.', 'Nilai mustahil diganti NaN atau dihapus.'],
    tugas: '<p>Tulis fungsi <code>rapikan_kota(seri, sinonim)</code> yang menerima Series kota dan dictionary sinonim (setelah title case), lalu mengembalikan list kota yang sudah di-strip, title case, dan diganti sinonimnya.</p>',
    starter: 'def rapikan_kota(seri, sinonim):\n    return seri.tolist()\n',
    solution: 'def rapikan_kota(seri, sinonim):\n    return seri.str.strip().str.title().replace(sinonim).tolist()\n',
    test: 'import pandas as pd\nassert rapikan_kota(pd.Series([" jakarta", "DKI JAKARTA", "bandung "]), {"Dki Jakarta": "Jakarta"}) == ["Jakarta", "Jakarta", "Bandung"]',
  }),

  'k5-m4-b5': A({
    judul: 'Reshape Data: pivot_table, melt, dan crosstab',
    tujuan: 'Kamu bisa mengubah bentuk data antara format panjang dan lebar sesuai kebutuhan analisis dan grafik.',
    isi: `<h3>Panjang dan lebar</h3>
<ul><li><b>Format panjang (tidy)</b>: satu baris satu pengamatan (kota, bulan, omzet). Cocok untuk groupby dan seaborn.</li>
<li><b>Format lebar</b>: baris kota, kolom bulan. Cocok untuk tabel laporan dan heatmap.</li></ul>
<table><thead><tr><th>Fungsi</th><th>Arah</th></tr></thead><tbody>
<tr><td><code>pivot_table(index, columns, values, aggfunc)</code></td><td>panjang → lebar, dengan agregasi</td></tr>
<tr><td><code>melt(id_vars, var_name, value_name)</code></td><td>lebar → panjang</td></tr>
<tr><td><code>pd.crosstab(a, b, normalize=...)</code></td><td>tabel frekuensi dua kategori</td></tr></tbody></table>
<pre class="run"><code>${DATA_PY.pesanan}
pesanan["bulan"] = pesanan["tanggal"].dt.month
lebar = pesanan.pivot_table(index="kota", columns="bulan", values="total", aggfunc="sum", fill_value=0)
print(lebar.iloc[:, :3])
panjang = lebar.reset_index().melt(id_vars="kota", var_name="bulan", value_name="omzet")
print(panjang.head())
print(pd.crosstab(pesanan["kota"], pesanan["kategori"], normalize="index").round(2))</code></pre>`,
    ringkasan: ['Format panjang cocok untuk groupby, format lebar untuk laporan.', 'pivot_table mengubah panjang ke lebar dengan agregasi; melt sebaliknya.', 'crosstab membuat tabel frekuensi dua kategori.'],
    tugas: '<p>Tulis fungsi <code>ke_panjang(df_lebar)</code> yang menerima DataFrame berkolom <code>kota</code> dan kolom-kolom bulan, lalu mengembalikan format panjang berkolom <code>kota</code>, <code>bulan</code>, <code>omzet</code>.</p>',
    starter: 'def ke_panjang(df_lebar):\n    return df_lebar\n',
    solution: 'def ke_panjang(df_lebar):\n    return df_lebar.melt(id_vars="kota", var_name="bulan", value_name="omzet")\n',
    test: 'import pandas as pd\nh = ke_panjang(pd.DataFrame({"kota": ["A", "B"], "Jan": [1, 2], "Feb": [3, 4]}))\nassert list(h.columns) == ["kota", "bulan", "omzet"] and len(h) == 4 and h["omzet"].sum() == 10',
  }),

  'k5-m4-b6': A({
    judul: 'Transformasi Data: apply, map, Operasi String, dan Tanggal',
    tujuan: 'Kamu bisa membuat kolom turunan dengan operasi vektor, map, apply, accessor str, dan dt.',
    isi: `<h3>Pilih cara tercepat</h3>
<ol><li><b>Operasi vektor</b> (paling cepat): <code>df["total"] * 1.1</code>, <code>np.where(...)</code>.</li>
<li><b>map</b> dengan dictionary untuk mengganti nilai: <code>df["kota"].map(wilayah)</code>.</li>
<li><b>Accessor</b>: <code>.str</code> untuk teks, <code>.dt</code> untuk tanggal.</li>
<li><b>apply</b> untuk logika rumit per baris (lebih lambat).</li></ol>
<pre class="run"><code>${DATA_PY.pesanan}
import numpy as np
wilayah = {"Jakarta": "Jawa", "Bandung": "Jawa", "Surabaya": "Jawa", "Medan": "Sumatra", "Makassar": "Sulawesi"}
pesanan["wilayah"] = pesanan["kota"].map(wilayah)
pesanan["besar"] = np.where(pesanan["total"] >= 500_000, "besar", "kecil")
pesanan["hari"] = pesanan["tanggal"].dt.day_name()
pesanan["kode"] = pesanan["kota"].str[:3].str.upper() + "-" + pesanan["id_pesanan"].astype(str)
pesanan["label"] = pesanan.apply(lambda r: "puas" if r["rating"] >= 4 else "perlu dicek", axis=1)
print(pesanan[["kota", "wilayah", "besar", "hari", "kode", "label"]].head())</code></pre>`,
    ringkasan: ['Utamakan operasi vektor dan np.where.', 'map mengganti nilai dengan dictionary; str dan dt untuk teks dan tanggal.', 'apply untuk logika rumit per baris.'],
    tugas: '<p>Tulis fungsi <code>tambah_wilayah(df, peta)</code> yang mengembalikan salinan df dengan kolom <code>wilayah</code> hasil <code>map</code> dari kolom <code>kota</code>; kota yang tidak ada di peta diisi <code>"Lainnya"</code>.</p>',
    starter: 'def tambah_wilayah(df, peta):\n    return df\n',
    solution: 'def tambah_wilayah(df, peta):\n    d = df.copy()\n    d["wilayah"] = d["kota"].map(peta).fillna("Lainnya")\n    return d\n',
    test: 'import pandas as pd\nh = tambah_wilayah(pd.DataFrame({"kota": ["Jakarta", "Ambon"]}), {"Jakarta": "Jawa"})\nassert h["wilayah"].tolist() == ["Jawa", "Lainnya"]',
  }),

  'k5-m4-b7': UJI('Data Wrangling', [
    ['merge dengan how="left" menghasilkan...', ['Hanya baris yang cocok', 'Semua baris tabel kiri', 'Semua baris tabel kanan', 'Tabel kosong'], 1, 'Baris kiri dipertahankan walau tidak ada pasangan.'],
    ['Fungsi untuk menumpuk tabel laporan Januari dan Februari adalah...', ['merge', 'concat', 'pivot', 'melt'], 1, 'concat menumpuk tabel berkolom sama.'],
    ['Kolom total bertipe object kemungkinan berarti...', ['Semua angka bulat', 'Ada teks di dalam kolom', 'Kolom kosong', 'Tanggal'], 1, 'pandas membaca kolom campuran sebagai object.'],
    ['Cara mengisi nilai kosong harga per kategori adalah...', ['fillna(0)', 'fillna(df.groupby("kategori")["harga"].transform("median"))', 'dropna()', 'astype(int)'], 1, 'transform mengembalikan median kelompok sejajar dengan baris asli.'],
    ['errors="coerce" pada pd.to_numeric berarti...', ['Program berhenti saat error', 'Nilai yang gagal diubah menjadi NaN', 'Semua jadi nol', 'Teks dipertahankan'], 1, 'Nilai tidak valid diganti NaN agar bisa ditangani.'],
    ['Fungsi untuk mengubah format lebar menjadi panjang adalah...', ['pivot_table', 'melt', 'crosstab', 'merge'], 1, 'melt membuka kolom-kolom menjadi baris.'],
    ['Cara tercepat menambah kolom total × 1.1 adalah...', ['apply per baris', 'Operasi vektor df["total"] * 1.1', 'Loop for', 'iterrows'], 1, 'Operasi vektor dijalankan di kode cepat untuk seluruh kolom.'],
    ['Duplikat sebaiknya dihapus...', ['Sebelum teks dirapikan', 'Setelah teks dirapikan', 'Tidak perlu', 'Setelah grafik dibuat'], 1, 'Penulisan berbeda baru terdeteksi sama setelah dirapikan.'],
  ]),
});
