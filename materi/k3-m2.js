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
    tugas: '<p>Tulis fungsi <code>pertama_terakhir(data)</code> yang mengembalikan list baru berisi elemen pertama dan terakhir, atau list kosong bila data kosong.</p>',
    starter: 'def pertama_terakhir(data):\n    return data\n\nprint(pertama_terakhir([5, 3, 8]))\n',
    solution: 'def pertama_terakhir(data):\n    if not data:\n        return []\n    return [data[0], data[-1]]\n\nprint(pertama_terakhir([5, 3, 8]))\n',
    test: 'assert pertama_terakhir([5, 3, 8]) == [5, 8]\nassert pertama_terakhir([7]) == [7, 7]\nassert pertama_terakhir([]) == []',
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
    tugas: '<p>Tulis fungsi <code>tiga_tertinggi(nilai)</code> yang mengembalikan list tiga nilai tertinggi terurut dari besar ke kecil tanpa mengubah list aslinya.</p>',
    starter: 'def tiga_tertinggi(nilai):\n    nilai.sort()\n    return nilai\n\nprint(tiga_tertinggi([70, 95, 82, 60, 88]))\n',
    solution: 'def tiga_tertinggi(nilai):\n    return sorted(nilai, reverse=True)[:3]\n\nprint(tiga_tertinggi([70, 95, 82, 60, 88]))\n',
    test: 'd = [70, 95, 82, 60, 88]\nassert tiga_tertinggi(d) == [95, 88, 82]\nassert d == [70, 95, 82, 60, 88]\nassert tiga_tertinggi([1, 2]) == [2, 1]',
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
    tugas: '<p>Tulis fungsi <code>statistik(data)</code> yang mengembalikan tuple <code>(minimum, maksimum, rata_rata)</code> dengan rata-rata dibulatkan 2 desimal.</p>',
    starter: 'def statistik(data):\n    return ()\n\nprint(statistik([5, 2, 9]))\n',
    solution: 'def statistik(data):\n    return (min(data), max(data), round(sum(data) / len(data), 2))\n\nprint(statistik([5, 2, 9]))\n',
    test: 'assert statistik([5, 2, 9]) == (2, 9, 5.33)\nmn, mx, rt = statistik([10, 20])\nassert (mn, mx, rt) == (10, 20, 15.0)',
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
    tugas: '<p>Tulis fungsi <code>pelanggan_hilang(bulan_lalu, bulan_ini)</code> yang menerima dua list nama dan mengembalikan list terurut berisi pelanggan yang membeli bulan lalu tetapi tidak bulan ini.</p>',
    starter: 'def pelanggan_hilang(bulan_lalu, bulan_ini):\n    return []\n\nprint(pelanggan_hilang(["ani", "budi", "citra"], ["budi"]))\n',
    solution: 'def pelanggan_hilang(bulan_lalu, bulan_ini):\n    return sorted(set(bulan_lalu) - set(bulan_ini))\n\nprint(pelanggan_hilang(["ani", "budi", "citra"], ["budi"]))\n',
    test: 'assert pelanggan_hilang(["ani", "budi", "citra"], ["budi"]) == ["ani", "citra"]\nassert pelanggan_hilang(["a", "a"], []) == ["a"]\nassert pelanggan_hilang([], ["x"]) == []',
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
    tugas: '<p>Tulis fungsi <code>total_per_produk(transaksi)</code> yang menerima list tuple <code>(produk, jumlah)</code> dan mengembalikan dictionary total jumlah per produk.</p>',
    starter: 'def total_per_produk(transaksi):\n    return {}\n\nprint(total_per_produk([("Kopi", 2), ("Teh", 1), ("Kopi", 3)]))\n',
    solution: 'def total_per_produk(transaksi):\n    hasil = {}\n    for produk, jumlah in transaksi:\n        hasil[produk] = hasil.get(produk, 0) + jumlah\n    return hasil\n\nprint(total_per_produk([("Kopi", 2), ("Teh", 1), ("Kopi", 3)]))\n',
    test: 'assert total_per_produk([("Kopi", 2), ("Teh", 1), ("Kopi", 3)]) == {"Kopi": 5, "Teh": 1}\nassert total_per_produk([]) == {}',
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
    tugas: '<p>Tulis fungsi <code>total_csv(path)</code> yang membaca berkas CSV berkolom <code>produk, jumlah, harga</code> dan mengembalikan total omzet (jumlah dikali harga) sebagai int.</p>',
    starter: 'import csv\n\ndef total_csv(path):\n    return 0\n',
    solution: 'import csv\n\ndef total_csv(path):\n    total = 0\n    with open(path, encoding="utf-8") as f:\n        for baris in csv.DictReader(f):\n            total += int(baris["jumlah"]) * int(baris["harga"])\n    return total\n',
    test: 'import csv\nwith open("uji.csv", "w", newline="", encoding="utf-8") as f:\n    w = csv.writer(f)\n    w.writerow(["produk", "jumlah", "harga"])\n    w.writerows([["Kopi", 3, 18000], ["Teh", 5, 15000]])\nassert total_csv("uji.csv") == 129000',
  }),

  'k3-m2-b8': K({
    judul: 'Kuis Coding: Rekap Nilai Siswa',
    ringkas: 'Olah list dan dictionary untuk membuat rekap nilai per siswa.',
    tugas: '<p>Tulis fungsi <code>rekap(nilai)</code> yang menerima list tuple <code>(nama, nilai)</code> (satu siswa bisa muncul beberapa kali) dan mengembalikan dictionary <code>{nama: rata_rata}</code> dengan rata-rata dibulatkan 1 desimal.</p>',
    contoh: '<pre><code>rekap([("Ani", 80), ("Budi", 70), ("Ani", 90)])\n# {"Ani": 85.0, "Budi": 70.0}</code></pre>',
    kriteria: ['Mengembalikan dictionary, bukan mencetak.', 'Rata-rata dihitung per siswa dan dibulatkan 1 desimal.', 'List kosong menghasilkan dictionary kosong.'],
    penjelasan: '<p>Kumpulkan dulu semua nilai per siswa dalam dictionary berisi list (<code>kumpul.setdefault(nama, []).append(n)</code>), lalu hitung rata-rata tiap list dengan dictionary comprehension.</p>',
    starter: 'def rekap(nilai):\n    return {}\n\nprint(rekap([("Ani", 80), ("Budi", 70), ("Ani", 90)]))\n',
    solution: 'def rekap(nilai):\n    kumpul = {}\n    for nama, n in nilai:\n        kumpul.setdefault(nama, []).append(n)\n    return {nama: round(sum(d) / len(d), 1) for nama, d in kumpul.items()}\n\nprint(rekap([("Ani", 80), ("Budi", 70), ("Ani", 90)]))\n',
    test: 'assert rekap([("Ani", 80), ("Budi", 70), ("Ani", 90)]) == {"Ani": 85.0, "Budi": 70.0}\nassert rekap([("C", 1), ("C", 2), ("C", 2)]) == {"C": 1.7}\nassert rekap([]) == {}',
  }),

  'k3-m2-b9': K({
    judul: 'Kuis Coding: Laporan Penjualan dari Berkas CSV',
    ringkas: 'Baca berkas CSV, kelompokkan data, dan tulis laporan ke berkas baru.',
    tugas: '<p>Tulis fungsi <code>laporan(path_masuk, path_keluar)</code>. Berkas masukan berkolom <code>kota,produk,omzet</code>. Hitung total omzet per kota, lalu tulis berkas keluaran CSV berkolom <code>kota,total</code> diurutkan dari total terbesar. Fungsi juga mengembalikan list tuple <code>(kota, total)</code> dengan urutan yang sama.</p>',
    contoh: '<pre><code>kota,produk,omzet\nBandung,Kopi,54000\nJakarta,Teh,75000\nBandung,Roti,40000\n\n# laporan(...) -&gt; [("Bandung", 94000), ("Jakarta", 75000)]</code></pre>',
    kriteria: ['Membaca dengan csv.DictReader dan mengubah omzet menjadi int.', 'Total per kota benar dan diurutkan dari terbesar.', 'Berkas keluaran punya header kota,total dan baris yang sama dengan nilai kembalian.'],
    penjelasan: '<p>Gunakan dictionary untuk menjumlahkan per kota, urutkan <code>items()</code> dengan <code>key=lambda kv: kv[1], reverse=True</code>, lalu tulis dengan <code>csv.writer</code>. Pisahkan langkah baca, olah, dan tulis agar mudah diuji.</p>',
    starter: 'import csv\n\ndef laporan(path_masuk, path_keluar):\n    return []\n',
    solution: 'import csv\n\ndef laporan(path_masuk, path_keluar):\n    total = {}\n    with open(path_masuk, encoding="utf-8") as f:\n        for b in csv.DictReader(f):\n            total[b["kota"]] = total.get(b["kota"], 0) + int(b["omzet"])\n    urut = sorted(total.items(), key=lambda kv: kv[1], reverse=True)\n    with open(path_keluar, "w", newline="", encoding="utf-8") as f:\n        w = csv.writer(f)\n        w.writerow(["kota", "total"])\n        w.writerows(urut)\n    return urut\n',
    test: 'import csv\nwith open("masuk.csv", "w", encoding="utf-8") as f:\n    f.write("kota,produk,omzet\\nBandung,Kopi,54000\\nJakarta,Teh,75000\\nBandung,Roti,40000\\n")\nassert laporan("masuk.csv", "keluar.csv") == [("Bandung", 94000), ("Jakarta", 75000)]\nwith open("keluar.csv", encoding="utf-8") as f:\n    isi = list(csv.reader(f))\nassert isi == [["kota", "total"], ["Bandung", "94000"], ["Jakarta", "75000"]]',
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
