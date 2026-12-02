window.CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM.push({
  title: 'NumPy',
  lessons: [
  // ------------------------------------------------------------------
  {
    id: 'np-1', title: 'Array & bentuknya',
    html: `
<h3>Kenapa butuh NumPy?</h3>
<p>List Python fleksibel, tetapi lambat untuk perhitungan angka dalam jumlah besar dan tidak bisa langsung dihitung secara matematis. Coba bandingkan:</p>
<pre class="run"><code>harga = [100, 200, 300]
print(harga * 2)       # list diulang dua kali, bukan dikali 2!

import numpy as np
harga = np.array([100, 200, 300])
print(harga * 2)       # setiap elemen dikali 2</code></pre>
<p><b>NumPy</b> (Numerical Python) menyediakan <b>array</b>: kumpulan angka bertipe sama yang disimpan rapat di memori. Akibatnya perhitungan bisa puluhan sampai ratusan kali lebih cepat daripada loop Python. pandas, matplotlib, dan scikit-learn semuanya dibangun di atas array NumPy, jadi memahami NumPy berarti memahami "mesin" di balik pustaka-pustaka itu.</p>
<p>Konvensinya, NumPy selalu diimpor dengan nama pendek <code>np</code>:</p>
<pre><code>import numpy as np</code></pre>

<h3>Membuat array</h3>
<pre class="run"><code>import numpy as np

a = np.array([1, 2, 3, 4])           # dari list
print(a)

b = np.arange(0, 10, 2)              # seperti range: 0, 2, 4, 6, 8
print(b)

c = np.linspace(0, 1, 5)             # 5 titik berjarak sama dari 0 s/d 1 (1 ikut)
print(c)

print(np.zeros(3))                   # [0. 0. 0.]
print(np.ones((2, 3)))               # 2 baris x 3 kolom berisi 1</code></pre>
<p>Perbedaan <code>arange</code> dan <code>linspace</code>: <code>arange</code> menentukan <b>jarak</b> antar angka (dan akhirnya tidak ikut), <code>linspace</code> menentukan <b>banyaknya titik</b> (dan akhirnya ikut).</p>

<h3>Dimensi dan bentuk (shape)</h3>
<p>Array bisa punya beberapa <b>dimensi</b>:</p>
<ul>
<li><b>1 dimensi</b>: deretan angka, seperti satu kolom data.</li>
<li><b>2 dimensi</b>: tabel atau matriks dengan baris dan kolom. Dataset di machine learning biasanya berbentuk 2D: setiap baris adalah satu sampel, setiap kolom adalah satu fitur.</li>
<li><b>3 dimensi</b> atau lebih: misalnya gambar berwarna (tinggi x lebar x 3 warna).</li>
</ul>
<pre class="run"><code>import numpy as np

m = np.array([[1, 2, 3],
              [4, 5, 6]])
print(m)
print("ndim :", m.ndim)     # banyak dimensi
print("shape:", m.shape)    # (baris, kolom)
print("size :", m.size)     # total elemen
print("dtype:", m.dtype)    # tipe elemen</code></pre>
<p><code>shape</code> adalah atribut yang paling sering kamu periksa. Kalau sebuah error berkata "shapes not aligned" atau "expected 2D array", langkah pertama adalah mencetak <code>.shape</code> dari array yang terlibat.</p>

<h3>reshape: mengubah bentuk</h3>
<p><code>reshape</code> menyusun ulang elemen yang sama ke bentuk baru. Jumlah elemen harus tetap: 12 elemen bisa menjadi 3x4, 4x3, 2x6, tetapi tidak 5x3.</p>
<pre class="run"><code>import numpy as np

x = np.arange(12)
print(x)
print(x.reshape(3, 4))
print(x.reshape(4, 3))
print(x.reshape(-1, 2))   # -1 artinya "hitung sendiri", hasilnya 6x2

kolom = np.array([5, 6, 7]).reshape(-1, 1)
print(kolom, kolom.shape)  # dari 1D menjadi 1 kolom, sering diperlukan scikit-learn</code></pre>
<p>Elemen diisi baris demi baris: baris pertama terisi penuh dulu, baru baris kedua.</p>

<div class="vis" data-vis="np-shape" data-title="Bentuk (shape) dan reshape. Ganti bentuk, klik kotak untuk melihat indeksnya"></div>

<h3>Indeks dan slicing di array 2D</h3>
<p>Formatnya <code>array[baris, kolom]</code>. Tanda <code>:</code> berarti "semua".</p>
<pre class="run"><code>import numpy as np

m = np.arange(1, 13).reshape(3, 4)
print(m)
print("m[0, 0]   =", m[0, 0])      # baris 0, kolom 0
print("m[1, 2]   =", m[1, 2])      # baris 1, kolom 2
print("m[2]      =", m[2])         # seluruh baris 2
print("m[:, 1]   =", m[:, 1])      # seluruh kolom 1
print("m[0:2, 1:3] =")
print(m[0:2, 1:3])                 # potongan: baris 0-1, kolom 1-2</code></pre>

<h3>Tipe data (dtype)</h3>
<p>Semua elemen array punya tipe yang sama. Jika kamu mencampur int dan float, NumPy mengubah semuanya menjadi float.</p>
<pre class="run"><code>import numpy as np
print(np.array([1, 2, 3]).dtype)        # int64
print(np.array([1, 2.5, 3]).dtype)      # float64
print(np.array([1, 2, 3]).astype(float))  # ubah tipe secara manual</code></pre>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>cannot reshape array of size 12 into shape (5,3)</code>: hasil kali bentuk baru harus sama dengan jumlah elemen.</li>
<li>Menulis <code>m[1][2]</code> memang berjalan, tetapi <code>m[1, 2]</code> adalah cara NumPy yang benar dan lebih cepat.</li>
<li>Mengira <code>np.arange(1, 12)</code> berisi angka 12. Akhir tidak ikut, jadi gunakan <code>np.arange(1, 13)</code>.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Array NumPy adalah kumpulan angka bertipe sama, cepat, dan bisa dihitung langsung.</li>
<li>Buat dengan <code>np.array</code>, <code>np.arange</code>, <code>np.linspace</code>, <code>np.zeros</code>, <code>np.ones</code>.</li>
<li><code>.shape</code> = (baris, kolom). Ubah dengan <code>.reshape</code>.</li>
<li>Akses 2D dengan <code>m[baris, kolom]</code>; <code>:</code> berarti semua.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Buat array <code>a</code> berisi angka 1 sampai 12 dengan bentuk 3 baris x 4 kolom. Petunjuk: gabungkan <code>np.arange</code> dan <code>reshape</code>.</div>`,
    starter: `import numpy as np

a = None
print(a)
print(a.shape)
`,
    solution: `import numpy as np

a = np.arange(1, 13).reshape(3, 4)
print(a)
print(a.shape)
`,
    test: `assert a.shape == (3, 4), "bentuk harus (3, 4)"
assert a[0, 0] == 1 and a[2, 3] == 12, "isi harus 1..12 berurutan"`
  },
  // ------------------------------------------------------------------
  {
    id: 'np-2', title: 'Operasi vektor & broadcasting',
    html: `
<h3>Vektorisasi: menghitung tanpa loop</h3>
<p>Di NumPy, operasi aritmatika pada array diterapkan ke <b>setiap elemen</b> secara otomatis. Ini disebut <b>vektorisasi</b>. Bandingkan dua cara berikut yang hasilnya sama:</p>
<pre class="run"><code>import numpy as np

harga = [10000, 25000, 40000]

# Cara Python biasa: loop
dengan_pajak = []
for h in harga:
    dengan_pajak.append(h * 1.11)
print(dengan_pajak)

# Cara NumPy: satu baris
harga = np.array(harga)
print(harga * 1.11)</code></pre>
<p>Selain lebih singkat, versi NumPy juga jauh lebih cepat karena perulangannya dikerjakan oleh kode C yang sudah dikompilasi. Coba ukur sendiri:</p>
<pre class="run"><code>import numpy as np, time

data = list(range(1_000_000))
t = time.time()
hasil = [x * 2 for x in data]
print(f"List Python : {time.time() - t:.4f} detik")

arr = np.arange(1_000_000)
t = time.time()
hasil = arr * 2
print(f"NumPy       : {time.time() - t:.4f} detik")</code></pre>

<h3>Operasi antar dua array</h3>
<p>Jika dua array punya bentuk sama, operasi dilakukan elemen dengan elemen pada posisi yang sama:</p>
<pre class="run"><code>import numpy as np

harga = np.array([10000, 25000, 40000])
qty   = np.array([3, 1, 2])

print(harga * qty)              # [30000 25000 80000]
print((harga * qty).sum())      # total belanja
print(qty / qty.sum())          # proporsi setiap item</code></pre>

<h3>Fungsi matematika universal (ufunc)</h3>
<pre class="run"><code>import numpy as np
x = np.array([1, 4, 9, 16])
print(np.sqrt(x))      # akar
print(np.log(x))       # logaritma natural
print(np.exp([0, 1]))  # e pangkat x
print(np.round(np.array([1.234, 5.678]), 1))
print(np.abs(np.array([-3, 2, -1])))</code></pre>
<p>Fungsi <code>np.log</code> sering dipakai di data science untuk "meratakan" data yang sangat miring, misalnya pendapatan atau harga rumah.</p>

<h3>Broadcasting</h3>
<p>Apa yang terjadi kalau bentuk array berbeda? NumPy akan mencoba <b>"merentangkan"</b> array yang lebih kecil agar cocok dengan yang lebih besar. Mekanisme ini disebut <b>broadcasting</b>. Contoh paling sederhana adalah angka tunggal yang direntangkan ke semua elemen (<code>harga * 1.11</code> di atas).</p>
<p>Contoh yang lebih berguna: setiap baris adalah satu siswa, setiap kolom satu mata pelajaran. Kita ingin mengurangi setiap kolom dengan rata-rata kolomnya:</p>
<pre class="run"><code>import numpy as np

nilai = np.array([[80, 70, 90],
                  [60, 85, 75],
                  [70, 95, 60]])
rata_kolom = nilai.mean(axis=0)    # bentuk (3,)
print("rata per pelajaran:", rata_kolom)

selisih = nilai - rata_kolom       # (3,3) - (3,) -&gt; direntangkan ke tiap baris
print(selisih)</code></pre>
<p>Aturan broadcasting secara singkat: bandingkan bentuk dari dimensi paling kanan. Dua dimensi cocok jika ukurannya <b>sama</b> atau salah satunya <b>1</b>. Contoh: <code>(3, 3)</code> dengan <code>(3,)</code> cocok; <code>(3, 3)</code> dengan <code>(2,)</code> tidak cocok dan menghasilkan error.</p>

<div class="vis" data-vis="broadcast" data-title="Broadcasting: vektor direntangkan agar cocok dengan matriks"></div>

<h3>Boolean mask: memilih dengan kondisi</h3>
<p>Perbandingan pada array menghasilkan array berisi <code>True</code>/<code>False</code>, yang disebut <b>mask</b>. Mask bisa dipakai sebagai indeks untuk mengambil elemen yang bernilai <code>True</code> saja.</p>
<pre class="run"><code>import numpy as np

suhu = np.array([28, 35, 31, 22, 38, 30])
panas = suhu &gt; 32
print(panas)                 # [False  True False False  True False]
print(suhu[panas])           # [35 38]
print(suhu[suhu &lt; 25])       # langsung dalam satu baris

# Gabungkan kondisi dengan &amp; (dan), | (atau). Wajib pakai kurung!
print(suhu[(suhu &gt; 25) &amp; (suhu &lt; 32)])

print("hari panas:", panas.sum())   # True dihitung 1, False dihitung 0</code></pre>
<div class="warn"><b>and/or tidak bisa dipakai pada array</b>
Untuk array, gunakan <code>&amp;</code> (dan), <code>|</code> (atau), <code>~</code> (tidak), dan selalu beri tanda kurung pada setiap kondisi. Menulis <code>suhu &gt; 25 and suhu &lt; 32</code> menghasilkan error "truth value of an array is ambiguous". Aturan ini sama persis di pandas.</div>

<h3>np.where: if-else untuk array</h3>
<pre class="run"><code>import numpy as np
nilai = np.array([80, 45, 90, 30, 75])
status = np.where(nilai &gt;= 60, "lulus", "gagal")
print(status)

# ganti nilai negatif dengan 0
x = np.array([3, -1, 4, -5])
print(np.where(x &lt; 0, 0, x))</code></pre>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Operasi pada array berlaku ke setiap elemen (vektorisasi), tanpa loop.</li>
<li>Broadcasting merentangkan array kecil agar cocok dengan yang besar.</li>
<li>Mask boolean <code>arr[arr &gt; x]</code> menyaring data. Gabungkan dengan <code>&amp;</code> dan <code>|</code> plus tanda kurung.</li>
<li><code>np.where(kondisi, jika_benar, jika_salah)</code> untuk if-else per elemen.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Ubah array <code>celsius</code> menjadi <code>fahrenheit</code> dengan rumus <code>C * 9/5 + 32</code>, <b>tanpa loop</b>.</div>`,
    starter: `import numpy as np

celsius = np.array([0, 20, 37, 100])
fahrenheit = None
print(fahrenheit)
`,
    solution: `import numpy as np

celsius = np.array([0, 20, 37, 100])
fahrenheit = celsius * 9 / 5 + 32
print(fahrenheit)
`,
    test: `import numpy as np
assert np.allclose(fahrenheit, [32, 68, 98.6, 212]), "hasil harus [32, 68, 98.6, 212]"`
  },
  // ------------------------------------------------------------------
  {
    id: 'np-3', title: 'Statistik dengan array',
    html: `
<h3>Fungsi agregasi</h3>
<p>Fungsi <b>agregasi</b> meringkas banyak angka menjadi satu angka. Ini adalah langkah pertama memahami sebuah dataset: berapa rata-ratanya, seberapa menyebar, berapa nilai terkecil dan terbesarnya.</p>
<pre class="run"><code>import numpy as np

x = np.array([12, 15, 11, 19, 14, 30, 13])
print("jumlah   :", x.sum())
print("rata-rata:", x.mean())
print("median   :", np.median(x))
print("min, max :", x.min(), x.max())
print("std      :", x.std())
print("posisi max:", x.argmax())   # indeks elemen terbesar</code></pre>
<p>Perhatikan rata-rata (16.29) lebih besar dari median (14). Penyebabnya angka 30 yang jauh lebih besar dari yang lain. Rata-rata mudah tertarik oleh nilai ekstrem, sedangkan median tidak. Topik ini dibahas lebih dalam di modul Statistik.</p>

<h3>Apa itu standar deviasi?</h3>
<p><b>Standar deviasi</b> (std) mengukur seberapa jauh data menyebar dari rata-ratanya. Langkah hitungnya:</p>
<ol>
<li>Hitung rata-rata.</li>
<li>Kurangi setiap nilai dengan rata-rata (selisih).</li>
<li>Kuadratkan setiap selisih agar tidak ada yang negatif.</li>
<li>Rata-ratakan kuadrat selisih itu. Hasilnya disebut <b>varians</b>.</li>
<li>Akarkan varians. Hasilnya std, dengan satuan yang sama seperti data aslinya.</li>
</ol>
<pre class="run"><code>import numpy as np

x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
rata = x.mean()
selisih = x - rata
varians = (selisih ** 2).mean()
std_manual = np.sqrt(varians)

print("rata      :", rata)
print("std manual:", std_manual)
print("x.std()   :", x.std())     # sama</code></pre>
<p>Std kecil berarti data berkumpul dekat rata-rata; std besar berarti data menyebar luas. Dua kelas bisa punya rata-rata nilai 75 yang sama, tetapi kelas dengan std 3 jauh lebih seragam daripada kelas dengan std 20.</p>
<div class="tip"><b>ddof: populasi atau sampel?</b>
<code>x.std()</code> secara default membagi dengan <i>n</i> (std populasi). Statistik sampel biasanya membagi dengan <i>n - 1</i>, ditulis <code>x.std(ddof=1)</code>. pandas memakai <code>ddof=1</code> secara default, sehingga hasil NumPy dan pandas bisa sedikit berbeda.</div>

<h3>Agregasi per baris atau per kolom: axis</h3>
<p>Pada array 2D, parameter <code>axis</code> menentukan arah peringkasan:</p>
<ul>
<li><code>axis=0</code>: meringkas <b>ke bawah</b>, menghasilkan satu nilai per <b>kolom</b>.</li>
<li><code>axis=1</code>: meringkas <b>ke samping</b>, menghasilkan satu nilai per <b>baris</b>.</li>
</ul>
<pre class="run"><code>import numpy as np

# baris = siswa, kolom = Matematika, Fisika, Kimia
nilai = np.array([[80, 70, 90],
                  [60, 85, 75],
                  [70, 95, 60],
                  [90, 80, 85]])

print("rata per pelajaran:", nilai.mean(axis=0))
print("rata per siswa    :", nilai.mean(axis=1))
print("rata keseluruhan  :", nilai.mean())</code></pre>
<p>Cara mudah mengingat: <code>axis</code> adalah dimensi yang <b>"dihilangkan"</b>. Bentuk <code>(4, 3)</code> dengan <code>axis=0</code> menjadi <code>(3,)</code>; dengan <code>axis=1</code> menjadi <code>(4,)</code>.</p>

<div class="vis" data-vis="np-axis" data-title="Arah axis: axis=0 per kolom, axis=1 per baris"></div>

<h3>Bilangan acak</h3>
<p>Data science sering memerlukan angka acak: membuat data simulasi, mengambil sampel, atau mengacak data sebelum dilatih. Cara modern di NumPy adalah membuat <b>generator</b>:</p>
<pre class="run"><code>import numpy as np

rng = np.random.default_rng(42)   # 42 adalah seed

print(rng.integers(1, 7, size=10))          # 10 lemparan dadu
print(rng.uniform(0, 1, size=3))            # desimal acak 0..1
data = rng.normal(loc=170, scale=7, size=1000)  # 1000 tinggi badan
print(data[:5].round(1))
print("rata:", data.mean().round(2), "std:", data.std().round(2))</code></pre>
<p><b>Seed</b> membuat angka acak bisa diulang: dengan seed yang sama, hasilnya selalu sama. Ini penting agar analisis bisa direproduksi orang lain. <code>normal(loc, scale)</code> menghasilkan data berdistribusi normal (kurva lonceng) dengan rata-rata <code>loc</code> dan std <code>scale</code>.</p>

<h3>Menghitung dengan mask</h3>
<p>Karena <code>True</code> bernilai 1 dan <code>False</code> bernilai 0, kamu bisa menghitung jumlah dan proporsi data yang memenuhi syarat:</p>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(0)
tinggi = rng.normal(170, 7, 1000)

print("lebih dari 180 cm:", (tinggi &gt; 180).sum(), "orang")
print("proporsinya      :", (tinggi &gt; 180).mean())
print("persentil 90     :", np.percentile(tinggi, 90).round(1))</code></pre>
<p><code>(kondisi).mean()</code> langsung memberikan <b>proporsi</b>, trik yang sangat sering dipakai.</p>

<div class="summary"><b>Ringkasan</b>
<ul>
<li><code>sum, mean, median, min, max, std, var, percentile</code> meringkas data.</li>
<li>Std mengukur sebaran data di sekitar rata-rata.</li>
<li><code>axis=0</code> per kolom, <code>axis=1</code> per baris.</li>
<li><code>np.random.default_rng(seed)</code> membuat angka acak yang bisa diulang.</li>
<li><code>(kondisi).sum()</code> menghitung jumlah, <code>(kondisi).mean()</code> menghitung proporsi.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Dari array <code>data</code>, hitung <code>rata</code> (rata-rata), <code>simpangan</code> (standar deviasi dengan <code>.std()</code>), dan <code>di_atas_60</code> (banyaknya data yang lebih dari 60).</div>`,
    starter: `import numpy as np

data = np.random.default_rng(42).normal(50, 10, 1000)

rata = None
simpangan = None
di_atas_60 = None

print(rata, simpangan, di_atas_60)
`,
    solution: `import numpy as np

data = np.random.default_rng(42).normal(50, 10, 1000)
rata = data.mean()
simpangan = data.std()
di_atas_60 = int((data > 60).sum())
print(rata, simpangan, di_atas_60)
`,
    test: `import numpy as np
assert abs(rata - data.mean()) < 1e-9, "rata salah"
assert abs(simpangan - data.std()) < 1e-9, "simpangan salah (pakai data.std())"
assert di_atas_60 == int((data > 60).sum()), "di_atas_60 salah"`
  },
  ]
});
