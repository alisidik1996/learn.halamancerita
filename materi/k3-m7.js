// Kelas 3 Python, Modul 7: Matriks.
// Urutan: matriks sebagai list 2D -> menelusuri baris & kolom -> operasi matriks -> NumPy 2D -> ujian.
Object.assign(window.MATERI, {
  'k3-m7-b1': A({
    judul: 'Matriks sebagai List Dua Dimensi',
    tujuan: 'Kamu bisa membuat matriks dengan list bersarang, mengakses elemen baris-kolom, dan menghindari jebakan penyalinan.',
    isi: `<h3>List di dalam list</h3>
<p>Matriks adalah tabel angka berukuran baris × kolom. Di Python ditulis sebagai list berisi list: setiap list dalam adalah satu baris. <code>m[i][j]</code> adalah elemen baris i, kolom j. Contoh nyata: nilai siswa (baris = siswa, kolom = mata pelajaran), atau penjualan (baris = cabang, kolom = bulan).</p>
<pre><code>penjualan = [
    [120, 135, 150],   # Bandung: Jan, Feb, Mar
    [200, 180, 210],   # Jakarta
]</code></pre>
<h3>Jebakan: [[0] * 3] * 2</h3>
<p>Perkalian list menyalin <b>referensi</b> baris yang sama, sehingga mengubah satu baris mengubah semuanya. Buat matriks kosong dengan comprehension: <code>[[0] * kolom for _ in range(baris)]</code>.</p>
<pre class="run"><code>penjualan = [[120, 135, 150], [200, 180, 210]]
print(penjualan[1][2], len(penjualan), len(penjualan[0]))
salah = [[0] * 3] * 2
salah[0][0] = 9
print("salah:", salah)
benar = [[0] * 3 for _ in range(2)]
benar[0][0] = 9
print("benar:", benar)</code></pre>`,
    ringkasan: ['Matriks ditulis sebagai list berisi list baris.', 'm[i][j] mengakses baris i kolom j.', 'Buat matriks kosong dengan comprehension, bukan [[0] * n] * m.'],
    tugas: '<p>Tulis fungsi <code>matriks_nol(baris, kolom)</code> yang mengembalikan matriks berisi 0 dengan ukuran yang diminta, dan setiap baris adalah list yang berbeda.</p>',
    starter: 'def matriks_nol(baris, kolom):\n    return [[0] * kolom] * baris\n\nprint(matriks_nol(2, 3))\n',
    solution: 'def matriks_nol(baris, kolom):\n    return [[0] * kolom for _ in range(baris)]\n\nprint(matriks_nol(2, 3))\n',
    test: 'm = matriks_nol(2, 3)\nassert m == [[0, 0, 0], [0, 0, 0]]\nm[0][0] = 5\nassert m[1][0] == 0',
  }),

  'k3-m7-b2': A({
    judul: 'Menelusuri Matriks: Total Baris, Total Kolom, dan Pencarian',
    tujuan: 'Kamu bisa menelusuri matriks dengan loop bersarang untuk menghitung total per baris, per kolom, dan mencari nilai.',
    isi: `<h3>Loop bersarang</h3>
<p>Loop luar menelusuri baris, loop dalam menelusuri kolom pada baris itu. Total baris cukup <code>sum(baris)</code>; total kolom butuh menjumlahkan elemen ke-j dari setiap baris, atau memakai <code>zip(*m)</code> yang mengelompokkan elemen per kolom.</p>
<pre class="run"><code>cabang = ["Bandung", "Jakarta", "Surabaya"]
bulan = ["Jan", "Feb", "Mar"]
m = [[120, 135, 150], [200, 180, 210], [90, 110, 95]]
for nama, baris in zip(cabang, m):
    print(nama, "total", sum(baris))
total_kolom = [sum(k) for k in zip(*m)]
print(dict(zip(bulan, total_kolom)))
terbesar, posisi = m[0][0], (0, 0)
for i in range(len(m)):
    for j in range(len(m[i])):
        if m[i][j] > terbesar:
            terbesar, posisi = m[i][j], (i, j)
print("tertinggi", terbesar, "di", cabang[posisi[0]], bulan[posisi[1]])</code></pre>`,
    ringkasan: ['Loop luar untuk baris, loop dalam untuk kolom.', 'sum(baris) menjumlahkan baris; zip(*m) mengelompokkan per kolom.', 'Simpan posisi (i, j) saat mencari nilai tertentu.'],
    tugas: '<p>Tulis fungsi <code>total_kolom(m)</code> yang mengembalikan list total setiap kolom dari matriks persegi panjang.</p>',
    starter: 'def total_kolom(m):\n    return [sum(baris) for baris in m]\n\nprint(total_kolom([[1, 2, 3], [4, 5, 6]]))\n',
    solution: 'def total_kolom(m):\n    return [sum(kolom) for kolom in zip(*m)]\n\nprint(total_kolom([[1, 2, 3], [4, 5, 6]]))\n',
    test: 'assert total_kolom([[1, 2, 3], [4, 5, 6]]) == [5, 7, 9]\nassert total_kolom([[7]]) == [7]',
  }),

  'k3-m7-b3': A({
    judul: 'Operasi Matriks: Penjumlahan, Transpos, dan Perkalian',
    tujuan: 'Kamu bisa menjumlahkan, mentranspos, dan mengalikan matriks dengan list Python serta memeriksa syarat ukurannya.',
    isi: `<h3>Tiga operasi</h3>
<table><thead><tr><th>Operasi</th><th>Syarat</th><th>Rumus elemen</th></tr></thead><tbody>
<tr><td>Penjumlahan A + B</td><td>ukuran sama</td><td>C[i][j] = A[i][j] + B[i][j]</td></tr>
<tr><td>Transpos Aᵀ</td><td>-</td><td>T[j][i] = A[i][j]</td></tr>
<tr><td>Perkalian A × B</td><td>kolom A = baris B</td><td>C[i][j] = Σ A[i][k] × B[k][j]</td></tr></tbody></table>
<p>Contoh penerapan perkalian: matriks jumlah barang per pesanan dikali vektor harga menghasilkan total per pesanan.</p>
<pre class="run"><code>A = [[1, 2], [3, 4]]
B = [[5, 6], [7, 8]]
jumlah = [[A[i][j] + B[i][j] for j in range(2)] for i in range(2)]
transpos = [list(k) for k in zip(*A)]
kali = [[sum(A[i][k] * B[k][j] for k in range(2)) for j in range(2)] for i in range(2)]
print(jumlah, transpos, kali)
pesanan = [[2, 1, 0], [0, 3, 1]]          # jumlah Kopi, Teh, Roti
harga = [[18000], [15000], [20000]]
print([[sum(p[k] * harga[k][0] for k in range(3))] for p in pesanan])</code></pre>`,
    ringkasan: ['Penjumlahan butuh ukuran sama dan dijumlahkan per elemen.', 'Transpos menukar baris dan kolom, mudah dengan zip(*A).', 'Perkalian butuh kolom A sama dengan baris B; C[i][j] adalah dot product.'],
    tugas: '<p>Tulis fungsi <code>kali_matriks(A, B)</code> yang mengembalikan hasil perkalian dua matriks (list of list), atau <code>None</code> bila ukurannya tidak cocok.</p>',
    starter: 'def kali_matriks(A, B):\n    return None\n\nprint(kali_matriks([[1, 2], [3, 4]], [[5, 6], [7, 8]]))\n',
    solution: 'def kali_matriks(A, B):\n    if len(A[0]) != len(B):\n        return None\n    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]\n\nprint(kali_matriks([[1, 2], [3, 4]], [[5, 6], [7, 8]]))\n',
    test: 'assert kali_matriks([[1, 2], [3, 4]], [[5, 6], [7, 8]]) == [[19, 22], [43, 50]]\nassert kali_matriks([[1, 2, 3]], [[1], [1], [1]]) == [[6]]\nassert kali_matriks([[1, 2]], [[1, 2]]) is None',
  }),

  'k3-m7-b4': A({
    judul: 'Array Dua Dimensi dengan NumPy',
    tujuan: 'Kamu bisa memakai array 2D NumPy: shape, indeks baris-kolom, slicing, agregasi per sumbu, dan perkalian matriks.',
    isi: `<h3>Array 2D</h3>
<ul><li><code>m.shape</code> memberi (baris, kolom).</li>
<li><code>m[i, j]</code> elemen; <code>m[i]</code> satu baris; <code>m[:, j]</code> satu kolom; <code>m[0:2, 1:3]</code> potongan.</li>
<li><code>m.sum(axis=0)</code> total per kolom, <code>m.sum(axis=1)</code> total per baris.</li>
<li><code>m.T</code> transpos; <code>A @ B</code> perkalian matriks; <code>A * B</code> perkalian per elemen.</li></ul>
<pre class="run"><code>import numpy as np
m = np.array([[120, 135, 150], [200, 180, 210], [90, 110, 95]])
print(m.shape, m[1, 2], m[:, 0])
print("per cabang:", m.sum(axis=1), "per bulan:", m.sum(axis=0))
print("cabang terbaik tiap bulan:", m.argmax(axis=0))
pesanan = np.array([[2, 1, 0], [0, 3, 1]])
harga = np.array([18000, 15000, 20000])
print(pesanan @ harga)</code></pre>
<p>Hasil <code>pesanan @ harga</code> sama dengan perhitungan manual di artikel sebelumnya, tetapi dalam satu baris dan jauh lebih cepat untuk data besar.</p>`,
    ringkasan: ['shape memberi ukuran; m[i, j], m[:, j], dan slicing mengambil bagian.', 'axis=0 per kolom, axis=1 per baris.', '@ adalah perkalian matriks, * per elemen, .T transpos.'],
    tugas: '<p>Tulis fungsi <code>total_per_baris(m)</code> yang menerima list of list, mengubahnya menjadi array NumPy, dan mengembalikan list total per baris (int).</p>',
    starter: 'import numpy as np\n\ndef total_per_baris(m):\n    return list(np.array(m).sum(axis=0))\n\nprint(total_per_baris([[1, 2, 3], [4, 5, 6]]))\n',
    solution: 'import numpy as np\n\ndef total_per_baris(m):\n    return [int(x) for x in np.array(m).sum(axis=1)]\n\nprint(total_per_baris([[1, 2, 3], [4, 5, 6]]))\n',
    test: 'assert total_per_baris([[1, 2, 3], [4, 5, 6]]) == [6, 15]\nassert total_per_baris([[10]]) == [10]',
  }),

  'k3-m7-b5': UJI('Matriks', [
    ['Pada m = [[1, 2, 3], [4, 5, 6]], nilai m[1][0] adalah...', ['2', '4', '1', '5'], 1, 'Baris indeks 1 adalah [4, 5, 6], kolom indeks 0 adalah 4.'],
    ['Masalah [[0] * 3] * 2 adalah...', ['Ukurannya salah', 'Kedua baris adalah objek yang sama', 'Berisi None', 'Error sintaks'], 1, 'Mengubah satu baris akan mengubah baris lainnya.'],
    ['zip(*m) dipakai untuk...', ['Menjumlahkan baris', 'Mengelompokkan elemen per kolom', 'Mengurutkan', 'Menghapus baris'], 1, 'Bintang membongkar baris, zip memasangkan elemen dengan indeks kolom sama.'],
    ['Syarat perkalian A × B adalah...', ['Ukuran sama', 'Jumlah kolom A sama dengan jumlah baris B', 'Keduanya persegi', 'Tidak ada'], 1, 'Setiap elemen hasil adalah dot product baris A dan kolom B.'],
    ['Hasil transpos [[1, 2, 3]] adalah...', ['[[1, 2, 3]]', '[[1], [2], [3]]', '[[3, 2, 1]]', '[1, 2, 3]'], 1, 'Baris menjadi kolom.'],
    ['Pada NumPy, m.sum(axis=0) menghasilkan...', ['Total per baris', 'Total per kolom', 'Total semua', 'Transpos'], 1, 'axis=0 meringkas ke arah baris sehingga tersisa satu nilai per kolom.'],
    ['Operator NumPy untuk perkalian matriks adalah...', ['*', '@', 'x', '**'], 1, '* adalah perkalian per elemen.'],
  ]),
});
