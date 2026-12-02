window.CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM.push({
  title: 'Python Dasar',
  lessons: [
  // ------------------------------------------------------------------
  {
    id: 'py-1', title: 'Variabel & tipe data',
    html: `
<div class="note"><b>Cara memakai halaman ini</b>
Baca penjelasan di kiri. Setiap kotak kode yang punya tombol <b>▶ Jalankan contoh</b> bisa langsung dijalankan, dan hasilnya muncul di panel Output kanan bawah. Kerjakan <b>Tugas</b> di editor kanan, tekan <b>Jalankan</b> untuk mencoba, lalu <b>Periksa Jawaban</b> untuk dinilai otomatis. Ubah-ubah contohnya sendiri di editor, karena cara tercepat memahami kode adalah mengutak-atiknya.</div>

<h3>Kenapa mulai dari Python?</h3>
<p>Seorang data scientist menghabiskan sebagian besar waktunya untuk mengambil data, membersihkannya, menganalisis, membuat grafik, lalu membangun model. Python adalah bahasa yang paling banyak dipakai untuk semua pekerjaan itu karena sintaksnya mudah dibaca dan punya pustaka (library) yang lengkap: NumPy, pandas, matplotlib, scikit-learn. Semua pustaka itu berdiri di atas dasar Python yang akan kamu pelajari di modul ini.</p>

<h3>Apa itu variabel?</h3>
<p>Variabel adalah <b>nama</b> yang kita pakai untuk menyimpan sebuah <b>nilai</b> agar bisa dipakai lagi nanti. Bayangkan sebuah label yang ditempel pada sebuah kotak: labelnya adalah nama variabel, isinya adalah nilainya.</p>
<pre class="run"><code>umur = 25
print(umur)
umur = umur + 1   # nilai lama diambil, ditambah 1, lalu disimpan lagi
print(umur)</code></pre>
<p>Tanda <code>=</code> di Python <b>bukan</b> "sama dengan" seperti di matematika. Artinya adalah <b>"simpan nilai di sebelah kanan ke nama di sebelah kiri"</b>. Karena itu <code>umur = umur + 1</code> masuk akal: hitung dulu sisi kanan (25 + 1 = 26), lalu simpan hasilnya ke <code>umur</code>.</p>
<p>Teks setelah tanda <code>#</code> adalah <b>komentar</b>. Python mengabaikannya. Komentar dipakai untuk menjelaskan kode kepada manusia.</p>

<div class="vis" data-vis="var-box" data-title="Variabel adalah label pada sebuah kotak. Ketik nilai dan lihat tipenya"></div>

<h3>Aturan memberi nama variabel</h3>
<ul>
<li>Boleh huruf, angka, dan garis bawah <code>_</code>, tetapi tidak boleh diawali angka: <code>data1</code> boleh, <code>1data</code> tidak.</li>
<li>Tidak boleh ada spasi. Gunakan gaya <i>snake_case</i>: <code>harga_total</code>, bukan <code>harga total</code>.</li>
<li>Huruf besar dan kecil dibedakan: <code>Nama</code> dan <code>nama</code> adalah dua variabel berbeda.</li>
<li>Jangan memakai kata kunci Python seperti <code>if</code>, <code>for</code>, <code>class</code>, atau nama bawaan seperti <code>list</code>, <code>sum</code>, <code>print</code>. Kalau kamu menulis <code>sum = 10</code>, fungsi <code>sum()</code> bawaan jadi tertimpa.</li>
<li>Pilih nama yang menjelaskan isinya. <code>jumlah_pelanggan</code> jauh lebih jelas daripada <code>x</code>.</li>
</ul>

<h3>Tipe data dasar</h3>
<p>Setiap nilai punya <b>tipe</b>. Tipe menentukan operasi apa yang bisa dilakukan pada nilai itu. Python menentukan tipe secara otomatis dari nilai yang kamu tulis.</p>
<table>
<tr><th>Tipe</th><th>Nama</th><th>Contoh</th><th>Dipakai untuk</th></tr>
<tr><td><code>int</code></td><td>bilangan bulat</td><td><code>25</code>, <code>-3</code>, <code>0</code></td><td>jumlah, hitungan, umur</td></tr>
<tr><td><code>float</code></td><td>bilangan desimal</td><td><code>1.65</code>, <code>3.0</code>, <code>-0.5</code></td><td>tinggi, harga rata-rata, persentase</td></tr>
<tr><td><code>str</code></td><td>teks (string)</td><td><code>"Ayu"</code>, <code>'Jakarta'</code></td><td>nama, kategori, alamat</td></tr>
<tr><td><code>bool</code></td><td>benar/salah</td><td><code>True</code>, <code>False</code></td><td>status, hasil perbandingan</td></tr>
<tr><td><code>NoneType</code></td><td>kosong</td><td><code>None</code></td><td>penanda "belum ada nilai"</td></tr>
</table>
<p>Gunakan <code>type()</code> untuk melihat tipe sebuah nilai:</p>
<pre class="run"><code>nama = "Ayu"
umur = 25
tinggi = 1.65
aktif = True
alamat = None

print(type(nama))
print(type(umur))
print(type(tinggi))
print(type(aktif))
print(type(alamat))</code></pre>
<p>Desimal ditulis dengan <b>titik</b>, bukan koma: <code>1.65</code>. Teks harus diapit tanda kutip, boleh kutip tunggal <code>'...'</code> atau ganda <code>"..."</code>.</p>
<div class="tip"><b>Hubungannya dengan data science</b>
Di tabel data, setiap kolom punya tipe. Kolom "umur" berisi <code>int</code>, kolom "kota" berisi <code>str</code>, kolom "sudah_beli" berisi <code>bool</code>. Banyak error analisis terjadi karena tipe kolom salah, misalnya angka yang tersimpan sebagai teks. Memahami tipe sejak awal akan menghemat banyak waktu.</div>

<h3>Operator aritmatika</h3>
<table>
<tr><th>Operator</th><th>Arti</th><th>Contoh</th><th>Hasil</th></tr>
<tr><td><code>+</code></td><td>tambah</td><td><code>7 + 2</code></td><td>9</td></tr>
<tr><td><code>-</code></td><td>kurang</td><td><code>7 - 2</code></td><td>5</td></tr>
<tr><td><code>*</code></td><td>kali</td><td><code>7 * 2</code></td><td>14</td></tr>
<tr><td><code>/</code></td><td>bagi (hasil selalu float)</td><td><code>7 / 2</code></td><td>3.5</td></tr>
<tr><td><code>//</code></td><td>bagi bulat (dibulatkan ke bawah)</td><td><code>7 // 2</code></td><td>3</td></tr>
<tr><td><code>%</code></td><td>sisa bagi (modulo)</td><td><code>7 % 2</code></td><td>1</td></tr>
<tr><td><code>**</code></td><td>pangkat</td><td><code>7 ** 2</code></td><td>49</td></tr>
</table>
<p>Urutan pengerjaan sama seperti matematika: pangkat dulu, lalu kali/bagi, lalu tambah/kurang. Gunakan tanda kurung bila ragu.</p>
<pre class="run"><code>print(2 + 3 * 4)      # 14, perkalian dulu
print((2 + 3) * 4)    # 20, kurung dulu
print(10 / 4)         # 2.5
print(10 // 4)        # 2
print(10 % 4)         # 2, karena 10 = 4*2 + 2
print(2 ** 10)        # 1024</code></pre>
<p>Operator <code>%</code> sering dipakai untuk mengecek bilangan genap: <code>n % 2 == 0</code> berarti n habis dibagi 2.</p>

<h3>Konversi tipe</h3>
<p>Kadang kamu perlu mengubah tipe sebuah nilai. Contohnya, data yang dibaca dari file sering berupa teks walaupun isinya angka.</p>
<pre class="run"><code>teks = "150"
angka = int(teks)        # str -&gt; int
print(angka + 50)        # 200

print(float("3.5"))      # str -&gt; float
print(str(2024) + "!")   # int -&gt; str, lalu digabung
print(int(9.99))         # float -&gt; int memotong desimal, hasilnya 9
print(round(9.99))       # pembulatan, hasilnya 10</code></pre>
<p>Python tidak akan menggabungkan teks dan angka secara diam-diam. Kode di bawah sengaja dibuat error. Jalankan dan baca pesan error-nya:</p>
<pre class="run"><code>umur = 25
print("Umur saya " + umur)</code></pre>
<p>Pesan <code>TypeError: can only concatenate str (not "int") to str</code> berarti kamu mencoba menambahkan <code>int</code> ke <code>str</code>. Solusinya adalah mengubah angka menjadi teks dengan <code>str(umur)</code>, atau lebih praktis lagi memakai f-string.</p>

<h3>f-string: menyisipkan nilai ke dalam teks</h3>
<p>Tulis huruf <code>f</code> sebelum tanda kutip, lalu taruh variabel di dalam kurung kurawal <code>{}</code>. Python akan mengganti isi kurung kurawal dengan nilainya.</p>
<pre class="run"><code>nama = "Ayu"
umur = 25
gaji = 8750000.5

print(f"Halo, nama saya {nama}, umur {umur} tahun.")
print(f"Tahun depan umur saya {umur + 1}")   # boleh ada ekspresi
print(f"Gaji: Rp{gaji:,.0f}")                 # pemisah ribuan, 0 desimal
print(f"Rasio: {2/3:.2f}")                    # 2 angka di belakang koma
print(f"Persentase: {0.256:.1%}")             # format persen</code></pre>
<p>Format di belakang titik dua (<code>:,.0f</code>, <code>:.2f</code>, <code>:.1%</code>) sangat berguna saat menyajikan hasil analisis agar angkanya mudah dibaca.</p>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>NameError: name 'x' is not defined</code>: variabel belum dibuat, atau salah ketik nama (ingat huruf besar/kecil dibedakan).</li>
<li>Tertukar <code>=</code> (menyimpan nilai) dengan <code>==</code> (membandingkan dua nilai). Perbandingan dibahas di materi perulangan &amp; kondisi.</li>
<li>Menulis desimal dengan koma: <code>1,65</code> di Python bukan angka 1.65, melainkan dua nilai terpisah (sebuah tuple).</li>
<li>Lupa tanda kutip pada teks: <code>nama = Ayu</code> membuat Python mencari variabel bernama <code>Ayu</code>.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Variabel adalah nama untuk sebuah nilai. <code>=</code> berarti menyimpan.</li>
<li>Tipe dasar: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>None</code>. Cek dengan <code>type()</code>.</li>
<li>Operator: <code>+ - * / // % **</code>.</li>
<li>Ubah tipe dengan <code>int()</code>, <code>float()</code>, <code>str()</code>.</li>
<li>Gunakan f-string <code>f"...{nilai}..."</code> untuk menampilkan hasil.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Sebuah toko menjual barang seharga <code>harga</code> sebanyak <code>jumlah</code> buah. Buat variabel <code>total</code> yang berisi <code>harga * jumlah</code>, lalu cetak dengan f-string. Hasil yang benar adalah 45000.</div>`,
    starter: `harga = 15000
jumlah = 3

# tulis kode kamu di sini
total = None

print(f"Total bayar: {total}")
`,
    solution: `harga = 15000
jumlah = 3
total = harga * jumlah
print(f"Total bayar: {total}")
`,
    test: `assert total == 45000, "total harus 45000 (harga * jumlah)"`
  },
  // ------------------------------------------------------------------
  {
    id: 'py-2', title: 'List & dictionary',
    html: `
<p>Satu variabel yang hanya menyimpan satu nilai tidak cukup untuk data. Data nyata berisi ratusan sampai jutaan nilai. Python punya beberapa <b>struktur data</b> untuk menyimpan banyak nilai sekaligus. Dua yang paling penting adalah <b>list</b> dan <b>dictionary</b>.</p>

<h3>List: urutan nilai</h3>
<p>List adalah kumpulan nilai yang <b>berurutan</b>, ditulis di dalam kurung siku <code>[]</code> dan dipisahkan koma. Bayangkan satu kolom di spreadsheet.</p>
<pre class="run"><code>nilai = [80, 90, 75, 60, 95]
kota = ["Jakarta", "Bandung", "Surabaya"]
campur = [1, "dua", 3.0, True]   # boleh beda tipe, tapi jarang dipakai

print(nilai)
print(len(nilai))   # banyaknya elemen</code></pre>

<h3>Indeks: mengambil elemen</h3>
<p>Setiap elemen punya nomor posisi yang disebut <b>indeks</b>. Indeks di Python <b>dimulai dari 0</b>, bukan 1. Indeks negatif menghitung dari belakang.</p>
<table>
<tr><th>Elemen</th><td>80</td><td>90</td><td>75</td><td>60</td><td>95</td></tr>
<tr><th>Indeks</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><th>Indeks negatif</th><td>-5</td><td>-4</td><td>-3</td><td>-2</td><td>-1</td></tr>
</table>
<pre class="run"><code>nilai = [80, 90, 75, 60, 95]
print(nilai[0])     # 80, elemen pertama
print(nilai[2])     # 75, elemen ketiga
print(nilai[-1])    # 95, elemen terakhir

nilai[3] = 65       # list bisa diubah isinya
print(nilai)</code></pre>

<h3>Slicing: mengambil sebagian list</h3>
<p>Format <code>list[awal:akhir]</code> mengambil elemen dari indeks <code>awal</code> sampai <b>sebelum</b> <code>akhir</code>. Kalau <code>awal</code> dikosongkan berarti dari depan, kalau <code>akhir</code> dikosongkan berarti sampai habis.</p>
<pre class="run"><code>nilai = [80, 90, 75, 60, 95]
print(nilai[1:4])   # [90, 75, 60]  indeks 1, 2, 3
print(nilai[:3])    # [80, 90, 75]  3 elemen pertama
print(nilai[-2:])   # [60, 95]      2 elemen terakhir
print(nilai[::2])   # [80, 75, 95]  setiap elemen kedua</code></pre>
<div class="vis" data-vis="list-index" data-title="Indeks dan slicing. Ubah awal dan akhir, lihat elemen mana yang terambil"></div>
<div class="tip"><b>Kenapa "sampai sebelum akhir"?</b>
Dengan aturan ini, <code>nilai[:3]</code> selalu berisi tepat 3 elemen, dan <code>nilai[:3] + nilai[3:]</code> kembali menjadi list utuh. Aturan yang sama dipakai di NumPy dan pandas.</div>

<h3>Mengubah isi list</h3>
<pre class="run"><code>belanja = ["beras", "telur"]
belanja.append("minyak")        # tambah di akhir
belanja.insert(0, "gula")       # sisipkan di indeks 0
print(belanja)

belanja.remove("telur")         # hapus berdasarkan nilai
terakhir = belanja.pop()        # ambil &amp; hapus elemen terakhir
print(belanja, terakhir)

print("beras" in belanja)       # cek keanggotaan: True</code></pre>

<h3>Fungsi bawaan untuk list angka</h3>
<p>Fungsi-fungsi ini adalah bentuk paling sederhana dari analisis data:</p>
<pre class="run"><code>nilai = [80, 90, 75, 60, 95]
print("Jumlah   :", sum(nilai))
print("Banyak   :", len(nilai))
print("Terbesar :", max(nilai))
print("Terkecil :", min(nilai))
print("Rata-rata:", sum(nilai) / len(nilai))
print("Urut     :", sorted(nilai))                 # list baru, aslinya tetap
print("Urut turun:", sorted(nilai, reverse=True))</code></pre>
<p>Rata-rata (mean) adalah jumlah semua nilai dibagi banyaknya nilai. Python tidak punya fungsi <code>mean()</code> bawaan untuk list, jadi kita hitung dengan <code>sum(...) / len(...)</code>. Nanti NumPy dan pandas menyediakannya.</p>

<h3>Dictionary: pasangan kunci dan nilai</h3>
<p>List mengakses data berdasarkan posisi. Dictionary (<code>dict</code>) mengakses data berdasarkan <b>kunci</b> (key). Bayangkan kamus: kamu mencari kata (kunci) untuk menemukan artinya (nilai). Dict ditulis dengan kurung kurawal <code>{kunci: nilai}</code>.</p>
<pre class="run"><code>siswa = {"nama": "Budi", "umur": 17, "nilai": 88}

print(siswa["nama"])          # akses dengan kunci
siswa["nilai"] = 92           # ubah nilai
siswa["kelas"] = "XI-A"       # tambah pasangan baru
print(siswa)

print(siswa.get("alamat", "tidak ada"))  # aman bila kunci tidak ada
print(siswa.keys())
print(siswa.values())</code></pre>
<p>Satu dict mirip dengan <b>satu baris</b> data: setiap kunci adalah nama kolom. Kalau kamu punya list berisi banyak dict, itu sudah mirip sebuah tabel:</p>
<pre class="run"><code>data = [
    {"nama": "Budi", "nilai": 88},
    {"nama": "Ani",  "nilai": 95},
    {"nama": "Cici", "nilai": 72},
]
for baris in data:
    print(baris["nama"], "-&gt;", baris["nilai"])</code></pre>
<p>Struktur seperti ini sangat umum, misalnya hasil dari API dalam format JSON. Di modul pandas kamu akan mengubahnya menjadi tabel dengan satu baris kode.</p>

<h3>Tuple dan set (sekilas)</h3>
<ul>
<li><b>Tuple</b> <code>(1, 2, 3)</code>: seperti list tetapi tidak bisa diubah. Sering dipakai untuk mengembalikan beberapa nilai, misalnya <code>df.shape</code> menghasilkan tuple <code>(baris, kolom)</code>.</li>
<li><b>Set</b> <code>{1, 2, 3}</code>: kumpulan nilai unik tanpa urutan. Berguna untuk membuang duplikat: <code>set(["a", "b", "a"])</code> menjadi <code>{"a", "b"}</code>.</li>
</ul>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>IndexError: list index out of range</code>: indeks melebihi panjang list. List berisi 5 elemen hanya punya indeks 0 sampai 4.</li>
<li><code>KeyError: 'alamat'</code>: kunci tidak ada di dict. Gunakan <code>.get()</code> bila kunci mungkin tidak ada.</li>
<li>Lupa bahwa indeks mulai dari 0, sehingga mengambil elemen yang salah.</li>
<li><code>nilai.sort()</code> mengubah list aslinya dan mengembalikan <code>None</code>, sedangkan <code>sorted(nilai)</code> membuat list baru. Menulis <code>hasil = nilai.sort()</code> membuat <code>hasil</code> berisi <code>None</code>.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>List <code>[...]</code>: urutan nilai, diakses dengan indeks mulai 0, bisa di-slice <code>[awal:akhir]</code>.</li>
<li>Dict <code>{kunci: nilai}</code>: diakses dengan kunci, mirip satu baris data.</li>
<li><code>len</code>, <code>sum</code>, <code>max</code>, <code>min</code>, <code>sorted</code> adalah alat ringkasan dasar.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Dari list <code>nilai</code>, hitung <code>rata_rata</code> (jumlah dibagi banyaknya data) dan <code>tertinggi</code> (nilai terbesar).</div>`,
    starter: `nilai = [80, 90, 75, 60, 95]

rata_rata = None
tertinggi = None

print(rata_rata, tertinggi)
`,
    solution: `nilai = [80, 90, 75, 60, 95]
rata_rata = sum(nilai) / len(nilai)
tertinggi = max(nilai)
print(rata_rata, tertinggi)
`,
    test: `assert abs(rata_rata - 80) < 1e-9, "rata_rata seharusnya 80.0"
assert tertinggi == 95, "tertinggi seharusnya 95"`
  },
  // ------------------------------------------------------------------
  {
    id: 'py-3', title: 'Perulangan & kondisi',
    html: `
<p>Program menjadi berguna ketika bisa <b>mengambil keputusan</b> (kondisi) dan <b>mengulang pekerjaan</b> (perulangan). Dua konsep ini adalah inti dari logika pemrograman.</p>

<h3>Operator perbandingan</h3>
<p>Perbandingan menghasilkan nilai <code>bool</code>, yaitu <code>True</code> atau <code>False</code>.</p>
<table>
<tr><th>Operator</th><th>Arti</th><th>Contoh</th><th>Hasil</th></tr>
<tr><td><code>==</code></td><td>sama dengan</td><td><code>5 == 5</code></td><td>True</td></tr>
<tr><td><code>!=</code></td><td>tidak sama dengan</td><td><code>5 != 3</code></td><td>True</td></tr>
<tr><td><code>&gt;</code>, <code>&lt;</code></td><td>lebih besar, lebih kecil</td><td><code>5 &lt; 3</code></td><td>False</td></tr>
<tr><td><code>&gt;=</code>, <code>&lt;=</code></td><td>lebih besar/kecil atau sama</td><td><code>5 &gt;= 5</code></td><td>True</td></tr>
</table>
<p>Beberapa kondisi bisa digabung dengan <code>and</code> (keduanya harus benar), <code>or</code> (salah satu benar cukup), dan <code>not</code> (membalik nilai).</p>
<pre class="run"><code>umur = 20
punya_ktp = True
print(umur &gt;= 17 and punya_ktp)   # True
print(umur &lt; 13 or umur &gt; 60)     # False
print(not punya_ktp)              # False</code></pre>

<h3>if, elif, else</h3>
<p>Pernyataan <code>if</code> menjalankan sebuah blok kode <b>hanya jika</b> kondisinya <code>True</code>. Python memeriksa kondisi dari atas ke bawah dan berhenti pada kondisi pertama yang benar.</p>
<pre class="run"><code>nilai = 78

if nilai &gt;= 85:
    grade = "A"
elif nilai &gt;= 70:
    grade = "B"
elif nilai &gt;= 55:
    grade = "C"
else:
    grade = "D"

print(f"Nilai {nilai} mendapat grade {grade}")</code></pre>
<p>Ubah angka <code>nilai</code> di editor dan lihat grade-nya berubah. Perhatikan dua hal penting:</p>
<ul>
<li>Baris <code>if</code>, <code>elif</code>, dan <code>else</code> diakhiri <b>titik dua</b> <code>:</code>.</li>
<li>Kode di dalamnya <b>menjorok</b> (indentasi) 4 spasi. Python memakai indentasi untuk menentukan baris mana yang termasuk di dalam blok. Di bahasa lain ini biasanya ditandai kurung kurawal.</li>
</ul>

<h3>Perulangan for</h3>
<p><code>for</code> mengulang sebuah blok untuk <b>setiap elemen</b> dalam sebuah kumpulan. Variabel setelah <code>for</code> akan berisi elemen yang sedang diproses.</p>
<pre class="run"><code>kota = ["Jakarta", "Bandung", "Medan"]
for k in kota:
    print("Kota:", k)

for huruf in "data":
    print(huruf)</code></pre>

<h3>range(): membuat deret angka</h3>
<p><code>range</code> menghasilkan deret bilangan bulat. Aturannya sama seperti slicing: angka akhir <b>tidak ikut</b>.</p>
<table>
<tr><th>Kode</th><th>Menghasilkan</th></tr>
<tr><td><code>range(5)</code></td><td>0, 1, 2, 3, 4</td></tr>
<tr><td><code>range(2, 6)</code></td><td>2, 3, 4, 5</td></tr>
<tr><td><code>range(0, 10, 3)</code></td><td>0, 3, 6, 9 (loncat 3)</td></tr>
<tr><td><code>range(10, 0, -2)</code></td><td>10, 8, 6, 4, 2 (mundur)</td></tr>
</table>
<pre class="run"><code>for i in range(1, 6):
    print(i, "kuadratnya", i ** 2)</code></pre>

<div class="vis" data-vis="loop-trace" data-title="Menjalankan loop selangkah demi selangkah"></div>

<h3>Menggabungkan loop dan kondisi</h3>
<p>Pola yang sangat umum adalah memeriksa setiap elemen lalu mengumpulkan atau menghitung yang memenuhi syarat. Pola ini disebut <b>akumulator</b>: siapkan wadah kosong sebelum loop, isi di dalam loop.</p>
<pre class="run"><code>nilai = [80, 45, 90, 30, 75, 60]

lulus = []          # wadah kosong
jumlah_gagal = 0    # penghitung mulai dari 0

for n in nilai:
    if n &gt;= 60:
        lulus.append(n)
    else:
        jumlah_gagal += 1      # sama dengan jumlah_gagal = jumlah_gagal + 1

print("Lulus:", lulus)
print("Tidak lulus:", jumlah_gagal, "orang")</code></pre>
<p>Ikuti jalannya program baris demi baris. Pada putaran pertama <code>n = 80</code>, kondisinya benar, jadi 80 masuk ke <code>lulus</code>. Pada putaran kedua <code>n = 45</code>, kondisinya salah, jadi penghitung bertambah. Begitu seterusnya sampai semua elemen diproses.</p>

<h3>enumerate dan zip</h3>
<pre class="run"><code>nama = ["Ani", "Budi", "Cici"]
skor = [88, 92, 79]

for i, n in enumerate(nama):       # dapat indeks sekaligus elemen
    print(i, n)

for n, s in zip(nama, skor):       # jalan bersama di dua list
    print(f"{n}: {s}")</code></pre>

<h3>while, break, dan continue</h3>
<p><code>while</code> mengulang <b>selama</b> kondisi bernilai benar. Pakai ketika kamu tidak tahu berapa kali harus mengulang.</p>
<pre class="run"><code>tabungan = 1_000_000      # garis bawah hanya untuk mudah dibaca
bulan = 0
while tabungan &lt; 2_000_000:
    tabungan *= 1.05     # bunga 5% per bulan
    bulan += 1
print(f"Butuh {bulan} bulan, tabungan menjadi Rp{tabungan:,.0f}")

for i in range(10):
    if i == 3:
        continue         # lewati sisa blok untuk i = 3
    if i == 6:
        break            # hentikan loop sepenuhnya
    print(i)</code></pre>
<div class="warn"><b>Awas loop tanpa akhir</b>
Jika kondisi <code>while</code> tidak pernah menjadi <code>False</code>, program akan berjalan terus dan browser bisa macet. Pastikan ada sesuatu di dalam loop yang mengubah kondisinya.</div>

<div class="tip"><b>Catatan untuk data science</b>
Loop sangat penting untuk dipahami. Namun saat bekerja dengan NumPy dan pandas, kamu akan jarang menulis loop atas jutaan baris, karena kedua pustaka itu punya operasi "vektor" yang jauh lebih cepat. Memahami loop membuatmu mengerti apa yang sebenarnya dilakukan operasi vektor itu.</div>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>IndentationError</code>: indentasi tidak konsisten. Gunakan 4 spasi (tombol Tab di editor ini sudah otomatis 4 spasi).</li>
<li><code>SyntaxError</code> karena lupa titik dua di akhir <code>if</code>/<code>for</code>/<code>while</code>.</li>
<li>Memakai <code>=</code> di dalam kondisi: <code>if x = 5:</code> salah, yang benar <code>if x == 5:</code>.</li>
<li>Membuat wadah (<code>hasil = []</code>) <b>di dalam</b> loop, sehingga isinya terhapus setiap putaran.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Perbandingan (<code>== != &gt; &lt; &gt;= &lt;=</code>) menghasilkan <code>True</code>/<code>False</code>; gabungkan dengan <code>and</code>, <code>or</code>, <code>not</code>.</li>
<li><code>if/elif/else</code> memilih blok yang dijalankan.</li>
<li><code>for</code> mengulang untuk setiap elemen; <code>range</code> membuat deret angka.</li>
<li>Pola akumulator: wadah kosong di luar loop, isi di dalam loop.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Isi list <code>genap</code> dengan semua bilangan genap dari 1 sampai 20 menggunakan <code>for</code> dan <code>if</code>. Petunjuk: bilangan genap adalah yang <code>i % 2 == 0</code>, dan supaya 20 ikut, gunakan <code>range(1, 21)</code>.</div>`,
    starter: `genap = []

# gunakan for dan if

print(genap)
`,
    solution: `genap = []
for i in range(1, 21):
    if i % 2 == 0:
        genap.append(i)
print(genap)
`,
    test: `assert genap == list(range(2, 21, 2)), "genap harus berisi 2, 4, ..., 20"`
  },
  // ------------------------------------------------------------------
  {
    id: 'py-4', title: 'Fungsi',
    html: `
<p>Saat analisis makin panjang, kamu akan menulis langkah yang sama berulang kali, misalnya membersihkan teks atau menghitung persentase. <b>Fungsi</b> membungkus langkah-langkah itu dengan sebuah nama, sehingga cukup ditulis sekali lalu dipanggil kapan saja.</p>

<div class="vis" data-vis="func-flow" data-title="Fungsi seperti mesin: argumen masuk, hasil keluar. Geser slider dan lihat hasilnya berubah"></div>

<h3>Mendefinisikan dan memanggil fungsi</h3>
<pre class="run"><code>def sapa(nama):
    pesan = f"Halo, {nama}!"
    return pesan

hasil = sapa("Ayu")     # memanggil fungsi
print(hasil)
print(sapa("Budi"))</code></pre>
<p>Bagian-bagian fungsi:</p>
<ul>
<li><code>def</code>: kata kunci untuk membuat fungsi.</li>
<li><code>sapa</code>: nama fungsi.</li>
<li><code>(nama)</code>: <b>parameter</b>, yaitu "lubang" untuk nilai masukan. Nilai yang benar-benar dikirim saat memanggil (<code>"Ayu"</code>) disebut <b>argumen</b>.</li>
<li>Badan fungsi ditulis menjorok setelah titik dua.</li>
<li><code>return</code>: mengembalikan hasil ke pemanggil dan langsung keluar dari fungsi.</li>
</ul>
<p>Mendefinisikan fungsi tidak menjalankan isinya. Isinya baru dijalankan ketika fungsi <b>dipanggil</b> dengan tanda kurung, misalnya <code>sapa("Ayu")</code>.</p>

<h3>return vs print</h3>
<p>Ini sumber kebingungan yang paling sering. <code>print</code> hanya <b>menampilkan</b> ke layar. <code>return</code> <b>memberikan nilai</b> yang bisa disimpan dan diolah lebih lanjut.</p>
<pre class="run"><code>def kuadrat_print(x):
    print(x ** 2)

def kuadrat_return(x):
    return x ** 2

a = kuadrat_print(4)     # menampilkan 16, tapi a berisi None
b = kuadrat_return(4)    # tidak menampilkan apa-apa, b berisi 16
print("a =", a)
print("b =", b)
print("b + 1 =", b + 1)  # hasil return bisa dihitung lagi</code></pre>
<p>Fungsi tanpa <code>return</code> otomatis mengembalikan <code>None</code>. Dalam data science hampir selalu kamu ingin <code>return</code>, agar hasilnya bisa dipakai di langkah berikutnya.</p>

<h3>Beberapa parameter dan nilai default</h3>
<pre class="run"><code>def harga_akhir(harga, diskon=0.0, pajak=0.11):
    setelah_diskon = harga * (1 - diskon)
    return setelah_diskon * (1 + pajak)

print(harga_akhir(100000))                     # pakai default
print(harga_akhir(100000, 0.2))                # diskon 20%
print(harga_akhir(100000, pajak=0, diskon=0.5))  # argumen bernama, urutan bebas</code></pre>
<p>Parameter dengan nilai default (<code>diskon=0.0</code>) boleh tidak diisi. Argumen bernama (<code>pajak=0</code>) membuat kode lebih jelas dibaca. Pustaka seperti pandas dan scikit-learn memakai pola ini di mana-mana, contohnya <code>sort_values("harga", ascending=False)</code>.</p>

<h3>Mengembalikan beberapa nilai</h3>
<pre class="run"><code>def ringkas(data):
    rata = sum(data) / len(data)
    return min(data), max(data), rata   # dikembalikan sebagai tuple

terkecil, terbesar, rata = ringkas([4, 8, 15, 16, 23, 42])
print(terkecil, terbesar, rata)</code></pre>

<h3>Ruang lingkup variabel (scope)</h3>
<p>Variabel yang dibuat <b>di dalam</b> fungsi hanya ada di dalam fungsi itu. Ini mencegah fungsi saling mengganggu.</p>
<pre class="run"><code>def hitung():
    rahasia = 42
    return rahasia * 2

print(hitung())
print(rahasia)   # NameError: rahasia tidak dikenal di luar fungsi</code></pre>

<h3>Docstring: dokumentasi fungsi</h3>
<pre class="run"><code>def bmi(berat_kg, tinggi_m):
    """Menghitung Body Mass Index = berat / tinggi^2."""
    return berat_kg / tinggi_m ** 2

print(round(bmi(60, 1.65), 1))
help(bmi)</code></pre>
<p>Teks dalam tiga tanda kutip di baris pertama fungsi adalah <b>docstring</b>. Ia muncul ketika seseorang memanggil <code>help()</code>. Biasakan menulisnya agar kamu sendiri paham kodenya beberapa bulan kemudian.</p>

<h3>Lambda: fungsi satu baris</h3>
<p><code>lambda</code> membuat fungsi kecil tanpa nama. Sering dipakai sebagai argumen untuk fungsi lain, misalnya sebagai kunci pengurutan atau di pandas <code>df["x"].apply(lambda v: v * 2)</code>.</p>
<pre class="run"><code>produk = [("Tas", 120000), ("Pensil", 3000), ("Buku", 15000)]
urut_harga = sorted(produk, key=lambda p: p[1])
print(urut_harga)</code></pre>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Memakai <code>print</code> padahal seharusnya <code>return</code>, sehingga hasilnya <code>None</code>.</li>
<li>Lupa tanda kurung saat memanggil: <code>sapa</code> hanya merujuk ke fungsinya, <code>sapa("Ayu")</code> yang menjalankannya.</li>
<li>Jumlah argumen tidak cocok: <code>TypeError: missing 1 required positional argument</code>.</li>
<li>Menulis kode setelah <code>return</code> lalu heran kenapa tidak jalan. Kode setelah <code>return</code> tidak pernah dieksekusi.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li><code>def nama(parameter):</code> membuat fungsi; panggil dengan <code>nama(argumen)</code>.</li>
<li><code>return</code> mengembalikan nilai; <code>print</code> hanya menampilkan.</li>
<li>Parameter bisa punya nilai default dan bisa diisi dengan nama.</li>
<li>Variabel di dalam fungsi bersifat lokal.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Lengkapi fungsi <code>luas_lingkaran(r)</code> agar <b>mengembalikan</b> (bukan mencetak) luas lingkaran, yaitu <code>3.14159 * r ** 2</code>. Ganti kata <code>pass</code> dengan kodemu. (<code>pass</code> adalah perintah "tidak melakukan apa-apa" yang dipakai sebagai pengisi sementara.)</div>`,
    starter: `def luas_lingkaran(r):
    pass

print(luas_lingkaran(2))
`,
    solution: `def luas_lingkaran(r):
    return 3.14159 * r ** 2

print(luas_lingkaran(2))
`,
    test: `assert abs(luas_lingkaran(2) - 12.56636) < 1e-4, "luas_lingkaran(2) seharusnya 12.56636"
assert abs(luas_lingkaran(10) - 314.159) < 1e-3`
  },
  // ------------------------------------------------------------------
  {
    id: 'py-5', title: 'Comprehension',
    html: `
<p>Di materi perulangan kamu membuat list baru dengan pola: siapkan list kosong, loop, lalu <code>append</code>. Pola itu begitu sering muncul sehingga Python menyediakan cara menulisnya dalam satu baris, yang disebut <b>list comprehension</b>.</p>

<h3>Dari loop biasa ke comprehension</h3>
<pre class="run"><code># Cara panjang
kuadrat = []
for x in range(1, 6):
    kuadrat.append(x ** 2)
print(kuadrat)

# Cara comprehension, hasilnya sama
kuadrat = [x ** 2 for x in range(1, 6)]
print(kuadrat)</code></pre>
<p>Cara membacanya: <b>"buat list berisi <code>x ** 2</code>, untuk setiap <code>x</code> di <code>range(1, 6)</code>"</b>. Bentuk umumnya:</p>
<pre><code>[ekspresi  for elemen in kumpulan]</code></pre>
<ul>
<li><b>ekspresi</b>: apa yang ingin dimasukkan ke list baru (boleh perhitungan, pemanggilan fungsi, dan lain-lain).</li>
<li><b>elemen</b>: nama sementara untuk setiap item.</li>
<li><b>kumpulan</b>: sumber data yang diulang.</li>
</ul>

<h3>Menambahkan filter dengan if</h3>
<pre class="run"><code>angka = [12, 7, 3, 18, 25, 4, 9]

besar = [n for n in angka if n &gt; 8]
print(besar)                     # hanya yang &gt; 8

genap_x10 = [n * 10 for n in angka if n % 2 == 0]
print(genap_x10)</code></pre>
<p>Bacanya: "ambil <code>n</code>, untuk setiap <code>n</code> di <code>angka</code>, <b>jika</b> <code>n &gt; 8</code>". Ini persis operasi <b>filter</b> yang nanti kamu lakukan di pandas.</p>

<div class="vis" data-vis="comp-filter" data-title="Comprehension: filter dan transformasi. Geser ambang batasnya"></div>

<h3>if-else di dalam ekspresi</h3>
<p>Kalau kamu ingin <b>mengubah</b> setiap elemen (bukan membuangnya), letakkan <code>if ... else ...</code> di bagian ekspresi, sebelum <code>for</code>:</p>
<pre class="run"><code>nilai = [80, 45, 90, 30]
status = ["lulus" if n &gt;= 60 else "gagal" for n in nilai]
print(status)</code></pre>
<div class="tip"><b>Cara mengingat posisi if</b>
<code>if</code> <b>setelah</b> <code>for</code> = filter (jumlah elemen bisa berkurang).<br>
<code>if ... else</code> <b>sebelum</b> <code>for</code> = transformasi (jumlah elemen tetap).</div>

<h3>Contoh pembersihan data</h3>
<pre class="run"><code>kota_mentah = ["  jakarta", "BANDUNG ", "surabaya", "", "  Medan  "]

kota_bersih = [k.strip().title() for k in kota_mentah if k.strip() != ""]
print(kota_bersih)</code></pre>
<p><code>strip()</code> membuang spasi di awal dan akhir, <code>title()</code> membuat huruf pertama kapital. Membersihkan teks seperti ini adalah pekerjaan sehari-hari data scientist.</p>

<h3>Dict comprehension</h3>
<p>Dengan kurung kurawal dan format <code>kunci: nilai</code>, kamu bisa membuat dictionary:</p>
<pre class="run"><code>kata = ["data", "science", "python"]
panjang = {k: len(k) for k in kata}
print(panjang)

harga = {"apel": 20000, "jeruk": 15000, "mangga": 30000}
diskon = {buah: h * 0.9 for buah, h in harga.items()}
print(diskon)

mahal = {buah: h for buah, h in harga.items() if h &gt; 18000}
print(mahal)</code></pre>
<p><code>harga.items()</code> menghasilkan pasangan <code>(kunci, nilai)</code> sehingga bisa diurai menjadi dua variabel sekaligus.</p>

<h3>Kapan sebaiknya tidak memakai comprehension</h3>
<p>Comprehension bagus untuk transformasi yang singkat. Jika logikanya panjang, memerlukan beberapa <code>if</code> bertingkat, atau ada efek samping seperti mencetak, gunakan loop biasa supaya mudah dibaca. Kode yang mudah dibaca lebih penting daripada kode yang pendek.</p>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Menaruh <code>else</code> setelah <code>for</code>: <code>[n for n in x if n &gt; 0 else 0]</code> adalah <code>SyntaxError</code>. Pindahkan ke depan: <code>[n if n &gt; 0 else 0 for n in x]</code>.</li>
<li>Lupa bahwa <code>range(1, 10)</code> berhenti di 9.</li>
<li>Untuk dict comprehension, lupa titik dua <code>kunci: nilai</code> sehingga yang terbentuk justru set.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li><code>[ekspresi for x in data]</code> membuat list baru dari data lain.</li>
<li><code>[x for x in data if syarat]</code> menyaring data.</li>
<li><code>[a if syarat else b for x in data]</code> mengubah setiap elemen.</li>
<li><code>{k: v for ...}</code> membuat dictionary.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Dengan comprehension, buat <code>kuadrat</code> berisi kuadrat bilangan 1 sampai 10 (<code>[1, 4, ..., 100]</code>), dan dict <code>panjang</code> yang memetakan setiap kata di <code>kata</code> ke jumlah hurufnya.</div>`,
    starter: `kata = ["data", "science", "python"]

kuadrat = None
panjang = None

print(kuadrat)
print(panjang)
`,
    solution: `kata = ["data", "science", "python"]
kuadrat = [x ** 2 for x in range(1, 11)]
panjang = {k: len(k) for k in kata}
print(kuadrat)
print(panjang)
`,
    test: `assert kuadrat == [1, 4, 9, 16, 25, 36, 49, 64, 81, 100], "kuadrat harus 1..10 dikuadratkan"
assert panjang == {"data": 4, "science": 7, "python": 6}, "panjang salah"`
  },
  ]
});
