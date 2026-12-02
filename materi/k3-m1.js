// Kelas 3 (Python), Modul 1: Berkenalan dengan Python (7 artikel + 1 kuis coding + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m1-b1': MATERI_ART({
    tujuan: 'Kamu memahami bagaimana Python bekerja, sifat dasar bahasanya, dan filosofi yang membuat kodenya mudah dibaca.',
    isi: `
<h3>Python adalah bahasa yang diinterpretasi</h3>
<p>Bahasa seperti C harus dikompilasi dulu menjadi berkas yang bisa dijalankan komputer. Python berbeda: sebuah program bernama <b>interpreter</b> membaca kodemu baris demi baris lalu langsung menjalankannya. Di balik layar, kodemu diterjemahkan ke bentuk antara bernama bytecode, tetapi kamu tidak perlu mengurusnya.</p>
<p>Akibat praktisnya: kamu bisa mencoba ide dengan sangat cepat. Tulis, jalankan, lihat hasil, ubah, ulangi.</p>
<h3>Sifat-sifat penting Python</h3>
<ul>
<li><b>Dynamic typing</b>: kamu tidak perlu menyatakan tipe variabel. Python menentukannya dari nilai yang disimpan, dan tipe bisa berganti.</li>
<li><b>Semuanya objek</b>: angka, teks, bahkan fungsi adalah objek yang punya tipe dan kemampuan sendiri.</li>
<li><b>Indentasi bermakna</b>: struktur blok kode ditentukan oleh jorokan (spasi di awal baris), bukan kurung kurawal.</li>
<li><b>Baterai disertakan</b>: pustaka standar sudah menyediakan banyak hal, dari matematika sampai membaca berkas.</li>
</ul>
<h3>Contoh: tipe mengikuti nilai</h3>
<pre class="run"><code>x = 10
print(x, type(x))

x = "sepuluh"          # variabel yang sama boleh menyimpan tipe lain
print(x, type(x))

x = 3.5
print(x, type(x))</code></pre>
<p>Fungsi <code>type()</code> menampilkan tipe sebuah nilai. Kemudahan ini membuat Python ramah pemula, tetapi juga berarti kamu perlu teliti: kesalahan tipe baru ketahuan saat kode dijalankan.</p>
<h3>The Zen of Python</h3>
<p>Komunitas Python punya prinsip desain yang ringkas. Beberapa baris intinya: <i>Beautiful is better than ugly. Simple is better than complex. Readability counts.</i> Prinsip ini menjelaskan mengapa gaya Python mengutamakan kode yang mudah dibaca orang lain.</p>
<pre class="run"><code>import this</code></pre>
<h3>Studi kasus kecil: dua program, satu tujuan</h3>
<p>Misalkan kita ingin menampilkan angka 1 sampai 5. Di banyak bahasa dibutuhkan beberapa baris pengaturan. Di Python cukup:</p>
<pre class="run"><code>for angka in range(1, 6):
    print(angka)</code></pre>
<p>Ringkas dan hampir terbaca seperti bahasa sehari-hari: "untuk setiap angka dalam rentang 1 sampai 5, tampilkan angkanya".</p>`,
    ringkasan: [
      'Python adalah bahasa yang diinterpretasi: kode dibaca dan langsung dijalankan, sehingga eksperimen cepat.',
      'Python memakai dynamic typing, memperlakukan semuanya sebagai objek, dan menjadikan indentasi bagian dari sintaks.',
      'Filosofi Python mengutamakan kode yang sederhana dan mudah dibaca.',
    ],
    tugas: `<p>Lengkapi fungsi <code>nama_tipe(nilai)</code> yang mengembalikan nama tipe dari <code>nilai</code> sebagai teks (misalnya <code>"int"</code>, <code>"str"</code>, <code>"float"</code>). Petunjuk: <code>type(nilai).__name__</code>.</p>`,
    starter: `def nama_tipe(nilai):
    return None

print(nama_tipe(10), nama_tipe("a"), nama_tipe(2.5))
`,
    solution: `def nama_tipe(nilai):
    return type(nilai).__name__

print(nama_tipe(10), nama_tipe("a"), nama_tipe(2.5))
`,
    test: `assert nama_tipe(10) == "int"
assert nama_tipe("a") == "str"
assert nama_tipe(2.5) == "float"
assert nama_tipe(True) == "bool"
assert nama_tipe(None) == "NoneType"`,
  }),

  'k3-m1-b2': MATERI_ART({
    tujuan: 'Kamu memahami sintaks dasar Python: pernyataan, indentasi, komentar, dan docstring, serta bisa menulis blok kode dengan indentasi yang benar.',
    isi: `
<h3>Pernyataan dan baris</h3>
<p>Satu baris biasanya berisi satu <b>pernyataan (statement)</b>, yaitu satu perintah. Tidak perlu titik koma di akhir. Bila satu pernyataan terlalu panjang, boleh dipecah di dalam kurung tanpa tanda khusus.</p>
<pre class="run"><code>total = (150000
         + 25000
         + 8000)
print(total)</code></pre>
<h3>Indentasi: bagian dari bahasa</h3>
<p>Pada Python, blok kode (isi sebuah <code>if</code>, <code>for</code>, atau fungsi) ditandai oleh <b>indentasi</b>: baris yang menjorok masuk dengan jumlah spasi yang sama. Standar yang umum adalah <b>4 spasi</b>. Blok dibuka oleh baris yang berakhir tanda titik dua <code>:</code>.</p>
<pre class="run"><code>jam = 9

if jam &lt; 12:
    print("Selamat pagi")        # menjorok 4 spasi: bagian dari if
    print("Semangat belajar!")   # masih bagian dari if
print("Program selesai")          # tidak menjorok: di luar if</code></pre>
<p>Dua baris pertama dijalankan hanya bila syaratnya benar, sedangkan baris terakhir selalu dijalankan. Jika indentasi tidak konsisten, Python menampilkan <code>IndentationError</code>. Jangan mencampur tab dan spasi.</p>
<h3>Komentar dan docstring</h3>
<ul>
<li><b>Komentar</b> diawali <code>#</code>, untuk penjelasan singkat.</li>
<li><b>Docstring</b> adalah teks dalam tiga tanda kutip di awal fungsi, yang menjelaskan apa yang dilakukan fungsi. Ia bisa dibaca lewat <code>help()</code>.</li>
</ul>
<pre class="run"><code>def luas_persegi(sisi):
    """Menghitung luas persegi dari panjang sisinya."""
    return sisi * sisi

print(luas_persegi(5))
print(luas_persegi.__doc__)</code></pre>
<h3>Hal yang peka huruf besar-kecil</h3>
<p>Python membedakan huruf besar dan kecil: <code>Nama</code> dan <code>nama</code> adalah dua variabel berbeda, dan <code>True</code> tidak sama dengan <code>true</code>. Banyak kesalahan pemula berawal dari sini.</p>
<h3>Studi kasus kecil: salah indentasi</h3>
<p>Perhatikan dua kode berikut. Keduanya sama kecuali satu baris yang menjorok. Pada yang pertama, pesan "diskon" hanya tampil untuk belanja besar. Pada yang kedua (baris dijorokkan keluar), pesan selalu tampil dan jadi menyesatkan. Satu spasi bisa mengubah perilaku program, jadi biasakan memeriksa indentasi saat hasil tidak sesuai harapan.</p>
<pre class="run"><code>belanja = 80000
if belanja &gt;= 100000:
    print("Dapat diskon")
print("Terima kasih")</code></pre>`,
    ringkasan: [
      'Satu baris berisi satu pernyataan, tanpa titik koma, dan boleh dipecah di dalam kurung.',
      'Indentasi (disarankan 4 spasi) menentukan blok kode, dan blok dibuka dengan titik dua.',
      'Python peka huruf besar-kecil, dan docstring menjelaskan fungsi.',
    ],
    tugas: `<p>Tulis fungsi <code>ucapan(jam)</code>: bila <code>jam</code> kurang dari 12 kembalikan <code>"Selamat pagi"</code>, bila kurang dari 18 kembalikan <code>"Selamat siang"</code>, selain itu <code>"Selamat malam"</code>. Perhatikan indentasi tiap blok.</p>`,
    starter: `def ucapan(jam):
    # tulis if / elif / else dengan indentasi yang benar
    return None

print(ucapan(9), ucapan(14), ucapan(20))
`,
    solution: `def ucapan(jam):
    if jam < 12:
        return "Selamat pagi"
    elif jam < 18:
        return "Selamat siang"
    else:
        return "Selamat malam"

print(ucapan(9), ucapan(14), ucapan(20))
`,
    test: `assert ucapan(9) == "Selamat pagi"
assert ucapan(12) == "Selamat siang", "jam 12 sudah bukan pagi"
assert ucapan(17) == "Selamat siang"
assert ucapan(18) == "Selamat malam"`,
  }),

  'k3-m1-b3': MATERI_ART({
    tujuan: 'Kamu bisa membuat dan memakai variabel dengan nama yang baik, serta memahami penugasan berganda dan penukaran nilai.',
    isi: `
<h3>Variabel: nama untuk sebuah nilai</h3>
<p>Variabel adalah <b>nama</b> yang menunjuk ke sebuah nilai di memori. Gunakan tanda sama dengan <code>=</code> untuk membuatnya. Bacalah sebagai "simpan nilai di kanan ke nama di kiri", bukan "sama dengan" matematika.</p>
<pre class="run"><code>harga = 15000
jumlah = 3
total = harga * jumlah
print("Total:", total)

jumlah = jumlah + 1       # nilai lama dipakai, hasilnya disimpan kembali
total = harga * jumlah
print("Setelah tambah satu:", total)</code></pre>
<h3>Aturan dan kebiasaan penamaan</h3>
<ul>
<li>Boleh berisi huruf, angka, dan underscore, tetapi <b>tidak boleh diawali angka</b> dan tidak boleh berisi spasi.</li>
<li>Tidak boleh memakai kata kunci Python seperti <code>if</code>, <code>for</code>, <code>class</code>, atau <code>True</code>.</li>
<li>Gaya yang lazim: <b>snake_case</b> (huruf kecil dengan underscore), misalnya <code>total_belanja</code>.</li>
<li>Pilih nama yang menjelaskan isinya: <code>harga_satuan</code> lebih baik daripada <code>x</code> atau <code>hs</code>.</li>
<li>Konstanta (nilai tetap) ditulis kapital: <code>PPN = 0.11</code>.</li>
</ul>
<h3>Penugasan berganda</h3>
<p>Python membolehkan beberapa penugasan sekaligus.</p>
<pre class="run"><code>panjang, lebar = 8, 5          # dua variabel sekaligus
a = b = 0                       # keduanya diisi nol
print(panjang * lebar, a, b)</code></pre>
<h3>Menukar nilai tanpa variabel bantu</h3>
<p>Di bahasa lain, menukar dua nilai butuh variabel sementara. Python cukup satu baris.</p>
<pre class="run"><code>kiri, kanan = "A", "B"
kiri, kanan = kanan, kiri
print(kiri, kanan)</code></pre>
<h3>Variabel menunjuk, bukan mengandung</h3>
<p>Ketika kamu menulis <code>b = a</code> untuk list, kedua nama menunjuk ke objek yang sama. Perubahan lewat satu nama tampak di nama lain. Kita akan bertemu hal ini lagi saat membahas list.</p>
<pre class="run"><code>a = [1, 2, 3]
b = a
b.append(4)
print(a)             # a ikut berubah, karena a dan b menunjuk ke list yang sama</code></pre>`,
    ringkasan: [
      'Variabel adalah nama yang menunjuk ke sebuah nilai, dibuat dengan tanda = .',
      'Gunakan snake_case dan nama yang menjelaskan isi, hindari kata kunci Python dan awalan angka.',
      'Python mendukung penugasan berganda dan penukaran nilai a, b = b, a.',
    ],
    tugas: `<p>Variabel <code>pertama</code> berisi <code>"merah"</code> dan <code>kedua</code> berisi <code>"biru"</code>. Tukar isinya dalam satu baris tanpa variabel tambahan.</p>`,
    starter: `pertama = "merah"
kedua = "biru"
# tukar isi keduanya

print(pertama, kedua)
`,
    solution: `pertama = "merah"
kedua = "biru"
pertama, kedua = kedua, pertama

print(pertama, kedua)
`,
    test: `assert pertama == "biru" and kedua == "merah", "isi keduanya harus bertukar"`,
  }),

  'k3-m1-b4': MATERI_ART({
    tujuan: 'Kamu mengenal tipe data dasar Python, bisa mengubah antar tipe, dan memahami jebakan pada bilangan desimal.',
    isi: `
<h3>Tipe data dasar</h3>
<ul>
<li><code>int</code>: bilangan bulat (<code>5</code>, <code>-12</code>). Ukurannya tak dibatasi.</li>
<li><code>float</code>: bilangan desimal (<code>3.14</code>, <code>2.5e3</code>).</li>
<li><code>str</code>: teks, dalam kutip tunggal atau ganda.</li>
<li><code>bool</code>: <code>True</code> atau <code>False</code>.</li>
<li><code>NoneType</code>: nilai khusus <code>None</code> yang berarti "tidak ada nilai".</li>
</ul>
<pre class="run"><code>for nilai in [42, 3.14, "Jakarta", True, None]:
    print(repr(nilai), "->", type(nilai).__name__)</code></pre>
<h3>Konversi tipe</h3>
<p>Fungsi <code>int()</code>, <code>float()</code>, <code>str()</code>, dan <code>bool()</code> mengubah nilai antar tipe. Ini sering dibutuhkan, misalnya ketika data dibaca dari berkas selalu berupa teks.</p>
<pre class="run"><code>teks = "15000"
harga = int(teks)             # teks -> bilangan bulat
print(harga + 5000)

print(float("3.5") * 2)
print("Total: " + str(25000))    # angka -> teks agar bisa digabung
print(int(7.9))                  # int memotong desimal, tidak membulatkan
print(bool(0), bool(""), bool("a"), bool([]))</code></pre>
<p>Nilai yang dianggap <b>falsy</b> (dibaca False) antara lain <code>0</code>, <code>0.0</code>, teks kosong <code>""</code>, list kosong <code>[]</code>, dan <code>None</code>. Selainnya <b>truthy</b>.</p>
<h3>Jebakan: bilangan desimal tidak persis</h3>
<p>Komputer menyimpan float dalam bentuk biner sehingga beberapa pecahan desimal hanya perkiraan.</p>
<pre class="run"><code>print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)</code></pre>
<p>Karena itu, membandingkan float dengan <code>==</code> sebaiknya dihindari. Gunakan pembulatan atau toleransi (<code>abs(a - b) &lt; 1e-9</code>). Untuk uang, pertimbangkan menyimpan dalam satuan terkecil (rupiah bulat) atau modul <code>decimal</code>.</p>
<h3>Format angka sebagai rupiah</h3>
<p>Spesifikasi format <code>:,</code> menyisipkan pemisah ribuan berupa koma. Orang Indonesia memakai titik, jadi kita tukar tanda tersebut.</p>
<pre class="run"><code>angka = 1500000
teks = f"{angka:,}"                    # '1,500,000'
rupiah = "Rp " + teks.replace(",", ".")
print(rupiah)</code></pre>`,
    ringkasan: [
      'Tipe dasar: int, float, str, bool, dan None, dan type() menunjukkan tipenya.',
      'int(), float(), str(), dan bool() mengubah tipe, sedangkan int memotong desimal bukan membulatkan.',
      'Float tidak persis (0.1 + 0.2 bukan tepat 0.3), jadi hindari membandingkannya dengan ==.',
    ],
    tugas: `<p>Tulis fungsi <code>format_rupiah(angka)</code> yang mengembalikan teks seperti <code>"Rp 1.500.000"</code> (pemisah ribuan titik) untuk bilangan bulat <code>angka</code>.</p>`,
    starter: `def format_rupiah(angka):
    return None

print(format_rupiah(1500000))
`,
    solution: `def format_rupiah(angka):
    return "Rp " + f"{angka:,}".replace(",", ".")

print(format_rupiah(1500000))
`,
    test: `assert format_rupiah(1500000) == "Rp 1.500.000"
assert format_rupiah(25000) == "Rp 25.000"
assert format_rupiah(500) == "Rp 500"
assert format_rupiah(0) == "Rp 0"`,
  }),

  'k3-m1-b5': MATERI_ART({
    tujuan: 'Kamu menguasai operator aritmetika Python, urutan prioritasnya, dan bisa memakai divmod untuk memecah satuan.',
    isi: `
<h3>Operator aritmetika</h3>
<table>
<tr><th>Operator</th><th>Arti</th><th>Contoh</th><th>Hasil</th></tr>
<tr><td><code>+</code></td><td>tambah</td><td><code>7 + 2</code></td><td>9</td></tr>
<tr><td><code>-</code></td><td>kurang</td><td><code>7 - 2</code></td><td>5</td></tr>
<tr><td><code>*</code></td><td>kali</td><td><code>7 * 2</code></td><td>14</td></tr>
<tr><td><code>/</code></td><td>bagi (selalu float)</td><td><code>7 / 2</code></td><td>3.5</td></tr>
<tr><td><code>//</code></td><td>bagi bulat (floor)</td><td><code>7 // 2</code></td><td>3</td></tr>
<tr><td><code>%</code></td><td>sisa bagi (modulus)</td><td><code>7 % 2</code></td><td>1</td></tr>
<tr><td><code>**</code></td><td>pangkat</td><td><code>7 ** 2</code></td><td>49</td></tr>
</table>
<pre class="run"><code>print(7 + 2, 7 - 2, 7 * 2)
print(7 / 2, 7 // 2, 7 % 2, 7 ** 2)
print(-7 // 2, -7 % 2)       # pembagian bulat membulatkan ke bawah</code></pre>
<h3>Urutan prioritas</h3>
<p>Seperti matematika: kurung lebih dulu, lalu pangkat, lalu kali/bagi, terakhir tambah/kurang. Operator dengan prioritas sama dievaluasi dari kiri ke kanan.</p>
<pre class="run"><code>print(2 + 3 * 4)        # 14, bukan 20
print((2 + 3) * 4)      # 20
print(2 ** 3 ** 2)      # 512: pangkat dievaluasi dari kanan
print(10 - 4 - 3)       # 3: dari kiri ke kanan</code></pre>
<h3>Kegunaan // dan % dalam kehidupan nyata</h3>
<p>Pasangan <code>//</code> dan <code>%</code> sangat berguna untuk memecah satuan. Misalnya mengubah 3725 detik menjadi jam, menit, dan detik:</p>
<pre class="run"><code>total_detik = 3725
jam = total_detik // 3600
sisa = total_detik % 3600
menit = sisa // 60
detik = sisa % 60
print(jam, menit, detik)</code></pre>
<p>Python menyediakan <code>divmod(a, b)</code> yang mengembalikan hasil bagi dan sisanya sekaligus, sehingga kode di atas bisa lebih ringkas.</p>
<pre class="run"><code>jam, sisa = divmod(3725, 3600)
menit, detik = divmod(sisa, 60)
print(jam, menit, detik)</code></pre>
<h3>Operator penugasan gabungan</h3>
<p><code>x += 5</code> artinya <code>x = x + 5</code>. Ada juga <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, dan <code>**=</code>.</p>
<pre class="run"><code>saldo = 100000
saldo += 25000
saldo -= 10000
saldo *= 1.02       # bunga 2 persen
print(saldo)</code></pre>
<h3>Genap atau ganjil, kelipatan</h3>
<p>Operator <code>%</code> juga dipakai untuk memeriksa pembagian: <code>n % 2 == 0</code> berarti genap, dan <code>n % 7 == 0</code> berarti kelipatan 7.</p>`,
    ringkasan: [
      'Operator: + - * / // % **, dengan / selalu menghasilkan float dan // membulatkan ke bawah.',
      'Prioritas: kurung, pangkat, kali dan bagi, lalu tambah dan kurang.',
      'divmod dan // dengan % memecah satuan (misalnya detik menjadi jam, menit, detik).',
    ],
    tugas: `<p>Tulis fungsi <code>pecah_waktu(detik)</code> yang mengembalikan tuple <code>(jam, menit, detik)</code>. Contoh: <code>pecah_waktu(3725)</code> menghasilkan <code>(1, 2, 5)</code>.</p>`,
    starter: `def pecah_waktu(detik):
    return None

print(pecah_waktu(3725))
`,
    solution: `def pecah_waktu(detik):
    jam, sisa = divmod(detik, 3600)
    menit, dtk = divmod(sisa, 60)
    return (jam, menit, dtk)

print(pecah_waktu(3725))
`,
    test: `assert pecah_waktu(3725) == (1, 2, 5)
assert pecah_waktu(59) == (0, 0, 59)
assert pecah_waktu(3600) == (1, 0, 0)
assert pecah_waktu(0) == (0, 0, 0)`,
  }),

  'k3-m1-b6': MATERI_ART({
    tujuan: 'Kamu bisa mengakses bagian teks dengan indeks dan slicing, memakai metode string yang umum, dan menyusun teks dengan f-string.',
    isi: `
<h3>String adalah urutan karakter</h3>
<p>Teks di Python bertipe <code>str</code> dan <b>tidak bisa diubah (immutable)</b>: setiap operasi menghasilkan teks baru. Setiap karakter punya nomor urut (indeks) yang dimulai dari 0. Indeks negatif menghitung dari belakang.</p>
<pre class="run"><code>kata = "Python"
print(kata[0], kata[1], kata[-1])
print(len(kata))</code></pre>
<h3>Slicing: mengambil potongan</h3>
<p>Bentuknya <code>teks[awal:akhir:langkah]</code>. Indeks <code>awal</code> ikut, <code>akhir</code> <b>tidak</b> ikut.</p>
<pre class="run"><code>kata = "Python"
print(kata[0:2])      # Py
print(kata[2:])       # thon
print(kata[:3])       # Pyt
print(kata[::2])      # Pto : loncat 2
print(kata[::-1])     # nohtyP : dibalik</code></pre>
<h3>Metode string yang sering dipakai</h3>
<pre class="run"><code>nama = "  budi santoso  "
print(nama.strip())               # buang spasi di tepi
print(nama.strip().title())       # Budi Santoso
print(nama.upper(), "|", nama.lower())
print("a,b,c".split(","))         # ['a', 'b', 'c']
print("-".join(["2024", "05", "17"]))
print("kopi susu".replace("susu", "hitam"))
print("kopi".startswith("ko"), "kopi".endswith("pi"))
print("banana".count("a"), "banana".find("n"))</code></pre>
<p>Ingat: semua metode ini mengembalikan teks baru, teks asli tidak berubah. Jadi hasilnya perlu disimpan: <code>nama = nama.strip()</code>.</p>
<h3>f-string: menyisipkan nilai ke teks</h3>
<p>Awali teks dengan <code>f</code> dan taruh ekspresi di dalam kurung kurawal. Ini cara paling rapi menyusun teks.</p>
<pre class="run"><code>produk = "Kopi Susu"
harga = 18000
jumlah = 3
print(f"{produk} x {jumlah} = Rp {harga * jumlah:,}")
print(f"Diskon: {0.15:.0%}")
print(f"{'rata kiri':&lt;12}|{'tengah':^10}|{'kanan':&gt;8}")</code></pre>
<h3>Mengecek isi teks</h3>
<p>Operator <code>in</code> memeriksa apakah sepotong teks ada di dalam teks lain, dan metode <code>isdigit()</code>, <code>isalpha()</code> memeriksa jenis karakter.</p>
<pre class="run"><code>email = "ani@mail.com"
print("@" in email)
print("2024".isdigit(), "20a4".isdigit())</code></pre>
<h3>Studi kasus kecil: membuat inisial</h3>
<p>Dari "Ani Wijaya Kusuma" kita ingin "AWK". Pecah nama dengan <code>split()</code>, ambil huruf pertama tiap kata, lalu gabungkan.</p>
<pre class="run"><code>nama = "Ani Wijaya Kusuma"
inisial = "".join(kata[0] for kata in nama.split())
print(inisial)</code></pre>`,
    ringkasan: [
      'String berindeks mulai 0, mendukung indeks negatif dan slicing [awal:akhir:langkah], dan tidak bisa diubah.',
      'Metode umum: strip, upper, lower, title, split, join, replace, startswith, endswith, count, find.',
      'f-string menyisipkan ekspresi ke teks dengan spesifikasi format seperti :, dan :.0%.',
    ],
    tugas: `<p>Tulis fungsi <code>inisial(nama_lengkap)</code> yang mengembalikan huruf pertama tiap kata dalam huruf besar. Contoh: <code>inisial("ani wijaya kusuma")</code> menghasilkan <code>"AWK"</code>.</p>`,
    starter: `def inisial(nama_lengkap):
    return None

print(inisial("ani wijaya kusuma"))
`,
    solution: `def inisial(nama_lengkap):
    return "".join(kata[0].upper() for kata in nama_lengkap.split())

print(inisial("ani wijaya kusuma"))
`,
    test: `assert inisial("ani wijaya kusuma") == "AWK"
assert inisial("Budi") == "B"
assert inisial("  siti   nur  ") == "SN", "spasi berlebih tidak boleh mengganggu"`,
  }),

  'k3-m1-b7': MATERI_ART({
    tujuan: 'Kamu bisa mengatur keluaran program dengan print dan spesifikasi format, serta menyusun teks berformat rapi seperti struk.',
    isi: `
<h3>print dan pengaturannya</h3>
<p>Kamu sudah memakai <code>print</code>. Dua pengaturan yang perlu diingat: <code>sep</code> (pemisah antar nilai, bawaan spasi) dan <code>end</code> (penutup baris, bawaan baris baru).</p>
<pre class="run"><code>print("Senin", "Selasa", "Rabu", sep=" | ")
print("Mengunduh", end="")
print("...", end="")
print(" selesai")
print("Baris 1\\nBaris 2")        # \\n adalah baris baru
print("Kolom A\\tKolom B")        # \\t adalah tab</code></pre>
<h3>Spesifikasi format di dalam f-string</h3>
<p>Setelah tanda titik dua di dalam kurung kurawal, kamu bisa mengatur lebar, perataan, dan jumlah desimal.</p>
<ul>
<li><code>:&gt;8</code> rata kanan dengan lebar 8, <code>:&lt;8</code> rata kiri, <code>:^8</code> di tengah.</li>
<li><code>:.2f</code> dua angka di belakang koma.</li>
<li><code>:,</code> pemisah ribuan.</li>
<li><code>:05d</code> bilangan bulat selebar 5, dilengkapi nol di depan.</li>
<li><code>:.1%</code> persentase satu desimal.</li>
</ul>
<pre class="run"><code>pi = 3.14159265
print(f"{pi:.2f}")
print(f"{42:05d}")
print(f"{1234567:,}")
print(f"{0.256:.1%}")
print(f"[{'kiri':&lt;8}] [{'kanan':&gt;8}] [{'tengah':^8}]")</code></pre>
<h3>Contoh: struk belanja sederhana</h3>
<p>Dengan pengaturan lebar, kolom pada struk menjadi sejajar.</p>
<pre class="run"><code>belanja = [("Kopi Susu", 2, 18000), ("Roti Bakar", 1, 20000), ("Es Jeruk", 3, 12000)]

print(f"{'Item':&lt;12}{'Qty':&gt;4}{'Subtotal':&gt;12}")
print("-" * 28)
total = 0
for nama, qty, harga in belanja:
    subtotal = qty * harga
    total += subtotal
    print(f"{nama:&lt;12}{qty:&gt;4}{subtotal:&gt;12,}")
print("-" * 28)
print(f"{'TOTAL':&lt;16}{total:&gt;12,}")</code></pre>
<h3>Metode format() dan operator %</h3>
<p>Kamu akan menemukan dua cara lama di kode orang lain: <code>"{} x {}".format(a, b)</code> dan <code>"%s x %d" % (a, b)</code>. Keduanya masih bekerja, tetapi f-string lebih mudah dibaca dan lebih cepat, jadi gunakan f-string untuk kode baru.</p>
<h3>Catatan: input dari pengguna</h3>
<p>Fungsi <code>input()</code> membaca ketikan pengguna di terminal. Pada editor web ini kita memakai fungsi dan variabel sebagai pengganti masukan. Hasil <code>input()</code> selalu bertipe teks, sehingga perlu diubah dengan <code>int()</code> atau <code>float()</code> bila ingin dihitung.</p>`,
    ringkasan: [
      'print memiliki pengaturan sep dan end, dan escape \\n serta \\t mengatur baris baru dan tab.',
      'Spesifikasi format f-string mengatur lebar, perataan, desimal, ribuan, dan persentase.',
      'Dengan lebar kolom yang tetap, keluaran seperti struk menjadi rapi dan sejajar.',
    ],
    tugas: `<p>Tulis fungsi <code>baris_struk(nama, qty, harga)</code> yang mengembalikan teks dengan <code>nama</code> rata kiri selebar 12, <code>qty</code> rata kanan selebar 4, dan <code>qty * harga</code> rata kanan selebar 10 dengan pemisah ribuan koma. Contoh: <code>baris_struk("Kopi", 2, 18000)</code> menghasilkan <code>"Kopi           2    36,000"</code>.</p>`,
    starter: `def baris_struk(nama, qty, harga):
    return None

print(baris_struk("Kopi", 2, 18000))
`,
    solution: `def baris_struk(nama, qty, harga):
    return f"{nama:<12}{qty:>4}{qty * harga:>10,}"

print(baris_struk("Kopi", 2, 18000))
`,
    test: `assert baris_struk("Kopi", 2, 18000) == "Kopi           2    36,000", "lebar kolom: 12, 4, dan 10"
assert baris_struk("Roti Bakar", 1, 20000) == "Roti Bakar     1    20,000"
assert len(baris_struk("A", 1, 1)) == 26`,
  }),

  'k3-m1-b8': MATERI_KUIS({
    ringkas: 'Menghitung tagihan listrik berjenjang dengan operator, variabel, dan percabangan sederhana.',
    tugas: `<p>PLN memakai tarif berjenjang. Tulis fungsi <code>hitung_tagihan(kwh)</code> yang mengembalikan total tagihan (bilangan bulat rupiah) untuk pemakaian <code>kwh</code> (bilangan bulat tidak negatif) dengan aturan berikut:</p>
<ul>
<li>100 kWh pertama: Rp 1.500 per kWh.</li>
<li>Kelebihan dari 100 sampai 200 kWh: Rp 2.000 per kWh.</li>
<li>Kelebihan di atas 200 kWh: Rp 2.500 per kWh.</li>
<li>Biaya admin tetap Rp 3.000 untuk setiap tagihan (termasuk pemakaian 0 kWh).</li>
</ul>`,
    contoh: `<pre><code>hitung_tagihan(0)   -> 3000
hitung_tagihan(50)  -> 78000      # 50 x 1500 + 3000
hitung_tagihan(150) -> 253000     # 100 x 1500 + 50 x 2000 + 3000
hitung_tagihan(250) -> 478000     # 150000 + 200000 + 50 x 2500 + 3000</code></pre>`,
    kriteria: [
      'Fungsi bernama hitung_tagihan menerima satu parameter kwh.',
      'Mengembalikan bilangan bulat yang benar untuk lima kasus uji (0, 50, 100, 150, 250 kWh).',
      'Biaya admin Rp 3.000 selalu ditambahkan.',
    ],
    penjelasan: `<p>Pecah pemakaian menjadi tiga jenjang. Jenjang 1 adalah <code>min(kwh, 100)</code>. Jenjang 2 adalah bagian yang melebihi 100 tetapi paling banyak 100 kWh lagi: <code>min(max(kwh - 100, 0), 100)</code>. Jenjang 3 adalah sisa di atas 200: <code>max(kwh - 200, 0)</code>. Kalikan tiap jenjang dengan tarifnya, jumlahkan, lalu tambah admin. Memakai <code>min</code> dan <code>max</code> menghindari <code>if</code> berlapis, dan hasilnya otomatis benar untuk batas 100 dan 200.</p>`,
    starter: `def hitung_tagihan(kwh):
    # jenjang 1: 100 kWh pertama @1500
    # jenjang 2: 100 kWh berikutnya @2000
    # jenjang 3: sisanya @2500
    # tambah admin 3000
    return 0

print(hitung_tagihan(150))
`,
    solution: `def hitung_tagihan(kwh):
    jenjang1 = min(kwh, 100)
    jenjang2 = min(max(kwh - 100, 0), 100)
    jenjang3 = max(kwh - 200, 0)
    return jenjang1 * 1500 + jenjang2 * 2000 + jenjang3 * 2500 + 3000

print(hitung_tagihan(150))
`,
    test: `assert hitung_tagihan(0) == 3000, "0 kWh: hanya admin"
assert hitung_tagihan(50) == 78000
assert hitung_tagihan(100) == 153000
assert hitung_tagihan(150) == 253000
assert hitung_tagihan(250) == 128000 + 350000, "250 kWh = 100x1500 + 100x2000 + 50x2500 + 3000"`,
  }),

  'k3-m1-b9': MATERI_UJIAN([
    { q: 'Python disebut bahasa yang diinterpretasi. Artinya...',
      options: ['Kode harus dikompilasi lebih dulu ke berkas terpisah', 'Interpreter membaca dan menjalankan kode baris demi baris', 'Python hanya jalan di browser', 'Python tidak butuh komputer'], answer: 1,
      why: 'Interpreter menjalankan kode secara langsung tanpa langkah kompilasi manual, sehingga eksperimen cepat.' },
    { q: 'Apa yang menandai sebuah blok kode di Python?',
      options: ['Kurung kurawal', 'Titik koma', 'Indentasi setelah baris berakhiran titik dua', 'Kata kunci begin dan end'], answer: 2,
      why: 'Python memakai indentasi (biasanya 4 spasi) setelah baris yang berakhir titik dua untuk menandai blok.' },
    { q: 'Nama variabel yang TIDAK valid adalah...',
      options: ['total_belanja', '_hasil', '2harga', 'hargaSatuan'], answer: 2,
      why: 'Nama variabel tidak boleh diawali angka. Garis bawah di awal dan huruf kapital di tengah diperbolehkan.' },
    { q: 'Setelah menjalankan a, b = 1, 2 lalu a, b = b, a, nilai a dan b adalah...',
      options: ['1 dan 2', '2 dan 1', '2 dan 2', '1 dan 1'], answer: 1,
      why: 'Penugasan berganda menukar kedua nilai tanpa variabel bantu, sehingga a menjadi 2 dan b menjadi 1.' },
    { q: 'Hasil dari 7 // 2 dan 7 % 2 berturut-turut adalah...',
      options: ['3.5 dan 1', '3 dan 1', '4 dan 1', '3 dan 0.5'], answer: 1,
      why: '// adalah pembagian bulat (3) dan % adalah sisa bagi (1).' },
    { q: 'Hasil dari int(7.9) adalah...',
      options: ['8', '7', '7.9', 'Error'], answer: 1,
      why: 'int() memotong bagian desimal tanpa membulatkan, sehingga hasilnya 7.' },
    { q: 'Mengapa 0.1 + 0.2 == 0.3 bernilai False di Python?',
      options: ['Python salah hitung', 'Float disimpan dalam biner sehingga hanya perkiraan', 'Operator == tidak untuk angka', 'Karena 0.1 adalah teks'], answer: 1,
      why: 'Bilangan desimal tertentu tidak bisa dinyatakan tepat dalam biner, jadi hasil penjumlahannya sedikit berbeda dari 0.3.' },
    { q: 'Jika kata = "Python", maka kata[::-1] menghasilkan...',
      options: ['Python', 'nohtyP', 'P', 'Pytho'], answer: 1,
      why: 'Langkah -1 membaca teks dari belakang ke depan sehingga hasilnya terbalik.' },
    { q: 'Hasil dari f"{1234567:,}" adalah...',
      options: ['1234567', '1,234,567', '1.234.567', '1 234 567'], answer: 1,
      why: 'Spesifikasi :, menyisipkan koma sebagai pemisah ribuan.' },
    { q: 'Kode s = "kopi"; s.upper(); print(s) menampilkan...',
      options: ['KOPI', 'kopi', 'Kopi', 'Error'], answer: 1,
      why: 'String bersifat immutable. upper() mengembalikan teks baru dan s sendiri tidak berubah, kecuali hasilnya disimpan.' },
  ], 'Berkenalan dengan Python'),
});
