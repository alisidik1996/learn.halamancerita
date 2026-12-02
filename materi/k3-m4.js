// Kelas 3 (Python), Modul 4: Aksi Sekuensial (4 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m4-b1': MATERI_ART({
    tujuan: 'Kamu memahami bahwa program dijalankan berurutan, bisa menelusuri perubahan nilai variabel langkah demi langkah, dan memakai print untuk menemukan kesalahan.',
    isi: `
<h3>Urutan adalah segalanya</h3>
<p>Aksi sekuensial berarti pernyataan dijalankan <b>satu per satu dari atas ke bawah</b>. Nilai sebuah variabel pada suatu baris ditentukan oleh semua baris sebelumnya. Memahami hal ini adalah kunci untuk membaca dan memperbaiki kode.</p>
<pre class="run"><code>saldo = 500000
print("Awal:", saldo)

saldo = saldo + 200000      # setoran
print("Setelah setor:", saldo)

saldo = saldo - 150000      # penarikan
print("Setelah tarik:", saldo)

saldo = saldo * 1.01        # bunga 1 persen
print("Setelah bunga:", saldo)</code></pre>
<p>Jika urutan baris dibalik, hasil akhirnya berbeda (bunga dihitung dari saldo yang lain). Urutan bukan sekadar gaya penulisan, ia adalah logika program.</p>
<h3>Tabel penelusuran (trace table)</h3>
<p>Untuk memastikan kode berjalan sesuai dugaan, tulis tabel yang mencatat nilai tiap variabel setelah setiap baris. Teknik ini sangat membantu saat kode terasa membingungkan.</p>
<table>
<tr><th>Baris</th><th>a</th><th>b</th><th>c</th></tr>
<tr><td>a = 4</td><td>4</td><td>-</td><td>-</td></tr>
<tr><td>b = a * 2</td><td>4</td><td>8</td><td>-</td></tr>
<tr><td>a = a + b</td><td>12</td><td>8</td><td>-</td></tr>
<tr><td>c = a - b</td><td>12</td><td>8</td><td>4</td></tr>
</table>
<pre class="run"><code>a = 4
b = a * 2
a = a + b
c = a - b
print(a, b, c)     # cocokkan dengan tabel: 12 8 4</code></pre>
<p>Perhatikan bahwa <code>b</code> tidak ikut berubah ketika <code>a</code> berubah. <code>b = a * 2</code> menghitung nilai saat itu, bukan membuat rumus yang selalu terhubung.</p>
<h3>Debugging dengan print</h3>
<p>Teknik paling sederhana untuk melacak kesalahan adalah mencetak nilai variabel di titik-titik tertentu.</p>
<pre class="run"><code>harga = 25000
jumlah = 4
diskon = 0.1
print("DEBUG harga, jumlah, diskon =", harga, jumlah, diskon)

subtotal = harga * jumlah
print("DEBUG subtotal =", subtotal)
total = subtotal * (1 - diskon)
print("Total:", total)</code></pre>
<p>Setelah masalah ketemu, hapus baris debug. Di kemudian hari kamu akan mengenal alat yang lebih canggih (debugger dan logging), tetapi <code>print</code> tetap andalan sehari-hari.</p>
<h3>Pola sekuensial yang umum: masukan, proses, keluaran</h3>
<p>Banyak program sederhana terdiri dari tiga tahap: <b>ambil data (masukan)</b>, <b>hitung (proses)</b>, <b>tampilkan hasil (keluaran)</b>. Memisahkan tiga tahap itu membuat kode rapi.</p>
<pre class="run"><code># masukan
panjang = 12
lebar = 7

# proses
luas = panjang * lebar
keliling = 2 * (panjang + lebar)

# keluaran
print(f"Luas = {luas}, keliling = {keliling}")</code></pre>
<h3>Studi kasus kecil: transaksi rekening</h3>
<p>Sebuah rekening menerima setoran, lalu ditarik, lalu dikenai biaya admin. Karena urutan menentukan hasil, kita tulis langkahnya berurutan dan memeriksa setiap tahap.</p>`,
    ringkasan: [
      'Pernyataan dijalankan berurutan dari atas ke bawah, dan urutan menentukan hasil.',
      'Tabel penelusuran mencatat nilai variabel setelah tiap baris untuk memahami kode.',
      'print di titik-titik tertentu membantu menemukan kesalahan, dan program sederhana sering berpola masukan, proses, keluaran.',
    ],
    tugas: `<p>Tulis fungsi <code>proses_transaksi(saldo, setoran, tarik, biaya_admin)</code> yang menerapkan secara berurutan: tambah setoran, kurangi penarikan, kurangi biaya admin. Kembalikan saldo akhir.</p>`,
    starter: `def proses_transaksi(saldo, setoran, tarik, biaya_admin):
    return None

print(proses_transaksi(500000, 200000, 150000, 6500))
`,
    solution: `def proses_transaksi(saldo, setoran, tarik, biaya_admin):
    saldo = saldo + setoran
    saldo = saldo - tarik
    saldo = saldo - biaya_admin
    return saldo

print(proses_transaksi(500000, 200000, 150000, 6500))
`,
    test: `assert proses_transaksi(500000, 200000, 150000, 6500) == 543500
assert proses_transaksi(0, 0, 0, 0) == 0
assert proses_transaksi(100, 50, 20, 5) == 125`,
  }),

  'k3-m4-b2': MATERI_ART({
    tujuan: 'Kamu bisa memakai unpacking, penugasan berganda, dan fungsi yang mengembalikan banyak nilai untuk menulis kode sekuensial yang ringkas.',
    isi: `
<h3>Unpacking: membongkar urutan</h3>
<p>Nilai dari tuple atau list dapat dibongkar langsung ke beberapa variabel. Jumlah variabel harus sama dengan jumlah elemen.</p>
<pre class="run"><code>titik = (3, 7)
x, y = titik
print(x, y)

nama, kota, umur = ["Ani", "Bandung", 25]
print(f"{nama} dari {kota}, {umur} tahun")

for kunci, nilai in {"a": 1, "b": 2}.items():     # unpacking di perulangan
    print(kunci, nilai)</code></pre>
<h3>Unpacking dengan tanda bintang</h3>
<p>Tanda <code>*</code> menangkap "sisanya" menjadi list.</p>
<pre class="run"><code>antrean = ["Ani", "Budi", "Citra", "Dodi"]
pertama, *tengah, terakhir = antrean
print(pertama, tengah, terakhir)

kepala, *ekor = [10, 20, 30, 40]
print(kepala, ekor)</code></pre>
<h3>Fungsi yang mengembalikan banyak nilai</h3>
<p>Fungsi bisa mengembalikan beberapa nilai sekaligus sebagai tuple, lalu dibongkar oleh pemanggil. Ini cara Python tanpa perlu membungkus hasil dalam objek khusus.</p>
<pre class="run"><code>def ringkas(angka):
    return min(angka), max(angka), sum(angka) / len(angka)

terkecil, terbesar, rata = ringkas([4, 8, 15, 16, 23, 42])
print(terkecil, terbesar, round(rata, 2))</code></pre>
<h3>Penugasan gabungan dan berantai</h3>
<pre class="run"><code>skor = 10
skor += 5       # skor = skor + 5
skor *= 2       # skor = skor * 2
skor -= 3
print(skor)

a = b = c = 0   # tiga nama untuk nilai yang sama
x, y = 1, 2
x, y = y, x + y     # sisi kanan dihitung dulu, baru ditugaskan
print(x, y)</code></pre>
<p>Pada <code>x, y = y, x + y</code>, seluruh sisi kanan dihitung lebih dulu memakai nilai lama (2 dan 3), baru ditugaskan. Teknik ini dipakai di barisan Fibonacci.</p>
<h3>Variabel sementara yang diabaikan</h3>
<p>Bila ada nilai yang tidak dibutuhkan, lazim memakai garis bawah <code>_</code> sebagai nama.</p>
<pre class="run"><code>_, bulan, _ = "2024-05-17".split("-")
print(bulan)</code></pre>
<h3>Studi kasus kecil: memisahkan ketua dan anggota</h3>
<p>Daftar nama tim disusun dengan ketua di urutan pertama. Dengan unpacking bintang, ketua dan anggota langsung terpisah tanpa indeks manual.</p>
<pre class="run"><code>tim = ["Rina", "Agus", "Wati", "Joko"]
ketua, *anggota = tim
print("Ketua:", ketua)
print("Anggota:", anggota, "(", len(anggota), "orang )")</code></pre>`,
    ringkasan: [
      'Unpacking membongkar tuple atau list ke beberapa variabel, dan *sisa menangkap elemen yang tersisa.',
      'Fungsi dapat mengembalikan banyak nilai sebagai tuple yang langsung dibongkar oleh pemanggil.',
      'Sisi kanan penugasan dihitung penuh lebih dulu, dan _ dipakai untuk nilai yang diabaikan.',
    ],
    tugas: `<p>Tulis fungsi <code>pisah_tim(daftar)</code> yang mengembalikan tuple <code>(ketua, anggota, jumlah_anggota)</code> memakai unpacking: elemen pertama adalah ketua, sisanya list anggota.</p>`,
    starter: `def pisah_tim(daftar):
    return None

print(pisah_tim(["Rina", "Agus", "Wati"]))
`,
    solution: `def pisah_tim(daftar):
    ketua, *anggota = daftar
    return ketua, anggota, len(anggota)

print(pisah_tim(["Rina", "Agus", "Wati"]))
`,
    test: `assert pisah_tim(["Rina", "Agus", "Wati"]) == ("Rina", ["Agus", "Wati"], 2)
assert pisah_tim(["Sendiri"]) == ("Sendiri", [], 0)`,
  }),

  'k3-m4-b3': MATERI_ART({
    tujuan: 'Kamu mengenal fungsi bawaan Python yang paling sering dipakai dan bisa menggabungkannya untuk menyelesaikan pekerjaan sehari-hari tanpa menulis perulangan.',
    isi: `
<h3>Fungsi bawaan: alat yang selalu tersedia</h3>
<p>Python menyertakan puluhan fungsi bawaan yang bisa dipakai kapan saja tanpa <code>import</code>. Mengenalnya menghemat banyak kode. Berikut kelompok yang paling sering dipakai.</p>
<h3>Ringkasan angka dan koleksi</h3>
<pre class="run"><code>nilai = [78, 92, 65, 88, 71]
print(len(nilai))
print(sum(nilai), min(nilai), max(nilai))
print(sum(nilai) / len(nilai))
print(sorted(nilai), sorted(nilai, reverse=True))
print(list(reversed(nilai)))</code></pre>
<h3>range: deret bilangan</h3>
<p><code>range(awal, akhir, langkah)</code> menghasilkan deretan bilangan. Batas <code>akhir</code> tidak ikut.</p>
<pre class="run"><code>print(list(range(5)))              # 0 sampai 4
print(list(range(1, 6)))           # 1 sampai 5
print(list(range(0, 20, 5)))       # 0, 5, 10, 15
print(list(range(5, 0, -1)))       # hitung mundur
print(sum(range(1, 101)))          # jumlah 1 sampai 100</code></pre>
<h3>any dan all: memeriksa seluruh koleksi</h3>
<p><code>any(...)</code> benar bila <b>ada satu</b> elemen yang benar. <code>all(...)</code> benar bila <b>semua</b> elemen benar. Keduanya sangat berguna bersama ekspresi generator.</p>
<pre class="run"><code>nilai = [78, 92, 65, 88, 71]
print(all(n &gt;= 60 for n in nilai))      # semua lulus?
print(any(n &gt;= 90 for n in nilai))      # ada yang istimewa?
print(any([]), all([]))                  # koleksi kosong</code></pre>
<h3>enumerate, zip, dan map</h3>
<pre class="run"><code>nama = ["Ani", "Budi", "Citra"]
skor = [80, 90, 70]

for no, n in enumerate(nama, start=1):
    print(no, n)
for n, s in zip(nama, skor):
    print(n, s)

print(list(map(lambda s: s + 5, skor)))           # tambah 5 ke semua
print(list(filter(lambda s: s &gt;= 80, skor)))      # yang 80 ke atas</code></pre>
<h3>Fungsi untuk memeriksa dan mengubah tipe</h3>
<pre class="run"><code>print(isinstance(5, int), isinstance("a", (int, float)))
print(int("42"), float("3.5"), str(99), list("abc"), set([1, 1, 2]))
print(bool(0), bool("x"))
print(abs(-5), round(7.456, 1), chr(65), ord("A"))</code></pre>
<h3>Melihat bantuan</h3>
<p>Kamu tidak perlu menghafal semuanya. <code>help(sorted)</code> dan <code>dir(str)</code> menampilkan dokumentasi dan daftar metode langsung dari Python.</p>
<h3>Studi kasus kecil: memeriksa kelulusan kelas</h3>
<p>Sebuah kelas dinyatakan lulus bila semua nilai minimal 60 dan rata-ratanya minimal 70. Tanpa satu pun perulangan <code>for</code>, fungsi bawaan menyelesaikannya.</p>
<pre class="run"><code>def kelas_lulus(nilai):
    return all(n &gt;= 60 for n in nilai) and sum(nilai) / len(nilai) &gt;= 70

print(kelas_lulus([78, 92, 65, 88, 71]), kelas_lulus([90, 95, 55]))</code></pre>`,
    ringkasan: [
      'len, sum, min, max, sorted, reversed, dan range menyelesaikan banyak pekerjaan dasar tanpa perulangan manual.',
      'any dan all memeriksa seluruh koleksi, dan enumerate, zip, map, serta filter memudahkan penelusuran.',
      'help() dan dir() membantu mempelajari fungsi dan metode langsung dari Python.',
    ],
    tugas: `<p>Tulis fungsi <code>lulus_semua(nilai, batas)</code> yang bernilai <code>True</code> bila <b>semua</b> nilai minimal <code>batas</code> dan list tidak kosong. Gunakan <code>all</code>.</p>`,
    starter: `def lulus_semua(nilai, batas):
    return False

print(lulus_semua([70, 80, 90], 60))
`,
    solution: `def lulus_semua(nilai, batas):
    return len(nilai) > 0 and all(n >= batas for n in nilai)

print(lulus_semua([70, 80, 90], 60))
`,
    test: `assert lulus_semua([70, 80, 90], 60) is True
assert lulus_semua([70, 50, 90], 60) is False
assert lulus_semua([60, 60], 60) is True, "tepat batas lulus"
assert lulus_semua([], 60) is False, "list kosong dianggap tidak lulus"`,
  }),

  'k3-m4-b4': MATERI_ART({
    tujuan: 'Kamu bisa mengimpor modul dengan beberapa cara, memakai modul bawaan seperti math, random, dan datetime, dan memahami cara kerja modul buatan sendiri.',
    isi: `
<h3>Modul: kode siap pakai</h3>
<p><b>Modul</b> adalah berkas Python berisi fungsi dan data yang bisa dipakai ulang. Pustaka standar Python memuat ratusan modul. Untuk memakainya, kamu <b>mengimpor</b> modul itu.</p>
<h3>Cara-cara mengimpor</h3>
<pre class="run"><code>import math                          # semua isi modul, diakses lewat awalan math.
print(math.sqrt(81), math.pi)

from math import ceil, floor         # hanya fungsi tertentu, dipakai tanpa awalan
print(ceil(4.1), floor(4.9))

import statistics as st              # nama pendek
print(st.mean([2, 4, 6]))</code></pre>
<p>Hindari <code>from modul import *</code> karena memasukkan semua nama dan bisa bentrok dengan nama lain.</p>
<h3>random: bilangan acak</h3>
<p>Modul <code>random</code> menghasilkan angka acak. Dengan <code>seed</code>, urutan acaknya bisa diulang, penting agar hasil analisis dapat direproduksi.</p>
<pre class="run"><code>import random

random.seed(42)
print(random.randint(1, 6))               # dadu
print(random.choice(["merah", "biru", "hijau"]))
print(random.sample(range(1, 50), 3))     # tiga angka berbeda
daftar = [1, 2, 3, 4, 5]
random.shuffle(daftar)
print(daftar)</code></pre>
<h3>datetime: tanggal dan waktu</h3>
<pre class="run"><code>from datetime import date, datetime, timedelta

hari_ini = date(2024, 5, 17)
print(hari_ini, hari_ini.year, hari_ini.month, hari_ini.weekday())   # 0 = Senin
besok = hari_ini + timedelta(days=1)
print(besok)

selisih = date(2024, 12, 25) - hari_ini
print(selisih.days, "hari lagi")

print(hari_ini.strftime("%d/%m/%Y"))
print(datetime.strptime("17-05-2024", "%d-%m-%Y").date())</code></pre>
<p><code>strftime</code> mengubah tanggal menjadi teks dengan format tertentu, dan <code>strptime</code> kebalikannya. Kode format yang umum: <code>%d</code> hari, <code>%m</code> bulan, <code>%Y</code> tahun empat digit, <code>%H:%M</code> jam dan menit.</p>
<h3>Modul buatan sendiri</h3>
<p>Setiap berkas <code>.py</code> otomatis menjadi modul. Bila kamu menyimpan fungsi di <code>alat.py</code>, berkas lain bisa menulis <code>from alat import fungsi_ku</code>. Karena itu program besar dipecah ke beberapa berkas yang masing-masing punya satu tujuan.</p>
<h3>Mencari modul yang tersedia</h3>
<p>Dokumentasi pustaka standar ada di docs.python.org. Pustaka pihak ketiga dipasang dengan <code>pip</code> dan tercantum di PyPI. Sebelum menulis sesuatu dari nol, biasakan mencari dulu apakah modulnya sudah ada.</p>
<h3>Studi kasus kecil: masa berlaku voucher</h3>
<p>Voucher berlaku 30 hari sejak tanggal terbit. Pada tanggal tertentu, berapa hari tersisa?</p>
<pre class="run"><code>from datetime import date, timedelta

terbit = date(2024, 5, 1)
berakhir = terbit + timedelta(days=30)
hari_ini = date(2024, 5, 17)
print("Berakhir:", berakhir, "| sisa:", (berakhir - hari_ini).days, "hari")</code></pre>`,
    ringkasan: [
      'Modul diimpor dengan import, from ... import ..., atau import ... as ..., dan hindari import *.',
      'random (dengan seed) menghasilkan angka acak yang bisa diulang, dan datetime mengolah tanggal.',
      'Setiap berkas .py adalah modul, dan pustaka standar menyediakan banyak hal sebelum perlu menulis sendiri.',
    ],
    tugas: `<p>Tulis fungsi <code>sisa_hari(terbit, hari_ini, masa_berlaku)</code> yang menerima dua objek <code>date</code> dan jumlah hari masa berlaku, lalu mengembalikan sisa hari (bilangan bulat, boleh negatif bila sudah lewat).</p>`,
    starter: `from datetime import date, timedelta

def sisa_hari(terbit, hari_ini, masa_berlaku):
    return None

print(sisa_hari(date(2024, 5, 1), date(2024, 5, 17), 30))
`,
    solution: `from datetime import date, timedelta

def sisa_hari(terbit, hari_ini, masa_berlaku):
    berakhir = terbit + timedelta(days=masa_berlaku)
    return (berakhir - hari_ini).days

print(sisa_hari(date(2024, 5, 1), date(2024, 5, 17), 30))
`,
    test: `from datetime import date
assert sisa_hari(date(2024, 5, 1), date(2024, 5, 17), 30) == 14
assert sisa_hari(date(2024, 5, 1), date(2024, 5, 31), 30) == 0
assert sisa_hari(date(2024, 5, 1), date(2024, 6, 10), 30) == -10`,
  }),

  'k3-m4-b5': MATERI_UJIAN([
    { q: 'Setelah a = 4; b = a * 2; a = a + b, nilai a dan b adalah...',
      options: ['8 dan 8', '12 dan 8', '12 dan 12', '4 dan 8'], answer: 1,
      why: 'b dihitung dari a saat itu (8). Setelah itu a menjadi 4 + 8 = 12, sedangkan b tetap 8.' },
    { q: 'Setelah pertama, *tengah, terakhir = [1, 2, 3, 4, 5], nilai tengah adalah...',
      options: ['[2, 3, 4]', '[1, 5]', '2, 3, 4', '[2, 4]'], answer: 0,
      why: 'Tanda * menangkap semua elemen di antara elemen pertama dan terakhir sebagai list.' },
    { q: 'Hasil dari list(range(1, 10, 3)) adalah...',
      options: ['[1, 4, 7]', '[1, 4, 7, 10]', '[3, 6, 9]', '[1, 2, 3]'], answer: 0,
      why: 'range mulai dari 1, melangkah 3, dan berhenti sebelum 10, sehingga 1, 4, 7.' },
    { q: 'all([]) menghasilkan...',
      options: ['False', 'True', 'None', 'Error'], answer: 1,
      why: 'all pada koleksi kosong bernilai True karena tidak ada elemen yang salah. Sebaliknya any([]) bernilai False.' },
    { q: 'Hasil dari x, y = 1, 2 lalu x, y = y, x + y adalah x = ... dan y = ...',
      options: ['2 dan 3', '2 dan 2', '3 dan 3', '1 dan 3'], answer: 0,
      why: 'Sisi kanan dihitung penuh dengan nilai lama: (y, x + y) = (2, 3), baru ditugaskan ke x dan y.' },
    { q: 'Cara mengimpor hanya fungsi ceil dari modul math adalah...',
      options: ['import ceil from math', 'from math import ceil', 'import math.ceil only', 'using math: ceil'], answer: 1,
      why: 'Bentuk yang benar adalah from modul import nama.' },
    { q: 'Mengapa random.seed(42) penting dalam analisis data?',
      options: ['Agar angka acak semakin acak', 'Agar urutan angka acak bisa diulang dan hasil dapat direproduksi', 'Agar program lebih cepat', 'Agar angka selalu 42'], answer: 1,
      why: 'Seed yang sama menghasilkan urutan acak yang sama, sehingga orang lain dapat mengulang hasil analisismu.' },
    { q: 'Hasil dari (date(2024, 5, 20) - date(2024, 5, 17)).days adalah...',
      options: ['3', '-3', '20', '0'], answer: 0,
      why: 'Selisih dua tanggal adalah timedelta, dan .days menunjukkan 3 hari.' },
    { q: 'Kode berikut menampilkan apa? n = 5; n += 3; n *= 2; print(n)',
      options: ['13', '16', '10', '11'], answer: 1,
      why: 'n menjadi 8 setelah += 3, lalu 16 setelah *= 2.' },
    { q: 'Teknik paling sederhana untuk melacak nilai variabel saat mencari kesalahan adalah...',
      options: ['Menghapus kode yang bermasalah', 'Mencetak nilai variabel dengan print di titik tertentu', 'Mengulang membaca error', 'Menjalankan komputer ulang'], answer: 1,
      why: 'print di titik-titik tertentu menunjukkan nilai sebenarnya, sehingga dugaan bisa dibandingkan dengan kenyataan.' },
  ], 'Aksi Sekuensial'),
});
