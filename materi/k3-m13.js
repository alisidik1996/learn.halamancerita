// Kelas 3 Python, Modul 13: Penutup.
Object.assign(window.MATERI, {
  'k3-m13-b1': A({
    judul: 'Rangkuman Kelas Python dan Proyek Lanjutan',
    tujuan: 'Kamu bisa merangkum materi Python yang sudah dipelajari dan merencanakan proyek kecil untuk memperkuatnya.',
    isi: `<h3>Rangkuman</h3>
<table><thead><tr><th>Bagian</th><th>Inti</th></tr></thead><tbody>
<tr><td>Dasar</td><td>sintaks, variabel, tipe data, konversi, operator, string, f-string</td></tr>
<tr><td>Data</td><td>list, tuple, set, dictionary, berkas teks, CSV, JSON</td></tr>
<tr><td>Alur</td><td>ekspresi, if-elif-else, for, while, break, continue</td></tr>
<tr><td>Struktur</td><td>array, pencarian, pengurutan, matriks, NumPy</td></tr>
<tr><td>Abstraksi</td><td>fungsi, argumen, scope, lambda, rekursi, OOP</td></tr>
<tr><td>Kualitas</td><td>PEP 8, docstring, type hint, unittest, pytest</td></tr>
<tr><td>Library</td><td>math, statistics, datetime, collections, re, json, NumPy, pandas, matplotlib, requests</td></tr></tbody></table>
<h3>Ide proyek</h3>
<ul><li>Pencatat pengeluaran: simpan ke CSV, ringkas per kategori dengan pandas, buat grafik.</li>
<li>Pembersih data kontak: validasi email dan nomor HP dengan regex, buang duplikat.</li>
<li>Kelas <code>Inventaris</code> lengkap dengan tes pytest.</li></ul>
<pre class="run"><code>from collections import defaultdict
pengeluaran = [("makan", 25000), ("transport", 15000), ("makan", 30000), ("hiburan", 50000)]
per_kategori = defaultdict(int)
for kat, nominal in pengeluaran:
    per_kategori[kat] += nominal
for kat, total in sorted(per_kategori.items(), key=lambda kv: -kv[1]):
    print(f"{kat:10} Rp{total:,}".replace(",", "."))</code></pre>`,
    ringkasan: ['Kelas ini mencakup dasar, struktur data, alur, fungsi, OOP, kualitas kode, dan library.', 'Proyek kecil memperkuat pemahaman lebih dari membaca ulang.', 'Langkah berikutnya: machine learning dengan scikit-learn di Kelas 4.'],
    tugas: '<p>Tulis fungsi <code>kategori_terbesar(pengeluaran)</code> yang menerima list tuple <code>(kategori, nominal)</code> dan mengembalikan tuple <code>(kategori, total)</code> dengan total terbesar, atau <code>None</code> bila list kosong.</p>',
    starter: 'def kategori_terbesar(pengeluaran):\n    return None\n\nprint(kategori_terbesar([("makan", 25000), ("hiburan", 50000), ("makan", 30000)]))\n',
    solution: 'from collections import defaultdict\n\ndef kategori_terbesar(pengeluaran):\n    if not pengeluaran:\n        return None\n    total = defaultdict(int)\n    for kat, n in pengeluaran:\n        total[kat] += n\n    return max(total.items(), key=lambda kv: kv[1])\n\nprint(kategori_terbesar([("makan", 25000), ("hiburan", 50000), ("makan", 30000)]))\n',
    test: 'assert kategori_terbesar([("makan", 25000), ("hiburan", 50000), ("makan", 30000)]) == ("makan", 55000)\nassert kategori_terbesar([]) is None',
  }),

  'k3-m13-b2': UJI('Penutup Kelas Memulai Pemrograman dengan Python', [
    ['Struktur data yang cocok untuk menyimpan harga per nama produk adalah...', ['list', 'tuple', 'dictionary', 'set'], 2, 'Dictionary memetakan kunci (nama) ke nilai (harga).'],
    ['Hasil [x for x in range(10) if x % 3 == 0] adalah...', ['[3, 6, 9]', '[0, 3, 6, 9]', '[0, 3, 6]', '[1, 4, 7]'], 1, 'range dimulai dari 0 dan 0 habis dibagi 3.'],
    ['Cara aman membaca berkas agar otomatis tertutup adalah...', ['f = open(...)', 'with open(...) as f', 'read(...)', 'open().close()'], 1, 'with menjamin berkas ditutup.'],
    ['Pada OOP, method yang dipanggil saat objek dibuat adalah...', ['__str__', '__init__', '__call__', '__len__'], 1, '__init__ adalah konstruktor.'],
    ['Tes otomatis yang memeriksa satu fungsi disebut...', ['Integration test', 'Unit test', 'Load test', 'Manual test'], 1, 'Unit test berfokus pada satu unit kode.'],
    ['Library untuk mengolah data tabel adalah...', ['matplotlib', 'pandas', 're', 'math'], 1, 'pandas menyediakan DataFrame.'],
  ]),
});
