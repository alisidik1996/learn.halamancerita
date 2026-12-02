// Kelas 3 Python, Modul 6: Array dan Pemrosesannya.
// Urutan: konsep array -> operasi & list comprehension -> pencarian -> pengurutan -> NumPy array -> (py-2 lama) -> ujian.
Object.assign(window.MATERI, {
  'k3-m6-b1': A({
    judul: 'Konsep Array dan Menelusuri Elemen',
    tujuan: 'Kamu memahami array sebagai kumpulan elemen bertipe sama yang diakses dengan indeks, dan bisa menelusurinya.',
    isi: `<h3>Array</h3>
<p>Array adalah deretan elemen yang disimpan berurutan dan diakses dengan indeks 0 sampai n-1. Di Python, array umumnya diwakili <b>list</b> (fleksibel) atau <b>array NumPy</b> (cepat, satu tipe). Array dipakai untuk data deret: suhu harian, nilai ujian, harga per produk.</p>
<h3>Menelusuri</h3>
<ul><li>Per elemen: <code>for x in arr</code>.</li><li>Dengan indeks: <code>for i in range(len(arr))</code> atau <code>enumerate(arr)</code>, berguna bila perlu membandingkan elemen bertetangga.</li></ul>
<pre class="run"><code>suhu = [30, 32, 31, 35, 29, 33]
print("hari pertama:", suhu[0], "terakhir:", suhu[-1], "jumlah hari:", len(suhu))
naik = 0
for i in range(1, len(suhu)):
    if suhu[i] > suhu[i - 1]:
        naik += 1
print("hari suhu naik dari hari sebelumnya:", naik)
selisih = [suhu[i] - suhu[i - 1] for i in range(1, len(suhu))]
print(selisih)</code></pre>`,
    ringkasan: ['Array adalah deretan elemen berindeks 0 sampai n-1.', 'Di Python diwakili list atau array NumPy.', 'Telusuri per elemen atau dengan indeks bila butuh elemen tetangga.'],
    tugas: '<p>Tulis fungsi <code>kenaikan_terbesar(data)</code> yang mengembalikan kenaikan terbesar dari satu elemen ke elemen berikutnya. Bila data kurang dari 2 elemen, kembalikan 0.</p>',
    starter: 'def kenaikan_terbesar(data):\n    return 0\n\nprint(kenaikan_terbesar([30, 32, 31, 35, 29]))\n',
    solution: 'def kenaikan_terbesar(data):\n    if len(data) < 2:\n        return 0\n    return max(data[i] - data[i - 1] for i in range(1, len(data)))\n\nprint(kenaikan_terbesar([30, 32, 31, 35, 29]))\n',
    test: 'assert kenaikan_terbesar([30, 32, 31, 35, 29]) == 4\nassert kenaikan_terbesar([5]) == 0\nassert kenaikan_terbesar([5, 3, 1]) == -2',
  }),

  'k3-m6-b2': A({
    judul: 'Operasi Array dan List Comprehension',
    tujuan: 'Kamu bisa menyisipkan, menghapus, mengubah elemen, serta membuat array baru dengan list comprehension.',
    isi: `<h3>Operasi dasar</h3>
<table><thead><tr><th>Operasi</th><th>Cara</th></tr></thead><tbody>
<tr><td>Tambah di akhir / sisip</td><td><code>arr.append(x)</code>, <code>arr.insert(i, x)</code></td></tr>
<tr><td>Hapus</td><td><code>arr.pop(i)</code>, <code>arr.remove(x)</code>, <code>del arr[i]</code></td></tr>
<tr><td>Ubah</td><td><code>arr[i] = x</code></td></tr></tbody></table>
<h3>List comprehension</h3>
<p>Cara ringkas membuat list baru dari list lain: <code>[ekspresi for x in data if kondisi]</code>. Setara dengan loop + append, tetapi lebih ringkas dan umumnya lebih cepat.</p>
<pre class="run"><code>harga = [18000, 15000, 12000, 20000]
naik = [round(h * 1.1) for h in harga]
murah = [h for h in harga if h < 16000]
label = ["mahal" if h >= 18000 else "murah" for h in harga]
print(naik, murah, label)
kata = ["  Kopi", "teh ", "ROTI"]
print([k.strip().title() for k in kata])
pasangan = [(x, y) for x in [1, 2] for y in ["a", "b"]]
print(pasangan)</code></pre>`,
    ringkasan: ['append, insert, pop, remove, dan del adalah operasi dasar.', 'List comprehension: [ekspresi for x in data if kondisi].', 'Comprehension bisa memuat if-else di ekspresi dan beberapa for.'],
    tugas: '<p>Tulis fungsi <code>diskon_murah(harga, batas, persen)</code> yang mengembalikan list baru: harga di bawah batas didiskon sebesar persen (dibulatkan dengan <code>round</code>), harga lain tetap.</p>',
    starter: 'def diskon_murah(harga, batas, persen):\n    return harga\n\nprint(diskon_murah([18000, 15000, 12000], 16000, 10))\n',
    solution: 'def diskon_murah(harga, batas, persen):\n    return [round(h * (1 - persen / 100)) if h < batas else h for h in harga]\n\nprint(diskon_murah([18000, 15000, 12000], 16000, 10))\n',
    test: 'assert diskon_murah([18000, 15000, 12000], 16000, 10) == [18000, 13500, 10800]\nassert diskon_murah([], 1, 50) == []',
  }),

  'k3-m6-b3': A({
    judul: 'Pencarian dalam Array: Linear dan Biner',
    tujuan: 'Kamu bisa mengimplementasikan pencarian linear dan biner serta tahu kapan memakai masing-masing.',
    isi: `<h3>Pencarian linear</h3>
<p>Periksa elemen satu per satu dari awal sampai ketemu. Bekerja pada data apa pun, tetapi butuh hingga n langkah.</p>
<h3>Pencarian biner</h3>
<p>Hanya untuk data <b>terurut</b>. Bandingkan dengan elemen tengah: bila target lebih kecil, cari di separuh kiri; bila lebih besar, di separuh kanan. Setiap langkah membuang separuh data, sehingga 1 juta elemen cukup sekitar 20 langkah.</p>
<pre class="run"><code>def cari_linear(data, target):
    for i, x in enumerate(data):
        if x == target:
            return i
    return -1

def cari_biner(data, target):
    kiri, kanan, langkah = 0, len(data) - 1, 0
    while kiri <= kanan:
        langkah += 1
        tengah = (kiri + kanan) // 2
        if data[tengah] == target:
            return tengah, langkah
        if data[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah - 1
    return -1, langkah

data = list(range(0, 1_000_000, 2))
print(cari_linear([7, 3, 9], 9))
print(cari_biner(data, 777_778))</code></pre>
<p>Di Python, modul <code>bisect</code> menyediakan pencarian biner siap pakai.</p>`,
    ringkasan: ['Pencarian linear memeriksa satu per satu dan bekerja pada data apa pun.', 'Pencarian biner butuh data terurut dan membuang separuh data tiap langkah.', 'bisect menyediakan pencarian biner bawaan.'],
    tugas: '<p>Tulis fungsi <code>cari_biner(data, target)</code> untuk list terurut yang mengembalikan indeks target atau <code>-1</code> bila tidak ada. Jangan memakai <code>index</code> atau <code>in</code>.</p>',
    starter: 'def cari_biner(data, target):\n    return -1\n\nprint(cari_biner([1, 3, 5, 7, 9], 7))\n',
    solution: 'def cari_biner(data, target):\n    kiri, kanan = 0, len(data) - 1\n    while kiri <= kanan:\n        tengah = (kiri + kanan) // 2\n        if data[tengah] == target:\n            return tengah\n        if data[tengah] < target:\n            kiri = tengah + 1\n        else:\n            kanan = tengah - 1\n    return -1\n\nprint(cari_biner([1, 3, 5, 7, 9], 7))\n',
    test: 'assert cari_biner([1, 3, 5, 7, 9], 7) == 3 and cari_biner([1, 3, 5, 7, 9], 1) == 0\nassert cari_biner([1, 3, 5], 4) == -1 and cari_biner([], 1) == -1',
  }),

  'k3-m6-b4': A({
    judul: 'Pengurutan Array: Selection Sort dan sorted',
    tujuan: 'Kamu memahami cara kerja algoritma pengurutan sederhana dan memakai sorted dengan key untuk data nyata.',
    isi: `<h3>Selection sort</h3>
<p>Untuk setiap posisi i, cari elemen terkecil di sisa array lalu tukar ke posisi i. Mudah dipahami, tetapi butuh sekitar n²/2 perbandingan, jadi lambat untuk data besar.</p>
<h3>Di praktik: sorted dan sort</h3>
<p>Python memakai algoritma Timsort yang jauh lebih cepat (sekitar n log n). Gunakan <code>sorted(data, key=..., reverse=...)</code>. Pengurutan multi-kriteria: kembalikan tuple dari <code>key</code>, misalnya <code>key=lambda p: (-p["nilai"], p["nama"])</code> untuk nilai tertinggi lalu nama A-Z.</p>
<pre class="run"><code>def selection_sort(data):
    arr = data.copy()
    for i in range(len(arr)):
        idx_min = i
        for j in range(i + 1, len(arr)):
            if arr[j] < arr[idx_min]:
                idx_min = j
        arr[i], arr[idx_min] = arr[idx_min], arr[i]
    return arr

print(selection_sort([5, 2, 9, 1, 7]))
siswa = [{"nama": "Citra", "nilai": 90}, {"nama": "Ani", "nilai": 90}, {"nama": "Budi", "nilai": 75}]
for s in sorted(siswa, key=lambda s: (-s["nilai"], s["nama"])):
    print(s["nama"], s["nilai"])</code></pre>`,
    ringkasan: ['Selection sort memilih elemen terkecil untuk tiap posisi; sederhana tetapi lambat.', 'sorted dan sort memakai Timsort yang cepat.', 'key dengan tuple mengurutkan berdasarkan beberapa kriteria.'],
    tugas: '<p>Tulis fungsi <code>peringkat(siswa)</code> yang menerima list dictionary <code>{"nama", "nilai"}</code> dan mengembalikan list nama diurutkan dari nilai tertinggi; bila nilai sama, urut abjad.</p>',
    starter: 'def peringkat(siswa):\n    return [s["nama"] for s in siswa]\n\nprint(peringkat([{"nama": "Citra", "nilai": 90}, {"nama": "Ani", "nilai": 90}, {"nama": "Budi", "nilai": 75}]))\n',
    solution: 'def peringkat(siswa):\n    return [s["nama"] for s in sorted(siswa, key=lambda s: (-s["nilai"], s["nama"]))]\n\nprint(peringkat([{"nama": "Citra", "nilai": 90}, {"nama": "Ani", "nilai": 90}, {"nama": "Budi", "nilai": 75}]))\n',
    test: 'assert peringkat([{"nama": "Citra", "nilai": 90}, {"nama": "Ani", "nilai": 90}, {"nama": "Budi", "nilai": 75}]) == ["Ani", "Citra", "Budi"]',
  }),

  'k3-m6-b5': A({
    judul: 'Array NumPy: Operasi Vektor yang Cepat',
    tujuan: 'Kamu bisa membuat array NumPy, melakukan operasi vektor tanpa loop, dan menyaring dengan boolean mask.',
    isi: `<h3>Kenapa NumPy</h3>
<p>Array NumPy menyimpan elemen bertipe sama dalam memori berurutan dan operasinya ditulis dalam C. Operasi berlaku untuk seluruh elemen sekaligus (<b>vektorisasi</b>), sehingga jauh lebih cepat daripada loop Python.</p>
<table><thead><tr><th>Kebutuhan</th><th>NumPy</th></tr></thead><tbody>
<tr><td>Membuat</td><td><code>np.array([1, 2])</code>, <code>np.arange(0, 10, 2)</code>, <code>np.zeros(5)</code></td></tr>
<tr><td>Operasi elemen</td><td><code>arr * 1.1</code>, <code>arr + arr2</code></td></tr>
<tr><td>Ringkasan</td><td><code>arr.sum(), arr.mean(), arr.max(), arr.argmax()</code></td></tr>
<tr><td>Penyaringan</td><td><code>arr[arr &gt; 15000]</code> (boolean mask)</td></tr></tbody></table>
<pre class="run"><code>import numpy as np
harga = np.array([18000, 15000, 12000, 20000])
jumlah = np.array([3, 5, 2, 1])
omzet = harga * jumlah
print(omzet, omzet.sum(), omzet.argmax())
print(harga[harga > 15000])
print(np.round(harga * 1.1).astype(int))
print(harga.dtype, harga.shape)</code></pre>`,
    ringkasan: ['Array NumPy bertipe seragam dan operasinya divektorisasi.', 'Operasi aritmetika berlaku untuk seluruh elemen tanpa loop.', 'Boolean mask arr[kondisi] menyaring elemen.'],
    tugas: '<p>Tulis fungsi <code>omzet_di_atas(harga, jumlah, batas)</code> yang memakai NumPy untuk menghitung omzet per produk lalu mengembalikan total omzet produk yang omzetnya di atas batas, sebagai int.</p>',
    starter: 'import numpy as np\n\ndef omzet_di_atas(harga, jumlah, batas):\n    return 0\n\nprint(omzet_di_atas([18000, 15000, 12000], [3, 5, 2], 30000))\n',
    solution: 'import numpy as np\n\ndef omzet_di_atas(harga, jumlah, batas):\n    omzet = np.array(harga) * np.array(jumlah)\n    return int(omzet[omzet > batas].sum())\n\nprint(omzet_di_atas([18000, 15000, 12000], [3, 5, 2], 30000))\n',
    test: 'assert omzet_di_atas([18000, 15000, 12000], [3, 5, 2], 30000) == 129000\nassert omzet_di_atas([1], [1], 5) == 0',
  }),

  'k3-m6-b7': UJI('Array dan Pemrosesannya', [
    ['Indeks elemen terakhir pada array berisi n elemen adalah...', ['n', 'n - 1', '1', '0'], 1, 'Indeks dimulai dari 0.'],
    ['Hasil [x * 2 for x in [1, 2, 3] if x > 1] adalah...', ['[2, 4, 6]', '[4, 6]', '[1, 2, 3]', '[2, 3]'], 1, 'Hanya 2 dan 3 yang lolos, lalu dikali 2.'],
    ['Syarat pencarian biner adalah...', ['Data berisi angka', 'Data sudah terurut', 'Data kecil', 'Data unik'], 1, 'Membuang separuh data hanya sah bila urutannya diketahui.'],
    ['Pencarian biner pada 1.000.000 elemen butuh kira-kira...', ['20 langkah', '1.000 langkah', '500.000 langkah', '1.000.000 langkah'], 0, '2 pangkat 20 sekitar satu juta.'],
    ['sorted(data, key=lambda s: (-s["nilai"], s["nama"])) mengurutkan...', ['Nilai terendah dulu', 'Nilai tertinggi dulu, lalu nama A-Z', 'Nama Z-A', 'Acak'], 1, 'Tanda minus membalik urutan nilai; nama memecah seri.'],
    ['Keunggulan utama array NumPy dibanding list untuk angka adalah...', ['Bisa berisi tipe campur', 'Operasi vektor yang cepat', 'Tidak perlu import', 'Bisa diubah ukurannya dengan mudah'], 1, 'Operasi dijalankan dalam kode C untuk seluruh elemen.'],
    ['arr[arr > 10] pada NumPy melakukan...', ['Mengurutkan', 'Menyaring elemen lebih dari 10', 'Mengubah semua menjadi 10', 'Error'], 1, 'Kondisi menghasilkan boolean mask untuk memilih elemen.'],
  ]),
});
