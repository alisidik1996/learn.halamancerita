window.CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM.push({
  title: 'Pandas',
  lessons: [
  // ------------------------------------------------------------------
  {
    id: 'pd-1', title: 'DataFrame & kolom baru',
    html: `
<h3>Apa itu pandas?</h3>
<p><b>pandas</b> adalah pustaka untuk mengolah data berbentuk tabel, seperti spreadsheet Excel yang bisa dikendalikan dengan kode. Struktur utamanya ada dua:</p>
<ul>
<li><b>Series</b>: satu kolom data, lengkap dengan label baris (indeks).</li>
<li><b>DataFrame</b>: tabel berisi banyak Series (kolom) yang berbagi indeks yang sama.</li>
</ul>
<p>Konvensi impor: <code>import pandas as pd</code>. Berbeda dengan NumPy yang semua elemennya satu tipe, setiap kolom DataFrame boleh punya tipe berbeda (teks, angka, tanggal).</p>

<h3>Membuat DataFrame</h3>
<p>Cara termudah adalah dari dictionary: kunci menjadi nama kolom, nilai (list) menjadi isi kolom.</p>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK"],
    "harga":    [3000, 15000, 120000, 5000],
    "qty":      [10, 4, 1, 20],
})
print(df)</code></pre>
<p>Angka 0, 1, 2, 3 di kolom paling kiri adalah <b>indeks</b> baris. Dalam kasus nyata, kamu biasanya membaca data dari file dengan <code>pd.read_csv("data.csv")</code>, <code>pd.read_excel(...)</code>, atau dari database. Di sini kita buat data langsung supaya contoh bisa dijalankan di browser.</p>

<h3>Mengenali data dengan cepat</h3>
<p>Setiap kali menerima dataset baru, lakukan rutinitas ini sebelum analisis apa pun:</p>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK"],
    "harga":    [3000, 15000, 120000, 5000],
    "qty":      [10, 4, 1, 20],
})

print(df.head(2))        # 2 baris pertama (default 5)
print(df.shape)          # (baris, kolom)
print(df.columns.tolist())
print(df.dtypes)         # tipe tiap kolom
df.info()                # ringkasan: tipe + jumlah nilai tidak kosong
print(df.describe())     # statistik kolom numerik</code></pre>
<p><code>describe()</code> menampilkan count, mean, std, min, kuartil (25%, 50%, 75%), dan max untuk setiap kolom angka. Kebiasaan membaca tabel ini membantu menemukan keanehan, misalnya harga minimum negatif atau umur maksimum 200.</p>

<h3>Memilih kolom dan baris</h3>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "produk": ["Pensil", "Buku", "Tas", "Pulpen"],
    "harga":  [3000, 15000, 120000, 5000],
    "qty":    [10, 4, 1, 20],
})

print(df["harga"])              # satu kolom -&gt; Series
print(df[["produk", "harga"]])  # beberapa kolom -&gt; DataFrame (kurung siku ganda)

print(df.loc[1])                # baris berlabel indeks 1
print(df.loc[0:1, "produk"])    # loc: berdasarkan LABEL (ujung ikut!)
print(df.iloc[0:2, 0:2])        # iloc: berdasarkan POSISI (ujung tidak ikut)
print(df.iloc[-1])              # baris terakhir</code></pre>
<p>Perbedaan penting: <code>loc</code> memakai <b>label</b> dan batas akhirnya <b>ikut</b>; <code>iloc</code> memakai <b>posisi angka</b> dan batas akhirnya <b>tidak ikut</b> seperti slicing list biasa.</p>

<div class="vis" data-vis="df-anatomy" data-title="Anatomi DataFrame. Arahkan kursor ke bagian tabel"></div>

<h3>Membuat kolom baru</h3>
<p>Operasi antar kolom bekerja per baris, sama seperti vektorisasi NumPy. Menetapkan hasil ke nama kolom yang belum ada akan membuat kolom baru.</p>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "produk": ["Pensil", "Buku", "Tas", "Pulpen"],
    "harga":  [3000, 15000, 120000, 5000],
    "qty":    [10, 4, 1, 20],
})

df["total"] = df["harga"] * df["qty"]
df["murah"] = df["harga"] &lt; 10000          # kolom bool
df["harga_k"] = df["harga"] / 1000           # dalam ribuan
print(df)

print("Omzet:", df["total"].sum())
print("Rata-rata harga:", df["harga"].mean())
print(df["murah"].value_counts())            # frekuensi tiap nilai</code></pre>
<p>Kolom <code>df["harga"]</code> punya metode ringkasan seperti <code>.sum()</code>, <code>.mean()</code>, <code>.max()</code>, dan untuk kolom teks, <code>.value_counts()</code> menghitung berapa kali setiap nilai muncul.</p>

<h3>Mengubah dan menghapus</h3>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"a": [1, 2, 3], "b": [4, 5, 6], "c": [7, 8, 9]})

df = df.rename(columns={"a": "alpha"})   # ganti nama kolom
df = df.drop(columns=["c"])              # buang kolom
df.loc[0, "b"] = 100                     # ubah satu sel
print(df)</code></pre>
<div class="tip"><b>Kebanyakan metode pandas tidak mengubah data asli</b>
<code>rename</code>, <code>drop</code>, <code>sort_values</code>, dan sebagian besar metode lain <b>mengembalikan DataFrame baru</b>. Jika hasilnya tidak disimpan (<code>df = df.drop(...)</code>), tidak ada yang berubah. Ini penyebab kebingungan "kok tidak berubah?" yang paling sering.</div>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>KeyError: 'Harga'</code>: nama kolom salah ketik atau salah huruf besar/kecil. Cek dengan <code>df.columns</code>.</li>
<li><code>df["a", "b"]</code> salah. Untuk beberapa kolom gunakan list: <code>df[["a", "b"]]</code>.</li>
<li>Angka yang tersimpan sebagai teks (<code>dtype: object</code>) tidak bisa dijumlahkan dengan benar. Ubah dengan <code>df["x"].astype(float)</code> atau <code>pd.to_numeric(df["x"])</code>.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>DataFrame = tabel; setiap kolom adalah Series.</li>
<li>Rutinitas awal: <code>head, shape, dtypes, info, describe</code>.</li>
<li>Pilih kolom dengan <code>df["x"]</code> atau <code>df[["x","y"]]</code>; baris dengan <code>loc</code> (label) dan <code>iloc</code> (posisi).</li>
<li>Kolom baru: <code>df["baru"] = ekspresi_dari_kolom_lain</code>.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Tambahkan kolom <code>total</code> ke <code>df</code>, isinya <code>harga * qty</code> untuk setiap baris.</div>`,
    starter: `import pandas as pd

df = pd.DataFrame({
    "produk": ["Pensil", "Buku", "Tas", "Pulpen"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK"],
    "harga": [3000, 15000, 120000, 5000],
    "qty": [10, 4, 1, 20],
})

# tambahkan kolom total

print(df)
`,
    solution: `import pandas as pd

df = pd.DataFrame({
    "produk": ["Pensil", "Buku", "Tas", "Pulpen"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK"],
    "harga": [3000, 15000, 120000, 5000],
    "qty": [10, 4, 1, 20],
})
df["total"] = df["harga"] * df["qty"]
print(df)
`,
    test: `assert "total" in df.columns, "kolom 'total' belum ada"
assert list(df["total"]) == [30000, 60000, 120000, 100000], "nilai total salah"`
  },
  // ------------------------------------------------------------------
  {
    id: 'pd-2', title: 'Filter & urutkan',
    html: `
<p>Hampir semua pertanyaan bisnis berbentuk "tampilkan baris yang memenuhi syarat tertentu": pelanggan dari Jakarta, transaksi di atas 1 juta, produk yang stoknya habis. Di pandas ini dilakukan dengan <b>filter boolean</b>, mirip boolean mask di NumPy.</p>

<h3>Cara kerja filter</h3>
<p>Sebuah perbandingan pada kolom menghasilkan Series berisi <code>True</code>/<code>False</code> untuk setiap baris. Jika Series itu dipakai sebagai indeks, hanya baris <code>True</code> yang diambil.</p>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "harga":    [3000, 15000, 120000, 5000, 250000],
    "qty":      [10, 4, 1, 20, 2],
})

mask = df["harga"] &gt; 10000
print(mask)                  # satu True/False per baris
print(df[mask])              # baris yang True saja
print(df[df["harga"] &gt; 10000])   # biasanya ditulis langsung seperti ini</code></pre>

<div class="vis" data-vis="filter-mask" data-title="Filter boolean: perbandingan menghasilkan mask, mask memilih baris"></div>

<h3>Menggabungkan beberapa kondisi</h3>
<p>Gunakan <code>&amp;</code> (dan), <code>|</code> (atau), <code>~</code> (bukan), dan <b>wajib</b> beri kurung pada setiap kondisi.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "harga":    [3000, 15000, 120000, 5000, 250000],
    "qty":      [10, 4, 1, 20, 2],
})

print(df[(df["kategori"] == "ATK") &amp; (df["qty"] &gt; 5)])           # dan
print(df[(df["harga"] &lt; 4000) | (df["harga"] &gt; 200000)])          # atau
print(df[~(df["kategori"] == "ATK")])                              # bukan ATK</code></pre>

<h3>Filter praktis lainnya</h3>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "harga":    [3000, 15000, 120000, 5000, 250000],
})

print(df[df["produk"].isin(["Buku", "Tas"])])          # salah satu dari daftar
print(df[df["harga"].between(4000, 20000)])            # rentang (kedua ujung ikut)
print(df[df["produk"].str.startswith("P")])            # operasi teks
print(df.query("harga &gt; 10000 and kategori == 'ATK'")) # gaya alternatif: teks</code></pre>

<h3>Mengurutkan</h3>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "harga":    [3000, 15000, 120000, 5000, 250000],
})

print(df.sort_values("harga"))                           # naik (default)
print(df.sort_values("harga", ascending=False))          # turun
print(df.sort_values(["kategori", "harga"], ascending=[True, False]))  # dua kunci

print(df.nlargest(2, "harga"))    # 2 baris dengan harga tertinggi
print(df.nsmallest(2, "harga"))</code></pre>
<p>Setelah filter atau sort, nomor indeks asli ikut terbawa (misalnya 4, 2, 1). Jika kamu ingin nomor urut baru dari 0, tambahkan <code>.reset_index(drop=True)</code>.</p>

<h3>Merantai operasi</h3>
<p>Karena setiap langkah mengembalikan DataFrame baru, langkah-langkah bisa dirantai sehingga terbaca seperti kalimat:</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "harga":    [3000, 15000, 120000, 5000, 250000],
})

hasil = (
    df[df["kategori"] == "Fashion"]      # 1. ambil Fashion
    .sort_values("harga", ascending=False)  # 2. urut harga turun
    [["produk", "harga"]]                # 3. pilih dua kolom
    .reset_index(drop=True)              # 4. rapikan indeks
)
print(hasil)</code></pre>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>ValueError: The truth value of a Series is ambiguous</code>: kamu memakai <code>and</code>/<code>or</code>. Ganti dengan <code>&amp;</code>/<code>|</code>.</li>
<li>Lupa tanda kurung: <code>df["a"] &gt; 1 &amp; df["b"] &lt; 5</code> salah karena <code>&amp;</code> dikerjakan lebih dulu. Tulis <code>(df["a"] &gt; 1) &amp; (df["b"] &lt; 5)</code>.</li>
<li>Menulis <code>df.sort_values("harga")</code> tanpa menyimpan hasilnya, lalu mengira <code>df</code> sudah terurut.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li><code>df[kondisi]</code> mengambil baris yang <code>True</code>. Gabungkan dengan <code>&amp; | ~</code> dan kurung.</li>
<li><code>isin</code>, <code>between</code>, <code>.str.contains</code>, <code>query</code> memudahkan filter.</li>
<li><code>sort_values(kolom, ascending=...)</code> mengurutkan; <code>nlargest</code> mengambil teratas.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Buat <code>mahal</code> yang berisi baris dengan <code>harga &gt; 10000</code>, diurutkan dari harga tertinggi ke terendah.</div>`,
    starter: `import pandas as pd

df = pd.DataFrame({
    "produk": ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "harga": [3000, 15000, 120000, 5000, 250000],
})

mahal = None
print(mahal)
`,
    solution: `import pandas as pd

df = pd.DataFrame({
    "produk": ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "harga": [3000, 15000, 120000, 5000, 250000],
})
mahal = df[df["harga"] > 10000].sort_values("harga", ascending=False)
print(mahal)
`,
    test: `assert list(mahal["produk"]) == ["Sepatu", "Tas", "Buku"], "harus Sepatu, Tas, Buku (harga turun)"`
  },
  // ------------------------------------------------------------------
  {
    id: 'pd-3', title: 'GroupBy & agregasi',
    html: `
<p>Pertanyaan analisis yang paling sering muncul: <b>"berapa total/rata-rata/jumlah ... untuk setiap ...?"</b> Contoh: total penjualan per kategori, rata-rata gaji per divisi, jumlah pelanggan per kota. Semuanya dijawab dengan <code>groupby</code>. Di SQL ini setara dengan <code>GROUP BY</code>; di Excel setara dengan Pivot Table.</p>

<h3>Konsep split-apply-combine</h3>
<ol>
<li><b>Split</b>: pecah tabel menjadi kelompok berdasarkan nilai sebuah kolom.</li>
<li><b>Apply</b>: hitung sesuatu (jumlah, rata-rata, ...) di setiap kelompok.</li>
<li><b>Combine</b>: gabungkan hasilnya menjadi satu tabel.</li>
</ol>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "total":    [30000, 60000, 120000, 100000, 250000],
})

# kelompok ATK: 30000 + 60000 + 100000 = 190000
# kelompok Fashion: 120000 + 250000 = 370000
print(df.groupby("kategori")["total"].sum())</code></pre>
<p>Dibaca: "kelompokkan berdasarkan <code>kategori</code>, ambil kolom <code>total</code>, jumlahkan". Hasilnya sebuah Series dengan nama kategori sebagai indeks.</p>

<div class="vis" data-vis="groupby-flow" data-title="GroupBy: split, apply, combine. Ganti fungsi agregasinya"></div>

<h3>Fungsi agregasi yang umum</h3>
<table>
<tr><th>Fungsi</th><th>Arti</th></tr>
<tr><td><code>sum</code></td><td>jumlah</td></tr>
<tr><td><code>mean</code>, <code>median</code></td><td>rata-rata, nilai tengah</td></tr>
<tr><td><code>count</code></td><td>banyak nilai yang tidak kosong</td></tr>
<tr><td><code>size</code></td><td>banyak baris (termasuk yang kosong)</td></tr>
<tr><td><code>min</code>, <code>max</code></td><td>terkecil, terbesar</td></tr>
<tr><td><code>nunique</code></td><td>banyak nilai unik</td></tr>
</table>

<h3>Beberapa agregasi sekaligus</h3>
<p>Dengan <code>agg</code> kamu bisa memberi nama kolom hasil. Formatnya <code>nama_baru=("kolom_asal", "fungsi")</code>.</p>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "produk":   ["Pensil", "Buku", "Tas", "Pulpen", "Sepatu"],
    "harga":    [3000, 15000, 120000, 5000, 250000],
    "total":    [30000, 60000, 120000, 100000, 250000],
})

ringkas = df.groupby("kategori").agg(
    jumlah_produk=("produk", "count"),
    omzet=("total", "sum"),
    harga_rata2=("harga", "mean"),
    harga_maks=("harga", "max"),
)
print(ringkas)
print(ringkas.sort_values("omzet", ascending=False))</code></pre>

<h3>Mengelompokkan dengan lebih dari satu kolom</h3>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "kota":     ["Jkt", "Jkt", "Bdg", "Bdg", "Jkt", "Bdg"],
    "kategori": ["ATK", "Fashion", "ATK", "Fashion", "ATK", "ATK"],
    "total":    [100, 300, 80, 150, 120, 60],
})

hasil = df.groupby(["kota", "kategori"])["total"].sum()
print(hasil)
print(hasil.reset_index())          # jadikan tabel biasa
print(hasil.unstack())              # pivot: kategori menjadi kolom</code></pre>
<p><code>reset_index()</code> mengubah indeks bertingkat menjadi kolom biasa sehingga mudah dipakai lagi. Hasil <code>unstack()</code> mirip Pivot Table di Excel.</p>

<h3>value_counts dan pivot_table</h3>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "kota":     ["Jkt", "Jkt", "Bdg", "Bdg", "Jkt", "Bdg"],
    "kategori": ["ATK", "Fashion", "ATK", "Fashion", "ATK", "ATK"],
    "total":    [100, 300, 80, 150, 120, 60],
})

print(df["kota"].value_counts())              # frekuensi (jalan pintas groupby + count)
print(df["kategori"].value_counts(normalize=True))  # proporsi

print(df.pivot_table(index="kota", columns="kategori",
                     values="total", aggfunc="sum", fill_value=0))</code></pre>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>df.groupby("kategori")</code> saja belum menghasilkan apa-apa yang berguna. Kamu harus menambahkan kolom dan fungsi agregasi, misalnya <code>["total"].sum()</code>.</li>
<li>Rata-rata dari rata-rata tidak sama dengan rata-rata keseluruhan jika ukuran kelompok berbeda. Hitung dari data mentah.</li>
<li>Kolom pengelompok menjadi <b>indeks</b> pada hasil. Gunakan <code>reset_index()</code> atau <code>groupby(..., as_index=False)</code> jika ingin tetap sebagai kolom.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li><code>df.groupby("kolom")["nilai"].fungsi()</code> menghitung ringkasan per kelompok.</li>
<li><code>agg(nama=("kolom", "fungsi"))</code> untuk beberapa ringkasan bernama.</li>
<li>Bisa kelompok bertingkat: <code>groupby(["a", "b"])</code>.</li>
<li><code>value_counts</code> dan <code>pivot_table</code> adalah jalan pintas yang sering dipakai.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Hitung <code>per_kategori</code>, yaitu total penjualan (<code>total</code>) untuk setiap <code>kategori</code>.</div>`,
    starter: `import pandas as pd

df = pd.DataFrame({
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "total": [30000, 60000, 120000, 100000, 250000],
})

per_kategori = None
print(per_kategori)
`,
    solution: `import pandas as pd

df = pd.DataFrame({
    "kategori": ["ATK", "ATK", "Fashion", "ATK", "Fashion"],
    "total": [30000, 60000, 120000, 100000, 250000],
})
per_kategori = df.groupby("kategori")["total"].sum()
print(per_kategori)
`,
    test: `assert per_kategori["ATK"] == 190000, "total ATK seharusnya 190000"
assert per_kategori["Fashion"] == 370000, "total Fashion seharusnya 370000"`
  },
  // ------------------------------------------------------------------
  {
    id: 'pd-4', title: 'Data kosong (missing values)',
    html: `
<p>Data nyata hampir selalu berantakan: ada sel kosong, angka yang aneh, dan duplikat. Para praktisi sering menyebut bahwa sebagian besar waktu proyek data habis untuk <b>membersihkan data</b>. Materi ini fokus pada yang paling umum: nilai kosong.</p>

<h3>Apa itu NaN?</h3>
<p>Di pandas, nilai yang hilang ditandai dengan <code>NaN</code> ("Not a Number"), atau <code>None</code>/<code>NaT</code> untuk jenis lain. Penyebabnya bermacam-macam: responden tidak mengisi, sensor rusak, atau data gagal digabungkan. Penting untuk bertanya <b>mengapa</b> data itu kosong, karena alasannya menentukan cara penanganan yang tepat.</p>

<h3>Mendeteksi nilai kosong</h3>
<pre class="run"><code>import pandas as pd
import numpy as np

df = pd.DataFrame({
    "nama":  ["A", "B", "C", "D", "E"],
    "umur":  [22, np.nan, 30, np.nan, 41],
    "gaji":  [5.0, 6.5, np.nan, 8.0, 12.0],
})

print(df.isna())              # True di sel kosong
print(df.isna().sum())        # jumlah kosong per kolom
print(df.isna().mean())       # proporsi kosong per kolom
print(df[df["umur"].isna()])  # baris dengan umur kosong
df.info()                     # kolom 'Non-Null Count' juga membantu</code></pre>
<p>Nilai <code>NaN</code> tidak sama dengan dirinya sendiri (<code>np.nan == np.nan</code> adalah <code>False</code>), jadi jangan mendeteksinya dengan <code>==</code>. Pakai <code>isna()</code>.</p>
<p>Perhatikan juga bahwa kolom <code>umur</code> berubah menjadi <code>float</code> karena <code>NaN</code> adalah bilangan desimal. Ini wajar.</p>

<h3>Perilaku fungsi agregasi terhadap NaN</h3>
<pre class="run"><code>import pandas as pd
import numpy as np

s = pd.Series([10, 20, np.nan, 40])
print(s.mean())     # 23.33: pandas MENGABAIKAN NaN
print(s.sum())      # 70.0
print(s.count())    # 3: hanya yang terisi
print(len(s))       # 4

print(np.mean([10, 20, np.nan, 40]))   # nan: NumPy tidak mengabaikan</code></pre>
<p>Perbedaan ini penting: pandas secara diam-diam mengabaikan data kosong, sedangkan NumPy menghasilkan <code>nan</code>. Rata-rata di pandas dihitung dari data yang ada saja, yang bisa menyesatkan bila yang kosong banyak.</p>

<h3>Strategi 1: membuang</h3>
<pre class="run"><code>import pandas as pd
import numpy as np

df = pd.DataFrame({
    "nama": ["A", "B", "C", "D", "E"],
    "umur": [22, np.nan, 30, np.nan, 41],
    "gaji": [5.0, 6.5, np.nan, 8.0, 12.0],
})

print(df.dropna())                     # buang baris yang punya NaN di kolom mana pun
print(df.dropna(subset=["gaji"]))      # hanya lihat kolom gaji
print(df.dropna(thresh=3))             # pertahankan baris yang punya &gt;= 3 nilai terisi</code></pre>
<p><b>Kelebihan:</b> sederhana dan tidak mengarang data. <b>Kekurangan:</b> kehilangan baris (dan informasi di kolom lain), dan bisa menimbulkan bias bila baris yang hilang tidak acak. Jika 40% baris punya NaN, membuangnya berarti membuang hampir separuh data.</p>

<h3>Strategi 2: mengisi (imputasi)</h3>
<pre class="run"><code>import pandas as pd
import numpy as np

df = pd.DataFrame({
    "kota": ["Jkt", None, "Bdg", "Jkt", None],
    "umur": [22, np.nan, 30, np.nan, 41],
})

df["umur_median"] = df["umur"].fillna(df["umur"].median())  # isi dengan median
df["umur_nol"]    = df["umur"].fillna(0)                    # isi konstanta (hati-hati)
df["kota"] = df["kota"].fillna("Tidak diketahui")           # kategori: isi label
df["kota_modus"] = df["kota"].replace("Tidak diketahui", df["kota"].mode()[0])

print(df)</code></pre>
<p>Pilihan nilai pengisi:</p>
<ul>
<li><b>Median</b>: pilihan aman untuk angka karena tidak terpengaruh outlier.</li>
<li><b>Mean</b>: boleh bila data simetris tanpa outlier.</li>
<li><b>Modus</b> (nilai paling sering): untuk kategori.</li>
<li><b>Konstanta khusus</b> seperti 0: hanya jika 0 memang masuk akal (misalnya "belum pernah membeli" berarti jumlah beli 0). Mengisi umur dengan 0 akan merusak analisis.</li>
<li><b>Forward fill</b> <code>ffill()</code>: pada data berurutan waktu, isi dengan nilai sebelumnya.</li>
</ul>
<div class="tip"><b>Jangan bocorkan informasi saat machine learning</b>
Jika kamu mengisi NaN dengan median untuk model prediksi, hitung median itu dari <b>data latih saja</b>, lalu pakai angka yang sama untuk data uji. Menghitung dari seluruh data membuat informasi data uji bocor ke proses latih (data leakage). Topik ini muncul lagi di modul Machine Learning.</div>

<h3>Duplikat dan masalah umum lain</h3>
<pre class="run"><code>import pandas as pd

df = pd.DataFrame({
    "id":   [1, 2, 2, 3],
    "kota": [" jakarta", "Bandung", "Bandung", "JAKARTA "],
})
print(df.duplicated())                   # tandai baris duplikat
df = df.drop_duplicates()

df["kota"] = df["kota"].str.strip().str.title()   # seragamkan teks
print(df)
print(df["kota"].unique())               # nilai unik: cek konsistensi</code></pre>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Memakai <code>fillna(...)</code> tanpa menyimpan hasilnya. Tulis <code>df["x"] = df["x"].fillna(...)</code>.</li>
<li>Mengisi semua NaN dengan 0 tanpa berpikir. Itu mengubah rata-rata dan sebaran data.</li>
<li>Membuang NaN lalu lupa bahwa jumlah baris berkurang. Selalu bandingkan <code>len(df)</code> sebelum dan sesudah.</li>
<li>Data kosong yang disamarkan sebagai <code>"-"</code>, <code>"N/A"</code>, atau <code>-999</code> tidak terdeteksi <code>isna()</code>. Ganti dulu dengan <code>df.replace("-", np.nan)</code>.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Deteksi: <code>isna().sum()</code>. Pandas mengabaikan NaN saat menghitung, NumPy tidak.</li>
<li>Buang dengan <code>dropna</code>, atau isi dengan <code>fillna</code> (median untuk angka, modus untuk kategori).</li>
<li>Pilih strategi berdasarkan alasan data itu kosong dan dampaknya pada analisis.</li>
<li><code>drop_duplicates</code> dan <code>str.strip().str.title()</code> untuk kebersihan dasar.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Isi nilai kosong di kolom <code>umur</code> dengan <b>median</b> kolom itu, tanpa menghapus baris. Simpan kembali ke <code>df["umur"]</code>.</div>`,
    starter: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "nama": ["A", "B", "C", "D", "E"],
    "umur": [22, np.nan, 30, np.nan, 41],
})
print(df.isna().sum())

# isi umur yang kosong

print(df)
`,
    solution: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "nama": ["A", "B", "C", "D", "E"],
    "umur": [22, np.nan, 30, np.nan, 41],
})
df["umur"] = df["umur"].fillna(df["umur"].median())
print(df)
`,
    test: `assert df["umur"].isna().sum() == 0, "masih ada umur yang kosong"
assert len(df) == 5, "jangan hapus baris"
assert df["umur"].tolist() == [22, 30, 30, 30, 41], "isi dengan median (30)"`
  },
  ]
});
