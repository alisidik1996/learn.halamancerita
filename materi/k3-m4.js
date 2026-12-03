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
    tugas: '<p>Telusuri nilai <code>saldo</code> baris demi baris tanpa menjalankan kode dulu. Tulis tebakanmu di <code>jawaban</code>, lalu jalankan untuk mencocokkan.</p>',
    ...JAWAB({ kode: `saldo = 100000
saldo = saldo - 30000      # belanja
saldo = saldo * 2          # hadiah: saldo dilipatgandakan
saldo = saldo + 5000       # cashback
print("Saldo akhir:", saldo)`, isian: '145000', cek: 'assert jawaban == saldo, "telusuri lagi: kurangi, kalikan dua, lalu tambah"' }),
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
    tugas: '<p>Pecah teks tanggal menjadi tiga variabel sekaligus. Ganti baris yang diberi komentar dengan <code>tahun, bulan, hari = tanggal.split("-")</code>.</p>',
    ...EDIT({ awal: `tanggal = "2024-05-17"
tahun = bulan = hari = None     # ganti baris ini dengan penugasan berganda
print("Hari", hari, "| Bulan", bulan, "| Tahun", tahun)`, akhir: `tanggal = "2024-05-17"
tahun, bulan, hari = tanggal.split("-")
print("Hari", hari, "| Bulan", bulan, "| Tahun", tahun)`, cek: 'assert (tahun, bulan, hari) == ("2024", "05", "17"), "split menghasilkan tiga teks: 2024, 05, 17"' }),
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
    tugas: '<p><code>zip</code> memasangkan harga dengan nama, dan <code>max</code> mencari pasangan dengan harga terbesar. Ganti <code>None</code> dengan <code>max(zip(harga, nama))[1]</code> untuk mengambil nama produknya.</p>',
    ...EDIT({ awal: `nama = ["Kopi", "Teh", "Roti", "Es Jeruk"]
harga = [18000, 15000, 20000, 12000]
print(list(zip(harga, nama)))
termahal = None          # nama produk dengan harga tertinggi
print("Termahal:", termahal)`, akhir: `nama = ["Kopi", "Teh", "Roti", "Es Jeruk"]
harga = [18000, 15000, 20000, 12000]
print(list(zip(harga, nama)))
termahal = max(zip(harga, nama))[1]
print("Termahal:", termahal)`, cek: 'assert termahal == "Roti", "produk termahal adalah Roti"' }),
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
    tugas: '<p>Satu kardus muat 12 barang. Berapa kardus untuk 53 barang? Sisa barang tetap butuh kardus, jadi bulatkan ke atas. Ganti <code>0</code> dengan <code>math.ceil(barang / isi_per_kardus)</code>.</p>',
    ...EDIT({ awal: `import math
barang = 53
isi_per_kardus = 12
print("Pembagian biasa:", barang / isi_per_kardus)
kardus = 0             # bulatkan ke atas dengan math.ceil
print("Kardus:", kardus)`, akhir: `import math
barang = 53
isi_per_kardus = 12
print("Pembagian biasa:", barang / isi_per_kardus)
kardus = math.ceil(barang / isi_per_kardus)
print("Kardus:", kardus)`, cek: 'assert kardus == 5, "53 barang butuh 5 kardus"' }),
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
