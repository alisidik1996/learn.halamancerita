// Kelas 5 (Analisis Data), Modul 3: Pertimbangan dalam Pengolahan Data (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k5-m3-b1': ART(
    'Kamu memahami dimensi kualitas data dan bisa mengukur kelengkapan setiap kolom.',
    `<h3>Dimensi kualitas data</h3>
<ul><li><b>Kelengkapan</b>: seberapa banyak nilai terisi.</li><li><b>Validitas</b>: nilai sesuai aturan (umur 0 sampai 120).</li><li><b>Konsistensi</b>: penulisan seragam antar baris dan sumber.</li><li><b>Keunikan</b>: tidak ada duplikat.</li><li><b>Ketepatan waktu</b>: data cukup baru.</li><li><b>Akurasi</b>: sesuai kenyataan.</li></ul>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"a": [1, None, 3, 4], "b": ["x", "y", None, None]})
print((df.notna().mean() * 100).round(1).to_dict())</code></pre>`,
    ['Dimensi kualitas: kelengkapan, validitas, konsistensi, keunikan, ketepatan waktu, akurasi.', 'Ukur kualitas sebelum menganalisis.', 'notna().mean() memberi persentase kelengkapan per kolom.'],
    '<p>Tulis <code>kelengkapan(df)</code> yang mengembalikan dictionary kolom ke persentase nilai terisi (dibulatkan 1 desimal).</p>',
    'import pandas as pd\n\ndef kelengkapan(df):\n    return {}\n\nprint(kelengkapan(pd.DataFrame({"a": [1]})))\n',
    'import pandas as pd\n\ndef kelengkapan(df):\n    return {k: round(float(v) * 100, 1) for k, v in df.notna().mean().items()}\n\nprint(kelengkapan(pd.DataFrame({"a": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"a": [1, None, 3, 4], "b": ["x", "y", None, None]})\nassert kelengkapan(df) == {"a": 75.0, "b": 50.0}'),

  'k5-m3-b2': ART(
    'Kamu bisa menangani nilai kosong dengan membuang atau mengisinya menurut strategi yang tepat.',
    `<h3>Strategi nilai kosong</h3>
<ul><li><b>Buang baris</b> bila sedikit dan acak (<code>dropna</code>).</li><li><b>Isi dengan median/rata-rata</b> untuk numerik, <b>modus</b> untuk kategori.</li><li><b>Isi dengan konstanta</b> ("tidak diketahui") agar kekosongan tetap terlihat.</li></ul>
<p>Selalu periksa <i>mengapa</i> kosong: kosong acak, atau sistematis (kelompok tertentu tidak mengisi)? Catat keputusanmu.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"umur": [20, None, 30], "kota": ["A", None, "A"]})
df["umur"] = df["umur"].fillna(df["umur"].median())
df["kota"] = df["kota"].fillna(df["kota"].mode()[0])
print(df)</code></pre>`,
    ['Buang baris bila kosong sedikit dan acak, atau isi dengan median, modus, atau konstanta.', 'Periksa mengapa nilai kosong sebelum memilih strategi.', 'Catat keputusan penanganan.'],
    '<p>Tulis <code>isi_kosong(df, kolom, strategi)</code> yang mengembalikan salinan <code>df</code> dengan kolom <code>kolom</code> diisi menurut <code>strategi</code>: <code>"median"</code>, <code>"mean"</code>, atau <code>"modus"</code>.</p>',
    'import pandas as pd\n\ndef isi_kosong(df, kolom, strategi):\n    return df\n\nprint(isi_kosong(pd.DataFrame({"a": [1]}), "a", "median"))\n',
    'import pandas as pd\n\ndef isi_kosong(df, kolom, strategi):\n    d = df.copy()\n    if strategi == "median":\n        n = d[kolom].median()\n    elif strategi == "mean":\n        n = d[kolom].mean()\n    else:\n        n = d[kolom].mode().iloc[0]\n    d[kolom] = d[kolom].fillna(n)\n    return d\n\nprint(isi_kosong(pd.DataFrame({"a": [1]}), "a", "median"))\n',
    'import pandas as pd\ndf = pd.DataFrame({"umur": [20, None, 40, 30], "kota": ["A", None, "A", "B"]})\nassert isi_kosong(df, "umur", "median")["umur"].tolist() == [20.0, 30.0, 40.0, 30.0]\nassert isi_kosong(df, "umur", "mean")["umur"].tolist() == [20.0, 30.0, 40.0, 30.0]\nassert isi_kosong(df, "kota", "modus")["kota"].tolist() == ["A", "A", "A", "B"]\nassert df["umur"].isna().sum() == 1, "df asli tidak berubah"'),

  'k5-m3-b3': ART(
    'Kamu bisa mendeteksi dan membuang duplikat, termasuk duplikat yang tersembunyi oleh perbedaan penulisan.',
    `<h3>Duplikat dan konsistensi</h3>
<p>Baris ganda menggandakan hitungan. Duplikat sering tersembunyi: "Kopi", "kopi ", dan "KOPI" tampak berbeda. Seragamkan dulu (huruf kecil, buang spasi), baru <code>drop_duplicates</code>.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"produk": ["Kopi", "kopi ", "Teh"], "jumlah": [2, 2, 1]})
df["produk"] = df["produk"].str.strip().str.title()
print(df.drop_duplicates())</code></pre>`,
    ['Duplikat sering tersembunyi oleh perbedaan huruf dan spasi.', 'Seragamkan penulisan dulu, lalu drop_duplicates.', 'Periksa jumlah baris sebelum dan sesudah.'],
    '<p>Tulis <code>bersihkan_duplikat(df)</code> yang menyeragamkan kolom <code>produk</code> (<code>strip().str.title()</code>), membuang baris duplikat, mereset indeks (<code>drop=True</code>), dan mengembalikan DataFrame baru.</p>',
    'import pandas as pd\n\ndef bersihkan_duplikat(df):\n    return df\n\nprint(bersihkan_duplikat(pd.DataFrame({"produk": ["a"], "jumlah": [1]})))\n',
    'import pandas as pd\n\ndef bersihkan_duplikat(df):\n    d = df.copy()\n    d["produk"] = d["produk"].str.strip().str.title()\n    return d.drop_duplicates().reset_index(drop=True)\n\nprint(bersihkan_duplikat(pd.DataFrame({"produk": ["a"], "jumlah": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"produk": ["Kopi", "kopi ", "Teh", "KOPI"], "jumlah": [2, 2, 1, 3]})\nhasil = bersihkan_duplikat(df)\nassert hasil["produk"].tolist() == ["Kopi", "Teh", "Kopi"] and hasil["jumlah"].tolist() == [2, 1, 3]'),

  'k5-m3-b4': ART(
    'Kamu bisa mendeteksi pencilan dengan aturan IQR dan memutuskan penanganannya.',
    `<h3>Pencilan</h3>
<p>Pencilan bisa berupa kesalahan (usia 250), kejadian langka yang benar (transaksi besar), atau tanda kelompok berbeda. Deteksi dengan IQR atau z-score, lalu <b>selidiki</b> sebelum membuang. Pilihan penanganan: perbaiki, buang, batasi (winsorize), atau analisis terpisah.</p>
<pre class="run"><code>import pandas as pd
x = pd.Series([10, 12, 11, 13, 12, 95])
q1, q3 = x.quantile(.25), x.quantile(.75)
iqr = q3 - q1
print(q1 - 1.5 * iqr, q3 + 1.5 * iqr, x[(x &lt; q1 - 1.5 * iqr) | (x &gt; q3 + 1.5 * iqr)].tolist())</code></pre>`,
    ['Pencilan bisa kesalahan, kejadian langka yang benar, atau kelompok berbeda.', 'Deteksi dengan IQR atau z-score lalu selidiki sebelum membuang.', 'Pilihan penanganan: perbaiki, buang, batasi, atau analisis terpisah.'],
    '<p>Tulis <code>batas_iqr(s)</code> yang mengembalikan <code>(bawah, atas)</code> (float) dan <code>tanpa_pencilan(s)</code> yang mengembalikan list nilai yang berada di dalam batas (urutan asli).</p>',
    'import pandas as pd\n\ndef batas_iqr(s):\n    return 0.0, 0.0\n\ndef tanpa_pencilan(s):\n    return []\n\nprint(batas_iqr(pd.Series([1, 2, 3])))\n',
    'import pandas as pd\n\ndef batas_iqr(s):\n    q1, q3 = s.quantile(.25), s.quantile(.75)\n    iqr = q3 - q1\n    return float(q1 - 1.5 * iqr), float(q3 + 1.5 * iqr)\n\ndef tanpa_pencilan(s):\n    b, a = batas_iqr(s)\n    return [v for v in s.tolist() if b <= v <= a]\n\nprint(batas_iqr(pd.Series([1, 2, 3])))\n',
    'import pandas as pd\ns = pd.Series([10, 12, 11, 13, 12, 95])\nassert batas_iqr(s) == (9.0, 15.0)\nassert tanpa_pencilan(s) == [10, 12, 11, 13, 12]'),

  'k5-m3-b5': ART(
    'Kamu memahami bias sampel dan bisa membandingkan proporsi sampel dengan populasi.',
    `<h3>Apakah sampelnya mewakili?</h3>
<p>Survei lewat media sosial menjangkau orang muda lebih banyak daripada populasi. Bias seperti ini membuat kesimpulan tidak berlaku umum. Periksa komposisi sampel (usia, kota, jenis kelamin) terhadap populasi. Cara mengatasi: sampling acak, stratifikasi, atau pembobotan.</p>
<pre class="run"><code>populasi = {"muda": 0.3, "dewasa": 0.5, "tua": 0.2}
sampel = {"muda": 0.6, "dewasa": 0.3, "tua": 0.1}
print({k: round(sampel[k] - populasi[k], 2) for k in populasi})</code></pre>`,
    ['Sampel yang tidak mewakili menghasilkan kesimpulan yang bias.', 'Bandingkan komposisi sampel dengan populasi.', 'Atasi dengan sampling acak, stratifikasi, atau pembobotan.'],
    '<p>Tulis <code>selisih_proporsi(sampel, populasi)</code> yang mengembalikan dictionary kelompok ke <code>sampel - populasi</code> (2 desimal) dan <code>paling_bias(sampel, populasi)</code> yang mengembalikan kelompok dengan selisih mutlak terbesar.</p>',
    'def selisih_proporsi(sampel, populasi):\n    return {}\n\ndef paling_bias(sampel, populasi):\n    return None\n\nprint(selisih_proporsi({"a": 1}, {"a": 1}))\n',
    'def selisih_proporsi(sampel, populasi):\n    return {k: round(sampel[k] - populasi[k], 2) for k in populasi}\n\ndef paling_bias(sampel, populasi):\n    s = selisih_proporsi(sampel, populasi)\n    return max(s, key=lambda k: abs(s[k]))\n\nprint(selisih_proporsi({"a": 1}, {"a": 1}))\n',
    'p = {"muda": 0.3, "dewasa": 0.5, "tua": 0.2}\ns = {"muda": 0.6, "dewasa": 0.3, "tua": 0.1}\nassert selisih_proporsi(s, p) == {"muda": 0.3, "dewasa": -0.2, "tua": -0.1}\nassert paling_bias(s, p) == "muda"'),

  'k5-m3-b6': ART(
    'Kamu bisa mendokumentasikan data dengan data dictionary dan memahami pertimbangan privasi.',
    `<h3>Dokumentasi dan privasi</h3>
<p><b>Data dictionary</b> menjelaskan tiap kolom: nama, tipe, arti, satuan, dan nilai yang diperbolehkan. Ini mencegah salah tafsir dan memudahkan orang lain. Dari sisi privasi: kumpulkan hanya yang perlu, hapus atau samarkan pengenal pribadi (nama, NIK, nomor telepon), batasi akses, dan patuhi UU Pelindungan Data Pribadi.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"nama": ["A"], "umur": [25], "gaji": [5.5]})
print({k: str(v) for k, v in df.dtypes.items()})</code></pre>`,
    ['Data dictionary menjelaskan nama, tipe, arti, dan satuan tiap kolom.', 'Kumpulkan hanya data yang perlu dan samarkan pengenal pribadi.', 'Patuhi UU Pelindungan Data Pribadi.'],
    '<p>Tulis <code>kamus_data(df, deskripsi)</code> yang mengembalikan list dictionary berisi <code>kolom</code>, <code>tipe</code> (<code>str</code> dari dtype), dan <code>deskripsi</code> (dari dictionary <code>deskripsi</code>, atau <code>"-"</code> bila tidak ada), mengikuti urutan kolom.</p>',
    'import pandas as pd\n\ndef kamus_data(df, deskripsi):\n    return []\n\nprint(kamus_data(pd.DataFrame({"a": [1]}), {}))\n',
    'import pandas as pd\n\ndef kamus_data(df, deskripsi):\n    return [{"kolom": k, "tipe": str(t), "deskripsi": deskripsi.get(k, "-")} for k, t in df.dtypes.items()]\n\nprint(kamus_data(pd.DataFrame({"a": [1]}), {}))\n',
    'import pandas as pd\ndf = pd.DataFrame({"nama": ["A"], "umur": [25]})\nk = kamus_data(df, {"umur": "tahun"})\nassert [x["kolom"] for x in k] == ["nama", "umur"] and k[0]["deskripsi"] == "-" and k[1] == {"kolom": "umur", "tipe": "int64", "deskripsi": "tahun"}\nassert k[0]["tipe"] in ("object", "str", "string")'),

  'k5-m3-b7': UJI('Pertimbangan dalam Pengolahan Data', [
    ['Dimensi kualitas data yang memeriksa ada atau tidaknya nilai kosong adalah...', ['Konsistensi', 'Kelengkapan', 'Keunikan', 'Akurasi'], 1, 'Kelengkapan mengukur seberapa banyak nilai yang terisi.'],
    ['Untuk mengisi nilai kosong numerik berpencilan, pilihan yang lebih aman adalah...', ['Median', 'Mean', 'Maksimum', 'Nol selalu'], 0, 'Median tidak dipengaruhi pencilan.'],
    ['Mengapa penulisan perlu diseragamkan sebelum drop_duplicates?', ['Agar lebih cepat', 'Agar duplikat yang berbeda penulisan terdeteksi', 'Agar kolom bertambah', 'Tidak perlu'], 1, '"Kopi" dan "kopi " baru dikenali sama setelah diseragamkan.'],
    ['Pencilan sebaiknya...', ['Langsung dibuang', 'Diselidiki dulu sebelum diputuskan penanganannya', 'Diabaikan', 'Dikalikan dua'], 1, 'Pencilan bisa kesalahan atau kejadian nyata yang penting.'],
    ['Bias sampel terjadi bila...', ['Sampel terlalu besar', 'Sampel tidak mewakili populasi', 'Data bersih', 'Ada banyak kolom'], 1, 'Komposisi sampel berbeda dari populasi sehingga kesimpulan tidak berlaku umum.'],
    ['Cara mengurangi bias sampel adalah...', ['Sampling acak atau stratifikasi', 'Menambah kolom', 'Menghapus pencilan', 'Mengubah warna grafik'], 0, 'Sampling yang mewakili populasi mengurangi bias.'],
    ['Data dictionary berisi...', ['Hanya nilai data', 'Penjelasan tiap kolom: nama, tipe, arti, satuan', 'Kode program', 'Grafik'], 1, 'Dokumentasi kolom mencegah salah tafsir.'],
    ['Praktik privasi yang baik adalah...', ['Menyimpan semua data pribadi', 'Mengumpulkan seperlunya dan menyamarkan pengenal pribadi', 'Membagikan data ke semua orang', 'Mengabaikan aturan'], 1, 'Minimalkan data dan lindungi identitas.'],
    ['Nilai kosong yang sistematis (kelompok tertentu tidak mengisi) berarti...', ['Aman diabaikan', 'Perlu diselidiki karena dapat membiaskan hasil', 'Pasti kesalahan komputer', 'Harus diisi 0'], 1, 'Kekosongan tidak acak dapat mengubah kesimpulan.'],
    ['Validitas data berarti...', ['Nilai sesuai aturan yang diperbolehkan', 'Data banyak', 'Data baru', 'Data berwarna'], 0, 'Misalnya umur harus berada pada rentang yang masuk akal.'],
  ]),
});
