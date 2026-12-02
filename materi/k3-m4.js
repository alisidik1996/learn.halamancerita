// Kelas 3 Python, Modul 4: Aksi Sekuensial.
// Urutan: urutan eksekusi & penelusuran -> penugasan & pertukaran -> fungsi bawaan -> modul & import -> ujian.
Object.assign(window.MATERI, {
  'k3-m4-b1': A({
    judul: 'Urutan Eksekusi dan Menelusuri Nilai Variabel',
    tujuan: 'Kamu bisa menelusuri (trace) program sekuensial baris demi baris dan memperkirakan hasilnya.',
    isi: `<h3>Aksi sekuensial</h3>
<p>Program sekuensial dijalankan berurutan dari atas ke bawah; setiap baris memakai nilai hasil baris sebelumnya. Mengubah urutan baris bisa mengubah hasil, bahkan membuat error bila variabel dipakai sebelum dibuat.</p>
<h3>Tabel penelusuran</h3>
<p>Cara memahami program: catat nilai tiap variabel setelah setiap baris.</p>
<table><thead><tr><th>Baris</th><th>Kode</th><th>harga</th><th>jumlah</th><th>total</th></tr></thead><tbody>
<tr><td>1</td><td>harga = 18000</td><td>18000</td><td>-</td><td>-</td></tr>
<tr><td>2</td><td>jumlah = 3</td><td>18000</td><td>3</td><td>-</td></tr>
<tr><td>3</td><td>total = harga * jumlah</td><td>18000</td><td>3</td><td>54000</td></tr>
<tr><td>4</td><td>harga = 20000</td><td>20000</td><td>3</td><td>54000</td></tr></tbody></table>
<p>Perhatikan baris 4: mengubah harga <b>tidak</b> mengubah total yang sudah dihitung. Variabel menyimpan nilai, bukan rumus.</p>
<pre class="run"><code>harga = 18000
jumlah = 3
total = harga * jumlah
harga = 20000
print(harga, jumlah, total)
saldo = 100
saldo = saldo - 30
saldo = saldo * 2
print(saldo)</code></pre>`,
    ringkasan: ['Program sekuensial berjalan dari atas ke bawah.', 'Tabel penelusuran mencatat nilai variabel setelah tiap baris.', 'Variabel menyimpan nilai saat dihitung, bukan rumus.'],
    tugas: '<p>Tulis fungsi <code>saldo_akhir(awal)</code> yang menjalankan langkah berurutan: kurangi 30000 untuk belanja, tambah bunga 1% dari saldo saat itu, lalu kurangi biaya admin 2500. Kembalikan hasilnya dibulatkan ke bilangan bulat.</p>',
    starter: 'def saldo_akhir(awal):\n    saldo = awal\n    return saldo\n\nprint(saldo_akhir(100000))\n',
    solution: 'def saldo_akhir(awal):\n    saldo = awal\n    saldo = saldo - 30000\n    saldo = saldo + saldo * 0.01\n    saldo = saldo - 2500\n    return round(saldo)\n\nprint(saldo_akhir(100000))\n',
    test: 'assert saldo_akhir(100000) == 68200\nassert saldo_akhir(30000) == -2500',
  }),

  'k3-m4-b2': A({
    judul: 'Penugasan Berganda, Pertukaran, dan Unpacking',
    tujuan: 'Kamu bisa menugaskan beberapa variabel sekaligus, menukar nilai, dan membongkar urutan.',
    isi: `<h3>Penugasan berganda</h3>
<ul><li><code>a, b, c = 1, 2, 3</code> menugaskan tiga variabel sekaligus.</li>
<li><code>x = y = 0</code> memberi nilai sama ke dua nama.</li>
<li><code>a, b = b, a</code> menukar nilai tanpa variabel sementara. Ruas kanan dihitung lebih dulu, baru ditugaskan.</li></ul>
<h3>Unpacking dari data</h3>
<p>Baris data sering datang berupa tuple atau list: <code>nama, kota, umur = ("Ani", "Bandung", 25)</code>. Jumlah variabel harus sama dengan jumlah elemen, atau gunakan <code>*</code> untuk menampung sisa.</p>
<pre class="run"><code>a, b = 5, 9
a, b = b, a
print(a, b)
# deret Fibonacci memakai pertukaran berurutan
x, y = 0, 1
for _ in range(8):
    x, y = y, x + y
print(x)
tanggal = "2024-05-17"
tahun, bulan, hari = tanggal.split("-")
print(tahun, bulan, hari)
kepala, *ekor = ["id", "nama", "kota"]
print(kepala, ekor)</code></pre>`,
    ringkasan: ['Beberapa variabel bisa ditugaskan sekaligus.', 'a, b = b, a menukar nilai karena ruas kanan dihitung dulu.', 'Unpacking membongkar tuple, list, atau hasil split; * menampung sisa.'],
    tugas: '<p>Tulis fungsi <code>pecah_tanggal(teks)</code> yang menerima <code>"YYYY-MM-DD"</code> dan mengembalikan tuple <code>(hari, bulan, tahun)</code> bertipe int.</p>',
    starter: 'def pecah_tanggal(teks):\n    return (0, 0, 0)\n\nprint(pecah_tanggal("2024-05-17"))\n',
    solution: 'def pecah_tanggal(teks):\n    tahun, bulan, hari = teks.split("-")\n    return (int(hari), int(bulan), int(tahun))\n\nprint(pecah_tanggal("2024-05-17"))\n',
    test: 'assert pecah_tanggal("2024-05-17") == (17, 5, 2024)\nassert pecah_tanggal("1999-12-01") == (1, 12, 1999)',
  }),

  'k3-m4-b3': A({
    judul: 'Fungsi Bawaan: len, sum, min, max, round, range, enumerate, dan zip',
    tujuan: 'Kamu bisa memakai fungsi bawaan Python yang paling sering dipakai dalam pengolahan data.',
    isi: `<h3>Fungsi bawaan penting</h3>
<table><thead><tr><th>Fungsi</th><th>Contoh</th><th>Hasil</th></tr></thead><tbody>
<tr><td><code>len</code></td><td>len([3, 1, 2])</td><td>3</td></tr>
<tr><td><code>sum, min, max</code></td><td>sum([3, 1, 2])</td><td>6</td></tr>
<tr><td><code>abs, round</code></td><td>round(3.14159, 2)</td><td>3.14</td></tr>
<tr><td><code>sorted</code></td><td>sorted([3, 1, 2])</td><td>[1, 2, 3]</td></tr>
<tr><td><code>range</code></td><td>list(range(1, 6, 2))</td><td>[1, 3, 5]</td></tr>
<tr><td><code>enumerate</code></td><td>list(enumerate(["a", "b"], 1))</td><td>[(1, "a"), (2, "b")]</td></tr>
<tr><td><code>zip</code></td><td>list(zip([1, 2], ["a", "b"]))</td><td>[(1, "a"), (2, "b")]</td></tr>
<tr><td><code>any, all</code></td><td>all([True, False])</td><td>False</td></tr></tbody></table>
<p><code>min</code>, <code>max</code>, dan <code>sorted</code> menerima <code>key</code>: <code>max(produk, key=lambda p: p[1])</code>. <code>round</code> memakai pembulatan bankir: <code>round(2.5)</code> menghasilkan 2.</p>
<pre class="run"><code>nama = ["Kopi", "Teh", "Roti"]
harga = [18000, 15000, 20000]
for i, (n, h) in enumerate(zip(nama, harga), start=1):
    print(i, n, h)
print("termahal:", max(zip(nama, harga), key=lambda p: p[1]))
print(all(h > 10000 for h in harga), any(h > 19000 for h in harga))</code></pre>`,
    ringkasan: ['len, sum, min, max, sorted, round adalah fungsi ringkasan dasar.', 'range membuat deret angka, enumerate memberi nomor, zip memasangkan list.', 'Parameter key mengatur dasar perbandingan pada min, max, sorted.'],
    tugas: '<p>Tulis fungsi <code>produk_termahal(nama, harga)</code> yang memakai <code>zip</code> dan <code>max</code> untuk mengembalikan nama produk dengan harga tertinggi.</p>',
    starter: 'def produk_termahal(nama, harga):\n    return nama[0]\n\nprint(produk_termahal(["Kopi", "Teh", "Roti"], [18000, 15000, 20000]))\n',
    solution: 'def produk_termahal(nama, harga):\n    return max(zip(nama, harga), key=lambda p: p[1])[0]\n\nprint(produk_termahal(["Kopi", "Teh", "Roti"], [18000, 15000, 20000]))\n',
    test: 'assert produk_termahal(["Kopi", "Teh", "Roti"], [18000, 15000, 20000]) == "Roti"\nassert produk_termahal(["A", "B"], [5, 3]) == "A"',
  }),

  'k3-m4-b4': A({
    judul: 'Modul dan import: Memakai Kode Siap Pakai',
    tujuan: 'Kamu bisa mengimpor modul bawaan dengan beberapa bentuk import dan memakai math serta random.',
    isi: `<h3>Bentuk import</h3>
<ul><li><code>import math</code> lalu <code>math.sqrt(16)</code>.</li>
<li><code>from math import sqrt, pi</code> lalu <code>sqrt(16)</code>.</li>
<li><code>import numpy as np</code>: nama alias yang disepakati komunitas.</li>
<li>Hindari <code>from modul import *</code> karena nama bisa bertabrakan.</li></ul>
<h3>Dua modul yang sering dipakai</h3>
<ul><li><b>math</b>: <code>sqrt, ceil, floor, pi, log, isclose</code>.</li>
<li><b>random</b>: <code>random(), randint(a, b), choice(list), shuffle(list), sample(list, k)</code>. Tetapkan <code>random.seed(42)</code> atau pakai <code>random.Random(42)</code> agar hasil acak bisa diulang, penting untuk eksperimen data.</li></ul>
<p>Berkas <code>.py</code> buatanmu sendiri juga modul: <code>import utilitas</code> memakai fungsi di <code>utilitas.py</code> pada folder yang sama.</p>
<pre class="run"><code>import math
from random import Random
print(math.sqrt(16), math.ceil(2.1), math.floor(2.9), round(math.pi, 3))
rng = Random(42)
print(rng.randint(1, 6), rng.choice(["Kopi", "Teh", "Roti"]))
rng2 = Random(42)
print(rng2.randint(1, 6))    # sama dengan hasil pertama karena seed sama</code></pre>`,
    ringkasan: ['import modul, from modul import nama, dan import modul as alias.', 'math untuk fungsi matematika, random untuk bilangan acak.', 'Seed membuat hasil acak bisa diulang.'],
    tugas: '<p>Tulis fungsi <code>jumlah_kardus(barang, isi_per_kardus)</code> yang memakai <code>math.ceil</code> untuk mengembalikan jumlah kardus yang dibutuhkan.</p>',
    starter: 'import math\n\ndef jumlah_kardus(barang, isi_per_kardus):\n    return barang // isi_per_kardus\n\nprint(jumlah_kardus(25, 12))\n',
    solution: 'import math\n\ndef jumlah_kardus(barang, isi_per_kardus):\n    return math.ceil(barang / isi_per_kardus)\n\nprint(jumlah_kardus(25, 12))\n',
    test: 'assert jumlah_kardus(25, 12) == 3 and jumlah_kardus(24, 12) == 2 and jumlah_kardus(0, 12) == 0',
  }),

  'k3-m4-b5': UJI('Aksi Sekuensial', [
    ['Setelah a = 2; b = a * 3; a = 10, nilai b adalah...', ['30', '6', '10', '2'], 1, 'b dihitung saat a masih 2; mengubah a kemudian tidak mengubah b.'],
    ['Cara menukar nilai a dan b di Python adalah...', ['a = b; b = a', 'a, b = b, a', 'swap(a, b)', 'a == b'], 1, 'Ruas kanan dihitung dulu lalu ditugaskan sekaligus.'],
    ['Hasil list(range(2, 10, 3)) adalah...', ['[2, 5, 8]', '[2, 5, 8, 11]', '[3, 6, 9]', '[2, 3, 4]'], 0, 'Mulai 2, langkah 3, berhenti sebelum 10.'],
    ['Fungsi yang memasangkan elemen dua list adalah...', ['enumerate', 'zip', 'map', 'sorted'], 1, 'zip menghasilkan pasangan elemen dengan indeks sama.'],
    ['Hasil round(2.5) di Python adalah...', ['3', '2', '2.5', 'Error'], 1, 'Python memakai pembulatan ke genap terdekat (bankir).'],
    ['Bentuk import yang memberi alias adalah...', ['import numpy', 'from numpy import *', 'import numpy as np', 'include numpy'], 2, 'as memberi nama alias.'],
    ['Agar hasil random bisa diulang, kita...', ['Memakai seed yang sama', 'Memanggil random dua kali', 'Memakai math', 'Menghapus random'], 0, 'Seed yang sama menghasilkan urutan acak yang sama.'],
  ]),
});
