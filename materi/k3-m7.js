// Kelas 3 (Python), Modul 7: Matriks (4 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m7-b1': MATERI_ART({
    tujuan: 'Kamu bisa merepresentasikan matriks (tabel dua dimensi) sebagai list bersarang, membuat dan mengaksesnya dengan benar, dan menghindari jebakan pembuatan baris yang saling terhubung.',
    isi: `
<h3>Matriks: tabel angka</h3>
<p><b>Matriks</b> adalah susunan elemen dalam baris dan kolom, persis seperti tabel di spreadsheet. Banyak data di dunia nyata berbentuk matriks: nilai siswa per mata pelajaran, penjualan per produk per bulan, piksel pada gambar, atau peta permainan kotak-kotak.</p>
<p>Di Python, matriks paling sederhana adalah <b>list yang berisi list</b>. Setiap list di dalamnya adalah satu baris.</p>
<pre class="run"><code>nilai = [
    [80, 75, 90],     # Ani
    [60, 85, 70],     # Budi
    [95, 88, 92],     # Citra
]

print(len(nilai))           # jumlah baris: 3
print(len(nilai[0]))        # jumlah kolom: 3
print(nilai[1])             # satu baris penuh
print(nilai[1][2])          # baris ke-1, kolom ke-2 : 70</code></pre>
<h3>Mengakses elemen: matriks[baris][kolom]</h3>
<p>Indeks pertama memilih baris, indeks kedua memilih kolom, dan keduanya mulai dari 0. Ingat urutannya: <b>baris dulu, baru kolom</b>. Bila kamu membayangkan koordinat (x, y), urutannya terbalik dari kebiasaan itu.</p>
<pre class="run"><code>nilai = [[80, 75, 90], [60, 85, 70], [95, 88, 92]]
nilai[0][1] = 78                 # ubah satu sel
print(nilai[0])

# elemen pojok
print(nilai[0][0], nilai[0][-1], nilai[-1][0], nilai[-1][-1])</code></pre>
<h3>Membuat matriks dengan ukuran tertentu</h3>
<p>Ada cara yang tampak benar tetapi keliru. Menulis <code>[[0] * 3] * 2</code> membuat <b>dua referensi ke list yang sama</b>, sehingga mengubah satu baris mengubah semuanya.</p>
<pre class="run"><code>salah = [[0] * 3] * 2
salah[0][0] = 9
print("Salah:", salah)          # kedua baris berubah!

benar = [[0] * 3 for _ in range(2)]
benar[0][0] = 9
print("Benar:", benar)          # hanya baris pertama</code></pre>
<p>List comprehension membuat list baru untuk setiap baris, sehingga aman. Hafalkan pola <code>[[0] * kolom for _ in range(baris)]</code>.</p>
<h3>Membuat matriks dari pola</h3>
<pre class="run"><code>tabel_kali = [[i * j for j in range(1, 5)] for i in range(1, 5)]
for baris in tabel_kali:
    print(baris)

identitas = [[1 if i == j else 0 for j in range(3)] for i in range(3)]
print(identitas)</code></pre>
<h3>Menampilkan matriks dengan rapi</h3>
<pre class="run"><code>nilai = [[80, 75, 90], [60, 85, 70], [95, 88, 92]]
for baris in nilai:
    print(" ".join(f"{x:4}" for x in baris))</code></pre>
<h3>Matriks tidak harus persegi</h3>
<p>Jumlah baris dan kolom boleh berbeda (matriks persegi panjang). Bahkan list bersarang boleh punya panjang baris yang berbeda-beda ("jagged"), tetapi untuk perhitungan matriks, pastikan setiap baris sama panjang.</p>
<h3>Studi kasus kecil: peta kursi bioskop</h3>
<p>Kursi disimpan sebagai matriks: 0 berarti kosong, 1 terisi. Pertanyaan seperti "berapa kursi terisi?" dan "baris mana yang paling penuh?" bisa dijawab dengan menelusuri matriks.</p>
<pre class="run"><code>kursi = [
    [1, 0, 0, 1],
    [1, 1, 0, 1],
    [0, 0, 0, 0],
]
terisi = sum(sum(baris) for baris in kursi)
penuh = max(range(len(kursi)), key=lambda i: sum(kursi[i]))
print("Terisi:", terisi, "| baris terpenuh:", penuh)</code></pre>`,
    ringkasan: [
      'Matriks direpresentasikan sebagai list bersarang: list berisi baris-baris, dan elemen diakses dengan m[baris][kolom].',
      'Jumlah baris adalah len(m) dan jumlah kolom adalah len(m[0]).',
      'Buat matriks dengan [[0] * kolom for _ in range(baris)], bukan [[0] * kolom] * baris.',
    ],
    tugas: `<p>Tulis fungsi <code>buat_matriks(baris, kolom, nilai)</code> yang mengembalikan matriks berukuran <code>baris</code> x <code>kolom</code> yang semua selnya berisi <code>nilai</code>. Pastikan tiap baris adalah list yang berbeda (mengubah satu baris tidak memengaruhi baris lain).</p>`,
    starter: `def buat_matriks(baris, kolom, nilai):
    return []

m = buat_matriks(2, 3, 0)
print(m)
`,
    solution: `def buat_matriks(baris, kolom, nilai):
    return [[nilai] * kolom for _ in range(baris)]

m = buat_matriks(2, 3, 0)
print(m)
`,
    test: `m = buat_matriks(2, 3, 7)
assert m == [[7, 7, 7], [7, 7, 7]]
m[0][0] = 1
assert m[1][0] == 7, "baris harus berupa list yang berbeda"
assert buat_matriks(0, 3, 1) == []
assert buat_matriks(2, 0, 1) == [[], []]`,
  }),

  'k3-m7-b2': MATERI_ART({
    tujuan: 'Kamu bisa menelusuri matriks per baris, per kolom, dan per diagonal, serta menghitung ringkasan per baris dan kolom, termasuk transpose.',
    isi: `
<h3>Menelusuri semua sel</h3>
<p>Perulangan bersarang menelusuri matriks: perulangan luar untuk baris, perulangan dalam untuk kolom.</p>
<pre class="run"><code>penjualan = [
    [120, 135, 110],     # produk A: Jan, Feb, Mar
    [80, 95, 100],       # produk B
    [60, 55, 70],        # produk C
]

for i in range(len(penjualan)):
    for j in range(len(penjualan[i])):
        print(f"[{i}][{j}] = {penjualan[i][j]}")</code></pre>
<p>Bila kamu hanya butuh nilainya (bukan indeks), langsung telusuri barisnya: <code>for baris in m: for sel in baris:</code>.</p>
<h3>Ringkasan per baris dan per kolom</h3>
<p>Jumlah per baris mudah karena tiap baris adalah list. Jumlah per kolom lebih sulit karena kolom tersebar di banyak baris. Kuncinya <code>zip(*m)</code>, yang "memutar" matriks sehingga kolom menjadi baris.</p>
<pre class="run"><code>penjualan = [[120, 135, 110], [80, 95, 100], [60, 55, 70]]

total_per_produk = [sum(baris) for baris in penjualan]
total_per_bulan = [sum(kolom) for kolom in zip(*penjualan)]
print("Per produk:", total_per_produk)
print("Per bulan :", total_per_bulan)
print("Total     :", sum(total_per_produk))</code></pre>
<p>Tanda <code>*</code> di depan <code>penjualan</code> membongkar baris-barisnya menjadi argumen terpisah untuk <code>zip</code>, yang lalu menggabungkan elemen pertama tiap baris, elemen kedua tiap baris, dan seterusnya.</p>
<h3>Transpose: menukar baris dan kolom</h3>
<p><b>Transpose</b> mengubah matriks sehingga baris menjadi kolom: elemen <code>m[i][j]</code> pindah ke <code>m[j][i]</code>. Tinggi dan lebarnya tertukar.</p>
<pre class="run"><code>m = [[1, 2, 3],
     [4, 5, 6]]

transpose = [list(kolom) for kolom in zip(*m)]
print(transpose)           # [[1, 4], [2, 5], [3, 6]]

# cara eksplisit
t = [[m[i][j] for i in range(len(m))] for j in range(len(m[0]))]
print(t == transpose)</code></pre>
<h3>Diagonal</h3>
<p>Pada matriks persegi, <b>diagonal utama</b> adalah elemen <code>m[i][i]</code>, dan <b>diagonal sekunder</b> adalah <code>m[i][n - 1 - i]</code>.</p>
<pre class="run"><code>m = [[1, 2, 3],
     [4, 5, 6],
     [7, 8, 9]]
n = len(m)
utama = [m[i][i] for i in range(n)]
sekunder = [m[i][n - 1 - i] for i in range(n)]
print(utama, sum(utama))
print(sekunder, sum(sekunder))</code></pre>
<h3>Mencari nilai terbesar dan posisinya</h3>
<pre class="run"><code>suhu = [[30, 32, 29], [31, 35, 33], [28, 30, 34]]
terbesar, posisi = suhu[0][0], (0, 0)
for i, baris in enumerate(suhu):
    for j, nilai in enumerate(baris):
        if nilai &gt; terbesar:
            terbesar, posisi = nilai, (i, j)
print(terbesar, posisi)</code></pre>
<h3>Menelusuri tetangga (grid)</h3>
<p>Pada peta kotak-kotak, sering perlu memeriksa sel di atas, bawah, kiri, kanan. Pastikan indeksnya tidak keluar batas.</p>
<pre class="run"><code>peta = [[0, 1, 0],
        [1, 0, 1],
        [0, 1, 0]]

def tetangga(i, j):
    hasil = []
    for di, dj in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        ni, nj = i + di, j + dj
        if 0 &lt;= ni &lt; len(peta) and 0 &lt;= nj &lt; len(peta[0]):
            hasil.append(peta[ni][nj])
    return hasil

print(tetangga(0, 0), tetangga(1, 1))</code></pre>
<h3>Studi kasus kecil: rekap nilai kelas</h3>
<p>Nilai tiga siswa pada empat ujian. Kita ingin rata-rata tiap siswa (per baris) dan rata-rata tiap ujian (per kolom). Dua pandangan berbeda terhadap data yang sama: baris menjawab "bagaimana siswa ini?", kolom menjawab "seberapa sulit ujian ini?".</p>`,
    ringkasan: [
      'Telusuri matriks dengan perulangan bersarang, dan jumlah per baris cukup dengan sum(baris).',
      'zip(*m) memutar matriks sehingga kolom bisa dijumlahkan, dan juga menghasilkan transpose.',
      'Diagonal utama m[i][i], diagonal sekunder m[i][n-1-i], dan periksa batas indeks saat membaca tetangga.',
    ],
    tugas: `<p>Tulis fungsi <code>transpose(m)</code> yang mengembalikan transpose dari matriks <code>m</code> sebagai list bersarang (setiap baris hasil berupa <code>list</code>, bukan tuple). Untuk matriks kosong kembalikan list kosong.</p>`,
    starter: `def transpose(m):
    return []

print(transpose([[1, 2, 3], [4, 5, 6]]))
`,
    solution: `def transpose(m):
    return [list(kolom) for kolom in zip(*m)]

print(transpose([[1, 2, 3], [4, 5, 6]]))
`,
    test: `assert transpose([[1, 2, 3], [4, 5, 6]]) == [[1, 4], [2, 5], [3, 6]]
assert transpose([[7]]) == [[7]]
assert transpose([]) == []
m = [[1, 2], [3, 4]]
assert transpose(transpose(m)) == m, "transpose dua kali kembali ke asal"`,
  }),

  'k3-m7-b3': MATERI_ART({
    tujuan: 'Kamu bisa melakukan operasi matriks dasar: penjumlahan, perkalian dengan skalar, dan perkalian matriks, serta memahami syarat ukurannya.',
    isi: `
<h3>Penjumlahan dan pengurangan</h3>
<p>Dua matriks hanya bisa dijumlahkan bila <b>ukurannya sama</b>. Hasilnya dihitung elemen demi elemen: <code>c[i][j] = a[i][j] + b[i][j]</code>.</p>
<pre class="run"><code>a = [[1, 2], [3, 4]]
b = [[10, 20], [30, 40]]

jumlah = [[a[i][j] + b[i][j] for j in range(2)] for i in range(2)]
print(jumlah)

# cara ringkas dengan zip
jumlah2 = [[x + y for x, y in zip(ba, bb)] for ba, bb in zip(a, b)]
print(jumlah2 == jumlah)</code></pre>
<h3>Perkalian dengan skalar</h3>
<p>Mengalikan seluruh elemen dengan satu angka.</p>
<pre class="run"><code>harga = [[18000, 15000], [22000, 9000]]
setelah_ppn = [[round(x * 1.11) for x in baris] for baris in harga]
print(setelah_ppn)</code></pre>
<h3>Perkalian matriks</h3>
<p>Perkalian matriks A (berukuran m x n) dengan B (berukuran n x p) menghasilkan matriks C berukuran m x p. Syarat: <b>jumlah kolom A sama dengan jumlah baris B</b>. Setiap elemen <code>C[i][j]</code> adalah hasil kali titik (dot product) baris ke-i dari A dengan kolom ke-j dari B: jumlah dari <code>A[i][k] * B[k][j]</code> untuk semua k.</p>
<pre class="run"><code>def kali(a, b):
    m, n, p = len(a), len(b), len(b[0])
    c = [[0] * p for _ in range(m)]
    for i in range(m):
        for j in range(p):
            for k in range(n):
                c[i][j] += a[i][k] * b[k][j]
    return c

a = [[1, 2, 3],
     [4, 5, 6]]          # 2 x 3
b = [[7, 8],
     [9, 10],
     [11, 12]]           # 3 x 2

print(kali(a, b))        # hasilnya 2 x 2</code></pre>
<p>Hitung manual elemen pertama: <code>1*7 + 2*9 + 3*11 = 58</code>. Cocokkan dengan hasil program.</p>
<h3>Perkalian matriks itu tidak komutatif</h3>
<p>Umumnya <code>A x B</code> tidak sama dengan <code>B x A</code>, bahkan ukurannya bisa berbeda. Pada contoh di atas, <code>kali(b, a)</code> menghasilkan matriks 3 x 3.</p>
<pre class="run"><code>def kali(a, b):
    return [[sum(x * y for x, y in zip(baris, kolom)) for kolom in zip(*b)] for baris in a]

a = [[1, 2, 3], [4, 5, 6]]
b = [[7, 8], [9, 10], [11, 12]]
print(len(kali(a, b)), len(kali(a, b)[0]))
print(len(kali(b, a)), len(kali(b, a)[0]))</code></pre>
<p>Versi ini lebih ringkas: <code>zip(*b)</code> memberi kolom-kolom B, dan <code>sum(x * y ...)</code> adalah dot product dengan sebuah baris A.</p>
<h3>Matriks identitas</h3>
<p>Matriks identitas I (angka 1 di diagonal utama, selebihnya 0) bersifat netral: <code>A x I = A</code>.</p>
<h3>Untuk apa perkalian matriks?</h3>
<ul>
<li><b>Jaringan saraf tiruan</b> terutama berupa rangkaian perkalian matriks.</li>
<li><b>Grafika komputer</b>: memutar dan menggeser gambar.</li>
<li><b>Bisnis</b>: matriks harga dikali matriks jumlah untuk mendapat omzet per toko.</li>
</ul>
<h3>Studi kasus kecil: omzet dua toko</h3>
<p>Matriks jumlah terjual (toko x produk) dikali vektor harga (produk x 1) menghasilkan omzet tiap toko.</p>
<pre class="run"><code>terjual = [[10, 5, 2],       # toko 1: kopi, teh, jus
           [4, 8, 6]]        # toko 2
harga = [[18000], [15000], [20000]]

omzet = [[sum(x * y for x, y in zip(baris, kolom)) for kolom in zip(*harga)] for baris in terjual]
print(omzet)</code></pre>`,
    ringkasan: [
      'Penjumlahan matriks butuh ukuran sama dan dihitung elemen demi elemen, sedangkan perkalian skalar mengalikan semua elemen.',
      'Perkalian A (m x n) dengan B (n x p) menghasilkan m x p, dengan syarat kolom A sama dengan baris B.',
      'Perkalian matriks umumnya tidak komutatif, dan C[i][j] adalah dot product baris i dari A dengan kolom j dari B.',
    ],
    tugas: `<p>Tulis fungsi <code>kali(a, b)</code> yang mengalikan matriks <code>a</code> dan <code>b</code>. Bila jumlah kolom <code>a</code> tidak sama dengan jumlah baris <code>b</code>, munculkan <code>ValueError</code>.</p>`,
    starter: `def kali(a, b):
    return []

print(kali([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]]))
`,
    solution: `def kali(a, b):
    if len(a[0]) != len(b):
        raise ValueError("ukuran tidak cocok")
    return [[sum(x * y for x, y in zip(baris, kolom)) for kolom in zip(*b)] for baris in a]

print(kali([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]]))
`,
    test: `assert kali([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]]) == [[58, 64], [139, 154]]
assert kali([[1, 0], [0, 1]], [[5, 6], [7, 8]]) == [[5, 6], [7, 8]], "dikali identitas"
assert kali([[2]], [[3]]) == [[6]]
try:
    kali([[1, 2]], [[1, 2]])
    assert False, "harus ValueError"
except ValueError:
    pass`,
  }),

  'k3-m7-b4': MATERI_ART({
    tujuan: 'Kamu bisa membuat dan mengolah matriks dengan NumPy: bentuk array 2D, slicing, operasi per sumbu, dan perkalian matriks dengan satu operator.',
    isi: `
<h3>Array 2 dimensi di NumPy</h3>
<p>Setelah memahami matriks dengan list bersarang, kamu akan menyadari betapa panjang kodenya. NumPy menyederhanakannya: array dua dimensi sudah menjadi jenis data bawaan, dengan operasi yang ringkas dan sangat cepat.</p>
<pre class="run"><code>import numpy as np

nilai = np.array([[80, 75, 90],
                  [60, 85, 70],
                  [95, 88, 92]])
print(nilai.shape)          # (3, 3): 3 baris, 3 kolom
print(nilai.ndim, nilai.size, nilai.dtype)
print(nilai[1, 2])          # baris 1, kolom 2 (lebih singkat dari [1][2])</code></pre>
<h3>Slicing dua dimensi</h3>
<p>Dengan koma, kamu mengiris baris dan kolom sekaligus: <code>m[baris, kolom]</code>.</p>
<pre class="run"><code>import numpy as np

m = np.arange(1, 13).reshape(3, 4)      # susun ulang 1..12 menjadi 3 x 4
print(m)
print(m[0])           # baris pertama
print(m[:, 1])        # kolom kedua (semua baris)
print(m[1:, :2])      # dua baris terakhir, dua kolom pertama
print(m[m &gt; 6])       # semua elemen lebih besar dari 6</code></pre>
<h3>Operasi per sumbu (axis)</h3>
<p>Fungsi ringkasan seperti <code>sum</code> dan <code>mean</code> menerima parameter <code>axis</code>: <code>axis=0</code> bekerja turun melintasi baris (hasil per kolom), <code>axis=1</code> bekerja ke samping melintasi kolom (hasil per baris). Tanpa axis, hasilnya satu angka untuk seluruh matriks.</p>
<pre class="run"><code>import numpy as np

penjualan = np.array([[120, 135, 110],
                      [80, 95, 100],
                      [60, 55, 70]])
print(penjualan.sum())            # total keseluruhan
print(penjualan.sum(axis=0))      # total per bulan (per kolom)
print(penjualan.sum(axis=1))      # total per produk (per baris)
print(penjualan.mean(axis=1).round(1))
print(penjualan.argmax(axis=0))   # produk terlaris tiap bulan</code></pre>
<h3>Transpose dan perkalian matriks</h3>
<pre class="run"><code>import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
b = np.array([[7, 8], [9, 10], [11, 12]])
print(a.T)                 # transpose
print(a @ b)               # perkalian matriks (sama dengan np.dot(a, b))
print(a * a)               # perkalian elemen demi elemen (berbeda!)</code></pre>
<p>Hati-hati membedakan <code>*</code> (per elemen) dan <code>@</code> (perkalian matriks). Itu salah satu sumber kesalahan paling umum bagi pemula.</p>
<h3>Broadcasting: ukuran berbeda yang cocok</h3>
<p>NumPy bisa menggabungkan array dengan ukuran berbeda bila cocok. Contoh: mengurangi rata-rata tiap kolom dari seluruh matriks (memusatkan data).</p>
<pre class="run"><code>import numpy as np

data = np.array([[2.0, 10.0], [4.0, 20.0], [6.0, 30.0]])
pusat = data - data.mean(axis=0)
print(pusat)</code></pre>
<h3>Membuat matriks khusus</h3>
<pre class="run"><code>import numpy as np

print(np.zeros((2, 3)))
print(np.eye(3))                  # matriks identitas
print(np.full((2, 2), 7))
print(np.arange(6).reshape(2, 3))</code></pre>
<h3>Hubungannya dengan data tabel</h3>
<p>Tabel data (seperti CSV) pada dasarnya matriks dengan label. Pustaka pandas membungkus array NumPy dengan nama kolom dan baris. Memahami matriks NumPy membuat pandas jauh lebih mudah dipahami nanti.</p>
<h3>Studi kasus kecil: nilai akhir tertimbang</h3>
<p>Nilai tiga siswa pada tiga komponen dikalikan bobot komponen (30%, 30%, 40%). Dengan perkalian matriks, nilai akhir semua siswa terhitung sekaligus.</p>
<pre class="run"><code>import numpy as np

komponen = np.array([[80, 75, 90],
                     [60, 85, 70],
                     [95, 88, 92]])
bobot = np.array([0.3, 0.3, 0.4])
print((komponen @ bobot).round(1))</code></pre>`,
    ringkasan: [
      'NumPy menyediakan array 2D dengan shape, slicing m[baris, kolom], dan mask boolean.',
      'axis=0 meringkas per kolom, axis=1 meringkas per baris, dan tanpa axis meringkas seluruh matriks.',
      '* adalah perkalian per elemen sedangkan @ adalah perkalian matriks, dan .T adalah transpose.',
    ],
    tugas: `<p>Tulis fungsi <code>rata_per_kolom(m)</code> yang menerima list bersarang berisi angka dan mengembalikan <b>list Python</b> rata-rata tiap kolom, dibulatkan 1 desimal. Gunakan NumPy.</p>`,
    starter: `import numpy as np

def rata_per_kolom(m):
    return []

print(rata_per_kolom([[120, 135, 110], [80, 95, 100], [60, 55, 70]]))
`,
    solution: `import numpy as np

def rata_per_kolom(m):
    return [round(float(x), 1) for x in np.array(m).mean(axis=0)]

print(rata_per_kolom([[120, 135, 110], [80, 95, 100], [60, 55, 70]]))
`,
    test: `hasil = rata_per_kolom([[120, 135, 110], [80, 95, 100], [60, 55, 70]])
assert hasil == [86.7, 95.0, 93.3]
assert isinstance(hasil, list) and all(type(x) is float for x in hasil), "hasil harus list float biasa"
assert rata_per_kolom([[1, 2], [3, 4]]) == [2.0, 3.0]`,
  }),

  'k3-m7-b5': MATERI_UJIAN([
    { q: 'Pada m = [[1, 2, 3], [4, 5, 6]], nilai m[1][2] adalah...',
      options: ['2', '6', '5', '3'], answer: 1,
      why: 'm[1] adalah baris kedua [4, 5, 6], dan indeks [2] mengambil elemen ketiganya, yaitu 6.' },
    { q: 'Jumlah baris dan kolom dari m = [[1, 2, 3], [4, 5, 6]] berturut-turut diperoleh dari...',
      options: ['len(m[0]) dan len(m)', 'len(m) dan len(m[0])', 'm.rows dan m.cols', 'len(m) dan len(m)'], answer: 1,
      why: 'len(m) memberi jumlah baris (2) dan len(m[0]) jumlah kolom (3).' },
    { q: 'Mengapa [[0] * 3] * 2 berbahaya untuk membuat matriks 2 x 3?',
      options: ['Menghasilkan 3 baris', 'Kedua baris menunjuk ke list yang sama sehingga perubahan satu baris memengaruhi baris lain', 'Mengubah angka menjadi teks', 'Menyebabkan error sintaks'], answer: 1,
      why: 'Operator * pada list menyalin referensi, bukan membuat list baru. Gunakan [[0] * 3 for _ in range(2)].' },
    { q: 'Ekspresi yang menghasilkan transpose dari matriks m adalah...',
      options: ['list(zip(m))', '[list(k) for k in zip(*m)]', 'm.reverse()', 'sorted(m)'], answer: 1,
      why: 'zip(*m) menggabungkan elemen pertama tiap baris, elemen kedua tiap baris, dan seterusnya, sehingga kolom menjadi baris.' },
    { q: 'Hasil dari [sum(k) for k in zip(*[[1, 2], [3, 4]])] adalah...',
      options: ['[3, 7]', '[4, 6]', '[10]', '[1, 4]'], answer: 1,
      why: 'zip(*m) menghasilkan kolom (1, 3) dan (2, 4), yang dijumlahkan menjadi 4 dan 6.' },
    { q: 'Matriks A berukuran 2 x 3 dan B berukuran 3 x 4. Ukuran A x B adalah...',
      options: ['3 x 3', '2 x 4', '2 x 3', 'Tidak bisa dikalikan'], answer: 1,
      why: 'Perkalian m x n dengan n x p menghasilkan m x p, yaitu 2 x 4 (kolom A = baris B = 3).' },
    { q: 'Apakah A x B selalu sama dengan B x A?',
      options: ['Ya, selalu', 'Tidak, umumnya berbeda dan bahkan bisa tidak terdefinisi', 'Ya, untuk semua matriks persegi', 'Hanya untuk matriks nol'], answer: 1,
      why: 'Perkalian matriks tidak komutatif. Urutan memengaruhi hasil, bahkan ukuran hasilnya.' },
    { q: 'Pada NumPy, penjualan.sum(axis=0) menghasilkan...',
      options: ['Total per baris', 'Total per kolom', 'Satu angka total', 'Transpose'], answer: 1,
      why: 'axis=0 bekerja melintasi baris sehingga menghasilkan satu nilai untuk tiap kolom.' },
    { q: 'Perbedaan a * b dan a @ b pada array NumPy adalah...',
      options: ['Tidak ada beda', '* perkalian per elemen, @ perkalian matriks', '* perkalian matriks, @ perkalian per elemen', '@ hanya untuk teks'], answer: 1,
      why: '* mengalikan elemen yang bersesuaian, sedangkan @ adalah perkalian matriks (dot product baris dan kolom).' },
    { q: 'Diagonal utama matriks persegi m berukuran n x n terdiri dari elemen...',
      options: ['m[i][n - 1 - i]', 'm[i][i]', 'm[0][i]', 'm[i][0]'], answer: 1,
      why: 'Diagonal utama membentang dari pojok kiri atas ke kanan bawah, yaitu m[0][0], m[1][1], dan seterusnya.' },
  ], 'Matriks'),
});
