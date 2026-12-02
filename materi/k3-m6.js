// Kelas 3 (Python), Modul 6: Array dan Pemrosesannya (5 artikel + 1 ujian). Butir b6 adalah pelajaran lama (py-2).
Object.assign(window.MATERI, {
  'k3-m6-b1': MATERI_ART({
    tujuan: 'Kamu memahami array sebagai urutan elemen berindeks, memakai list Python untuk menyimpannya, dan bisa mengakses, mengubah, serta memutar elemennya.',
    isi: `
<h3>Array: baris kotak bernomor</h3>
<p>Bayangkan deretan loker bernomor 0, 1, 2, dan seterusnya. Setiap loker menyimpan satu nilai, dan kamu bisa langsung membuka loker mana pun lewat nomornya. Itulah <b>array</b>: kumpulan elemen berurutan yang diakses dengan indeks. Di bahasa seperti C dan Java, array berisi satu tipe data dengan ukuran tetap.</p>
<p>Di Python, struktur yang berperan sebagai array adalah <b>list</b>. Python juga punya modul <code>array</code> dan, yang paling penting untuk data, array NumPy. Di modul ini kita memakai list untuk memahami gagasannya, lalu melihat NumPy di akhir.</p>
<h3>Akses dan perubahan lewat indeks</h3>
<pre class="run"><code>suhu = [30.5, 31.0, 29.5, 32.0, 33.5]
print(suhu[0], suhu[-1], len(suhu))

suhu[2] = 30.0              # ubah satu elemen
print(suhu)

# menelusuri dengan indeks
for i in range(len(suhu)):
    print(f"Hari {i + 1}: {suhu[i]}")</code></pre>
<h3>Membuat array dengan ukuran tertentu</h3>
<pre class="run"><code>nol = [0] * 5                      # [0, 0, 0, 0, 0]
kuadrat = [i * i for i in range(6)]
kosong = []
print(nol, kuadrat, kosong)

frekuensi = [0] * 7                # penghitung per hari (indeks 0 sampai 6)
for hari in [0, 2, 2, 5, 2, 6]:
    frekuensi[hari] += 1
print(frekuensi)</code></pre>
<p>Pola kedua mengubah indeks menjadi "kategori" dan nilainya menjadi hitungan. Ini teknik klasik dan sangat cepat.</p>
<h3>Slicing: mengiris sebagian array</h3>
<pre class="run"><code>a = [10, 20, 30, 40, 50, 60]
print(a[1:4])      # [20, 30, 40]
print(a[:2])       # dua pertama
print(a[-2:])      # dua terakhir
print(a[::2])      # selang-seling
print(a[::-1])     # dibalik

a[1:3] = [0, 0]    # mengganti irisan
print(a)</code></pre>
<h3>Memutar array (rotasi)</h3>
<p>Memindahkan k elemen pertama ke akhir disebut rotasi ke kiri. Dengan slicing, hasilnya satu baris: <code>a[k:] + a[:k]</code>.</p>
<pre class="run"><code>a = [1, 2, 3, 4, 5]
k = 2
print(a[k:] + a[:k])       # [3, 4, 5, 1, 2]

k = 7 % len(a)             # k lebih dari panjang? gunakan sisa bagi
print(a[k:] + a[:k])</code></pre>
<h3>Batas indeks dan kesalahan umum</h3>
<ul>
<li><code>IndexError</code>: mengakses indeks di luar rentang. Indeks valid adalah 0 sampai <code>len(a) - 1</code>.</li>
<li>Slicing tidak pernah menyebabkan error walau batasnya di luar rentang: ia memotong secukupnya.</li>
<li>Kesalahan "selisih satu" (off-by-one) sangat umum: ingat bahwa batas akhir pada <code>range</code> dan slicing tidak ikut.</li>
</ul>
<h3>Studi kasus kecil: rotasi jadwal piket</h3>
<p>Lima orang piket bergiliran. Setiap minggu daftar diputar satu posisi agar yang bertugas di depan berganti.</p>
<pre class="run"><code>jadwal = ["Ani", "Budi", "Citra", "Dodi", "Eka"]
for minggu in range(3):
    print(f"Minggu {minggu + 1}: {jadwal[0]} bertugas")
    jadwal = jadwal[1:] + jadwal[:1]</code></pre>`,
    ringkasan: [
      'Array adalah elemen berurutan yang diakses dengan indeks, dan di Python peran itu dimainkan oleh list.',
      'Indeks valid 0 sampai len-1, dan slicing a[awal:akhir:langkah] aman terhadap batas.',
      'Rotasi dilakukan dengan a[k:] + a[:k], dan array penghitung [0] * n berguna untuk frekuensi.',
    ],
    tugas: `<p>Tulis fungsi <code>geser_kiri(arr, k)</code> yang mengembalikan list baru berisi <code>arr</code> yang diputar ke kiri sebanyak <code>k</code> posisi. Nilai <code>k</code> bisa lebih besar dari panjang list. Untuk list kosong kembalikan list kosong. List asli tidak boleh berubah.</p>`,
    starter: `def geser_kiri(arr, k):
    return []

print(geser_kiri([1, 2, 3, 4, 5], 2))
`,
    solution: `def geser_kiri(arr, k):
    if not arr:
        return []
    k = k % len(arr)
    return arr[k:] + arr[:k]

print(geser_kiri([1, 2, 3, 4, 5], 2))
`,
    test: `a = [1, 2, 3, 4, 5]
assert geser_kiri(a, 2) == [3, 4, 5, 1, 2]
assert geser_kiri(a, 7) == [3, 4, 5, 1, 2], "k lebih besar dari panjang"
assert geser_kiri(a, 0) == [1, 2, 3, 4, 5]
assert geser_kiri([], 3) == []
assert a == [1, 2, 3, 4, 5], "list asli tidak boleh berubah"`,
  }),

  'k3-m6-b2': MATERI_ART({
    tujuan: 'Kamu bisa memproses seluruh elemen array dengan pola transformasi, penyaringan, dan reduksi, serta menormalkan data ke skala tertentu.',
    isi: `
<h3>Tiga operasi dasar pada array</h3>
<p>Hampir semua pemrosesan data berupa kombinasi tiga operasi:</p>
<ul>
<li><b>Transformasi (map)</b>: mengubah setiap elemen menjadi sesuatu yang lain. Contoh: harga menjadi harga setelah pajak.</li>
<li><b>Penyaringan (filter)</b>: memilih elemen yang memenuhi syarat. Contoh: hanya nilai di atas 75.</li>
<li><b>Reduksi (reduce)</b>: meringkas semua elemen menjadi satu nilai. Contoh: jumlah, rata-rata, nilai terbesar.</li>
</ul>
<h3>Dengan list comprehension</h3>
<pre class="run"><code>harga = [18000, 15000, 22000, 9000]

ppn = [round(h * 1.11) for h in harga]               # map
mahal = [h for h in harga if h &gt;= 15000]              # filter
total = sum(harga)                                    # reduce
print(ppn, mahal, total)

# gabungan: harga mahal setelah diskon 10 persen
print([h * 0.9 for h in harga if h &gt;= 15000])</code></pre>
<h3>Dengan map, filter, dan reduce</h3>
<p>Python menyediakan fungsi <code>map</code> dan <code>filter</code> bawaan, dan <code>reduce</code> di modul <code>functools</code>. Hasil <code>map</code> dan <code>filter</code> berupa iterator, ubah ke list dengan <code>list()</code>. Dalam praktik, comprehension biasanya lebih mudah dibaca.</p>
<pre class="run"><code>from functools import reduce

nilai = [70, 85, 90, 60]
print(list(map(lambda n: n + 5, nilai)))
print(list(filter(lambda n: n &gt;= 75, nilai)))
print(reduce(lambda a, b: a * b, [1, 2, 3, 4]))      # perkalian semua
print(reduce(max, nilai))</code></pre>
<h3>Normalisasi min-max</h3>
<p>Dalam analisis data, kolom bersatuan berbeda sering diubah ke skala yang sama, misalnya 0 sampai 1, agar bisa dibandingkan. Rumus min-max: <code>(x - min) / (max - min)</code>. Elemen terkecil menjadi 0, terbesar menjadi 1.</p>
<pre class="run"><code>gaji = [4000000, 6000000, 5000000, 10000000]
kecil, besar = min(gaji), max(gaji)
skala = [(g - kecil) / (besar - kecil) for g in gaji]
print([round(s, 2) for s in skala])</code></pre>
<p>Hati-hati: bila semua elemen sama, <code>max - min</code> bernilai 0 dan pembagian gagal. Program yang baik menangani kasus ini secara eksplisit.</p>
<h3>Pemrosesan dua array sekaligus</h3>
<pre class="run"><code>harga = [18000, 15000, 22000]
jumlah = [2, 1, 3]
subtotal = [h * j for h, j in zip(harga, jumlah)]
print(subtotal, sum(subtotal))</code></pre>
<h3>Pemrosesan di tempat versus membuat baru</h3>
<p>Mengubah list di tempat (misalnya <code>for i in range(len(a)): a[i] = ...</code>) menghemat memori tetapi mengubah data asli. Membuat list baru lebih aman, karena data asli bisa dipakai lagi. Pilih yang aman kecuali memang ada alasan kuat.</p>
<h3>Studi kasus kecil: laporan penjualan harian</h3>
<p>Dari penjualan per hari, kita ingin hari yang melewati rata-rata, dan total pertumbuhan dibanding hari sebelumnya.</p>
<pre class="run"><code>penjualan = [120, 135, 110, 160, 175]
rata = sum(penjualan) / len(penjualan)
di_atas_rata = [i + 1 for i, p in enumerate(penjualan) if p &gt; rata]
selisih = [b - a for a, b in zip(penjualan, penjualan[1:])]
print("Rata-rata:", rata, "| hari di atas rata-rata:", di_atas_rata)
print("Perubahan harian:", selisih)</code></pre>`,
    ringkasan: [
      'Pemrosesan array berupa transformasi (map), penyaringan (filter), dan reduksi (reduce).',
      'List comprehension biasanya paling mudah dibaca, dan zip memproses dua array berdampingan.',
      'Normalisasi min-max memetakan data ke 0 sampai 1, dan perlu menangani kasus ketika semua nilai sama.',
    ],
    tugas: `<p>Tulis fungsi <code>normalisasi(arr)</code> yang mengembalikan list baru berisi tiap elemen setelah normalisasi min-max ke skala 0 sampai 1. Bila semua elemen sama (atau list kosong), kembalikan list yang berisi 0.0 untuk tiap elemen.</p>`,
    starter: `def normalisasi(arr):
    return []

print(normalisasi([4000000, 6000000, 5000000, 10000000]))
`,
    solution: `def normalisasi(arr):
    if not arr:
        return []
    kecil, besar = min(arr), max(arr)
    if besar == kecil:
        return [0.0 for _ in arr]
    return [(x - kecil) / (besar - kecil) for x in arr]

print(normalisasi([4000000, 6000000, 5000000, 10000000]))
`,
    test: `hasil = normalisasi([4000000, 6000000, 5000000, 10000000])
assert [round(x, 3) for x in hasil] == [0.0, 0.333, 0.167, 1.0]
assert normalisasi([5, 5, 5]) == [0.0, 0.0, 0.0]
assert normalisasi([]) == []
assert normalisasi([0, 10]) == [0.0, 1.0]`,
  }),

  'k3-m6-b3': MATERI_ART({
    tujuan: 'Kamu memahami pencarian linear dan biner, mengurutkan array dengan algoritma sederhana, dan tahu mengapa data terurut mempercepat pencarian.',
    isi: `
<h3>Mencari elemen dalam array</h3>
<p><b>Pencarian linear</b> memeriksa elemen satu per satu dari awal sampai ketemu. Mudah dan bekerja untuk data apa pun, tetapi pada array berisi satu juta elemen ia bisa memeriksa satu juta kali.</p>
<pre class="run"><code>def cari_linear(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1

print(cari_linear([7, 3, 9, 5], 9), cari_linear([7, 3, 9, 5], 4))</code></pre>
<p>Python sudah menyediakan <code>arr.index(target)</code> dan <code>target in arr</code> yang melakukan pekerjaan serupa.</p>
<h3>Pencarian biner: membelah dua</h3>
<p>Bila array sudah <b>terurut</b>, kita bisa jauh lebih cepat. Bayangkan mencari kata di kamus: kamu membuka di tengah, lalu menentukan apakah kata itu ada di setengah kiri atau kanan, dan mengulang. Tiap langkah membuang separuh kemungkinan. Untuk satu juta elemen, cukup sekitar 20 langkah.</p>
<pre class="run"><code>def cari_biner(arr, target):
    kiri, kanan = 0, len(arr) - 1
    while kiri &lt;= kanan:
        tengah = (kiri + kanan) // 2
        if arr[tengah] == target:
            return tengah
        elif arr[tengah] &lt; target:
            kiri = tengah + 1          # buang separuh kiri
        else:
            kanan = tengah - 1         # buang separuh kanan
    return -1

data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(cari_biner(data, 23), cari_biner(data, 50))</code></pre>
<p>Syarat mutlak pencarian biner: array harus terurut. Pada array yang tidak terurut, hasilnya tidak bisa dipercaya. Python menyediakan modul <code>bisect</code> untuk keperluan ini.</p>
<h3>Mengurutkan: ide dasar</h3>
<p>Di praktik kamu akan memakai <code>sorted()</code> atau <code>.sort()</code> yang sangat cepat dan teruji. Tetapi memahami satu algoritma sederhana melatih cara berpikir. Salah satunya <b>insertion sort</b>: ambil satu elemen demi satu, lalu sisipkan di tempat yang benar pada bagian yang sudah terurut, seperti merapikan kartu di tangan.</p>
<pre class="run"><code>def insertion_sort(arr):
    hasil = arr[:]                    # salinan agar aslinya tidak berubah
    for i in range(1, len(hasil)):
        kunci = hasil[i]
        j = i - 1
        while j &gt;= 0 and hasil[j] &gt; kunci:
            hasil[j + 1] = hasil[j]   # geser elemen yang lebih besar ke kanan
            j -= 1
        hasil[j + 1] = kunci
    return hasil

print(insertion_sort([5, 2, 9, 1, 7]))</code></pre>
<h3>Berapa mahal sebuah algoritma?</h3>
<p>Untuk n elemen: pencarian linear butuh sekitar n langkah, pencarian biner sekitar log2(n) langkah, dan insertion sort sekitar n x n langkah (lambat untuk data besar). Algoritma urut bawaan Python (Timsort) sekitar n x log(n). Itu sebabnya pada data besar kita memilih alat bawaan.</p>
<pre class="run"><code>import math
for n in [10, 1000, 1000000]:
    print(f"n = {n:&gt;8,}: linear ~ {n:,} langkah, biner ~ {math.ceil(math.log2(n))} langkah")</code></pre>
<h3>Studi kasus kecil: mencari harga di daftar terurut</h3>
<p>Katalog 100.000 produk terurut menurut kode. Mencari satu kode lewat pencarian biner hanya butuh 17 pemeriksaan, jauh lebih hemat daripada menelusuri semuanya.</p>`,
    ringkasan: [
      'Pencarian linear memeriksa satu per satu, sedangkan pencarian biner membelah dua dan butuh array terurut.',
      'Insertion sort menyisipkan tiap elemen ke posisi yang benar, tetapi pada praktiknya pakai sorted() atau sort().',
      'Pencarian biner butuh sekitar log2(n) langkah, jauh lebih sedikit dibanding n langkah pada pencarian linear.',
    ],
    tugas: `<p>Tulis fungsi <code>cari_biner(arr, target)</code> yang mengembalikan indeks <code>target</code> pada list terurut <code>arr</code> memakai pencarian biner (tanpa <code>index</code> atau <code>in</code>), atau <code>-1</code> bila tidak ada.</p>`,
    starter: `def cari_biner(arr, target):
    return -1

print(cari_biner([2, 5, 8, 12, 16, 23], 12))
`,
    solution: `def cari_biner(arr, target):
    kiri, kanan = 0, len(arr) - 1
    while kiri <= kanan:
        tengah = (kiri + kanan) // 2
        if arr[tengah] == target:
            return tengah
        elif arr[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah - 1
    return -1

print(cari_biner([2, 5, 8, 12, 16, 23], 12))
`,
    test: `data = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
assert cari_biner(data, 12) == 3
assert cari_biner(data, 2) == 0 and cari_biner(data, 91) == 9, "elemen di ujung"
assert cari_biner(data, 50) == -1
assert cari_biner([], 5) == -1
assert all(cari_biner(data, x) == i for i, x in enumerate(data))`,
  }),

  'k3-m6-b4': MATERI_ART({
    tujuan: 'Kamu bisa menghitung statistik dasar dari array: rata-rata, median, modus, frekuensi, total kumulatif, dan rata-rata bergerak.',
    isi: `
<h3>Statistik deskriptif lewat kode</h3>
<p>Di kelas Dasar Data Science kamu sudah mengenal rata-rata, median, dan modus. Sekarang kita menghitungnya dari array dengan Python, baik manual maupun memakai modul <code>statistics</code>.</p>
<pre class="run"><code>import statistics

umur = [22, 25, 25, 31, 28, 25, 40]
print("Rata-rata:", round(statistics.mean(umur), 2))
print("Median   :", statistics.median(umur))
print("Modus    :", statistics.mode(umur))
print("Rentang  :", max(umur) - min(umur))
print("Simpangan baku:", round(statistics.stdev(umur), 2))</code></pre>
<p>Perhatikan <code>stdev</code> (sampel) dan <code>pstdev</code> (populasi). Gunakan <code>stdev</code> bila datamu hanya sampel dari populasi yang lebih besar.</p>
<h3>Menghitung median secara manual</h3>
<p>Urutkan array, lalu ambil elemen tengah. Bila jumlah elemen genap, rata-ratakan dua elemen tengah.</p>
<pre class="run"><code>def median(arr):
    urut = sorted(arr)
    n = len(urut)
    tengah = n // 2
    if n % 2 == 1:
        return urut[tengah]
    return (urut[tengah - 1] + urut[tengah]) / 2

print(median([5, 1, 9]), median([4, 1, 7, 2]))</code></pre>
<h3>Frekuensi dan modus dengan Counter</h3>
<pre class="run"><code>from collections import Counter

jawaban = ["A", "B", "A", "C", "A", "B"]
hitung = Counter(jawaban)
print(hitung)
print(hitung.most_common(1))
print(hitung["A"] / len(jawaban))       # proporsi A</code></pre>
<h3>Total kumulatif</h3>
<p>Total kumulatif (running total) menunjukkan jumlah sampai titik tertentu. Berguna untuk melihat pertumbuhan.</p>
<pre class="run"><code>from itertools import accumulate

penjualan = [120, 135, 110, 160]
print(list(accumulate(penjualan)))</code></pre>
<h3>Rata-rata bergerak (moving average)</h3>
<p>Data harian sering bergelombang. Rata-rata bergerak menghaluskannya dengan merata-ratakan jendela k elemen terakhir. Teknik ini dipakai di analisis penjualan, saham, dan suhu.</p>
<pre class="run"><code>def rata_bergerak(arr, k):
    return [sum(arr[i:i + k]) / k for i in range(len(arr) - k + 1)]

harian = [10, 12, 9, 14, 16, 13]
print(rata_bergerak(harian, 3))</code></pre>
<p>Dengan <code>k = 3</code> hasil pertama adalah rata-rata dari tiga hari pertama, hasil kedua dari hari ke-2 sampai ke-4, dan seterusnya. Panjang hasilnya <code>len(arr) - k + 1</code>.</p>
<h3>Mendeteksi pencilan sederhana</h3>
<pre class="run"><code>import statistics

gaji = [5, 5.5, 6, 5.2, 5.8, 40]          # juta
rata, sd = statistics.mean(gaji), statistics.pstdev(gaji)
pencilan = [g for g in gaji if abs(g - rata) &gt; 2 * sd]
print(pencilan)</code></pre>
<p>Aturan praktis: nilai yang berjarak lebih dari dua simpangan baku dari rata-rata patut dicurigai. Itu bukan berarti pasti salah, hanya layak diperiksa.</p>
<h3>Studi kasus kecil: ringkasan suhu seminggu</h3>
<p>Dari tujuh pembacaan suhu, kita ingin hari terpanas, rata-rata, dan hari-hari yang di atas rata-rata. Semuanya hanya beberapa baris kode.</p>`,
    ringkasan: [
      'Modul statistics menyediakan mean, median, mode, stdev, dan pstdev, dan median bisa dihitung manual dari array terurut.',
      'Counter menghitung frekuensi, dan accumulate menghitung total kumulatif.',
      'Rata-rata bergerak menghaluskan data dengan merata-ratakan jendela k elemen, menghasilkan len - k + 1 nilai.',
    ],
    tugas: `<p>Tulis fungsi <code>rata_bergerak(arr, k)</code> yang mengembalikan list rata-rata dari setiap jendela <code>k</code> elemen berurutan. Bila <code>k</code> lebih besar dari panjang <code>arr</code>, kembalikan list kosong.</p>`,
    starter: `def rata_bergerak(arr, k):
    return []

print(rata_bergerak([10, 12, 9, 14, 16, 13], 3))
`,
    solution: `def rata_bergerak(arr, k):
    return [sum(arr[i:i + k]) / k for i in range(len(arr) - k + 1)]

print(rata_bergerak([10, 12, 9, 14, 16, 13], 3))
`,
    test: `hasil = rata_bergerak([10, 12, 9, 14, 16, 13], 3)
assert [round(x, 2) for x in hasil] == [10.33, 11.67, 13.0, 14.33]
assert rata_bergerak([1, 2, 3], 1) == [1.0, 2.0, 3.0]
assert rata_bergerak([1, 2], 5) == []
assert rata_bergerak([4, 6], 2) == [5.0]`,
  }),

  'k3-m6-b5': MATERI_ART({
    tujuan: 'Kamu mengenal array NumPy, mengerti mengapa ia lebih cepat dan ringkas dibanding list, dan bisa melakukan operasi vektor sederhana.',
    isi: `
<h3>Dari list ke array NumPy</h3>
<p>List Python fleksibel tetapi lambat untuk hitungan besar, karena tiap elemen adalah objek terpisah. <b>NumPy</b> menyediakan <code>ndarray</code>: array yang menyimpan elemen bertipe sama berdampingan di memori, dengan operasi yang dijalankan dalam kode C yang cepat. NumPy adalah fondasi hampir seluruh pustaka data science (pandas, scikit-learn, matplotlib).</p>
<pre class="run"><code>import numpy as np

harga = np.array([18000, 15000, 22000, 9000])
print(harga, harga.dtype, harga.shape)
print(harga.sum(), harga.mean(), harga.max())</code></pre>
<h3>Operasi vektor: tanpa perulangan</h3>
<p>Pada list, mengalikan semua elemen dengan 2 butuh perulangan atau comprehension. Pada array NumPy, operasi berlaku ke seluruh elemen sekaligus. Ini disebut <b>vektorisasi</b>.</p>
<pre class="run"><code>import numpy as np

harga = np.array([18000, 15000, 22000, 9000])
jumlah = np.array([2, 1, 3, 4])

print(harga * 1.11)               # semua elemen dikali 1.11
print(harga * jumlah)             # perkalian elemen demi elemen
print((harga * jumlah).sum())     # total
print(harga &gt; 15000)              # array True/False</code></pre>
<h3>Penyaringan dengan mask</h3>
<pre class="run"><code>import numpy as np

nilai = np.array([78, 92, 65, 88, 71])
print(nilai[nilai &gt;= 75])          # hanya yang memenuhi syarat
print(nilai[[0, 2]])               # indeks tertentu
print(np.where(nilai &gt;= 75, "lulus", "remedial"))</code></pre>
<h3>Membuat array dengan cepat</h3>
<pre class="run"><code>import numpy as np

print(np.zeros(4), np.ones(3))
print(np.arange(0, 10, 2))
print(np.linspace(0, 1, 5))
print(np.random.default_rng(42).integers(1, 7, size=5))</code></pre>
<h3>Statistik dan standarisasi</h3>
<p>Standarisasi (z-score) mengubah data menjadi "berapa simpangan baku dari rata-rata": <code>(x - rata) / simpangan_baku</code>. Dengan NumPy cukup satu baris.</p>
<pre class="run"><code>import numpy as np

gaji = np.array([4, 6, 5, 10, 5.5])
z = (gaji - gaji.mean()) / gaji.std()
print(np.round(z, 2))
print(round(z.mean(), 6), round(z.std(), 6))      # mendekati 0 dan 1</code></pre>
<h3>Perbandingan kecepatan</h3>
<p>Untuk sepuluh elemen perbedaannya tak terasa, tetapi untuk jutaan elemen NumPy bisa puluhan kali lebih cepat.</p>
<pre class="run"><code>import numpy as np
import time

n = 1_000_000
data_list = list(range(n))
data_np = np.arange(n)

t0 = time.time()
jumlah_list = sum(x * 2 for x in data_list)
t1 = time.time()
jumlah_np = (data_np * 2).sum()
t2 = time.time()
print(jumlah_list == jumlah_np)
print("list lebih lama:", (t1 - t0) &gt; (t2 - t1))</code></pre>
<h3>Catatan penting</h3>
<ul>
<li>Array NumPy berisi satu tipe. Mencampur angka dan teks akan memaksa semuanya jadi teks.</li>
<li>Ukuran array tetap. Menambah elemen berarti membuat array baru.</li>
<li>Pada editor web ini, NumPy dimuat otomatis saat kamu mengimpornya, sehingga eksekusi pertama sedikit lebih lama.</li>
</ul>
<h3>Studi kasus kecil: omzet dengan vektorisasi</h3>
<p>Omzet per produk adalah harga dikali jumlah terjual. Dengan dua array, omzet seluruh produk dan produk dengan omzet tertinggi dihitung tanpa perulangan eksplisit.</p>
<pre class="run"><code>import numpy as np

harga = np.array([18000, 15000, 22000])
terjual = np.array([30, 50, 12])
omzet = harga * terjual
print(omzet, omzet.sum(), omzet.argmax())</code></pre>`,
    ringkasan: [
      'Array NumPy menyimpan elemen bertipe sama dan mendukung operasi vektor tanpa perulangan, jauh lebih cepat dari list.',
      'Mask boolean menyaring elemen, dan fungsi seperti sum, mean, std, argmax meringkas data.',
      'Array NumPy bertipe seragam dan berukuran tetap, dan menjadi fondasi pustaka data science.',
    ],
    tugas: `<p>Tulis fungsi <code>zscore(data)</code> yang menerima list angka dan mengembalikan list z-score tiap elemen, yaitu <code>(x - rata) / simpangan_baku</code> (simpangan baku populasi, <code>np.std</code> bawaan), dibulatkan 2 desimal. Gunakan NumPy.</p>`,
    starter: `import numpy as np

def zscore(data):
    return []

print(zscore([4, 6, 5, 10, 5.5]))
`,
    solution: `import numpy as np

def zscore(data):
    a = np.array(data, dtype=float)
    z = (a - a.mean()) / a.std()
    return [round(float(x), 2) for x in z]

print(zscore([4, 6, 5, 10, 5.5]))
`,
    test: `hasil = zscore([4, 6, 5, 10, 5.5])
import numpy as np
a = np.array([4, 6, 5, 10, 5.5])
acuan = [round(float(x), 2) for x in (a - a.mean()) / a.std()]
assert hasil == acuan
assert isinstance(hasil, list) and len(hasil) == 5
assert zscore([1, 3]) == [-1.0, 1.0]`,
  }),

  'k3-m6-b7': MATERI_UJIAN([
    { q: 'Indeks valid untuk list dengan 5 elemen adalah...',
      options: ['1 sampai 5', '0 sampai 4', '0 sampai 5', '1 sampai 4'], answer: 1,
      why: 'Indeks dimulai dari 0 sehingga elemen terakhir ada di indeks len - 1, yaitu 4.' },
    { q: 'Hasil dari [1, 2, 3, 4, 5][3:] + [1, 2, 3, 4, 5][:3] adalah...',
      options: ['[4, 5, 1, 2, 3]', '[3, 4, 5, 1, 2]', '[1, 2, 3, 4, 5]', '[5, 4, 3, 2, 1]'], answer: 0,
      why: 'Ini rotasi ke kiri sebanyak 3: bagian dari indeks 3 ke akhir ([4, 5]) ditaruh di depan bagian awal ([1, 2, 3]).' },
    { q: 'Operasi map, filter, dan reduce berturut-turut berfungsi untuk...',
      options: ['Mengurutkan, mencari, menghapus', 'Mengubah tiap elemen, memilih elemen, meringkas menjadi satu nilai', 'Menyalin, menyisipkan, menukar', 'Membaca, menulis, menutup'], answer: 1,
      why: 'Map mentransformasi, filter menyaring, dan reduce meringkas semua elemen menjadi satu nilai.' },
    { q: 'Pada normalisasi min-max (x - min) / (max - min), apa yang perlu diwaspadai?',
      options: ['Hasil selalu negatif', 'Pembagian dengan nol bila semua nilai sama', 'List harus berisi teks', 'Nilai harus bilangan prima'], answer: 1,
      why: 'Jika semua elemen sama maka max - min = 0 dan terjadi pembagian dengan nol.' },
    { q: 'Syarat utama agar pencarian biner dapat dipakai adalah...',
      options: ['Array berisi bilangan genap', 'Array sudah terurut', 'Array berukuran kurang dari 10', 'Array berisi teks'], answer: 1,
      why: 'Pencarian biner membuang separuh kemungkinan berdasarkan perbandingan, yang hanya benar bila data terurut.' },
    { q: 'Untuk satu juta elemen terurut, pencarian biner membutuhkan sekitar berapa langkah?',
      options: ['Sekitar 1.000.000', 'Sekitar 20', 'Sekitar 1.000', 'Sekitar 500.000'], answer: 1,
      why: 'Tiap langkah membuang separuh, sehingga langkahnya sekitar log2(1.000.000), yaitu sekitar 20.' },
    { q: 'Hasil rata_bergerak([10, 12, 9, 14], 2) memiliki panjang...',
      options: ['4', '3', '2', '5'], answer: 1,
      why: 'Panjang hasil adalah len - k + 1 = 4 - 2 + 1 = 3.' },
    { q: 'Keunggulan utama array NumPy dibanding list untuk perhitungan angka adalah...',
      options: ['Bisa menyimpan tipe campuran', 'Mendukung operasi vektor yang cepat tanpa perulangan eksplisit', 'Ukurannya selalu berubah otomatis', 'Dapat berisi fungsi'], answer: 1,
      why: 'NumPy menyimpan elemen bertipe seragam dan menjalankan operasi pada seluruh array dalam kode C yang cepat.' },
    { q: 'Hasil dari np.array([1, 2, 3]) * 2 adalah...',
      options: ['[1, 2, 3, 1, 2, 3]', 'array([2, 4, 6])', 'Error', 'array([1, 2, 3, 2])'], answer: 1,
      why: 'Pada array NumPy, perkalian bekerja per elemen. Pada list biasa, [1, 2, 3] * 2 justru menggandakan list.' },
    { q: 'Sebelum menghitung median manual, langkah yang benar adalah...',
      options: ['Menjumlahkan semua nilai', 'Mengurutkan array', 'Mencari modus', 'Mengubah ke teks'], answer: 1,
      why: 'Median adalah nilai tengah dari data terurut, sehingga array harus diurutkan lebih dulu.' },
  ], 'Array dan Pemrosesannya'),
});
