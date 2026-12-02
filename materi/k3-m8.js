// Kelas 3 (Python), Modul 8: Subprogram (4 artikel mendalam + 1 ujian). Butir b5 adalah pelajaran lama (py-4).
Object.assign(window.MATERI, {
  'k3-m8-b1': MATERI_ART({
    tujuan: 'Kamu bisa mendefinisikan fungsi dengan parameter dan nilai kembalian, memberi dokumentasi, dan memecah program menjadi fungsi-fungsi kecil yang masing-masing punya satu tugas.',
    isi: `
<h3>Mengapa fungsi?</h3>
<p>Bayangkan kamu menulis rumus menghitung total belanja berkali-kali di banyak tempat. Bila rumusnya berubah, kamu harus mencarinya satu per satu. <b>Fungsi</b> (subprogram) memecahkan masalah ini: bungkus sekumpulan langkah dengan sebuah nama, lalu panggil nama itu kapan pun dibutuhkan. Manfaatnya:</p>
<ul>
<li><b>Tidak mengulang kode</b>: tulis sekali, pakai berkali-kali.</li>
<li><b>Mudah diubah</b>: perbaikan di satu tempat berlaku di semua pemanggilan.</li>
<li><b>Mudah dibaca</b>: nama fungsi menjelaskan maksudnya.</li>
<li><b>Mudah diuji</b>: fungsi kecil bisa diperiksa sendiri-sendiri.</li>
</ul>
<h3>Membuat dan memanggil fungsi</h3>
<pre class="run"><code>def sapa(nama):
    """Mengembalikan sapaan untuk nama yang diberikan."""
    return "Halo, " + nama + "!"

pesan = sapa("Rina")
print(pesan)
print(sapa("Agus"))</code></pre>
<p>Bagian-bagiannya: kata kunci <code>def</code>, nama fungsi, <b>parameter</b> di dalam kurung (nama untuk masukan), titik dua, lalu isi fungsi yang menjorok. Saat dipanggil, nilai yang kamu berikan disebut <b>argumen</b>. Pernyataan <code>return</code> mengirim hasil kembali kepada pemanggil.</p>
<h3>return dan print itu berbeda</h3>
<p><code>print</code> menampilkan teks ke layar, hasilnya hilang. <code>return</code> mengirim nilai agar bisa dipakai lagi (disimpan, dihitung lebih lanjut, dikirim ke fungsi lain). Fungsi tanpa <code>return</code> otomatis mengembalikan <code>None</code>.</p>
<pre class="run"><code>def luas_a(sisi):
    print(sisi * sisi)          # hanya menampilkan

def luas_b(sisi):
    return sisi * sisi          # mengembalikan nilai

x = luas_a(4)
y = luas_b(4)
print(x, y)                      # None 16
print(luas_b(4) + luas_b(3))     # bisa dipakai lagi</code></pre>
<h3>Mengembalikan beberapa nilai</h3>
<p>Kembalikan tuple, atau dictionary bila ingin tiap nilai punya nama.</p>
<pre class="run"><code>def ringkas_nilai(nilai):
    return {
        "terendah": min(nilai),
        "tertinggi": max(nilai),
        "rata": round(sum(nilai) / len(nilai), 1),
    }

hasil = ringkas_nilai([78, 92, 65, 88])
print(hasil)
print(hasil["rata"])</code></pre>
<h3>Satu fungsi, satu tugas</h3>
<p>Fungsi yang baik melakukan satu hal dan namanya berupa kata kerja yang jelas: <code>hitung_total</code>, <code>validasi_email</code>, <code>buat_laporan</code>. Fungsi yang melakukan banyak hal (menghitung, mencetak, menyimpan sekaligus) sulit diuji dan dipakai ulang. Pecah menjadi fungsi-fungsi kecil yang dirangkai.</p>
<pre class="run"><code>def hitung_subtotal(harga, jumlah):
    return harga * jumlah

def hitung_pajak(subtotal, tarif=0.11):
    return subtotal * tarif

def hitung_total(harga, jumlah):
    subtotal = hitung_subtotal(harga, jumlah)
    return subtotal + hitung_pajak(subtotal)

print(hitung_total(18000, 3))</code></pre>
<h3>Docstring dan nama yang jelas</h3>
<p>Teks dalam tiga tanda kutip di baris pertama fungsi adalah <b>docstring</b>. Ia menjelaskan apa yang dikerjakan fungsi, parameternya, dan nilai kembaliannya. Dokumentasi ini muncul saat kamu memanggil <code>help(nama_fungsi)</code>.</p>
<pre class="run"><code>def rata_rata(angka):
    """Menghitung rata-rata dari sebuah list angka.

    Parameter:
        angka: list bilangan (tidak boleh kosong)
    Mengembalikan:
        rata-rata sebagai float
    """
    return sum(angka) / len(angka)

help(rata_rata)</code></pre>
<h3>Fungsi bisa dipanggil dari fungsi lain</h3>
<p>Fungsi dapat memanggil fungsi lain, dan hasil fungsi bisa langsung menjadi argumen fungsi lain: <code>round(rata_rata([1, 2, 4]), 2)</code>. Beginilah program besar dibangun dari bagian-bagian kecil.</p>
<h3>Studi kasus kecil: validasi dan laporan</h3>
<p>Sebuah program penjualan memerlukan tiga hal: memvalidasi input, menghitung total, dan membuat teks laporan. Ketiganya dibuat sebagai fungsi terpisah. Bila aturan validasi berubah, hanya satu fungsi yang disentuh, dan fungsi lain tetap utuh.</p>`,
    ringkasan: [
      'Fungsi dibuat dengan def, punya parameter, dan mengirim hasil dengan return (tanpa return berarti None).',
      'return menghasilkan nilai yang bisa dipakai lagi, sedangkan print hanya menampilkan.',
      'Fungsi yang baik melakukan satu tugas, bernama jelas, dan diberi docstring.',
    ],
    tugas: `<p>Tulis fungsi <code>ringkas_nilai(nilai)</code> yang mengembalikan dictionary dengan kunci <code>"terendah"</code>, <code>"tertinggi"</code>, dan <code>"rata"</code> (dibulatkan 1 desimal). Untuk list kosong kembalikan dictionary kosong.</p>`,
    starter: `def ringkas_nilai(nilai):
    return {}

print(ringkas_nilai([78, 92, 65, 88]))
`,
    solution: `def ringkas_nilai(nilai):
    """Meringkas list nilai menjadi terendah, tertinggi, dan rata-rata."""
    if not nilai:
        return {}
    return {
        "terendah": min(nilai),
        "tertinggi": max(nilai),
        "rata": round(sum(nilai) / len(nilai), 1),
    }

print(ringkas_nilai([78, 92, 65, 88]))
`,
    test: `assert ringkas_nilai([78, 92, 65, 88]) == {"terendah": 65, "tertinggi": 92, "rata": 80.8}
assert ringkas_nilai([5]) == {"terendah": 5, "tertinggi": 5, "rata": 5.0}
assert ringkas_nilai([]) == {}`,
  }),

  'k3-m8-b2': MATERI_ART({
    tujuan: 'Kamu menguasai berbagai cara menerima parameter: posisi, keyword, nilai bawaan, *args, dan **kwargs, serta menghindari jebakan nilai bawaan yang bisa diubah.',
    isi: `
<h3>Argumen posisi dan keyword</h3>
<p>Argumen bisa diberikan berdasarkan <b>posisi</b> (urutan) atau berdasarkan <b>nama</b> (keyword). Keyword membuat pemanggilan lebih jelas dan urutan tidak lagi penting.</p>
<pre class="run"><code>def tagihan(harga, jumlah, diskon):
    return harga * jumlah * (1 - diskon)

print(tagihan(18000, 3, 0.1))                     # posisi
print(tagihan(jumlah=3, diskon=0.1, harga=18000))  # keyword
print(tagihan(18000, 3, diskon=0.1))               # campuran: posisi dulu</code></pre>
<p>Dalam pemanggilan, argumen posisi harus ditulis sebelum argumen keyword.</p>
<h3>Nilai bawaan (default)</h3>
<p>Parameter boleh diberi nilai bawaan sehingga pemanggil boleh mengabaikannya. Parameter ber-default harus berada di <b>belakang</b> parameter tanpa default.</p>
<pre class="run"><code>def tagihan(harga, jumlah=1, diskon=0.0, ppn=0.11):
    return round(harga * jumlah * (1 - diskon) * (1 + ppn))

print(tagihan(18000))
print(tagihan(18000, 3))
print(tagihan(18000, 3, diskon=0.1))
print(tagihan(18000, ppn=0))</code></pre>
<h3>Jebakan: default yang bisa diubah</h3>
<p>Nilai bawaan dibuat <b>sekali</b> saat fungsi didefinisikan. Bila berupa list atau dictionary yang kemudian diubah, perubahan itu menumpuk di antara pemanggilan.</p>
<pre class="run"><code>def tambah_buruk(item, daftar=[]):         # JANGAN
    daftar.append(item)
    return daftar

print(tambah_buruk("a"))
print(tambah_buruk("b"))                    # ['a', 'b'] : daftar terbawa

def tambah_baik(item, daftar=None):
    if daftar is None:
        daftar = []
    daftar.append(item)
    return daftar

print(tambah_baik("a"))
print(tambah_baik("b"))                     # ['b'] : bersih</code></pre>
<p>Aturannya: untuk default list, dictionary, atau set, pakai <code>None</code> lalu buat objek barunya di dalam fungsi.</p>
<h3>*args: jumlah argumen bebas</h3>
<p>Tanda <code>*</code> di depan nama parameter menangkap semua argumen posisi tambahan ke dalam tuple.</p>
<pre class="run"><code>def total_belanja(*harga):
    return sum(harga)

print(total_belanja(18000, 15000))
print(total_belanja(10000, 20000, 5000, 7500))
print(total_belanja())</code></pre>
<h3>**kwargs: keyword bebas</h3>
<p>Dua tanda bintang menangkap semua argumen keyword tambahan ke dalam dictionary.</p>
<pre class="run"><code>def profil(nama, **info):
    print(nama)
    for kunci, nilai in info.items():
        print(" ", kunci, "=", nilai)

profil("Rina", kota="Bandung", umur=28, hobi="membaca")</code></pre>
<h3>Menggabungkan semuanya</h3>
<p>Urutan yang berlaku dalam definisi: parameter biasa, parameter default, <code>*args</code>, parameter keyword-only, lalu <code>**kwargs</code>.</p>
<pre class="run"><code>def total_belanja(*harga, diskon=0, **catatan):
    total = sum(harga) * (1 - diskon)
    return total, catatan

print(total_belanja(18000, 15000, diskon=0.1, kasir="Sari"))</code></pre>
<p>Parameter setelah <code>*harga</code> (di sini <code>diskon</code>) hanya bisa diberikan lewat nama, sehingga pemanggilan tidak ambigu.</p>
<h3>Membongkar saat memanggil</h3>
<p>Tanda <code>*</code> dan <code>**</code> juga berlaku saat memanggil: membongkar list menjadi argumen posisi dan dictionary menjadi argumen keyword.</p>
<pre class="run"><code>def kotak(panjang, lebar, tinggi):
    return panjang * lebar * tinggi

ukuran = [3, 4, 5]
spesifikasi = {"panjang": 3, "lebar": 4, "tinggi": 5}
print(kotak(*ukuran), kotak(**spesifikasi))</code></pre>
<h3>Studi kasus kecil: fungsi laporan yang fleksibel</h3>
<p>Fungsi pencatat log menerima pesan wajib, tingkat penting bernilai bawaan, dan informasi tambahan apa pun lewat <code>**kwargs</code>. Pemanggil bisa menulis <code>catat("Gagal bayar", tingkat="ERROR", pesanan=1021)</code> tanpa fungsi perlu tahu sebelumnya apa saja informasi tambahan yang akan datang.</p>`,
    ringkasan: [
      'Argumen bisa diberikan berdasarkan posisi atau keyword, dan nilai bawaan membuat parameter opsional.',
      'Jangan memakai list atau dictionary sebagai nilai bawaan; pakai None lalu buat objek baru di dalam fungsi.',
      '*args menangkap argumen posisi ekstra sebagai tuple, **kwargs menangkap keyword ekstra sebagai dictionary.',
    ],
    tugas: `<p>Tulis fungsi <code>total_belanja(*harga, diskon=0)</code> yang mengembalikan jumlah semua harga setelah dikurangi <code>diskon</code> (pecahan 0 sampai 1), dibulatkan ke bilangan bulat dengan <code>round</code>. Tanpa harga, hasilnya 0.</p>`,
    starter: `def total_belanja(*harga, diskon=0):
    return None

print(total_belanja(18000, 15000, diskon=0.1))
`,
    solution: `def total_belanja(*harga, diskon=0):
    return round(sum(harga) * (1 - diskon))

print(total_belanja(18000, 15000, diskon=0.1))
`,
    test: `assert total_belanja(18000, 15000, diskon=0.1) == 29700
assert total_belanja(10000, 20000) == 30000
assert total_belanja() == 0
assert total_belanja(5000, diskon=1) == 0`,
  }),

  'k3-m8-b3': MATERI_ART({
    tujuan: 'Kamu memahami ruang lingkup variabel (scope) dan bisa menulis fungsi rekursif dengan kasus dasar yang benar, termasuk memahami kapan rekursi cocok.',
    isi: `
<h3>Scope: di mana sebuah variabel hidup</h3>
<p>Variabel yang dibuat di dalam fungsi hanya ada di dalam fungsi itu (<b>lokal</b>). Variabel di luar semua fungsi bersifat <b>global</b> dan bisa dibaca dari dalam fungsi. Python mencari nama dengan urutan <b>LEGB</b>: Local (di fungsi), Enclosing (fungsi pembungkus), Global (modul), lalu Built-in.</p>
<pre class="run"><code>PPN = 0.11                    # global (konstanta)

def total(harga):
    subtotal = harga * 2      # lokal, hanya ada di sini
    return subtotal * (1 + PPN)

print(total(10000))
try:
    print(subtotal)
except NameError as e:
    print("Error:", e)</code></pre>
<h3>Mengubah variabel global</h3>
<p>Mengisi nilai ke nama yang sama di dalam fungsi membuat variabel <b>lokal baru</b>, bukan mengubah yang global. Untuk benar-benar mengubah global, perlu kata kunci <code>global</code>. Tetapi praktik ini sebaiknya dihindari karena membuat fungsi sulit dilacak. Lebih baik kirim nilai lewat parameter dan terima lewat <code>return</code>.</p>
<pre class="run"><code>hitung = 0

def tambah_buruk():
    global hitung
    hitung += 1

def tambah_baik(nilai):
    return nilai + 1

tambah_buruk()
print(hitung)
hitung = tambah_baik(hitung)
print(hitung)</code></pre>
<h3>Rekursi: fungsi yang memanggil dirinya</h3>
<p><b>Rekursi</b> memecahkan masalah dengan memecahnya menjadi versi yang lebih kecil dari masalah yang sama. Setiap fungsi rekursif membutuhkan dua bagian:</p>
<ol>
<li><b>Kasus dasar (base case)</b>: kondisi paling sederhana yang dijawab langsung, tanpa memanggil diri sendiri. Tanpanya, rekursi tak pernah berhenti.</li>
<li><b>Kasus rekursif</b>: memanggil diri sendiri dengan masalah yang <b>lebih kecil</b>, mendekati kasus dasar.</li>
</ol>
<pre class="run"><code>def faktorial(n):
    if n &lt;= 1:                     # kasus dasar
        return 1
    return n * faktorial(n - 1)    # kasus rekursif

print(faktorial(5))                # 5 x 4 x 3 x 2 x 1 = 120</code></pre>
<p>Jejak eksekusinya: <code>faktorial(3)</code> menjadi <code>3 * faktorial(2)</code>, lalu <code>3 * 2 * faktorial(1)</code>, lalu <code>3 * 2 * 1</code>. Setiap panggilan menunggu hasil panggilan di bawahnya.</p>
<h3>Rekursi pada struktur bersarang</h3>
<p>Rekursi paling bersinar pada data yang strukturnya bersarang tak tentu kedalamannya, seperti folder di dalam folder, atau list di dalam list.</p>
<pre class="run"><code>def jumlah_bersarang(data):
    total = 0
    for item in data:
        if isinstance(item, list):
            total += jumlah_bersarang(item)    # masuk lebih dalam
        else:
            total += item
    return total

print(jumlah_bersarang([1, [2, 3], [4, [5, 6]], 7]))</code></pre>
<h3>Rekursi lawan perulangan</h3>
<p>Masalah yang bisa diselesaikan rekursi bisa juga diselesaikan perulangan. Pilihlah rekursi bila struktur datanya bersarang atau masalahnya jelas terbagi menjadi bagian-bagian serupa. Untuk hitungan lurus seperti faktorial, perulangan lebih hemat memori.</p>
<pre class="run"><code>def faktorial_loop(n):
    hasil = 1
    for i in range(2, n + 1):
        hasil *= i
    return hasil

print(faktorial_loop(5))</code></pre>
<h3>Jebakan: rekursi terlalu dalam dan terlalu lambat</h3>
<p>Python membatasi kedalaman rekursi (sekitar 1000 tingkat) dan melempar <code>RecursionError</code> bila terlampaui. Dan rekursi yang menghitung ulang bagian yang sama bisa sangat lambat. Contoh Fibonacci naif:</p>
<pre class="run"><code>from functools import lru_cache

def fib_lambat(n):
    return n if n &lt; 2 else fib_lambat(n - 1) + fib_lambat(n - 2)

@lru_cache(maxsize=None)
def fib_cepat(n):
    return n if n &lt; 2 else fib_cepat(n - 1) + fib_cepat(n - 2)

print(fib_lambat(20), fib_cepat(80))</code></pre>
<p><code>lru_cache</code> menyimpan hasil yang sudah dihitung (memoization) sehingga setiap nilai dihitung sekali saja. <code>fib_cepat(80)</code> selesai seketika, sedangkan <code>fib_lambat(80)</code> butuh waktu sangat lama.</p>
<h3>Studi kasus kecil: menghitung ukuran folder</h3>
<p>Folder berisi berkas dan folder lain. Ukuran total adalah ukuran berkas ditambah ukuran tiap sub-folder, yang dihitung dengan cara sama. Itulah bentuk rekursi alami. Kita memodelkannya dengan dictionary: berkas bernilai angka, folder bernilai dictionary.</p>
<pre class="run"><code>def ukuran_total(folder):
    total = 0
    for nama, isi in folder.items():
        total += ukuran_total(isi) if isinstance(isi, dict) else isi
    return total

proyek = {"README.md": 2, "data": {"a.csv": 50, "b.csv": 70}, "kode": {"main.py": 12, "util": {"x.py": 5}}}
print(ukuran_total(proyek), "KB")</code></pre>`,
    ringkasan: [
      'Variabel lokal hanya hidup di dalam fungsi, dan Python mencari nama dengan urutan LEGB.',
      'Hindari mengubah variabel global; kirim nilai lewat parameter dan terima lewat return.',
      'Fungsi rekursif butuh kasus dasar dan langkah yang mendekatinya, dan cocok untuk struktur bersarang.',
    ],
    tugas: `<p>Tulis fungsi rekursif <code>jumlah_bersarang(data)</code> yang menjumlahkan semua angka pada list yang boleh bersarang sedalam apa pun, misalnya <code>[1, [2, [3]], 4]</code> menghasilkan 10. List kosong menghasilkan 0.</p>`,
    starter: `def jumlah_bersarang(data):
    return 0

print(jumlah_bersarang([1, [2, [3]], 4]))
`,
    solution: `def jumlah_bersarang(data):
    total = 0
    for item in data:
        if isinstance(item, list):
            total += jumlah_bersarang(item)
        else:
            total += item
    return total

print(jumlah_bersarang([1, [2, [3]], 4]))
`,
    test: `assert jumlah_bersarang([1, [2, [3]], 4]) == 10
assert jumlah_bersarang([]) == 0
assert jumlah_bersarang([[[[5]]]]) == 5
assert jumlah_bersarang([1, [2, 3], [4, [5, 6]], 7]) == 28`,
  }),

  'k3-m8-b4': MATERI_ART({
    tujuan: 'Kamu memahami bahwa fungsi adalah objek, bisa memakai lambda dan fungsi sebagai argumen, menulis closure, serta memberi petunjuk tipe (type hints).',
    isi: `
<h3>Fungsi adalah objek biasa</h3>
<p>Di Python, fungsi diperlakukan seperti nilai lain: bisa disimpan di variabel, dimasukkan ke list, dikirim sebagai argumen, dan dikembalikan oleh fungsi lain.</p>
<pre class="run"><code>def kuadrat(x):
    return x * x

f = kuadrat                 # tanpa kurung: menyimpan fungsinya, bukan memanggil
print(f(5))

operasi = {"kuadrat": kuadrat, "negatif": lambda x: -x}
for nama, fungsi in operasi.items():
    print(nama, fungsi(4))</code></pre>
<h3>Lambda: fungsi satu baris tanpa nama</h3>
<p><code>lambda parameter: ekspresi</code> membuat fungsi kecil yang langsung mengembalikan hasil ekspresi. Cocok untuk fungsi singkat yang dipakai sekali, misalnya sebagai <code>key</code> pada <code>sorted</code>.</p>
<pre class="run"><code>tambah = lambda a, b: a + b
print(tambah(3, 4))

produk = [("kopi", 18000), ("teh", 15000), ("jus", 20000)]
print(sorted(produk, key=lambda p: p[1]))
print(max(produk, key=lambda p: p[1]))</code></pre>
<p>Bila fungsinya butuh lebih dari satu ekspresi sederhana, tulis dengan <code>def</code> agar mudah dibaca.</p>
<h3>Fungsi sebagai argumen (higher-order function)</h3>
<p>Fungsi yang menerima fungsi lain disebut higher-order function. Pola ini membuat perilaku bisa "disuntikkan".</p>
<pre class="run"><code>def terapkan(data, aturan):
    return [aturan(x) for x in data]

harga = [18000, 15000, 22000]
print(terapkan(harga, lambda h: h * 0.9))
print(terapkan(harga, lambda h: round(h * 1.11)))
print(terapkan(["ani", "budi"], str.upper))</code></pre>
<h3>Closure: fungsi yang mengingat</h3>
<p>Fungsi bisa dibuat di dalam fungsi lain, dan fungsi dalam itu "mengingat" variabel dari fungsi pembungkusnya meski pembungkusnya sudah selesai. Ini disebut <b>closure</b>, dan berguna sebagai "pabrik fungsi".</p>
<pre class="run"><code>def buat_pengali(n):
    def kalikan(x):
        return x * n          # n diingat dari buat_pengali
    return kalikan

kali_dua = buat_pengali(2)
kali_sepuluh = buat_pengali(10)
print(kali_dua(7), kali_sepuluh(7))

def buat_diskon(persen):
    return lambda harga: harga * (1 - persen / 100)

diskon_20 = buat_diskon(20)
print(diskon_20(150000))</code></pre>
<h3>Decorator (sekilas)</h3>
<p>Decorator adalah fungsi yang membungkus fungsi lain untuk menambahkan perilaku (pencatatan, pengukuran waktu, pemeriksaan hak akses) tanpa mengubah isinya. Ditulis dengan tanda <code>@</code> di atas definisi fungsi. Kamu akan menemukannya banyak di pustaka web dan pengujian.</p>
<pre class="run"><code>def catat(fungsi):
    def bungkus(*args, **kwargs):
        print("memanggil", fungsi.__name__, "dengan", args)
        hasil = fungsi(*args, **kwargs)
        print("hasil:", hasil)
        return hasil
    return bungkus

@catat
def jumlah(a, b):
    return a + b

jumlah(3, 4)</code></pre>
<h3>Petunjuk tipe (type hints)</h3>
<p>Kamu bisa menuliskan tipe yang diharapkan pada parameter dan nilai kembalian. Python tidak memaksakannya saat berjalan, tetapi editor dan alat pemeriksa memakainya untuk menangkap kesalahan lebih dini, dan pembaca langsung paham maksud fungsinya.</p>
<pre class="run"><code>def hitung_total(harga: float, jumlah: int = 1, diskon: float = 0.0) -> float:
    """Menghitung total setelah diskon."""
    return harga * jumlah * (1 - diskon)

def nama_terpanjang(daftar: list[str]) -> str:
    return max(daftar, key=len)

print(hitung_total(18000, 3, 0.1))
print(nama_terpanjang(["Ani", "Budi", "Cahyani"]))</code></pre>
<h3>Studi kasus kecil: aturan harga yang bisa diganti</h3>
<p>Toko punya beberapa aturan harga: diskon persen, potongan tetap, atau harga normal. Alih-alih satu fungsi dengan banyak <code>if</code>, tiap aturan dibuat dari pabrik fungsi dan dikirim ke fungsi yang menghitung total. Menambah aturan baru cukup menambah satu fungsi.</p>
<pre class="run"><code>def diskon_persen(p):
    return lambda harga: harga * (1 - p / 100)

def potongan(nominal):
    return lambda harga: max(harga - nominal, 0)

keranjang = [50000, 120000, 8000]
for nama, aturan in [("20%", diskon_persen(20)), ("potong 10rb", potongan(10000))]:
    print(nama, [round(aturan(h)) for h in keranjang])</code></pre>`,
    ringkasan: [
      'Fungsi adalah objek: bisa disimpan di variabel, dikirim sebagai argumen, dan dikembalikan dari fungsi lain.',
      'lambda membuat fungsi satu ekspresi, sedangkan closure adalah fungsi dalam yang mengingat variabel pembungkusnya.',
      'Type hints menjelaskan tipe parameter dan nilai kembalian untuk memudahkan pembaca dan alat pemeriksa.',
    ],
    tugas: `<p>Tulis fungsi <code>buat_pengali(n)</code> yang mengembalikan sebuah <b>fungsi</b> yang menerima satu angka <code>x</code> dan mengembalikan <code>x * n</code>. Contoh: <code>buat_pengali(3)(5)</code> menghasilkan 15.</p>`,
    starter: `def buat_pengali(n):
    return None

kali_tiga = buat_pengali(3)
print(kali_tiga(5) if kali_tiga else None)
`,
    solution: `def buat_pengali(n):
    def kalikan(x):
        return x * n
    return kalikan

kali_tiga = buat_pengali(3)
print(kali_tiga(5))
`,
    test: `kali_tiga = buat_pengali(3)
kali_sepuluh = buat_pengali(10)
assert callable(kali_tiga)
assert kali_tiga(5) == 15
assert kali_sepuluh(5) == 50, "tiap fungsi mengingat n miliknya sendiri"
assert buat_pengali(0)(99) == 0`,
  }),

  'k3-m8-b6': MATERI_UJIAN([
    { q: 'Perbedaan print dan return pada sebuah fungsi adalah...',
      options: ['Sama saja', 'print menampilkan ke layar, return mengirim nilai agar bisa dipakai lagi', 'return menampilkan ke layar', 'print mengakhiri fungsi dan return tidak'], answer: 1,
      why: 'print hanya menampilkan teks, sedangkan return mengembalikan nilai kepada pemanggil untuk dipakai lebih lanjut.' },
    { q: 'Fungsi tanpa pernyataan return mengembalikan...',
      options: ['0', 'None', 'Teks kosong', 'Error'], answer: 1,
      why: 'Fungsi yang selesai tanpa return mengembalikan None secara otomatis.' },
    { q: 'Definisi mana yang valid?',
      options: ['def f(a=1, b):', 'def f(b, a=1):', 'def f(a=1, b=2, c):', 'def f(*, **):'], answer: 1,
      why: 'Parameter ber-default harus berada setelah parameter tanpa default.' },
    { q: 'Mengapa def tambah(x, daftar=[]) berbahaya?',
      options: ['Karena list tidak boleh jadi parameter', 'Karena list bawaan dibuat sekali dan dipakai bersama di semua pemanggilan', 'Karena fungsi akan error', 'Karena default harus berupa angka'], answer: 1,
      why: 'Nilai bawaan dievaluasi sekali saat definisi. List yang diubah akan terbawa antar pemanggilan. Gunakan None lalu buat list baru di dalam fungsi.' },
    { q: 'Pada def f(*args, **kwargs), pemanggilan f(1, 2, a=3) menghasilkan args dan kwargs...',
      options: ['[1, 2] dan {a: 3}', '(1, 2) dan {"a": 3}', '(1, 2, 3) dan {}', '{"a": 3} dan (1, 2)'], answer: 1,
      why: '*args menangkap argumen posisi sebagai tuple, **kwargs menangkap argumen keyword sebagai dictionary.' },
    { q: 'Variabel yang dibuat di dalam fungsi tanpa kata kunci global bersifat...',
      options: ['Global', 'Lokal, hanya ada di dalam fungsi itu', 'Konstan', 'Statis'], answer: 1,
      why: 'Variabel yang diberi nilai di dalam fungsi adalah lokal dan tidak terlihat dari luar fungsi.' },
    { q: 'Dua bagian wajib dalam fungsi rekursif adalah...',
      options: ['Parameter dan return', 'Kasus dasar dan kasus rekursif yang mendekati kasus dasar', 'Perulangan dan percabangan', 'Global dan lokal'], answer: 1,
      why: 'Tanpa kasus dasar, rekursi tidak berhenti. Kasus rekursif harus memperkecil masalah agar akhirnya mencapai kasus dasar.' },
    { q: 'Hasil dari faktorial(4) bila faktorial(n) = 1 jika n <= 1, selain itu n * faktorial(n - 1) adalah...',
      options: ['10', '24', '16', '4'], answer: 1,
      why: 'faktorial(4) = 4 x faktorial(3) = 4 x 3 x 2 x 1 = 24. Kasus dasar n <= 1 menghentikan rekursi.' },
    { q: 'lambda x: x * 2 setara dengan...',
      options: ['def f(x): print(x * 2)', 'def f(x): return x * 2', 'def f(): return 2', 'x = 2'], answer: 1,
      why: 'lambda membuat fungsi yang mengembalikan nilai ekspresinya, setara dengan def dengan satu return.' },
    { q: 'buat_pengali(n) mengembalikan fungsi yang menghitung x * n. Fungsi dalam yang mengingat n disebut...',
      options: ['Rekursi', 'Closure', 'Decorator saja', 'Generator'], answer: 1,
      why: 'Fungsi dalam yang masih mengingat variabel dari fungsi pembungkusnya setelah pembungkus selesai disebut closure.' },
  ], 'Subprogram'),
});
