// Kelas 3 (Python), Modul 2: Berinteraksi dengan Data (6 artikel mendalam + 2 kuis coding + 1 ujian). Butir b7 adalah pelajaran lama (py-1).
Object.assign(window.MATERI, {
  'k3-m2-b1': MATERI_ART({
    tujuan: 'Kamu bisa membuat dan mengolah list: mengakses, menambah, menghapus, mengiris, dan memahami bahwa list dapat diubah (mutable).',
    isi: `
<h3>List: daftar yang bisa diubah</h3>
<p><b>List</b> menyimpan banyak nilai dalam satu variabel, berurutan, ditulis dalam kurung siku. Isinya boleh bertipe campuran, dan panjangnya bisa bertambah atau berkurang. Seperti string, indeks dimulai dari 0 dan indeks negatif menghitung dari belakang.</p>
<pre class="run"><code>menu = ["nasi goreng", "mie ayam", "sate", "soto"]
print(menu[0], menu[-1])
print(len(menu))
print(menu[1:3])        # irisan: indeks 1 dan 2
print("sate" in menu)</code></pre>
<h3>Mengubah isi list</h3>
<p>Berbeda dengan string, list <b>mutable</b>: isinya bisa diubah langsung tanpa membuat list baru.</p>
<pre class="run"><code>menu = ["nasi goreng", "mie ayam", "sate"]

menu[1] = "bakso"              # ganti satu elemen
menu.append("soto")            # tambah di akhir
menu.insert(0, "gado-gado")    # sisipkan di posisi 0
menu.remove("sate")            # hapus berdasarkan nilai
terakhir = menu.pop()          # ambil dan buang elemen terakhir
print(menu, "| dibuang:", terakhir)</code></pre>
<h3>Metode list yang berguna</h3>
<pre class="run"><code>angka = [5, 2, 9, 2, 7]
print(len(angka), sum(angka), min(angka), max(angka))
print(angka.count(2), angka.index(9))
angka.sort()                   # mengurutkan di tempat
print(angka)
angka.reverse()
print(angka)
print(sorted([3, 1, 2]))       # sorted membuat list baru
gabung = [1, 2] + [3, 4]       # penggabungan
print(gabung, [0] * 3)</code></pre>
<p>Perhatikan dua cara mengurutkan: <code>angka.sort()</code> mengubah list aslinya dan mengembalikan <code>None</code>, sedangkan <code>sorted(angka)</code> membuat list baru dan membiarkan yang asli.</p>
<h3>Jebakan: dua nama, satu list</h3>
<p>Menulis <code>b = a</code> tidak menyalin list. Keduanya menunjuk ke list yang sama. Untuk menyalin, gunakan <code>a.copy()</code> atau <code>a[:]</code>.</p>
<pre class="run"><code>a = [1, 2, 3]
b = a            # alias, bukan salinan
c = a.copy()     # salinan
a.append(99)
print(b)         # ikut berubah
print(c)         # tetap</code></pre>
<h3>Studi kasus kecil: nilai tanpa ekstrem</h3>
<p>Dalam lomba, nilai tertinggi dan terendah dari juri sering dibuang agar adil, lalu sisanya dirata-rata. Dengan list ini mudah: urutkan, lalu iris dari indeks 1 sampai sebelum yang terakhir.</p>
<pre class="run"><code>nilai_juri = [8.5, 9.0, 6.0, 8.0, 9.5]
urut = sorted(nilai_juri)
tengah = urut[1:-1]
print(tengah, sum(tengah) / len(tengah))</code></pre>`,
    ringkasan: [
      'List menyimpan banyak nilai berurutan, berindeks mulai 0, dan bisa diubah (mutable).',
      'Metode utama: append, insert, remove, pop, sort, reverse, count, index; sorted membuat list baru.',
      'b = a hanya membuat alias, sedangkan a.copy() atau a[:] membuat salinan.',
    ],
    tugas: `<p>Tulis fungsi <code>rata_tanpa_ekstrem(nilai)</code> yang mengembalikan rata-rata nilai setelah membuang satu nilai terendah dan satu nilai tertinggi. List asli tidak boleh berubah.</p>`,
    starter: `def rata_tanpa_ekstrem(nilai):
    return None

print(rata_tanpa_ekstrem([8.5, 9.0, 6.0, 8.0, 9.5]))
`,
    solution: `def rata_tanpa_ekstrem(nilai):
    tengah = sorted(nilai)[1:-1]
    return sum(tengah) / len(tengah)

print(rata_tanpa_ekstrem([8.5, 9.0, 6.0, 8.0, 9.5]))
`,
    test: `data = [8.5, 9.0, 6.0, 8.0, 9.5]
assert abs(rata_tanpa_ekstrem(data) - (8.5 + 9.0 + 8.0) / 3) < 0.001
assert data == [8.5, 9.0, 6.0, 8.0, 9.5], "list asli tidak boleh berubah"
assert rata_tanpa_ekstrem([1, 5, 9]) == 5`,
  }),

  'k3-m2-b2': MATERI_ART({
    tujuan: 'Kamu bisa memakai tuple untuk data tetap, set untuk nilai unik dan operasi himpunan, serta memahami kapan memilih masing-masing.',
    isi: `
<h3>Tuple: list yang tidak bisa diubah</h3>
<p><b>Tuple</b> mirip list tetapi ditulis dengan kurung biasa dan <b>tidak bisa diubah (immutable)</b>. Cocok untuk data yang sifatnya tetap atau satu kesatuan, seperti koordinat atau pasangan nilai. Fungsi sering mengembalikan beberapa nilai sekaligus sebagai tuple.</p>
<pre class="run"><code>titik = (3, 5)
print(titik[0], titik[1])

lokasi = ("Bandung", -6.9175, 107.6191)
kota, lintang, bujur = lokasi          # unpacking
print(kota, lintang, bujur)

# titik[0] = 9  -> TypeError: tuple tidak bisa diubah
satu = (42,)                           # tuple berisi satu elemen butuh koma
print(type(satu), type((42)))</code></pre>
<p>Karena immutable, tuple bisa dipakai sebagai kunci dictionary atau elemen set, sedangkan list tidak.</p>
<h3>Set: kumpulan nilai unik</h3>
<p><b>Set</b> ditulis dengan kurung kurawal dan hanya menyimpan nilai unik. Urutannya tidak dijamin, dan tidak ada indeks. Set sangat cepat untuk memeriksa keanggotaan dan membuang duplikat.</p>
<pre class="run"><code>kota = {"Jakarta", "Bandung", "Jakarta", "Medan", "Bandung"}
print(kota, len(kota))

daftar = [3, 1, 3, 2, 1]
print(sorted(set(daftar)))        # buang duplikat lalu urutkan

kota.add("Surabaya")
kota.discard("Medan")
print("Bandung" in kota)</code></pre>
<p>Himpunan kosong ditulis <code>set()</code>, bukan <code>{}</code> (itu dictionary kosong).</p>
<h3>Operasi himpunan</h3>
<p>Set mendukung operasi matematika himpunan yang sangat berguna untuk membandingkan dua kelompok data.</p>
<pre class="run"><code>kemarin = {"Ani", "Budi", "Citra"}
hari_ini = {"Budi", "Citra", "Dodi", "Eka"}

print(kemarin | hari_ini)    # gabungan
print(kemarin &amp; hari_ini)    # irisan: hadir di keduanya
print(hari_ini - kemarin)    # baru hari ini
print(kemarin ^ hari_ini)    # hanya di salah satu</code></pre>
<h3>Memilih struktur yang tepat</h3>
<table>
<tr><th>Butuh...</th><th>Pakai</th></tr>
<tr><td>Urutan dan bisa diubah</td><td>list</td></tr>
<tr><td>Data tetap, kunci dictionary</td><td>tuple</td></tr>
<tr><td>Nilai unik, cek keanggotaan cepat</td><td>set</td></tr>
</table>
<h3>Studi kasus kecil: pelanggan baru dan pelanggan setia</h3>
<p>Toko ingin tahu siapa pelanggan baru bulan ini dan siapa yang setia (datang di kedua bulan). Dengan set cukup dua baris, tanpa perulangan bersarang.</p>
<pre class="run"><code>april = {"ani", "budi", "citra", "dodi"}
mei = {"budi", "dodi", "eka", "fajar"}
print("Baru:", sorted(mei - april))
print("Setia:", sorted(april &amp; mei))
print("Hilang:", sorted(april - mei))</code></pre>`,
    ringkasan: [
      'Tuple berurutan tetapi immutable, cocok untuk data tetap dan bisa menjadi kunci dictionary.',
      'Set menyimpan nilai unik tanpa urutan dan cepat untuk cek keanggotaan.',
      'Operasi himpunan: | gabungan, & irisan, - selisih, ^ selisih simetris.',
    ],
    tugas: `<p>Tulis fungsi <code>analisis_pelanggan(bulan_lalu, bulan_ini)</code> yang mengembalikan tuple tiga list terurut abjad: <code>(baru, setia, hilang)</code>, yaitu pelanggan yang hanya ada di bulan ini, ada di keduanya, dan hanya ada di bulan lalu.</p>`,
    starter: `def analisis_pelanggan(bulan_lalu, bulan_ini):
    return None

print(analisis_pelanggan(["ani", "budi"], ["budi", "citra"]))
`,
    solution: `def analisis_pelanggan(bulan_lalu, bulan_ini):
    lalu, kini = set(bulan_lalu), set(bulan_ini)
    return (sorted(kini - lalu), sorted(lalu & kini), sorted(lalu - kini))

print(analisis_pelanggan(["ani", "budi"], ["budi", "citra"]))
`,
    test: `assert analisis_pelanggan(["ani", "budi"], ["budi", "citra"]) == (["citra"], ["budi"], ["ani"])
assert analisis_pelanggan(["a", "a", "b"], ["b", "b", "c", "d"]) == (["c", "d"], ["b"], ["a"]), "duplikat harus diabaikan"
assert analisis_pelanggan([], []) == ([], [], [])`,
  }),

  'k3-m2-b3': MATERI_ART({
    tujuan: 'Kamu bisa memakai dictionary untuk menyimpan pasangan kunci dan nilai, mengakses dengan aman, dan menghitung frekuensi data.',
    isi: `
<h3>Dictionary: data dengan label</h3>
<p><b>Dictionary</b> (dict) menyimpan pasangan <b>kunci: nilai</b> dalam kurung kurawal. Kamu mengambil nilai lewat kuncinya, bukan lewat nomor urut, sehingga cocok untuk data yang punya nama seperti rekaman satu produk atau satu siswa.</p>
<pre class="run"><code>produk = {"nama": "Kopi Susu", "harga": 18000, "stok": 50}

print(produk["nama"])
produk["stok"] = 45                 # ubah nilai
produk["kategori"] = "Minuman"      # tambah pasangan baru
del produk["harga"]                 # hapus pasangan
print(produk)
print(len(produk))</code></pre>
<h3>Mengakses dengan aman</h3>
<p>Mengambil kunci yang tidak ada menimbulkan <code>KeyError</code>. Gunakan <code>.get()</code> bila kunci mungkin tidak ada, dan berikan nilai bawaan.</p>
<pre class="run"><code>produk = {"nama": "Teh Tarik", "harga": 15000}
print(produk.get("harga"))
print(produk.get("diskon", 0))          # tidak ada, jadi 0
print("stok" in produk)                  # memeriksa kunci</code></pre>
<h3>Menelusuri dictionary</h3>
<pre class="run"><code>harga = {"kopi": 18000, "teh": 15000, "jus": 20000}

for kunci in harga:
    print(kunci)
for nama, nilai in harga.items():       # pasangan kunci dan nilai
    print(f"{nama}: {nilai:,}")
print(list(harga.keys()), list(harga.values()))
print(sum(harga.values()))</code></pre>
<h3>Pola penting: menghitung frekuensi</h3>
<p>Salah satu pemakaian dictionary yang paling sering adalah menghitung berapa kali sesuatu muncul.</p>
<pre class="run"><code>teks = "kopi teh kopi jus kopi teh"
hitung = {}
for kata in teks.split():
    hitung[kata] = hitung.get(kata, 0) + 1
print(hitung)

# cara ringkas dengan Counter
from collections import Counter
print(Counter(teks.split()).most_common(2))</code></pre>
<h3>Dictionary bersarang</h3>
<p>Nilai dictionary boleh berupa dictionary atau list lain. Beginilah data seperti JSON direpresentasikan.</p>
<pre class="run"><code>siswa = {
    "Ani": {"kelas": "10A", "nilai": [80, 90, 85]},
    "Budi": {"kelas": "10B", "nilai": [70, 75, 80]},
}
for nama, data in siswa.items():
    rata = sum(data["nilai"]) / len(data["nilai"])
    print(nama, data["kelas"], round(rata, 1))</code></pre>
<h3>Studi kasus kecil: kamus penerjemah mini</h3>
<p>Dictionary cocok sebagai tabel pencarian (lookup table). Menerjemahkan kode status menjadi teks adalah contoh sederhananya.</p>
<pre class="run"><code>status = {"P": "Proses", "K": "Dikirim", "S": "Selesai"}
pesanan = ["P", "S", "K", "S", "X"]
print([status.get(kode, "Tidak dikenal") for kode in pesanan])</code></pre>`,
    ringkasan: [
      'Dictionary menyimpan pasangan kunci dan nilai, diakses lewat kunci.',
      'Gunakan .get(kunci, bawaan) agar tidak KeyError, dan .items() untuk menelusuri pasangan.',
      'Pola hitung[x] = hitung.get(x, 0) + 1 menghitung frekuensi, dan dictionary bisa bersarang.',
    ],
    tugas: `<p>Tulis fungsi <code>hitung_kata(teks)</code> yang mengembalikan dictionary jumlah kemunculan tiap kata. Kata dibandingkan tanpa membedakan huruf besar dan kecil, dan dipisah oleh spasi. Contoh: <code>"Kopi kopi Teh"</code> menghasilkan <code>{"kopi": 2, "teh": 1}</code>.</p>`,
    starter: `def hitung_kata(teks):
    return {}

print(hitung_kata("Kopi kopi Teh"))
`,
    solution: `def hitung_kata(teks):
    hasil = {}
    for kata in teks.lower().split():
        hasil[kata] = hasil.get(kata, 0) + 1
    return hasil

print(hitung_kata("Kopi kopi Teh"))
`,
    test: `assert hitung_kata("Kopi kopi Teh") == {"kopi": 2, "teh": 1}
assert hitung_kata("a b a c a") == {"a": 3, "b": 1, "c": 1}
assert hitung_kata("") == {}`,
  }),

  'k3-m2-b4': MATERI_ART({
    tujuan: 'Kamu bisa menelusuri, menyaring, mengubah, dan mengurutkan koleksi data dengan comprehension dan fungsi sorted.',
    isi: `
<h3>Menelusuri dan menyaring</h3>
<p>Dalam pekerjaan data, kamu hampir selalu melakukan tiga hal pada koleksi: <b>menelusuri</b> tiap elemen, <b>menyaring</b> yang memenuhi syarat, dan <b>mengubah</b> bentuknya. Dasarnya adalah perulangan <code>for</code>.</p>
<pre class="run"><code>harga = [18000, 15000, 22000, 9000, 25000]

mahal = []
for h in harga:
    if h &gt;= 20000:
        mahal.append(h)
print(mahal)</code></pre>
<h3>List comprehension: cara ringkas</h3>
<p><b>List comprehension</b> menulis pola "bangun list baru dari list lama" dalam satu baris: <code>[ekspresi for item in koleksi if syarat]</code>.</p>
<pre class="run"><code>harga = [18000, 15000, 22000, 9000, 25000]

mahal = [h for h in harga if h &gt;= 20000]
setelah_diskon = [h * 0.9 for h in harga]
label = [f"Rp {h:,}" for h in harga if h &lt; 20000]
kuadrat = [n ** 2 for n in range(1, 6)]

print(mahal)
print(setelah_diskon)
print(label)
print(kuadrat)</code></pre>
<p>Bagian <code>if</code> menyaring, bagian ekspresi di depan mengubah. Ada juga dictionary dan set comprehension dengan pola serupa.</p>
<pre class="run"><code>nama = ["ani", "budi", "citra"]
panjang = {n: len(n) for n in nama}
print(panjang)
print({len(n) for n in nama})</code></pre>
<h3>Mengurutkan dengan sorted dan key</h3>
<p><code>sorted(koleksi)</code> mengurutkan data apa pun dan mengembalikan list baru. Argumen <code>key</code> menerima fungsi yang menentukan nilai pembanding, dan <code>reverse=True</code> membalik urutan.</p>
<pre class="run"><code>siswa = [("Ani", 85), ("Budi", 92), ("Citra", 85), ("Dodi", 78)]

print(sorted(siswa, key=lambda s: s[1], reverse=True))      # nilai tertinggi dulu

# urut berjenjang: nilai turun, lalu nama naik bila nilai sama
print(sorted(siswa, key=lambda s: (-s[1], s[0])))</code></pre>
<p><code>lambda s: s[1]</code> adalah fungsi mini tanpa nama yang mengambil elemen kedua. Menaruh tanda minus pada angka membalik urutannya tanpa <code>reverse</code>, sehingga bisa digabung dengan urutan menaik pada kriteria lain.</p>
<h3>enumerate dan zip</h3>
<pre class="run"><code>nama = ["Ani", "Budi", "Citra"]
nilai = [85, 92, 78]

for urutan, n in enumerate(nama, start=1):
    print(urutan, n)
for n, v in zip(nama, nilai):
    print(n, v)
print(dict(zip(nama, nilai)))</code></pre>
<h3>Studi kasus kecil: peringkat kelas</h3>
<p>Dari daftar nilai, kita ingin peringkat tiga teratas beserta nomor urutnya.</p>
<pre class="run"><code>nilai = {"Ani": 85, "Budi": 92, "Citra": 85, "Dodi": 78, "Eka": 88}
urut = sorted(nilai.items(), key=lambda p: (-p[1], p[0]))
for peringkat, (nama, skor) in enumerate(urut[:3], start=1):
    print(peringkat, nama, skor)</code></pre>`,
    ringkasan: [
      'List comprehension [ekspresi for x in data if syarat] membangun list baru secara ringkas.',
      'sorted dengan key dan reverse mengurutkan data, dan tuple sebagai key membuat urutan berjenjang.',
      'enumerate memberi nomor urut dan zip menggabungkan beberapa list.',
    ],
    tugas: `<p>Tulis fungsi <code>top_n(nilai, n)</code> yang menerima dictionary nama ke nilai dan mengembalikan list <code>n</code> nama dengan nilai tertinggi. Bila nilai sama, urutkan nama sesuai abjad.</p>`,
    starter: `def top_n(nilai, n):
    return []

print(top_n({"Ani": 85, "Budi": 92, "Citra": 85}, 2))
`,
    solution: `def top_n(nilai, n):
    urut = sorted(nilai.items(), key=lambda p: (-p[1], p[0]))
    return [nama for nama, _ in urut[:n]]

print(top_n({"Ani": 85, "Budi": 92, "Citra": 85}, 2))
`,
    test: `d = {"Ani": 85, "Budi": 92, "Citra": 85, "Dodi": 78}
assert top_n(d, 2) == ["Budi", "Ani"], "Budi 92, lalu Ani dan Citra seri 85 diurutkan abjad"
assert top_n(d, 3) == ["Budi", "Ani", "Citra"]
assert top_n(d, 10) == ["Budi", "Ani", "Citra", "Dodi"]
assert top_n({}, 3) == []`,
  }),

  'k3-m2-b5': MATERI_ART({
    tujuan: 'Kamu bisa membaca dan menulis berkas teks dengan open dan with, memproses isinya baris demi baris, dan memahami pentingnya menutup berkas.',
    isi: `
<h3>Berkas adalah cara data bertahan</h3>
<p>Variabel hilang begitu program selesai. Agar data bertahan, kita menyimpannya ke <b>berkas</b>. Python melakukannya lewat fungsi <code>open(nama_berkas, mode)</code>. Mode yang umum:</p>
<ul>
<li><code>"r"</code>: membaca (bawaan). Error bila berkas tidak ada.</li>
<li><code>"w"</code>: menulis. Berkas dibuat atau <b>ditimpa</b> bila sudah ada.</li>
<li><code>"a"</code>: menambah di akhir tanpa menghapus isi lama.</li>
</ul>
<h3>Selalu pakai with</h3>
<p>Berkas yang dibuka harus ditutup. Blok <code>with</code> menutupnya otomatis, bahkan bila terjadi error di tengah. Inilah cara yang disarankan.</p>
<pre class="run"><code>with open("catatan.txt", "w", encoding="utf-8") as f:
    f.write("Belajar Python\\n")
    f.write("Latihan list\\n")
    f.write("Latihan dictionary\\n")

with open("catatan.txt", "r", encoding="utf-8") as f:
    isi = f.read()
print(isi)</code></pre>
<p>Parameter <code>encoding="utf-8"</code> memastikan karakter seperti é atau tanda baca khusus tersimpan dengan benar di semua sistem. Biasakan menuliskannya.</p>
<h3>Membaca baris demi baris</h3>
<p>Untuk berkas besar, jangan baca semuanya sekaligus. Telusuri berkas langsung dalam perulangan, yang membaca satu baris pada satu waktu.</p>
<pre class="run"><code>with open("log.txt", "w", encoding="utf-8") as f:
    f.write("INFO mulai\\nERROR gagal koneksi\\nINFO ulang\\nERROR timeout\\n")

jumlah_error = 0
with open("log.txt", encoding="utf-8") as f:
    for baris in f:
        baris = baris.strip()            # buang karakter baris baru di ujung
        if baris.startswith("ERROR"):
            jumlah_error += 1
print("Jumlah error:", jumlah_error)</code></pre>
<h3>Menambah isi dan membaca sebagai list</h3>
<pre class="run"><code>with open("tugas.txt", "w", encoding="utf-8") as f:
    f.write("cuci piring\\nbelajar SQL\\n")

with open("tugas.txt", "a", encoding="utf-8") as f:       # mode tambah
    f.write("olahraga\\n")

with open("tugas.txt", encoding="utf-8") as f:
    daftar = f.read().splitlines()                         # list tanpa karakter baris baru
print(daftar)</code></pre>
<h3>Menangani berkas yang tidak ada</h3>
<pre class="run"><code>try:
    with open("tidak_ada.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("Berkas tidak ditemukan")</code></pre>
<h3>Catatan untuk editor web ini</h3>
<p>Python di browser memakai sistem berkas virtual di memori. Berkas yang kamu tulis di sini ada selama sesi berjalan dan tidak muncul di komputermu. Di komputer sendiri, berkas disimpan sungguhan di folder kerja. Kode yang sama berlaku di keduanya.</p>
<h3>Studi kasus kecil: buku catatan pengeluaran</h3>
<p>Setiap pengeluaran dicatat satu baris "keterangan,jumlah". Program membacanya kembali dan menjumlahkan semuanya.</p>
<pre class="run"><code>with open("pengeluaran.txt", "w", encoding="utf-8") as f:
    f.write("makan siang,25000\\nbensin,30000\\nkopi,18000\\n")

total = 0
with open("pengeluaran.txt", encoding="utf-8") as f:
    for baris in f:
        keterangan, jumlah = baris.strip().split(",")
        total += int(jumlah)
print("Total pengeluaran:", total)</code></pre>`,
    ringkasan: [
      'open(nama, mode) membuka berkas: "r" baca, "w" tulis (menimpa), "a" tambah.',
      'Pakai blok with agar berkas tertutup otomatis, dan sebutkan encoding="utf-8".',
      'Telusuri berkas dengan for baris in f, dan tangani FileNotFoundError dengan try/except.',
    ],
    tugas: `<p>Tulis fungsi <code>simpan_dan_hitung(nama_berkas, baris)</code>: tulis tiap elemen list <code>baris</code> ke berkas, satu per baris, lalu baca kembali dan kembalikan jumlah baris yang tidak kosong (setelah di-<code>strip</code>).</p>`,
    starter: `def simpan_dan_hitung(nama_berkas, baris):
    return 0

print(simpan_dan_hitung("uji.txt", ["a", "", "b", "  ", "c"]))
`,
    solution: `def simpan_dan_hitung(nama_berkas, baris):
    with open(nama_berkas, "w", encoding="utf-8") as f:
        for b in baris:
            f.write(b + "\\n")
    jumlah = 0
    with open(nama_berkas, encoding="utf-8") as f:
        for b in f:
            if b.strip():
                jumlah += 1
    return jumlah

print(simpan_dan_hitung("uji.txt", ["a", "", "b", "  ", "c"]))
`,
    test: `assert simpan_dan_hitung("uji.txt", ["a", "", "b", "  ", "c"]) == 3
assert simpan_dan_hitung("uji2.txt", []) == 0
assert open("uji.txt", encoding="utf-8").read().splitlines() == ["a", "", "b", "  ", "c"], "isi berkas harus sama dengan baris yang ditulis"`,
  }),

  'k3-m2-b6': MATERI_ART({
    tujuan: 'Kamu bisa membaca dan menulis data berformat CSV dan JSON, dua format paling umum untuk pertukaran data.',
    isi: `
<h3>CSV: tabel dalam teks</h3>
<p><b>CSV</b> (comma-separated values) menyimpan tabel sebagai teks: satu baris per record, kolom dipisah koma, baris pertama biasanya nama kolom. Hampir semua spreadsheet dan basis data bisa mengekspor dan mengimpornya.</p>
<pre><code>produk,jumlah,harga
Kopi Susu,2,18000
Roti Bakar,1,20000</code></pre>
<p>Jangan memecah CSV dengan <code>split(",")</code> karena nilai bisa mengandung koma dalam tanda kutip. Gunakan modul <code>csv</code> bawaan. <code>DictReader</code> membaca tiap baris sebagai dictionary berdasarkan nama kolom.</p>
<pre class="run"><code>import csv
import io

teks = """produk,jumlah,harga
Kopi Susu,2,18000
Roti Bakar,1,20000
"Nasi, Ayam",3,25000
"""

pembaca = csv.DictReader(io.StringIO(teks))
for baris in pembaca:
    subtotal = int(baris["jumlah"]) * int(baris["harga"])
    print(baris["produk"], subtotal)</code></pre>
<p><code>io.StringIO</code> membuat objek yang berperilaku seperti berkas namun dari teks di memori, praktis untuk latihan. Pada berkas sungguhan kamu menulis <code>open("data.csv", newline="", encoding="utf-8")</code>. Perhatikan bahwa semua nilai dari CSV bertipe teks, jadi harus diubah dengan <code>int()</code> atau <code>float()</code>.</p>
<h3>Menulis CSV</h3>
<pre class="run"><code>import csv
import io

data = [{"nama": "Ani", "nilai": 85}, {"nama": "Budi", "nilai": 92}]
keluaran = io.StringIO()
penulis = csv.DictWriter(keluaran, fieldnames=["nama", "nilai"])
penulis.writeheader()
penulis.writerows(data)
print(keluaran.getvalue())</code></pre>
<h3>JSON: data bersarang</h3>
<p><b>JSON</b> adalah format teks untuk data bersarang yang sangat umum dipakai API web. Strukturnya hampir sama dengan dictionary dan list Python. Modul <code>json</code> mengubah bolak-balik: <code>json.dumps</code> (objek menjadi teks), <code>json.loads</code> (teks menjadi objek), serta <code>json.dump</code> dan <code>json.load</code> untuk berkas.</p>
<pre class="run"><code>import json

pesanan = {"id": 101, "pelanggan": "Ani", "item": [{"nama": "Kopi", "qty": 2}, {"nama": "Roti", "qty": 1}], "lunas": True, "catatan": None}

teks = json.dumps(pesanan, indent=2, ensure_ascii=False)
print(teks)

kembali = json.loads(teks)
print(kembali["item"][0]["nama"], kembali["lunas"], kembali["catatan"])</code></pre>
<p>Pemetaan tipe: <code>True/False</code> menjadi <code>true/false</code>, <code>None</code> menjadi <code>null</code>, tuple menjadi array. Kunci JSON selalu teks.</p>
<h3>Dari CSV ke JSON</h3>
<p>Konversi antar format adalah pekerjaan sehari-hari analis data.</p>
<pre class="run"><code>import csv, io, json

teks = "produk,harga\\nKopi,18000\\nTeh,15000\\n"
baris = list(csv.DictReader(io.StringIO(teks)))
for b in baris:
    b["harga"] = int(b["harga"])
print(json.dumps(baris))</code></pre>
<h3>Studi kasus kecil: memilih format</h3>
<p>Data berbentuk tabel rata (baris dan kolom seragam) cocok untuk CSV: ringkas dan bisa dibuka di spreadsheet. Data bersarang atau beragam bentuk (seperti satu pesanan dengan banyak item) cocok untuk JSON. Keduanya bisa dibaca pandas dengan satu perintah, yang akan kamu temui di modul pustaka populer.</p>`,
    ringkasan: [
      'CSV menyimpan tabel dalam teks, dibaca dengan csv.DictReader dan semua nilainya bertipe teks.',
      'JSON menyimpan data bersarang, diubah dengan json.dumps dan json.loads (atau dump dan load untuk berkas).',
      'Pilih CSV untuk tabel rata dan JSON untuk data bersarang.',
    ],
    tugas: `<p>Tulis fungsi <code>csv_ke_json(teks)</code> yang menerima teks CSV berkolom <code>nama,umur</code>, mengubah <code>umur</code> menjadi bilangan bulat, lalu mengembalikan teks JSON dari list dictionary (tanpa <code>indent</code>).</p>`,
    starter: `import csv
import io
import json

def csv_ke_json(teks):
    return ""

print(csv_ke_json("nama,umur\\nAni,25\\nBudi,31\\n"))
`,
    solution: `import csv
import io
import json

def csv_ke_json(teks):
    baris = list(csv.DictReader(io.StringIO(teks)))
    for b in baris:
        b["umur"] = int(b["umur"])
    return json.dumps(baris)

print(csv_ke_json("nama,umur\\nAni,25\\nBudi,31\\n"))
`,
    test: `import json
hasil = json.loads(csv_ke_json("nama,umur\\nAni,25\\nBudi,31\\n"))
assert hasil == [{"nama": "Ani", "umur": 25}, {"nama": "Budi", "umur": 31}], "umur harus bilangan bulat"
assert json.loads(csv_ke_json("nama,umur\\n")) == [], "tanpa data menghasilkan list kosong"`,
  }),

  'k3-m2-b8': MATERI_KUIS({
    ringkas: 'Membuat rekap nilai siswa dari dictionary berisi list nilai, lengkap dengan rata-rata dan predikat.',
    tugas: `<p>Tulis fungsi <code>rekap(data)</code>. Parameter <code>data</code> adalah dictionary: kunci nama siswa, nilai berupa list nilai ujian. Kembalikan dictionary baru dengan kunci nama siswa dan nilai dictionary <code>{"rata": ..., "predikat": ...}</code>.</p>
<ul>
<li><code>rata</code>: rata-rata nilai, dibulatkan ke 1 desimal.</li>
<li><code>predikat</code>: <code>"A"</code> bila rata-rata (sebelum pembulatan) 85 atau lebih, <code>"B"</code> bila 70 atau lebih, <code>"C"</code> bila 55 atau lebih, selain itu <code>"D"</code>.</li>
<li>Siswa tanpa nilai (list kosong) mendapat <code>rata</code> 0.0 dan predikat <code>"D"</code>.</li>
</ul>`,
    contoh: `<pre><code>rekap({"Ani": [80, 90, 85], "Budi": [60, 50]})
-> {"Ani": {"rata": 85.0, "predikat": "A"},
    "Budi": {"rata": 55.0, "predikat": "C"}}</code></pre>`,
    kriteria: [
      'Fungsi bernama rekap menerima satu parameter data.',
      'Rata-rata dibulatkan ke 1 desimal dan predikat sesuai batas 85, 70, dan 55.',
      'List kosong tidak menyebabkan error dan menghasilkan rata 0.0 dengan predikat D.',
    ],
    penjelasan: `<p>Telusuri <code>data.items()</code>. Untuk tiap siswa, bila listnya kosong beri rata 0.0, bila tidak hitung <code>sum(nilai) / len(nilai)</code>. Predikat ditentukan dari rata-rata <b>asli</b> (sebelum <code>round</code>) lewat rangkaian <code>if</code> dari batas tertinggi ke terendah. Memeriksa list kosong lebih dulu mencegah <code>ZeroDivisionError</code>. Hasil dikumpulkan dalam dictionary baru sehingga data asli tidak berubah.</p>`,
    starter: `def rekap(data):
    hasil = {}
    # telusuri tiap siswa, hitung rata-rata dan predikat
    return hasil

print(rekap({"Ani": [80, 90, 85], "Budi": [60, 50]}))
`,
    solution: `def rekap(data):
    hasil = {}
    for nama, nilai in data.items():
        rata = sum(nilai) / len(nilai) if nilai else 0.0
        if rata >= 85:
            predikat = "A"
        elif rata >= 70:
            predikat = "B"
        elif rata >= 55:
            predikat = "C"
        else:
            predikat = "D"
        hasil[nama] = {"rata": round(rata, 1), "predikat": predikat}
    return hasil

print(rekap({"Ani": [80, 90, 85], "Budi": [60, 50]}))
`,
    test: `assert rekap({"Ani": [80, 90, 85], "Budi": [60, 50]}) == {"Ani": {"rata": 85.0, "predikat": "A"}, "Budi": {"rata": 55.0, "predikat": "C"}}
assert rekap({"Citra": [70, 71]})["Citra"] == {"rata": 70.5, "predikat": "B"}
assert rekap({"Dodi": [84.96, 84.97]})["Dodi"]["predikat"] == "B", "predikat memakai rata-rata sebelum pembulatan"
assert rekap({"Eka": []}) == {"Eka": {"rata": 0.0, "predikat": "D"}}
assert rekap({}) == {}`,
  }),

  'k3-m2-b9': MATERI_KUIS({
    ringkas: 'Membaca data penjualan berformat CSV dan menyusun ringkasannya: omzet, produk terlaris, dan rata-rata per transaksi.',
    tugas: `<p>Tulis fungsi <code>laporan(teks_csv)</code>. Parameter <code>teks_csv</code> berisi CSV dengan kolom <code>produk,jumlah,harga</code> (satu baris per transaksi). Kembalikan tuple <code>(omzet, terlaris, rata_transaksi)</code>:</p>
<ul>
<li><code>omzet</code>: jumlah dari <code>jumlah * harga</code> semua transaksi (bilangan bulat).</li>
<li><code>terlaris</code>: nama produk dengan total <code>jumlah</code> terbanyak.</li>
<li><code>rata_transaksi</code>: omzet dibagi banyaknya transaksi, dibulatkan 1 desimal.</li>
</ul>
<p>Bila tidak ada transaksi kembalikan <code>(0, None, 0.0)</code>. Anggap tidak ada produk dengan jumlah total seri.</p>`,
    contoh: `<pre><code>teks = """produk,jumlah,harga
Kopi,2,18000
Teh,1,15000
Kopi,3,18000
"""
laporan(teks) -> (105000, "Kopi", 35000.0)</code></pre>`,
    kriteria: [
      'Memakai modul csv untuk membaca data (nilai dikonversi ke angka).',
      'Mengembalikan tuple tiga nilai dengan tipe yang benar.',
      'Kasus tanpa transaksi menghasilkan (0, None, 0.0).',
    ],
    penjelasan: `<p>Baca CSV dengan <code>csv.DictReader</code> lalu ubah <code>jumlah</code> dan <code>harga</code> menjadi <code>int</code>. Jumlahkan omzet sambil mengakumulasi total jumlah per produk dalam dictionary dengan pola <code>.get(produk, 0) + jumlah</code>. Produk terlaris dicari dengan <code>max(total, key=total.get)</code>. Rata-rata per transaksi adalah omzet dibagi banyaknya baris, dibulatkan dengan <code>round</code>. Kasus kosong ditangani di awal agar tidak terjadi pembagian dengan nol.</p>`,
    starter: `import csv
import io

def laporan(teks_csv):
    # baca CSV, hitung omzet, produk terlaris, dan rata-rata per transaksi
    return (0, None, 0.0)

teks = """produk,jumlah,harga
Kopi,2,18000
Teh,1,15000
Kopi,3,18000
"""
print(laporan(teks))
`,
    solution: `import csv
import io

def laporan(teks_csv):
    baris = list(csv.DictReader(io.StringIO(teks_csv)))
    if not baris:
        return (0, None, 0.0)
    omzet = 0
    total_jumlah = {}
    for b in baris:
        jumlah, harga = int(b["jumlah"]), int(b["harga"])
        omzet += jumlah * harga
        total_jumlah[b["produk"]] = total_jumlah.get(b["produk"], 0) + jumlah
    terlaris = max(total_jumlah, key=total_jumlah.get)
    return (omzet, terlaris, round(omzet / len(baris), 1))

teks = """produk,jumlah,harga
Kopi,2,18000
Teh,1,15000
Kopi,3,18000
"""
print(laporan(teks))
`,
    test: `teks = "produk,jumlah,harga\\nKopi,2,18000\\nTeh,1,15000\\nKopi,3,18000\\n"
assert laporan(teks) == (105000, "Kopi", 35000.0)
assert laporan("produk,jumlah,harga\\nRoti,1,20000\\n") == (20000, "Roti", 20000.0)
assert laporan("produk,jumlah,harga\\nA,1,10\\nB,5,3\\nA,1,10\\n") == (35, "B", 11.7)
assert laporan("produk,jumlah,harga\\n") == (0, None, 0.0)`,
  }),

  'k3-m2-b10': MATERI_UJIAN([
    { q: 'Setelah a = [1, 2, 3]; b = a; b.append(4), isi list a adalah...',
      options: ['[1, 2, 3]', '[1, 2, 3, 4]', '[4]', 'Error'], answer: 1,
      why: 'b = a membuat dua nama untuk list yang sama, jadi perubahan lewat b tampak di a. Gunakan a.copy() untuk salinan.' },
    { q: 'Perbedaan list.sort() dan sorted(list) adalah...',
      options: ['Tidak ada beda', 'sort() mengubah list asli dan mengembalikan None, sorted() membuat list baru', 'sorted() mengubah list asli', 'sort() hanya untuk angka'], answer: 1,
      why: 'sort() mengurutkan di tempat (mengembalikan None), sedangkan sorted() mengembalikan list baru dan membiarkan yang asli.' },
    { q: 'Manakah yang menghasilkan tuple berisi satu elemen?',
      options: ['(5)', '(5,)', '[5]', '{5}'], answer: 1,
      why: 'Tuple satu elemen butuh koma. (5) hanya angka 5 dalam kurung.' },
    { q: 'Hasil dari {1, 2, 3} & {2, 3, 4} adalah...',
      options: ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1}'], answer: 1,
      why: 'Operator & adalah irisan: elemen yang ada di kedua himpunan, yaitu 2 dan 3.' },
    { q: 'Cara mengambil nilai dictionary dengan nilai bawaan 0 bila kunci tidak ada adalah...',
      options: ['d["x"]', 'd.get("x", 0)', 'd.find("x")', 'd.x'], answer: 1,
      why: '.get(kunci, bawaan) mengembalikan nilai bawaan tanpa KeyError.' },
    { q: 'Hasil dari [n * 2 for n in range(5) if n % 2 == 0] adalah...',
      options: ['[0, 2, 4, 6, 8]', '[0, 4, 8]', '[2, 6]', '[0, 2, 4]'], answer: 1,
      why: 'n genap dari 0 sampai 4 adalah 0, 2, 4 dan masing-masing dikali 2 menjadi 0, 4, 8.' },
    { q: 'sorted(data, key=lambda s: (-s[1], s[0])) mengurutkan data...',
      options: ['Nilai s[1] naik, lalu s[0] turun', 'Nilai s[1] turun, lalu s[0] naik bila s[1] sama', 'Hanya s[0]', 'Acak'], answer: 1,
      why: 'Tanda minus membalik urutan s[1] (turun), dan s[0] dipakai sebagai pemecah seri secara menaik.' },
    { q: 'Mode open() yang menimpa isi berkas lama adalah...',
      options: ['"r"', '"a"', '"w"', '"x+"'], answer: 2,
      why: '"w" membuat berkas baru atau mengosongkan yang sudah ada. "a" menambah di akhir dan "r" hanya membaca.' },
    { q: 'Keuntungan utama memakai blok with saat membuka berkas adalah...',
      options: ['Berkas jadi lebih besar', 'Berkas ditutup otomatis walau terjadi error', 'Berkas tidak bisa dibaca orang lain', 'Python berjalan lebih cepat'], answer: 1,
      why: 'with memastikan berkas tertutup dengan benar di akhir blok, termasuk saat ada error.' },
    { q: 'Data pesanan yang satu pesanan punya banyak item dengan atribut beragam paling cocok disimpan sebagai...',
      options: ['CSV datar', 'JSON', 'Satu string panjang', 'Gambar'], answer: 1,
      why: 'JSON mendukung struktur bersarang (objek di dalam list di dalam objek), sedangkan CSV hanya cocok untuk tabel rata.' },
  ], 'Berinteraksi dengan Data'),
});
