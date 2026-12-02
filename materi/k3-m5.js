// Kelas 3 (Python), Modul 5: Control Flow (4 artikel mendalam + 1 ujian). Butir b5 adalah pelajaran lama (py-3).
Object.assign(window.MATERI, {
  'k3-m5-b1': MATERI_ART({
    tujuan: 'Kamu bisa membuat program yang mengambil keputusan dengan if, elif, dan else, termasuk percabangan bersarang dan pola guard clause.',
    isi: `
<h3>Program yang bisa memilih</h3>
<p>Sejauh ini kode kita berjalan lurus dari atas ke bawah. <b>Percabangan</b> memungkinkan program memilih jalur berdasarkan kondisi. Bentuk dasarnya:</p>
<pre><code>if kondisi_1:
    # jalankan bila kondisi_1 benar
elif kondisi_2:
    # jalankan bila kondisi_1 salah dan kondisi_2 benar
else:
    # jalankan bila semuanya salah</code></pre>
<p>Hanya <b>satu</b> blok yang dijalankan: blok pertama yang kondisinya benar. Bagian <code>elif</code> dan <code>else</code> bersifat opsional, dan <code>elif</code> boleh ada berkali-kali.</p>
<pre class="run"><code>nilai = 78

if nilai &gt;= 85:
    predikat = "A"
elif nilai &gt;= 70:
    predikat = "B"
elif nilai &gt;= 55:
    predikat = "C"
else:
    predikat = "D"
print(f"Nilai {nilai} mendapat predikat {predikat}")</code></pre>
<h3>Urutan kondisi itu penting</h3>
<p>Karena kondisi diperiksa dari atas dan berhenti di yang pertama benar, susun dari yang paling spesifik atau paling ketat. Jika <code>nilai &gt;= 55</code> ditaruh di paling atas, nilai 90 pun mendapat C.</p>
<h3>Percabangan bersarang</h3>
<p>Di dalam sebuah blok kamu boleh menaruh <code>if</code> lain. Gunakan seperlunya karena sarang yang dalam sulit dibaca.</p>
<pre class="run"><code>member = True
belanja = 350000

if belanja &gt;= 100000:
    if member:
        diskon = 0.15
    else:
        diskon = 0.05
else:
    diskon = 0
print("Diskon:", diskon)</code></pre>
<p>Bentuk di atas bisa disederhanakan dengan menggabungkan kondisi memakai <code>and</code>, yang sering lebih mudah dibaca.</p>
<pre class="run"><code>member = True
belanja = 350000
if belanja &gt;= 100000 and member:
    diskon = 0.15
elif belanja &gt;= 100000:
    diskon = 0.05
else:
    diskon = 0
print("Diskon:", diskon)</code></pre>
<h3>Pola guard clause: tangani yang aneh dulu</h3>
<p>Di dalam fungsi, periksa kasus tidak valid atau kasus khusus di awal, lalu <code>return</code> segera. Sisa fungsi bisa ditulis tanpa sarang yang dalam.</p>
<pre class="run"><code>import math

def ongkir(berat_kg, zona):
    if berat_kg &lt;= 0:
        return 0                       # kasus aneh ditangani lebih dulu
    if zona == "lokal":
        tarif = 8000
    elif zona == "nasional":
        tarif = 12000
    else:
        return -1                      # zona tidak dikenal
    return math.ceil(berat_kg) * tarif

print(ongkir(2.3, "lokal"), ongkir(1, "nasional"), ongkir(3, "luar negeri"), ongkir(0, "lokal"))</code></pre>
<h3>Pencocokan pola: match-case (Python 3.10 ke atas)</h3>
<p>Bila satu variabel dibandingkan dengan banyak nilai tetap, <code>match</code> bisa lebih rapi daripada rangkaian <code>elif</code>.</p>
<pre class="run"><code>hari = "sabtu"
match hari:
    case "senin" | "selasa" | "rabu" | "kamis" | "jumat":
        print("hari kerja")
    case "sabtu" | "minggu":
        print("akhir pekan")
    case _:
        print("hari tidak dikenal")</code></pre>
<h3>Kesalahan yang umum</h3>
<ul>
<li>Memakai <code>=</code> alih-alih <code>==</code> dalam kondisi.</li>
<li>Lupa titik dua di akhir baris <code>if</code>/<code>elif</code>/<code>else</code>.</li>
<li>Indentasi tidak konsisten di dalam blok.</li>
<li>Mengira dua <code>if</code> berurutan sama dengan <code>if</code>/<code>elif</code>. Dua <code>if</code> terpisah dievaluasi keduanya, sedangkan <code>elif</code> hanya dievaluasi bila yang sebelumnya salah.</li>
</ul>
<h3>Studi kasus kecil: tarif listrik berdasarkan golongan</h3>
<p>Aplikasi tagihan menentukan tarif per kWh berdasarkan golongan pelanggan: rumah tangga, bisnis, atau industri. Setiap golongan punya cabang sendiri, dan golongan tidak dikenal harus ditolak dengan pesan jelas. Rangkaian <code>if</code>/<code>elif</code>/<code>else</code> dengan guard clause untuk golongan tak dikenal menyelesaikannya dalam sepuluh baris.</p>`,
    ringkasan: [
      'if/elif/else menjalankan hanya satu blok, yaitu yang pertama kondisinya benar, jadi urutan kondisi penting.',
      'Gabungkan kondisi dengan and/or untuk mengurangi sarang, dan gunakan guard clause untuk menangani kasus tidak valid lebih dulu.',
      'match-case (Python 3.10+) merapikan pencocokan satu nilai terhadap banyak pilihan.',
    ],
    tugas: `<p>Tulis fungsi <code>ongkir(berat_kg, zona)</code>: bila <code>berat_kg</code> kurang dari atau sama dengan 0 kembalikan 0; zona <code>"lokal"</code> tarif 8000 per kg, <code>"nasional"</code> 12000 per kg (berat dibulatkan ke atas ke kg penuh); zona lain kembalikan <code>-1</code>.</p>`,
    starter: `import math

def ongkir(berat_kg, zona):
    return None

print(ongkir(2.3, "lokal"))
`,
    solution: `import math

def ongkir(berat_kg, zona):
    if berat_kg <= 0:
        return 0
    if zona == "lokal":
        tarif = 8000
    elif zona == "nasional":
        tarif = 12000
    else:
        return -1
    return math.ceil(berat_kg) * tarif

print(ongkir(2.3, "lokal"))
`,
    test: `assert ongkir(2.3, "lokal") == 24000
assert ongkir(1, "nasional") == 12000
assert ongkir(3, "luar negeri") == -1
assert ongkir(0, "lokal") == 0
assert ongkir(-5, "xxx") == 0, "berat tidak valid ditangani lebih dulu"`,
  }),

  'k3-m5-b2': MATERI_ART({
    tujuan: 'Kamu bisa mengulang pekerjaan dengan for, menelusuri berbagai jenis koleksi, memakai range dan enumerate, dan membangun hasil dengan akumulator.',
    isi: `
<h3>for: untuk setiap elemen</h3>
<p>Perulangan <code>for</code> menjalankan sebuah blok sekali untuk <b>setiap elemen</b> dalam sebuah koleksi. Variabel perulangan menampung elemen saat itu.</p>
<pre class="run"><code>menu = ["nasi goreng", "mie ayam", "sate"]
for hidangan in menu:
    print("Pesanan:", hidangan)

for huruf in "data":
    print(huruf, end=" ")
print()</code></pre>
<h3>range: mengulang sejumlah kali</h3>
<p>Bila kamu hanya butuh mengulang N kali atau butuh nomor urut, pakai <code>range</code>.</p>
<pre class="run"><code>for i in range(3):
    print("Ulangan ke-", i)

for n in range(1, 6):
    print(n, "x 7 =", n * 7)

for hitung_mundur in range(3, 0, -1):
    print(hitung_mundur)</code></pre>
<h3>Akumulator: membangun hasil</h3>
<p>Pola terpenting: siapkan variabel awal sebelum perulangan, lalu perbarui di dalam perulangan.</p>
<pre class="run"><code>belanja = [18000, 15000, 22000, 9000]

total = 0                  # akumulator penjumlahan
jumlah_mahal = 0           # penghitung
for harga in belanja:
    total += harga
    if harga &gt;= 20000:
        jumlah_mahal += 1

print("Total:", total, "| barang mahal:", jumlah_mahal)</code></pre>
<p>Tiga akumulator yang paling umum: penjumlah (mulai 0), penghitung (mulai 0), dan pembangun list (mulai <code>[]</code>).</p>
<h3>Menelusuri dictionary, enumerate, dan zip</h3>
<pre class="run"><code>stok = {"kopi": 50, "teh": 0, "jus": 12}
for nama, jumlah in stok.items():
    if jumlah == 0:
        print(nama, "habis")

nilai = [80, 90, 70]
for urutan, n in enumerate(nilai, start=1):
    print(f"Siswa {urutan}: {n}")

for nama, n in zip(["Ani", "Budi", "Citra"], nilai):
    print(nama, n)</code></pre>
<h3>Perulangan bersarang</h3>
<p>Perulangan di dalam perulangan menjalankan blok dalam sebanyak (iterasi luar x iterasi dalam). Cocok untuk tabel dan kombinasi.</p>
<pre class="run"><code>for baris in range(1, 4):
    for kolom in range(1, 4):
        print(baris * kolom, end="\\t")
    print()

kombinasi = [(a, b) for a in ["S", "M"] for b in ["merah", "biru"]]
print(kombinasi)</code></pre>
<h3>Jangan mengubah list sambil menelusurinya</h3>
<p>Menghapus elemen dari sebuah list sementara kamu menelusurinya menghasilkan perilaku yang membingungkan (elemen terlewat). Bangun list baru, atau telusuri salinannya.</p>
<pre class="run"><code>angka = [1, 2, 3, 4, 5, 6]
genap = [n for n in angka if n % 2 == 0]       # list baru, aman
print(genap)</code></pre>
<h3>Mengapa variabel perulangan "bocor"</h3>
<p>Setelah perulangan selesai, variabel perulangan tetap ada dengan nilai terakhirnya. Biasanya tidak masalah, tetapi jangan bergantung padanya.</p>
<h3>Studi kasus kecil: jumlah kelipatan</h3>
<p>Berapa jumlah semua bilangan kelipatan 3 atau 5 di bawah 20? Telusuri 1 sampai 19, pilih yang memenuhi, jumlahkan.</p>
<pre class="run"><code>total = 0
for n in range(1, 20):
    if n % 3 == 0 or n % 5 == 0:
        total += n
print(total)</code></pre>`,
    ringkasan: [
      'for menelusuri setiap elemen koleksi, dan range menghasilkan deretan angka untuk mengulang N kali.',
      'Pola akumulator (total, penghitung, list hasil) disiapkan sebelum perulangan dan diperbarui di dalamnya.',
      'enumerate memberi nomor urut, zip menggabungkan koleksi, dan jangan mengubah list sambil menelusurinya.',
    ],
    tugas: `<p>Tulis fungsi <code>jumlah_kelipatan(batas, k)</code> yang mengembalikan jumlah semua bilangan kelipatan <code>k</code> dari 1 sampai <code>batas</code> (termasuk <code>batas</code>). Gunakan perulangan <code>for</code>.</p>`,
    starter: `def jumlah_kelipatan(batas, k):
    return 0

print(jumlah_kelipatan(20, 3))
`,
    solution: `def jumlah_kelipatan(batas, k):
    total = 0
    for n in range(1, batas + 1):
        if n % k == 0:
            total += n
    return total

print(jumlah_kelipatan(20, 3))
`,
    test: `assert jumlah_kelipatan(20, 3) == 3 + 6 + 9 + 12 + 15 + 18
assert jumlah_kelipatan(10, 5) == 15
assert jumlah_kelipatan(4, 5) == 0
assert jumlah_kelipatan(0, 3) == 0`,
  }),

  'k3-m5-b3': MATERI_ART({
    tujuan: 'Kamu bisa memakai while untuk mengulang sampai syarat terpenuhi, mengendalikan perulangan dengan break dan continue, dan menghindari perulangan tak berujung.',
    isi: `
<h3>while: selama kondisi benar</h3>
<p>Berbeda dengan <code>for</code> yang mengulang untuk setiap elemen, <code>while</code> mengulang <b>selama sebuah kondisi masih benar</b>. Cocok bila jumlah pengulangan tidak diketahui sebelumnya.</p>
<pre class="run"><code>hitung = 3
while hitung &gt; 0:
    print(hitung)
    hitung -= 1
print("Selesai!")</code></pre>
<p>Tiga unsur yang harus ada: (1) nilai awal sebelum perulangan, (2) kondisi di baris <code>while</code>, dan (3) sesuatu di dalam blok yang <b>mengubah</b> kondisi agar akhirnya salah. Jika lupa unsur ketiga, kamu mendapat perulangan tak berujung (infinite loop).</p>
<h3>Contoh nyata: berapa bulan sampai target tabungan?</h3>
<p>Kita tidak tahu berapa bulan yang dibutuhkan, tetapi tahu kapan berhenti: saat tabungan mencapai target. Itulah kasus ideal untuk <code>while</code>.</p>
<pre class="run"><code>tabungan = 1000000
setoran = 500000
target = 5000000
bulan = 0

while tabungan &lt; target:
    tabungan += setoran
    bulan += 1
print(f"Target tercapai dalam {bulan} bulan, tabungan {tabungan:,}")</code></pre>
<h3>break dan continue</h3>
<ul>
<li><code>break</code>: keluar dari perulangan seketika.</li>
<li><code>continue</code>: lewati sisa blok untuk iterasi ini, lanjut ke iterasi berikutnya.</li>
</ul>
<pre class="run"><code>angka = [4, 7, -1, 9, 12, -5, 3]

for n in angka:
    if n &lt; 0:
        continue            # lewati bilangan negatif
    if n &gt; 10:
        print("ketemu angka besar:", n)
        break               # berhenti, tidak perlu lanjut
    print("proses", n)</code></pre>
<h3>while True dengan break</h3>
<p>Pola umum untuk perulangan yang akhirnya ditentukan dari dalam: mulai dengan <code>while True</code> dan keluar memakai <code>break</code> ketika syarat tercapai.</p>
<pre class="run"><code>antrean = ["Ani", "Budi", "Citra"]
dilayani = []
while True:
    if not antrean:
        break
    dilayani.append(antrean.pop(0))
print(dilayani)</code></pre>
<h3>else pada perulangan</h3>
<p>Blok <code>else</code> pada <code>for</code> atau <code>while</code> dijalankan bila perulangan selesai <b>tanpa</b> tertahan oleh <code>break</code>. Berguna untuk pencarian: "kalau tidak ketemu".</p>
<pre class="run"><code>daftar = [3, 8, 12, 5]
for n in daftar:
    if n % 7 == 0:
        print("ada kelipatan 7:", n)
        break
else:
    print("tidak ada kelipatan 7")</code></pre>
<h3>Menghindari perulangan tak berujung</h3>
<ul>
<li>Pastikan sesuatu di dalam blok mengarahkan kondisi menuju salah.</li>
<li>Waspadai kondisi yang tidak pernah berubah, misalnya lupa <code>hitung -= 1</code>.</li>
<li>Bila terjebak, hentikan eksekusi dengan tombol berhenti atau muat ulang halaman.</li>
<li>Untuk percobaan, tambahkan batas pengaman, misalnya pencacah yang memaksa <code>break</code> setelah 1000 putaran.</li>
</ul>
<h3>for atau while?</h3>
<p>Bila jumlah pengulangan atau koleksinya jelas, pakai <code>for</code>. Bila berhenti berdasarkan kondisi yang berubah di dalam perulangan, pakai <code>while</code>.</p>
<h3>Studi kasus kecil: bunga majemuk</h3>
<p>Berapa tahun uang Rp 10 juta berlipat dua dengan bunga 7 persen per tahun? Tidak ada jumlah tahun yang diketahui, maka <code>while</code>.</p>
<pre class="run"><code>uang = 10_000_000
tahun = 0
while uang &lt; 20_000_000:
    uang *= 1.07
    tahun += 1
print(tahun, "tahun")</code></pre>`,
    ringkasan: [
      'while mengulang selama kondisinya benar, dan blok di dalamnya harus mengarahkan kondisi menjadi salah agar tidak tak berujung.',
      'break keluar dari perulangan, continue melewati sisa iterasi, dan else dijalankan bila perulangan selesai tanpa break.',
      'Pakai for untuk koleksi yang jelas, while untuk berhenti berdasarkan kondisi yang berubah.',
    ],
    tugas: `<p>Tulis fungsi <code>berapa_bulan(awal, setoran, bunga_persen, target)</code>: setiap bulan saldo dikali <code>(1 + bunga_persen / 100)</code> lalu ditambah <code>setoran</code>. Kembalikan jumlah bulan sampai saldo mencapai atau melebihi <code>target</code>. Bila <code>awal</code> sudah memenuhi target, kembalikan 0.</p>`,
    starter: `def berapa_bulan(awal, setoran, bunga_persen, target):
    return 0

print(berapa_bulan(1000000, 500000, 1, 5000000))
`,
    solution: `def berapa_bulan(awal, setoran, bunga_persen, target):
    saldo = awal
    bulan = 0
    while saldo < target:
        saldo = saldo * (1 + bunga_persen / 100) + setoran
        bulan += 1
    return bulan

print(berapa_bulan(1000000, 500000, 1, 5000000))
`,
    test: `def acuan(awal, setoran, bunga, target):
    s, b = awal, 0
    while s < target:
        s = s * (1 + bunga / 100) + setoran
        b += 1
    return b
assert berapa_bulan(1000000, 500000, 1, 5000000) == acuan(1000000, 500000, 1, 5000000)
assert berapa_bulan(1000000, 500000, 1, 5000000) == 8
assert berapa_bulan(6000000, 100, 0, 5000000) == 0, "sudah memenuhi target"
assert berapa_bulan(0, 1000, 0, 5000) == 5`,
  }),

  'k3-m5-b4': MATERI_ART({
    tujuan: 'Kamu menguasai pola algoritma yang sering muncul: menghitung, mencari, mencari nilai ekstrem, memakai flag, dan membangun hasil, lalu menerapkannya pada masalah klasik.',
    isi: `
<h3>Pola yang berulang di mana-mana</h3>
<p>Setelah menguasai <code>if</code>, <code>for</code>, dan <code>while</code>, kamu akan menemukan bahwa banyak masalah terlihat seperti beberapa pola yang itu-itu juga. Mengenali polanya membuat kamu tidak perlu berpikir dari nol setiap kali.</p>
<h3>Pola 1: menjumlahkan dan menghitung</h3>
<pre class="run"><code>nilai = [78, 92, 65, 88, 71, 95]
total = 0
lulus = 0
for n in nilai:
    total += n
    if n &gt;= 75:
        lulus += 1
print("Rata-rata:", total / len(nilai), "| lulus:", lulus)</code></pre>
<h3>Pola 2: mencari nilai terbesar atau terkecil</h3>
<p>Mulai dengan elemen pertama sebagai "calon terbaik", lalu perbarui bila menemukan yang lebih baik. Bagian dalam <code>max()</code> bekerja seperti ini.</p>
<pre class="run"><code>suhu = [31.2, 33.5, 29.8, 34.1, 32.0]
tertinggi = suhu[0]
for s in suhu[1:]:
    if s &gt; tertinggi:
        tertinggi = s
print(tertinggi)</code></pre>
<h3>Pola 3: pencarian dengan flag</h3>
<p>Variabel <code>ditemukan</code> berstatus benar atau salah mencatat apakah sesuatu pernah ditemui.</p>
<pre class="run"><code>kode_valid = ["A1", "B2", "C3"]
masukan = "B2"
ditemukan = False
for k in kode_valid:
    if k == masukan:
        ditemukan = True
        break
print("Kode valid" if ditemukan else "Kode salah")</code></pre>
<h3>Pola 4: menyaring dan membangun list</h3>
<pre class="run"><code>harga = [18000, 5000, 22000, 9000, 25000]
terjangkau = []
for h in harga:
    if h &lt;= 18000:
        terjangkau.append(h)
print(terjangkau)</code></pre>
<h3>Masalah klasik: FizzBuzz</h3>
<p>Untuk angka 1 sampai n: cetak "Fizz" bila kelipatan 3, "Buzz" bila kelipatan 5, "FizzBuzz" bila keduanya, selain itu angkanya. Perhatikan urutan pemeriksaan: kasus keduanya harus diperiksa lebih dulu.</p>
<pre class="run"><code>def fizzbuzz(n):
    hasil = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            hasil.append("FizzBuzz")
        elif i % 3 == 0:
            hasil.append("Fizz")
        elif i % 5 == 0:
            hasil.append("Buzz")
        else:
            hasil.append(str(i))
    return hasil

print(fizzbuzz(15))</code></pre>
<h3>Masalah klasik: bilangan prima</h3>
<p>Bilangan prima hanya habis dibagi 1 dan dirinya sendiri. Cukup periksa pembagi sampai akar kuadratnya: bila ada pembagi, bukan prima.</p>
<pre class="run"><code>def prima(n):
    if n &lt; 2:
        return False
    i = 2
    while i * i &lt;= n:
        if n % i == 0:
            return False
        i += 1
    return True

print([n for n in range(1, 30) if prima(n)])</code></pre>
<h3>Mengasah cara berpikir</h3>
<ol>
<li><b>Pahami masalah</b> dengan contoh kecil yang bisa kamu hitung manual.</li>
<li><b>Pecah</b> menjadi langkah-langkah, kenali polanya (hitung, cari, saring, bangun).</li>
<li><b>Tulis versi paling sederhana</b> yang benar dulu, perbaiki efisiensinya kemudian.</li>
<li><b>Uji</b> dengan kasus biasa, kasus tepi (kosong, satu elemen, nilai batas), dan kasus aneh.</li>
</ol>
<h3>Studi kasus kecil: pemantau stok</h3>
<p>Dari daftar stok produk, sistem harus (1) menghitung berapa produk yang habis, (2) menemukan produk dengan stok terbanyak, dan (3) menandai apakah ada produk yang di bawah batas aman. Ketiganya adalah pola penghitung, nilai ekstrem, dan flag yang baru kamu pelajari, dikerjakan dalam satu perulangan.</p>
<pre class="run"><code>stok = {"kopi": 50, "teh": 0, "jus": 12, "roti": 0, "susu": 4}
habis = 0
terbanyak, nama_terbanyak = -1, None
ada_menipis = False
for nama, jumlah in stok.items():
    if jumlah == 0:
        habis += 1
    elif jumlah &lt; 10:
        ada_menipis = True
    if jumlah &gt; terbanyak:
        terbanyak, nama_terbanyak = jumlah, nama
print(habis, nama_terbanyak, ada_menipis)</code></pre>`,
    ringkasan: [
      'Pola umum: menjumlahkan/menghitung, mencari nilai ekstrem, pencarian dengan flag, serta menyaring dan membangun list.',
      'Masalah klasik seperti FizzBuzz dan bilangan prima melatih urutan kondisi dan penghentian perulangan lebih awal.',
      'Kerjakan masalah dengan contoh kecil, pecah, tulis versi sederhana, lalu uji termasuk kasus tepi.',
    ],
    tugas: `<p>Tulis fungsi <code>daftar_prima(batas)</code> yang mengembalikan list semua bilangan prima dari 2 sampai <code>batas</code> (termasuk <code>batas</code>), terurut naik.</p>`,
    starter: `def daftar_prima(batas):
    return []

print(daftar_prima(30))
`,
    solution: `def daftar_prima(batas):
    hasil = []
    for n in range(2, batas + 1):
        prima = True
        i = 2
        while i * i <= n:
            if n % i == 0:
                prima = False
                break
            i += 1
        if prima:
            hasil.append(n)
    return hasil

print(daftar_prima(30))
`,
    test: `assert daftar_prima(30) == [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
assert daftar_prima(2) == [2]
assert daftar_prima(1) == []
assert daftar_prima(100)[-1] == 97 and len(daftar_prima(100)) == 25`,
  }),

  'k3-m5-b6': MATERI_UJIAN([
    { q: 'Kode if x > 5: ... elif x > 3: ... else: ... akan menjalankan berapa blok?',
      options: ['Semua blok', 'Hanya satu blok, yang pertama kondisinya benar', 'Dua blok', 'Tidak ada'], answer: 1,
      why: 'Pada rangkaian if/elif/else, Python menjalankan paling banyak satu blok: yang pertama kondisinya benar.' },
    { q: 'Mengapa urutan elif penting pada if nilai >= 55 ... elif nilai >= 85 ...?',
      options: ['Tidak penting', 'Karena nilai 90 akan masuk blok pertama (>= 55) dan blok kedua tidak pernah dicapai', 'Karena Python membaca dari bawah', 'Karena elif harus berurutan alfabet'], answer: 1,
      why: 'Kondisi diperiksa dari atas dan berhenti di yang pertama benar. Syarat yang lebih longgar di atas menutup syarat yang lebih ketat di bawahnya.' },
    { q: 'Hasil dari list(range(5, 0, -2)) adalah...',
      options: ['[5, 3, 1]', '[5, 4, 3, 2, 1]', '[0, 2, 4]', '[5, 3, 1, -1]'], answer: 0,
      why: 'Mulai dari 5, turun 2 setiap langkah, berhenti sebelum mencapai 0: 5, 3, 1.' },
    { q: 'Berapa kali baris print("x") dijalankan? for i in range(3): for j in range(2): print("x")',
      options: ['3', '5', '6', '2'], answer: 2,
      why: 'Perulangan luar 3 kali dan di tiap putaran perulangan dalam berjalan 2 kali, sehingga 3 x 2 = 6.' },
    { q: 'Apa yang terjadi pada perulangan while hitung > 0: print(hitung) bila hitung tidak pernah dikurangi?',
      options: ['Berhenti setelah satu kali', 'Perulangan tak berujung', 'Error sintaks', 'Menampilkan nol'], answer: 1,
      why: 'Kondisi tidak pernah berubah menjadi salah, sehingga perulangan berjalan terus tanpa henti.' },
    { q: 'Perbedaan break dan continue adalah...',
      options: ['Tidak ada perbedaan', 'break menghentikan seluruh perulangan, continue melewati sisa iterasi saat itu saja', 'continue menghentikan program', 'break hanya untuk while'], answer: 1,
      why: 'break keluar dari perulangan sepenuhnya, sedangkan continue langsung lanjut ke iterasi berikutnya.' },
    { q: 'Blok else pada perulangan for dijalankan bila...',
      options: ['Perulangan tidak dijalankan sama sekali', 'Perulangan selesai tanpa terhenti oleh break', 'Terjadi error', 'Selalu dijalankan di awal'], answer: 1,
      why: 'else pada perulangan berjalan bila perulangan tuntas secara normal, bukan karena break.' },
    { q: 'Kode berikut menghasilkan apa? total = 0; for n in range(1, 5): total += n; print(total)',
      options: ['10', '15', '4', '5'], answer: 0,
      why: 'range(1, 5) menghasilkan 1, 2, 3, 4 sehingga jumlahnya 10.' },
    { q: 'Untuk mencari nilai terbesar dalam list secara manual, langkah awal yang tepat adalah...',
      options: ['Mulai dengan nilai terbesar = 0 untuk semua kasus', 'Mulai dengan elemen pertama sebagai calon terbesar lalu bandingkan sisanya', 'Mengurutkan list lalu menghapusnya', 'Menjumlahkan semua elemen'], answer: 1,
      why: 'Memulai dari elemen pertama aman untuk semua data, termasuk yang semuanya negatif. Memulai dari 0 akan keliru bila semua nilai negatif.' },
    { q: 'Pada FizzBuzz, mengapa kasus "kelipatan 15" diperiksa lebih dulu?',
      options: ['Agar kode lebih panjang', 'Karena kelipatan 15 juga kelipatan 3 dan 5, sehingga bila diperiksa belakangan tidak akan pernah tercapai', 'Karena 15 angka istimewa', 'Tidak ada alasan'], answer: 1,
      why: 'Angka seperti 15 memenuhi kondisi kelipatan 3 maupun 5. Bila diperiksa lebih dulu, kasus gabungan tertangani dengan benar.' },
  ], 'Control Flow'),
});
