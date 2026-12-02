// Kelas 3 Python, Modul 1: Berkenalan dengan Python.
// Urutan: interpreter & sintaks -> variabel -> tipe data dasar -> konversi tipe -> operator aritmetika -> string -> print & f-string -> kuis -> ujian.
Object.assign(window.MATERI, {
  'k3-m1-b1': A({
    judul: 'Sintaks Dasar: Pernyataan, Indentasi, dan Komentar',
    tujuan: 'Kamu memahami cara Python membaca kode: pernyataan per baris, blok dengan indentasi, dan komentar.',
    isi: `<h3>Python dibaca baris demi baris</h3>
<p>Python adalah bahasa <b>terinterpretasi</b>: interpreter membaca dan menjalankan kode dari atas ke bawah, satu pernyataan per baris. Tidak perlu titik koma di akhir baris.</p>
<h3>Indentasi menandai blok</h3>
<p>Bahasa lain memakai kurung kurawal; Python memakai <b>indentasi</b> (4 spasi). Baris yang diakhiri titik dua (<code>:</code>) membuka blok, dan baris di dalam blok harus menjorok sama dalam.</p>
<h3>Komentar</h3>
<p>Teks setelah <code>#</code> diabaikan interpreter. Pakai untuk menjelaskan <i>alasan</i>, bukan mengulang apa yang sudah jelas.</p>
<pre class="run"><code># menghitung rata-rata nilai
nilai = [80, 90, 75]
rata = sum(nilai) / len(nilai)
if rata >= 80:
    print("Lulus dengan baik")     # di dalam blok if
    print("Rata-rata:", rata)
print("Selesai")                    # di luar blok, selalu dijalankan</code></pre>`,
    ringkasan: ['Python menjalankan pernyataan dari atas ke bawah tanpa titik koma.', 'Blok ditandai titik dua dan indentasi 4 spasi.', 'Komentar diawali # dan menjelaskan alasan.'],
    tugas: '<p>Kode di editor gagal karena indentasi. Perbaiki fungsi <code>status(nilai)</code> agar mengembalikan <code>"lulus"</code> bila nilai minimal 70 dan <code>"belum"</code> bila kurang.</p>',
    starter: 'def status(nilai):\n    if nilai >= 70:\n    return "lulus"\n    return "belum"\n',
    solution: 'def status(nilai):\n    if nilai >= 70:\n        return "lulus"\n    return "belum"\n\nprint(status(80))\n',
    test: 'assert status(80) == "lulus" and status(70) == "lulus" and status(69) == "belum"',
  }),

  'k3-m1-b2': A({
    judul: 'Variabel dan Aturan Penamaan',
    tujuan: 'Kamu bisa membuat variabel, mengubah nilainya, dan menamainya sesuai aturan dan konvensi Python.',
    isi: `<h3>Variabel adalah nama untuk nilai</h3>
<p><code>harga = 25000</code> membuat nama <code>harga</code> yang menunjuk ke nilai 25000. Tanda <code>=</code> berarti <b>penugasan</b>, bukan "sama dengan" dalam matematika. Nilai variabel bisa diganti kapan saja, bahkan dengan tipe berbeda.</p>
<h3>Aturan dan konvensi nama</h3>
<ul><li>Boleh huruf, angka, dan garis bawah; tidak boleh diawali angka; tanpa spasi.</li>
<li>Peka huruf besar-kecil: <code>Harga</code> dan <code>harga</code> berbeda.</li>
<li>Tidak boleh memakai kata kunci seperti <code>if</code>, <code>for</code>, <code>class</code>.</li>
<li>Konvensi PEP 8: <code>snake_case</code> untuk variabel dan fungsi (<code>total_belanja</code>), HURUF_BESAR untuk konstanta (<code>PAJAK = 0.11</code>).</li></ul>
<pre class="run"><code>PAJAK = 0.11
harga_satuan = 25000
jumlah = 3
subtotal = harga_satuan * jumlah
total = subtotal + subtotal * PAJAK
print(subtotal, total)
jumlah = jumlah + 1          # nilai lama dipakai untuk nilai baru
print(jumlah)
a, b = 1, 2                  # penugasan ganda
a, b = b, a                  # menukar nilai
print(a, b)</code></pre>`,
    ringkasan: ['= menugaskan nilai ke nama variabel.', 'Nama: huruf, angka, garis bawah, tidak diawali angka, peka huruf besar-kecil.', 'Gunakan snake_case untuk variabel dan HURUF_BESAR untuk konstanta.'],
    tugas: '<p>Tulis fungsi <code>tukar(a, b)</code> yang mengembalikan tuple <code>(b, a)</code> memakai penugasan ganda.</p>',
    starter: 'def tukar(a, b):\n    return (a, b)\n\nprint(tukar(1, 2))\n',
    solution: 'def tukar(a, b):\n    a, b = b, a\n    return (a, b)\n\nprint(tukar(1, 2))\n',
    test: 'assert tukar(1, 2) == (2, 1)\nassert tukar("x", "y") == ("y", "x")',
  }),

  'k3-m1-b3': A({
    judul: 'Tipe Data Dasar: int, float, str, bool, dan None',
    tujuan: 'Kamu mengenal tipe data dasar Python dan bisa memeriksa tipe sebuah nilai.',
    isi: `<h3>Lima tipe dasar</h3>
<table><thead><tr><th>Tipe</th><th>Contoh</th><th>Catatan</th></tr></thead><tbody>
<tr><td><code>int</code></td><td>42, -7, 1_000_000</td><td>bilangan bulat tanpa batas ukuran</td></tr>
<tr><td><code>float</code></td><td>3.14, 2.5e3</td><td>desimal; ada galat pembulatan kecil</td></tr>
<tr><td><code>str</code></td><td>"Halo", 'A'</td><td>teks, kutip tunggal atau ganda</td></tr>
<tr><td><code>bool</code></td><td>True, False</td><td>hasil perbandingan</td></tr>
<tr><td><code>NoneType</code></td><td>None</td><td>"tidak ada nilai"</td></tr></tbody></table>
<p><code>type(x)</code> memberi tipe, <code>isinstance(x, int)</code> memeriksa tipe. Hati-hati dengan float: <code>0.1 + 0.2</code> menghasilkan <code>0.30000000000000004</code>. Untuk membandingkan float, pakai <code>round</code> atau <code>math.isclose</code>.</p>
<pre class="run"><code>for nilai in [42, 3.14, "Halo", True, None]:
    print(repr(nilai), "->", type(nilai).__name__)
print(0.1 + 0.2, round(0.1 + 0.2, 2) == 0.3)</code></pre>`,
    ringkasan: ['Tipe dasar: int, float, str, bool, None.', 'type() dan isinstance() memeriksa tipe.', 'Float punya galat pembulatan; bandingkan dengan round atau math.isclose.'],
    tugas: '<p>Tulis fungsi <code>nama_tipe(x)</code> yang mengembalikan nama tipe dalam bahasa Indonesia: <code>"bulat"</code> untuk int, <code>"desimal"</code> untuk float, <code>"teks"</code> untuk str, <code>"logika"</code> untuk bool, <code>"kosong"</code> untuk None. Ingat: bool adalah turunan int, jadi periksa bool lebih dulu.</p>',
    starter: 'def nama_tipe(x):\n    return ""\n\nprint(nama_tipe(5))\n',
    solution: 'def nama_tipe(x):\n    if x is None:\n        return "kosong"\n    if isinstance(x, bool):\n        return "logika"\n    if isinstance(x, int):\n        return "bulat"\n    if isinstance(x, float):\n        return "desimal"\n    if isinstance(x, str):\n        return "teks"\n    return "lain"\n\nprint(nama_tipe(5))\n',
    test: 'assert nama_tipe(5) == "bulat" and nama_tipe(2.5) == "desimal" and nama_tipe("a") == "teks"\nassert nama_tipe(True) == "logika" and nama_tipe(None) == "kosong"',
  }),

  'k3-m1-b4': A({
    judul: 'Konversi Tipe Data dan Membaca Input',
    tujuan: 'Kamu bisa mengubah tipe data dengan int, float, str, bool, dan memahami bahwa input selalu berupa teks.',
    isi: `<h3>Fungsi konversi</h3>
<ul><li><code>int("25")</code> menjadi 25; <code>int(3.9)</code> menjadi 3 (dipotong, bukan dibulatkan).</li>
<li><code>float("2.5")</code> menjadi 2.5.</li><li><code>str(100)</code> menjadi "100".</li>
<li><code>bool(0)</code>, <code>bool("")</code>, <code>bool([])</code> bernilai False; nilai lain umumnya True.</li></ul>
<h3>input() selalu mengembalikan teks</h3>
<p><code>umur = input("Umur: ")</code> menghasilkan str. Untuk berhitung, ubah dulu: <code>umur = int(input("Umur: "))</code>. Data dari file CSV atau form web juga datang sebagai teks, jadi konversi tipe adalah langkah wajib pembersihan data.</p>
<pre class="run"><code>teks_umur = "25"            # anggap ini hasil input()
print(teks_umur + "1")      # menyambung teks: "251"
print(int(teks_umur) + 1)   # berhitung: 26
print(int(3.9), round(3.9), float("1e3"))
print(bool(0), bool(""), bool("0"))</code></pre>`,
    ringkasan: ['int, float, str, bool mengubah tipe nilai.', 'int() memotong desimal; round() membulatkan.', 'input() dan data dari file selalu berupa teks, jadi perlu dikonversi.'],
    tugas: '<p>Tulis fungsi <code>umur_tahun_depan(teks_umur)</code> yang menerima umur berupa teks (boleh dengan spasi di kiri-kanan) dan mengembalikan umur tahun depan sebagai int.</p>',
    starter: 'def umur_tahun_depan(teks_umur):\n    return teks_umur + "1"\n\nprint(umur_tahun_depan(" 25 "))\n',
    solution: 'def umur_tahun_depan(teks_umur):\n    return int(teks_umur.strip()) + 1\n\nprint(umur_tahun_depan(" 25 "))\n',
    test: 'assert umur_tahun_depan(" 25 ") == 26\nassert umur_tahun_depan("0") == 1',
  }),

  'k3-m1-b5': A({
    judul: 'Operator Aritmetika dan Penugasan Gabungan',
    tujuan: 'Kamu bisa memakai operator + - * / // % ** dan penugasan gabungan seperti +=.',
    isi: `<h3>Operator aritmetika</h3>
<table><thead><tr><th>Operator</th><th>Arti</th><th>Contoh</th><th>Hasil</th></tr></thead><tbody>
<tr><td>+ - *</td><td>tambah, kurang, kali</td><td>7 * 3</td><td>21</td></tr>
<tr><td>/</td><td>bagi (selalu float)</td><td>7 / 2</td><td>3.5</td></tr>
<tr><td>//</td><td>bagi bulat (floor)</td><td>7 // 2</td><td>3</td></tr>
<tr><td>%</td><td>sisa bagi (modulo)</td><td>7 % 2</td><td>1</td></tr>
<tr><td>**</td><td>pangkat</td><td>2 ** 10</td><td>1024</td></tr></tbody></table>
<p>Penerapan sehari-hari: <code>//</code> dan <code>%</code> mengubah menit menjadi jam dan sisa menit, memeriksa bilangan genap (<code>x % 2 == 0</code>), atau membagi barang ke kardus.</p>
<h3>Penugasan gabungan</h3>
<p><code>total += 5</code> sama dengan <code>total = total + 5</code>. Ada juga <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>.</p>
<pre class="run"><code>menit = 135
print(menit // 60, "jam", menit % 60, "menit")
saldo = 100000
saldo -= 25000
saldo *= 1.05
print(round(saldo))</code></pre>`,
    ringkasan: ['/ selalu menghasilkan float, // membagi bulat, % memberi sisa.', '** adalah pangkat.', 'Penugasan gabungan seperti += menyingkat pembaruan nilai.'],
    tugas: '<p>Tulis fungsi <code>ke_jam_menit(menit)</code> yang mengembalikan tuple <code>(jam, sisa_menit)</code>, misalnya 135 menjadi <code>(2, 15)</code>.</p>',
    starter: 'def ke_jam_menit(menit):\n    return (0, 0)\n\nprint(ke_jam_menit(135))\n',
    solution: 'def ke_jam_menit(menit):\n    return (menit // 60, menit % 60)\n\nprint(ke_jam_menit(135))\n',
    test: 'assert ke_jam_menit(135) == (2, 15)\nassert ke_jam_menit(59) == (0, 59)\nassert ke_jam_menit(120) == (2, 0)',
  }),

  'k3-m1-b6': A({
    judul: 'String: Indeks, Slicing, dan Method Penting',
    tujuan: 'Kamu bisa mengambil bagian string dengan indeks dan slicing, serta memakai method string yang sering dipakai.',
    isi: `<h3>Indeks dan slicing</h3>
<p>String adalah urutan karakter. Indeks dimulai dari 0; indeks negatif menghitung dari belakang. <code>s[awal:akhir]</code> mengambil potongan dari awal sampai sebelum akhir.</p>
<pre><code>s = "Python"
s[0]    -&gt; "P"      s[-1]  -&gt; "n"
s[0:3]  -&gt; "Pyt"    s[2:]  -&gt; "thon"    s[::-1] -&gt; "nohtyP"</code></pre>
<h3>Method yang sering dipakai</h3>
<table><thead><tr><th>Method</th><th>Fungsi</th></tr></thead><tbody>
<tr><td><code>.lower() .upper() .title()</code></td><td>ubah huruf</td></tr>
<tr><td><code>.strip()</code></td><td>buang spasi di kiri-kanan</td></tr>
<tr><td><code>.replace(a, b)</code></td><td>ganti teks</td></tr>
<tr><td><code>.split(pemisah)</code> / <code>"-".join(list)</code></td><td>pecah dan gabung</td></tr>
<tr><td><code>.startswith() .endswith() .find()</code></td><td>periksa dan cari</td></tr></tbody></table>
<p>String <b>tidak bisa diubah</b> (immutable): method selalu menghasilkan string baru.</p>
<pre class="run"><code>email = "  Ani.Putri@Mail.COM "
bersih = email.strip().lower()
nama, domain = bersih.split("@")
print(bersih, nama, domain)
print(nama.replace(".", " ").title())
print(len(bersih), bersih.endswith(".com"))</code></pre>`,
    ringkasan: ['Indeks dimulai dari 0; slicing s[awal:akhir] tidak menyertakan akhir.', 'strip, lower, replace, split, join adalah method string paling sering.', 'String immutable; method menghasilkan string baru.'],
    tugas: '<p>Tulis fungsi <code>inisial(nama_lengkap)</code> yang mengembalikan huruf pertama setiap kata dalam huruf besar, misalnya <code>"ani putri wijaya"</code> menjadi <code>"APW"</code>.</p>',
    starter: 'def inisial(nama_lengkap):\n    return ""\n\nprint(inisial("ani putri wijaya"))\n',
    solution: 'def inisial(nama_lengkap):\n    return "".join(kata[0].upper() for kata in nama_lengkap.split())\n\nprint(inisial("ani putri wijaya"))\n',
    test: 'assert inisial("ani putri wijaya") == "APW"\nassert inisial("  Budi  Santoso ") == "BS"',
  }),

  'k3-m1-b7': A({
    judul: 'Menampilkan Output: print dan f-string',
    tujuan: 'Kamu bisa menampilkan output dengan print, mengatur pemisah, dan memformat angka dengan f-string.',
    isi: `<h3>print</h3>
<p><code>print(a, b, c)</code> mencetak nilai dipisah spasi lalu pindah baris. Parameter <code>sep</code> mengganti pemisah, <code>end</code> mengganti akhiran.</p>
<h3>f-string</h3>
<p>Awali string dengan <code>f</code> dan tulis ekspresi di dalam <code>{}</code>: <code>f"Total: {total}"</code>. Format setelah titik dua:</p>
<table><thead><tr><th>Format</th><th>Contoh</th><th>Hasil</th></tr></thead><tbody>
<tr><td><code>:.2f</code></td><td>f"{3.14159:.2f}"</td><td>3.14</td></tr>
<tr><td><code>:,</code></td><td>f"{1500000:,}"</td><td>1,500,000</td></tr>
<tr><td><code>:.1%</code></td><td>f"{0.256:.1%}"</td><td>25.6%</td></tr>
<tr><td><code>:&gt;8</code> / <code>:&lt;8</code></td><td>f"{'Kopi':&lt;8}|"</td><td>Kopi    |</td></tr></tbody></table>
<pre class="run"><code>print("a", "b", "c", sep="-")
print("tanpa pindah baris", end=" | ")
print("lanjut")
nama, total, diskon = "Ani", 1250000, 0.15
print(f"{nama} belanja Rp{total:,} dengan diskon {diskon:.0%}")
print(f"Rata-rata: {total / 3:.2f}")
rupiah = f"Rp{total:,}".replace(",", ".")
print(rupiah)</code></pre>`,
    ringkasan: ['print menerima sep dan end untuk mengatur pemisah dan akhiran.', 'f-string menyisipkan ekspresi dalam {} dan memformatnya.', 'Format umum: .2f, pemisah ribuan, persen, dan perataan.'],
    tugas: '<p>Tulis fungsi <code>format_rupiah(angka)</code> yang mengembalikan teks seperti <code>"Rp1.250.000"</code> (titik sebagai pemisah ribuan).</p>',
    starter: 'def format_rupiah(angka):\n    return str(angka)\n\nprint(format_rupiah(1250000))\n',
    solution: 'def format_rupiah(angka):\n    return f"Rp{angka:,}".replace(",", ".")\n\nprint(format_rupiah(1250000))\n',
    test: 'assert format_rupiah(1250000) == "Rp1.250.000"\nassert format_rupiah(500) == "Rp500"',
  }),

  'k3-m1-b8': K({
    judul: 'Kuis Coding: Menghitung Struk Belanja',
    ringkas: 'Gabungkan variabel, operator aritmetika, dan f-string untuk membuat struk belanja.',
    tugas: '<p>Tulis fungsi <code>struk(harga, jumlah, pajak)</code>. Hitung <code>subtotal = harga * jumlah</code>, <code>nilai_pajak = round(subtotal * pajak)</code>, dan <code>total = subtotal + nilai_pajak</code>. Kembalikan string dengan format persis:</p><pre><code>Subtotal: Rp{subtotal}, Pajak: Rp{nilai_pajak}, Total: Rp{total}</code></pre><p>Angka ditulis dengan titik sebagai pemisah ribuan.</p>',
    contoh: '<pre><code>struk(25000, 3, 0.11)\n# "Subtotal: Rp75.000, Pajak: Rp8.250, Total: Rp83.250"</code></pre>',
    kriteria: ['Fungsi bernama struk dengan tiga parameter.', 'Pajak dibulatkan dengan round sebelum dijumlahkan.', 'Format teks dan pemisah ribuan persis seperti contoh.'],
    penjelasan: '<p>Hitung tiga angka terpisah, lalu buat fungsi kecil <code>rp</code> yang memformat angka dengan <code>f"{x:,}"</code> dan mengganti koma dengan titik. Memecah masalah menjadi fungsi kecil membuat kode mudah diperiksa.</p>',
    starter: 'def struk(harga, jumlah, pajak):\n    return ""\n\nprint(struk(25000, 3, 0.11))\n',
    solution: 'def rp(x):\n    return f"Rp{x:,}".replace(",", ".")\n\ndef struk(harga, jumlah, pajak):\n    subtotal = harga * jumlah\n    nilai_pajak = round(subtotal * pajak)\n    total = subtotal + nilai_pajak\n    return f"Subtotal: {rp(subtotal)}, Pajak: {rp(nilai_pajak)}, Total: {rp(total)}"\n\nprint(struk(25000, 3, 0.11))\n',
    test: 'assert struk(25000, 3, 0.11) == "Subtotal: Rp75.000, Pajak: Rp8.250, Total: Rp83.250"\nassert struk(1000, 1, 0) == "Subtotal: Rp1.000, Pajak: Rp0, Total: Rp1.000"',
  }),

  'k3-m1-b9': UJI('Berkenalan dengan Python', [
    ['Python menandai blok kode dengan...', ['Kurung kurawal', 'Indentasi', 'Titik koma', 'Kata END'], 1, 'Baris diakhiri titik dua membuka blok dan isinya menjorok.'],
    ['Nama variabel yang sah dan sesuai konvensi adalah...', ['2total', 'total belanja', 'total_belanja', 'class'], 2, 'snake_case tanpa spasi, tidak diawali angka, dan bukan kata kunci.'],
    ['type(3.0) menghasilkan...', ['int', 'float', 'str', 'bool'], 1, '3.0 adalah bilangan desimal.'],
    ['Hasil "5" + "3" adalah...', ['8', '"53"', 'Error', '"8"'], 1, 'Dua string disambung, bukan dijumlahkan.'],
    ['Hasil int(7.8) adalah...', ['8', '7', '7.8', 'Error'], 1, 'int memotong bagian desimal, tidak membulatkan.'],
    ['Hasil 17 // 5 dan 17 % 5 adalah...', ['3 dan 2', '3.4 dan 2', '2 dan 3', '3 dan 3'], 0, '17 dibagi 5 adalah 3 sisa 2, karena 5 x 3 + 2 = 17.'],
    ['Untuk s = "Python", s[1:4] menghasilkan...', ['"Pyt"', '"yth"', '"ytho"', '"thon"'], 1, 'Indeks 1 sampai sebelum 4: y, t, h.'],
    ['f"{0.256:.1%}" menghasilkan...', ['0.3', '25.6%', '0.256%', '26%'], 1, 'Format persen mengalikan 100 dan menampilkan satu desimal.'],
    ['Nilai yang dikembalikan input() bertipe...', ['int', 'float', 'str', 'Tergantung masukan'], 2, 'input selalu mengembalikan teks dan perlu dikonversi untuk berhitung.'],
  ]),
});
