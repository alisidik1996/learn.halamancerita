// Kelas 3 Python, Modul 2: Berinteraksi dengan Data.
// Urutan: list -> method list -> tuple -> set -> dictionary -> berkas teks & CSV -> (py-1 lama) -> kuis rekap -> kuis CSV -> ujian.
Object.assign(window.MATERI, {
  'k3-m2-b1': A({
    judul: 'List: Membuat, Mengakses, dan Mengubah Elemen',
    tujuan: 'Kamu bisa membuat list, mengakses elemen dengan indeks dan slicing, serta mengubah isinya.',
    isi: `<h3>List</h3>
<p>List menyimpan banyak nilai berurutan dalam satu variabel: <code>harga = [18000, 15000, 12000]</code>. Isinya boleh campuran tipe, tetapi sebaiknya seragam. List <b>mutable</b>: isinya bisa diubah.</p>
<ul><li>Akses: <code>harga[0]</code> elemen pertama, <code>harga[-1]</code> elemen terakhir.</li>
<li>Slicing: <code>harga[1:3]</code>, <code>harga[:2]</code>, <code>harga[::-1]</code> (dibalik).</li>
<li>Ubah: <code>harga[0] = 20000</code>.</li>
<li>Panjang: <code>len(harga)</code>; cek keberadaan: <code>15000 in harga</code>.</li></ul>
<pre class="run"><code>menu = ["Kopi", "Teh", "Roti", "Donat"]
print(menu[0], menu[-1], menu[1:3])
menu[1] = "Teh Tarik"
print(menu, len(menu), "Roti" in menu)
angka = [5, 3, 8]
gabung = angka + [1, 2]       # menyambung list
print(gabung, angka * 2)</code></pre>
<p>Hati-hati: <code>b = a</code> tidak menyalin list; keduanya menunjuk list yang sama. Gunakan <code>b = a.copy()</code> atau <code>a[:]</code> untuk salinan.</p>`,
    ringkasan: ['List menyimpan banyak nilai berurutan dan bisa diubah.', 'Akses dengan indeks (mulai 0) dan slicing.', 'b = a berbagi list yang sama; pakai copy() untuk salinan.'],
    tugas: '<p>Ambil elemen pertama dan terakhir list. Ganti <code>None</code> pada <code>pertama</code> dengan <code>data[0]</code> dan pada <code>terakhir</code> dengan <code>data[-1]</code>.</p>',
    ...EDIT({ awal: `data = [120, 95, 150, 80, 110]
pertama = None       # ganti dengan data[0]
terakhir = None      # ganti dengan data[-1]
print(pertama, terakhir)`, akhir: `data = [120, 95, 150, 80, 110]
pertama = data[0]
terakhir = data[-1]
print(pertama, terakhir)`, cek: 'assert (pertama, terakhir) == (120, 110), "elemen pertama 120 dan terakhir 110"' }),
  }),

  'k3-m2-b2': A({
    judul: 'Method List: append, insert, remove, pop, sort, dan Lainnya',
    tujuan: 'Kamu bisa menambah, menghapus, mengurutkan, dan mencari elemen list dengan method bawaan.',
    isi: `<h3>Method yang sering dipakai</h3>
<table><thead><tr><th>Method</th><th>Fungsi</th></tr></thead><tbody>
<tr><td><code>append(x)</code></td><td>tambah di akhir</td></tr><tr><td><code>insert(i, x)</code></td><td>sisipkan di posisi i</td></tr>
<tr><td><code>extend(list2)</code></td><td>tambah banyak elemen</td></tr><tr><td><code>remove(x)</code></td><td>hapus kemunculan pertama x</td></tr>
<tr><td><code>pop(i)</code></td><td>ambil dan hapus elemen ke-i (bawaan: terakhir)</td></tr>
<tr><td><code>sort()</code> / <code>sort(reverse=True)</code></td><td>urutkan di tempat</td></tr>
<tr><td><code>index(x)</code>, <code>count(x)</code></td><td>posisi dan jumlah kemunculan</td></tr></tbody></table>
<p><code>list.sort()</code> mengubah list aslinya dan mengembalikan None; <code>sorted(list)</code> menghasilkan list baru. Parameter <code>key</code> mengatur dasar pengurutan, misalnya <code>sorted(nama, key=len)</code>.</p>
<pre class="run"><code>antrian = ["Ani", "Budi"]
antrian.append("Citra")
antrian.insert(0, "Dodi")
dilayani = antrian.pop(0)
print(dilayani, antrian)
nilai = [70, 95, 82, 60]
print(sorted(nilai), nilai)        # sorted tidak mengubah
nilai.sort(reverse=True)
print(nilai, nilai.index(82))</code></pre>`,
    ringkasan: ['append, insert, extend menambah; remove, pop menghapus.', 'sort() mengubah list asli, sorted() membuat list baru.', 'Parameter key mengatur dasar pengurutan.'],
    tugas: '<p>Agar <code>tiga_tertinggi</code> benar, list harus diurutkan dari besar ke kecil dulu. Tulis <code>nilai.sort(reverse=True)</code> di tempat komentar.</p>',
    ...EDIT({ awal: `nilai = [70, 85, 60, 90, 75]
nilai.append(80)
# urutkan nilai dari besar ke kecil di baris ini
tiga_tertinggi = nilai[:3]
print(tiga_tertinggi)`, akhir: `nilai = [70, 85, 60, 90, 75]
nilai.append(80)
nilai.sort(reverse=True)
tiga_tertinggi = nilai[:3]
print(tiga_tertinggi)`, cek: 'assert tiga_tertinggi == [90, 85, 80], "tiga nilai tertinggi adalah 90, 85, 80"' }),
  }),

  'k3-m2-b3': A({
    judul: 'Tuple dan Unpacking',
    tujuan: 'Kamu bisa memakai tuple untuk data yang tidak berubah dan membongkar isinya ke beberapa variabel.',
    isi: `<h3>Tuple</h3>
<p>Tuple mirip list tetapi <b>tidak bisa diubah</b> (immutable): <code>titik = (3, 4)</code>. Cocok untuk data yang satu kesatuan dan tetap, seperti koordinat, tanggal (tahun, bulan, hari), atau satu baris hasil kueri SQL. Tuple juga bisa dipakai sebagai kunci dictionary, list tidak bisa.</p>
<h3>Unpacking</h3>
<p><code>x, y = titik</code> membongkar tuple ke variabel. Tanda <code>*</code> menampung sisa: <code>pertama, *sisa = [1, 2, 3, 4]</code>. Fungsi yang "mengembalikan beberapa nilai" sebenarnya mengembalikan tuple.</p>
<pre class="run"><code>titik = (3, 4)
x, y = titik
print(x, y)
try:
    titik[0] = 10
except TypeError as e:
    print("Tidak bisa diubah:", e)

def min_max(data):
    return min(data), max(data)        # mengembalikan tuple

kecil, besar = min_max([5, 2, 9])
pertama, *tengah, terakhir = [1, 2, 3, 4, 5]
print(kecil, besar, tengah)
jarak = {(0, 0): "asal", (3, 4): "titik A"}   # tuple sebagai kunci
print(jarak[(3, 4)])</code></pre>`,
    ringkasan: ['Tuple seperti list tetapi tidak bisa diubah.', 'Unpacking membongkar tuple atau list ke beberapa variabel; * menampung sisa.', 'Fungsi yang mengembalikan beberapa nilai sebenarnya mengembalikan tuple.'],
    tugas: '<p>Tuple <code>statistik</code> berisi tiga nilai. Ganti baris yang diberi komentar dengan unpacking: <code>terkecil, terbesar, rata = statistik</code>.</p>',
    ...EDIT({ awal: `data = [120, 95, 150, 85]
statistik = (min(data), max(data), round(sum(data) / len(data), 1))
terkecil = terbesar = rata = None     # ganti baris ini dengan unpacking
print(terkecil, terbesar, rata)`, akhir: `data = [120, 95, 150, 85]
statistik = (min(data), max(data), round(sum(data) / len(data), 1))
terkecil, terbesar, rata = statistik
print(terkecil, terbesar, rata)`, cek: 'assert (terkecil, terbesar, rata) == (85, 150, 112.5), "bongkar statistik ke tiga variabel"' }),
  }),

  'k3-m2-b4': A({
    judul: 'Set: Kumpulan Nilai Unik dan Operasi Himpunan',
    tujuan: 'Kamu bisa memakai set untuk menghapus duplikat dan melakukan irisan, gabungan, serta selisih.',
    isi: `<h3>Set</h3>
<p>Set adalah kumpulan nilai <b>unik</b> tanpa urutan: <code>{"Jakarta", "Bandung"}</code>. Set kosong dibuat dengan <code>set()</code>, bukan <code>{}</code> (itu dictionary). Pemeriksaan <code>x in set</code> sangat cepat, bahkan untuk jutaan elemen.</p>
<h3>Operasi himpunan</h3>
<table><thead><tr><th>Operasi</th><th>Simbol</th><th>Arti</th></tr></thead><tbody>
<tr><td>Gabungan</td><td><code>a | b</code></td><td>ada di a atau b</td></tr>
<tr><td>Irisan</td><td><code>a &amp; b</code></td><td>ada di keduanya</td></tr>
<tr><td>Selisih</td><td><code>a - b</code></td><td>ada di a, tidak di b</td></tr>
<tr><td>Beda simetris</td><td><code>a ^ b</code></td><td>hanya di salah satu</td></tr></tbody></table>
<pre class="run"><code>beli_jan = {"ani", "budi", "citra", "ani"}
beli_feb = {"budi", "dodi", "citra"}
print(beli_jan)                         # duplikat hilang
print("setia:", beli_jan & beli_feb)
print("baru di Februari:", beli_feb - beli_jan)
print("berhenti:", beli_jan - beli_feb)
print("semua:", len(beli_jan | beli_feb))
kota = ["Bandung", "Jakarta", "Bandung"]
print(sorted(set(kota)))                # unik lalu urutkan</code></pre>`,
    ringkasan: ['Set menyimpan nilai unik tanpa urutan; set kosong dibuat dengan set().', 'Operasi |, &, -, ^ untuk gabungan, irisan, selisih, beda simetris.', 'set(list) cara cepat menghapus duplikat.'],
    tugas: '<p>Cari pelanggan yang belanja bulan lalu tetapi tidak bulan ini. Ganti <code>None</code> dengan <code>sorted(set(bulan_lalu) - set(bulan_ini))</code>.</p>',
    ...EDIT({ awal: `bulan_lalu = ["Ani", "Budi", "Citra", "Dodi", "Ani"]
bulan_ini = ["Ani", "Citra", "Eka"]
hilang = None        # selisih dua himpunan, lalu diurutkan
print(hilang)`, akhir: `bulan_lalu = ["Ani", "Budi", "Citra", "Dodi", "Ani"]
bulan_ini = ["Ani", "Citra", "Eka"]
hilang = sorted(set(bulan_lalu) - set(bulan_ini))
print(hilang)`, cek: 'assert hilang == ["Budi", "Dodi"], "pelanggan yang hilang adalah Budi dan Dodi"' }),
  }),

  'k3-m2-b5': A({
    judul: 'Dictionary: Data Berpasangan Kunci dan Nilai',
    tujuan: 'Kamu bisa membuat, membaca, mengubah, dan menelusuri dictionary, termasuk menghitung frekuensi.',
    isi: `<h3>Dictionary</h3>
<p>Dictionary menyimpan pasangan <b>kunci: nilai</b>: <code>harga = {"Kopi": 18000, "Teh": 15000}</code>. Kunci harus unik dan immutable (str, int, tuple). Cocok untuk data berlabel, seperti satu baris data pelanggan atau tabel pencarian harga.</p>
<ul><li>Baca: <code>harga["Kopi"]</code>; aman: <code>harga.get("Susu", 0)</code> (tidak error bila tidak ada).</li>
<li>Tambah/ubah: <code>harga["Susu"] = 12000</code>; hapus: <code>del harga["Teh"]</code> atau <code>pop</code>.</li>
<li>Telusuri: <code>.keys()</code>, <code>.values()</code>, <code>.items()</code>.</li></ul>
<h3>Pola menghitung frekuensi</h3>
<pre class="run"><code>pesanan = ["Kopi", "Teh", "Kopi", "Roti", "Kopi"]
hitung = {}
for item in pesanan:
    hitung[item] = hitung.get(item, 0) + 1
print(hitung)
for nama, n in sorted(hitung.items(), key=lambda kv: kv[1], reverse=True):
    print(f"{nama:5} {n}")
pelanggan = {"nama": "Ani", "kota": "Bandung", "poin": 120}
pelanggan["poin"] += 30
print(pelanggan, "email" in pelanggan)</code></pre>`,
    ringkasan: ['Dictionary menyimpan pasangan kunci dan nilai dengan kunci unik.', 'get() membaca dengan aman; items() menelusuri pasangan.', 'Pola d[k] = d.get(k, 0) + 1 menghitung frekuensi.'],
    tugas: '<p>Perbarui dictionary <code>stok</code> dengan dua baris: tambahkan produk baru <code>stok["Roti"] = 25</code>, lalu catat 2 Kopi terjual dengan <code>stok["Kopi"] = stok["Kopi"] - 2</code>.</p>',
    ...EDIT({ awal: `stok = {"Kopi": 50, "Teh": 40}
# 1) tambahkan Roti dengan stok 25
# 2) kurangi stok Kopi sebanyak 2
print(stok)`, akhir: `stok = {"Kopi": 50, "Teh": 40}
stok["Roti"] = 25
stok["Kopi"] = stok["Kopi"] - 2
print(stok)`, cek: 'assert stok == {"Kopi": 48, "Teh": 40, "Roti": 25}, "stok akhir harus Kopi 48, Teh 40, Roti 25"' }),
  }),

  'k3-m2-b6': A({
    judul: 'Membaca dan Menulis Berkas Teks dan CSV',
    tujuan: 'Kamu bisa menulis dan membaca berkas teks dengan with open, serta mengolah berkas CSV dengan modul csv.',
    isi: `<h3>Berkas teks</h3>
<p><code>with open("catatan.txt", "w", encoding="utf-8") as f:</code> membuka berkas dan menutupnya otomatis. Mode: <code>"r"</code> baca, <code>"w"</code> tulis (menimpa), <code>"a"</code> tambah di akhir. Selalu sebut <code>encoding="utf-8"</code> agar huruf seperti "é" tidak rusak.</p>
<h3>CSV</h3>
<p>CSV menyimpan tabel sebagai teks dipisah koma. Modul <code>csv</code> menangani kutip dan koma di dalam nilai. <code>csv.DictReader</code> membaca tiap baris sebagai dictionary dengan nama kolom dari baris pertama. Nilai yang dibaca selalu <b>string</b>; ubah ke angka sebelum berhitung.</p>
<pre class="run"><code>import csv
with open("penjualan.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["produk", "jumlah", "harga"])
    w.writerows([["Kopi", 3, 18000], ["Teh", 5, 15000], ["Roti", 2, 20000]])

total = 0
with open("penjualan.csv", encoding="utf-8") as f:
    for baris in csv.DictReader(f):
        omzet = int(baris["jumlah"]) * int(baris["harga"])
        print(baris["produk"], omzet)
        total += omzet
print("Total:", total)</code></pre>`,
    ringkasan: ['with open(...) membuka berkas dan menutupnya otomatis.', 'Mode r membaca, w menimpa, a menambah; selalu pakai encoding utf-8.', 'csv.DictReader membaca baris sebagai dictionary berisi string.'],
    tugas: '<p>Kode menulis berkas <code>penjualan.csv</code>, lalu membacanya per baris. Hitung banyaknya transaksi: ganti <code>0</code> dengan <code>len(baris) - 1</code> (baris pertama adalah judul kolom).</p>',
    ...EDIT({ awal: `with open("penjualan.csv", "w", encoding="utf-8") as f:
    print("produk,jumlah,harga", file=f)
    print("Kopi,2,18000", file=f)
    print("Teh,1,15000", file=f)
    print("Roti,3,20000", file=f)

with open("penjualan.csv", encoding="utf-8") as f:
    baris = f.read().splitlines()
print(baris)

jumlah_transaksi = 0      # ganti 0 dengan len(baris) - 1
print("Transaksi:", jumlah_transaksi)`, akhir: `with open("penjualan.csv", "w", encoding="utf-8") as f:
    print("produk,jumlah,harga", file=f)
    print("Kopi,2,18000", file=f)
    print("Teh,1,15000", file=f)
    print("Roti,3,20000", file=f)

with open("penjualan.csv", encoding="utf-8") as f:
    baris = f.read().splitlines()
print(baris)

jumlah_transaksi = len(baris) - 1
print("Transaksi:", jumlah_transaksi)`, cek: 'assert jumlah_transaksi == 3, "ada 3 transaksi; baris judul tidak dihitung"' }),
  }),

  'k3-m2-b8': K({
    judul: 'Kuis Coding: Rekap Nilai Siswa',
    ringkas: 'Olah list dan dictionary untuk membuat rekap nilai per siswa.',
    tugas: '<p>Buat rekap rata-rata nilai per siswa dari list <code>nilai</code> (satu siswa bisa muncul beberapa kali). Kerangka dua perulangan sudah ada; ganti setiap <code>pass</code> sesuai komentarnya.</p>',
    contoh: '<pre><code>nilai = [("Ani", 80), ("Budi", 70), ("Ani", 90), ("Budi", 75)]\n# kumpul: {"Ani": [80, 90], "Budi": [70, 75]}\n# rekap:  {"Ani": 85.0, "Budi": 72.5}</code></pre>',
    kriteria: ['Nilai setiap siswa terkumpul dalam list di dictionary kumpul.', 'Rata-rata dihitung per siswa dan dibulatkan 1 desimal.', 'Hasil akhir tersimpan di dictionary rekap.'],
    penjelasan: '<p><code>kumpul.setdefault(nama, [])</code> membuat list kosong bila nama belum ada, lalu <code>.append(n)</code> menambahkan nilainya. Setelah semua nilai terkumpul, rata-rata tiap siswa adalah <code>sum(list) / len(list)</code>.</p>',
    ...EDIT({ awal: `nilai = [("Ani", 80), ("Budi", 70), ("Ani", 90), ("Budi", 75)]

# Langkah 1: kumpulkan nilai per siswa
kumpul = {}
for nama, n in nilai:
    pass      # ganti dengan kumpul.setdefault(nama, []).append(n)

# Langkah 2: rata-rata per siswa, dibulatkan 1 desimal
rekap = {}
for nama in kumpul:
    pass      # ganti dengan rekap[nama] = round(sum(kumpul[nama]) / len(kumpul[nama]), 1)

print(kumpul)
print(rekap)`, akhir: `nilai = [("Ani", 80), ("Budi", 70), ("Ani", 90), ("Budi", 75)]

# Langkah 1: kumpulkan nilai per siswa
kumpul = {}
for nama, n in nilai:
    kumpul.setdefault(nama, []).append(n)

# Langkah 2: rata-rata per siswa, dibulatkan 1 desimal
rekap = {}
for nama in kumpul:
    rekap[nama] = round(sum(kumpul[nama]) / len(kumpul[nama]), 1)

print(kumpul)
print(rekap)`, cek: `assert kumpul == {"Ani": [80, 90], "Budi": [70, 75]}, "langkah 1 belum benar"
assert rekap == {"Ani": 85.0, "Budi": 72.5}, "langkah 2 belum benar"` }),
  }),

  'k3-m2-b9': K({
    judul: 'Kuis Coding: Laporan Penjualan dari Berkas CSV',
    ringkas: 'Baca berkas CSV, kelompokkan data, dan tulis laporan ke berkas baru.',
    tugas: '<p>Kode menulis berkas <code>masuk.csv</code> berkolom <code>kota,produk,omzet</code>. Lengkapi dua bagian: jumlahkan omzet per kota ke dictionary <code>total</code>, lalu tulis isi <code>urut</code> ke berkas <code>keluar.csv</code>.</p>',
    contoh: '<pre><code>total: {"Bandung": 94000, "Jakarta": 75000, "Surabaya": 36000}\nkeluar.csv:\nkota,total\nBandung,94000\nJakarta,75000\nSurabaya,36000</code></pre>',
    kriteria: ['Omzet diubah menjadi int sebelum dijumlahkan.', 'Total per kota benar dan urut dari terbesar.', 'Berkas keluar.csv berisi judul kolom dan baris yang sama dengan urut.'],
    penjelasan: '<p><code>total.get(kota, 0)</code> memberi 0 bila kota belum ada, sehingga penjumlahan aman untuk kota baru. Nilai dari CSV selalu teks, jadi ubah dengan <code>int()</code>. <code>w.writerows(urut)</code> menulis semua tuple sekaligus.</p>',
    ...EDIT({ awal: `import csv
with open("masuk.csv", "w", encoding="utf-8") as f:
    print("kota,produk,omzet", file=f)
    print("Bandung,Kopi,54000", file=f)
    print("Jakarta,Teh,75000", file=f)
    print("Bandung,Roti,40000", file=f)
    print("Surabaya,Kopi,36000", file=f)

total = {}
with open("masuk.csv", encoding="utf-8") as f:
    for baris in csv.DictReader(f):
        kota = baris["kota"]
        pass   # ganti dengan total[kota] = total.get(kota, 0) + int(baris["omzet"])

urut = sorted(total.items(), key=lambda kv: kv[1], reverse=True)

with open("keluar.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["kota", "total"])
    # tulis isi urut ke berkas dengan w.writerows(urut)

print(urut)`, akhir: `import csv
with open("masuk.csv", "w", encoding="utf-8") as f:
    print("kota,produk,omzet", file=f)
    print("Bandung,Kopi,54000", file=f)
    print("Jakarta,Teh,75000", file=f)
    print("Bandung,Roti,40000", file=f)
    print("Surabaya,Kopi,36000", file=f)

total = {}
with open("masuk.csv", encoding="utf-8") as f:
    for baris in csv.DictReader(f):
        kota = baris["kota"]
        total[kota] = total.get(kota, 0) + int(baris["omzet"])

urut = sorted(total.items(), key=lambda kv: kv[1], reverse=True)

with open("keluar.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["kota", "total"])
    w.writerows(urut)

print(urut)`, cek: `assert urut == [("Bandung", 94000), ("Jakarta", 75000), ("Surabaya", 36000)], "total per kota belum benar"
with open("keluar.csv", encoding="utf-8") as f:
    isi = list(csv.reader(f))
assert isi == [["kota", "total"], ["Bandung", "94000"], ["Jakarta", "75000"], ["Surabaya", "36000"]], "isi keluar.csv belum lengkap"` }),
  }),

  'k3-m2-b10': UJI('Berinteraksi dengan Data', [
    ['Hasil [10, 20, 30, 40][1:3] adalah...', ['[10, 20]', '[20, 30]', '[20, 30, 40]', '[30, 40]'], 1, 'Slicing mengambil indeks 1 sampai sebelum 3.'],
    ['Perbedaan sort() dan sorted() adalah...', ['Tidak ada', 'sort() mengubah list asli, sorted() membuat list baru', 'sorted() hanya untuk angka', 'sort() membuat list baru'], 1, 'sort() bekerja di tempat dan mengembalikan None.'],
    ['Struktur data yang tidak bisa diubah setelah dibuat adalah...', ['list', 'dict', 'tuple', 'set'], 2, 'Tuple bersifat immutable.'],
    ['Cara membuat set kosong adalah...', ['{}', 'set()', '[]', '()'], 1, '{} membuat dictionary kosong.'],
    ['Hasil {1, 2, 3} & {2, 3, 4} adalah...', ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1}'], 1, '& adalah irisan: elemen yang ada di kedua set.'],
    ['d.get("x", 0) pada dictionary tanpa kunci "x" menghasilkan...', ['Error KeyError', '0', 'None', '"x"'], 1, 'get mengembalikan nilai bawaan bila kunci tidak ada.'],
    ['Mode open yang menambah isi di akhir berkas adalah...', ['"r"', '"w"', '"a"', '"x"'], 2, '"a" (append) menambah tanpa menimpa.'],
    ['Nilai yang dibaca csv.DictReader bertipe...', ['int', 'str', 'float', 'Tergantung isi'], 1, 'Semua nilai CSV dibaca sebagai teks dan perlu dikonversi.'],
    ['Keuntungan memakai with open(...) adalah...', ['Berkas lebih kecil', 'Berkas otomatis ditutup walau terjadi error', 'Membaca lebih cepat', 'Tidak perlu nama berkas'], 1, 'Context manager menjamin berkas ditutup.'],
  ]),
});
