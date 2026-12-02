// Kelas 3 (Python), Modul 0: Persiapan Belajar (8 artikel).
Object.assign(window.MATERI, {
  'k3-m0-b1': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan mengapa Python dipilih banyak orang dan apa yang akan kamu kuasai setelah kelas ini.',
    isi: `
<h3>Mengapa Python?</h3>
<p>Python adalah bahasa pemrograman yang dirancang agar mudah dibaca. Kodenya mirip kalimat sederhana, sehingga cocok bagi pemula. Namun jangan salah: Python juga dipakai perusahaan besar untuk situs web, otomasi, analisis data, kecerdasan buatan, hingga riset ilmiah.</p>
<ul>
<li><b>Mudah dipelajari</b>: sintaks ringkas, tanpa tanda kurung kurawal dan titik koma yang berlebihan.</li>
<li><b>Serbaguna</b>: satu bahasa untuk banyak bidang.</li>
<li><b>Ekosistem besar</b>: ribuan pustaka siap pakai seperti NumPy, pandas, dan matplotlib.</li>
<li><b>Komunitas aktif</b>: hampir setiap masalah sudah pernah ditanyakan dan dijawab orang lain.</li>
</ul>
<h3>Yang akan kamu pelajari</h3>
<p>Kelas ini mengantarmu dari nol sampai bisa menulis program Python yang rapi: variabel dan tipe data, struktur data (list, dictionary), percabangan dan perulangan, fungsi, OOP, gaya penulisan kode, pengujian, dan pustaka populer.</p>
<h3>Program pertamamu</h3>
<pre class="run"><code>kelas = "Memulai Pemrograman dengan Python"
jumlah_modul = 14
print("Selamat datang di", kelas)
print("Perjalanan kita terdiri dari", jumlah_modul, "modul")</code></pre>
<p>Dua baris pertama menyimpan nilai ke variabel, dan <code>print</code> menampilkannya. Hanya itu yang dibutuhkan untuk program sederhana.</p>`,
    ringkasan: [
      'Python dipilih karena mudah dibaca, serbaguna, punya ekosistem pustaka besar, dan komunitas aktif.',
      'Kelas ini membawamu dari dasar sampai OOP, pengujian, dan pustaka populer.',
      'print menampilkan nilai, dan variabel menyimpan nilai untuk dipakai lagi.',
    ],
    tugas: `<p>Buat variabel <code>nama</code> berisi namamu, dan <code>sapaan</code> berisi teks <code>"Halo, "</code> ditambah nama (gunakan <code>+</code>). Contoh: nama <code>"Sari"</code> menghasilkan <code>"Halo, Sari"</code>.</p>`,
    starter: `nama = "Sari"
sapaan = None   # gabungkan "Halo, " dengan nama
print(sapaan)
`,
    solution: `nama = "Sari"
sapaan = "Halo, " + nama
print(sapaan)
`,
    test: `assert sapaan == "Halo, " + nama, "sapaan harus 'Halo, ' diikuti nama"`,
  }),

  'k3-m0-b2': MATERI_ART({
    tujuan: 'Kamu tahu cara belajar pemrograman yang efektif dan bisa menghitung waktu latihan yang dibutuhkan.',
    isi: `
<h3>Pemrograman dipelajari dengan melakukan</h3>
<p>Membaca tentang coding tanpa mengetik kode sama seperti membaca tentang berenang tanpa masuk kolam. Pola belajar yang disarankan di kelas ini:</p>
<ol>
<li><b>Baca</b> penjelasan secukupnya.</li>
<li><b>Jalankan</b> contoh, lalu <b>ubah</b> nilainya dan tebak dulu hasilnya.</li>
<li><b>Kerjakan</b> latihan dengan tangan sendiri sebelum mengintip solusi.</li>
<li><b>Ulangi</b> keesokan harinya dengan menulis ulang tanpa melihat.</li>
</ol>
<h3>Bersahabat dengan error</h3>
<p>Setiap programmer, dari pemula sampai profesional, menghadapi error setiap hari. Anggap pesan error sebagai petunjuk, bukan hukuman. Kalau buntu lebih dari 15 menit, istirahat sebentar, jelaskan masalahnya dengan kata-kata sendiri (sering solusinya muncul saat menjelaskan), atau cari di catatan dan tanyakan pada tutor.</p>
<h3>Konsistensi mengalahkan intensitas</h3>
<p>Belajar 30 menit setiap hari lebih efektif daripada 5 jam sekali seminggu. Gunakan Pomodoro di aplikasi ini: 25 menit fokus, 5 menit istirahat.</p>
<pre class="run"><code>menit_per_hari = 30
hari_per_minggu = 5
total_menit = menit_per_hari * hari_per_minggu
print("Waktu belajar seminggu:", total_menit, "menit atau", total_menit / 60, "jam")</code></pre>`,
    ringkasan: [
      'Belajar coding efektif dengan pola baca, jalankan, ubah, kerjakan, lalu ulangi.',
      'Error adalah petunjuk, dan menjelaskan masalah dengan kata-kata sendiri sering membantu menemukan solusinya.',
      'Konsistensi harian lebih baik daripada belajar panjang sesekali.',
    ],
    tugas: `<p>Jika kamu belajar 45 menit per hari selama 6 hari seminggu, hitung total menit (<code>total_menit</code>) dan jumlah sesi Pomodoro 25 menit penuh yang muat (<code>sesi</code>, pakai pembagian bulat <code>//</code>).</p>`,
    starter: `menit_per_hari = 45
hari_per_minggu = 6
total_menit = None
sesi = None
print(total_menit, sesi)
`,
    solution: `menit_per_hari = 45
hari_per_minggu = 6
total_menit = menit_per_hari * hari_per_minggu
sesi = total_menit // 25
print(total_menit, sesi)
`,
    test: `assert total_menit == 270, "45 * 6 = 270"
assert sesi == 10, "270 // 25 = 10"`,
  }),

  'k3-m0-b3': MATERI_ART({
    tujuan: 'Kamu bisa memakai editor, tombol Jalankan, dan panel Output di aplikasi ini untuk menjalankan kode Python.',
    isi: `
<h3>Editor dan output</h3>
<p>Di sisi kanan layar ada editor kode. Tulis kode Python di sana, lalu tekan <b>Jalankan</b>. Hasil <code>print</code> muncul di panel <b>Output</b>. Kode berjalan langsung di browsermu lewat Pyodide, yaitu Python yang dikompilasi untuk web, jadi tidak ada yang perlu dipasang.</p>
<h3>print: menampilkan hasil</h3>
<p>Fungsi <code>print()</code> menampilkan nilai ke layar. Kamu bisa menampilkan beberapa nilai sekaligus dipisah koma. Python menyisipkan spasi di antaranya.</p>
<pre class="run"><code>print("Halo dunia")
print("Umur:", 25)
print("Total:", 3 * 15000)</code></pre>
<h3>Mengatur tampilan print</h3>
<p><code>print</code> punya dua pengaturan yang berguna: <code>sep</code> (pemisah antar nilai) dan <code>end</code> (apa yang dicetak di akhir, bawaannya baris baru).</p>
<pre class="run"><code>print("2024", "05", "17", sep="-")
print("Loading", end="...")
print("selesai")</code></pre>
<h3>Komentar</h3>
<p>Teks setelah tanda <code>#</code> diabaikan Python. Gunakan untuk menjelaskan kode kepada manusia, terutama alasan di balik sebuah keputusan.</p>`,
    ringkasan: [
      'Tulis kode di editor dan tekan Jalankan untuk melihat hasilnya di panel Output.',
      'print menampilkan nilai, dengan pengaturan sep dan end untuk mengatur tampilan.',
      'Komentar diawali # dan diabaikan Python.',
    ],
    tugas: `<p>Gabungkan list <code>bagian</code> (<code>"2024"</code>, <code>"05"</code>, <code>"17"</code>) menjadi teks <code>"2024-05-17"</code> memakai <code>"-".join(bagian)</code>, simpan di <code>hasil</code>.</p>`,
    starter: `bagian = ["2024", "05", "17"]
hasil = None   # gabungkan bagian dengan tanda "-" memakai join
print(hasil)
`,
    solution: `bagian = ["2024", "05", "17"]
hasil = "-".join(bagian)
print(hasil)
`,
    test: `assert hasil == "2024-05-17", "hasil harus 2024-05-17"`,
  }),

  'k3-m0-b4': MATERI_ART({
    tujuan: 'Kamu tahu cara memasang Python di komputermu sendiri dan memeriksa versinya.',
    isi: `
<h3>Memasang Python</h3>
<p>Di aplikasi ini kamu tidak perlu memasang apa pun. Tetapi untuk proyek nyata kamu akan butuh Python di komputer sendiri. Langkahnya:</p>
<ol>
<li>Unduh pemasang dari <b>python.org</b> (pilih versi 3 yang terbaru yang stabil).</li>
<li>Di Windows, centang <b>Add python.exe to PATH</b> sebelum menekan Install.</li>
<li>Buka terminal (Command Prompt, PowerShell, atau Terminal) dan ketik <code>python --version</code>.</li>
</ol>
<p>Alternatif untuk analisis data adalah <b>Anaconda</b>, yaitu paket yang sudah membawa Python dan pustaka data populer. Pilihan ketiga: <b>Google Colab</b>, notebook online gratis yang tidak perlu pemasangan.</p>
<h3>Membaca nomor versi</h3>
<p>Nomor versi berbentuk <code>mayor.minor.patch</code>, misalnya <code>3.11.4</code>. Mayor berubah bila ada perubahan besar, minor untuk fitur baru, patch untuk perbaikan bug. Kamu akan sering perlu memeriksa apakah versi cukup baru.</p>
<pre class="run"><code>import sys

print(sys.version)
versi = "3.11.4"
mayor, minor, patch = versi.split(".")
print("Mayor:", mayor, "| Minor:", minor, "| Patch:", patch)
print(int(mayor) &gt;= 3)</code></pre>
<p><code>split(".")</code> memecah teks di setiap titik menjadi list. Tiga nilainya langsung dipisah ke tiga variabel (disebut unpacking).</p>`,
    ringkasan: [
      'Python bisa dipasang dari python.org, Anaconda, atau dipakai online lewat Colab.',
      'Periksa pemasangan dengan python --version di terminal.',
      'Nomor versi terdiri dari mayor, minor, dan patch, dan split memecahnya menjadi bagian-bagian.',
    ],
    tugas: `<p>Dari teks <code>versi</code>, ambil bagian mayor dan minor sebagai bilangan bulat ke <code>mayor</code> dan <code>minor</code>.</p>`,
    starter: `versi = "3.12.1"
mayor = None
minor = None
print(mayor, minor)
`,
    solution: `versi = "3.12.1"
bagian = versi.split(".")
mayor = int(bagian[0])
minor = int(bagian[1])
print(mayor, minor)
`,
    test: `assert mayor == 3 and minor == 12, "mayor 3 dan minor 12, bertipe int"
assert isinstance(mayor, int) and isinstance(minor, int)`,
  }),

  'k3-m0-b5': MATERI_ART({
    tujuan: 'Kamu mengenal tiga cara menjalankan Python: mode interaktif, skrip, dan notebook.',
    isi: `
<h3>Tiga cara menjalankan Python</h3>
<ul>
<li><b>Mode interaktif (REPL)</b>: ketik <code>python</code> di terminal, lalu tulis satu baris dan langsung lihat hasilnya. Cocok untuk mencoba hal kecil.</li>
<li><b>Skrip (.py)</b>: tulis kode di berkas bernama misalnya <code>hitung.py</code>, lalu jalankan dengan <code>python hitung.py</code>. Cocok untuk program yang utuh.</li>
<li><b>Notebook (.ipynb)</b>: dokumen berisi sel kode, hasil, dan teks (Jupyter, Colab). Cocok untuk analisis data.</li>
</ul>
<p>Editor di aplikasi ini mirip skrip: seluruh kode dijalankan dari atas ke bawah setiap kali kamu menekan Jalankan.</p>
<h3>Kode dijalankan berurutan</h3>
<p>Python membaca skrip dari baris pertama ke bawah, satu baris demi satu. Urutan penting: sebuah variabel harus dibuat sebelum dipakai.</p>
<pre class="run"><code>harga = 10000
print("Harga:", harga)
harga = 12000          # nilai diganti di sini
print("Harga baru:", harga)</code></pre>
<h3>Skrip yang bisa dijalankan sekaligus diimpor</h3>
<p>Pada berkas skrip, kamu akan sering melihat pola ini:</p>
<pre><code>def sapa(nama):
    return "Halo, " + nama

if __name__ == "__main__":
    print(sapa("Dewi"))</code></pre>
<p>Blok <code>if __name__ == "__main__":</code> hanya berjalan ketika berkas dijalankan langsung dari terminal, bukan saat diimpor oleh berkas lain. (Di editor web ini kamu tidak perlu menulisnya, cukup panggil fungsinya.) Kita bahas fungsi dan modul lebih jauh nanti.</p>`,
    ringkasan: [
      'Python bisa dijalankan lewat REPL, skrip .py, atau notebook.',
      'Kode dijalankan berurutan dari atas ke bawah, jadi variabel harus dibuat sebelum dipakai.',
      'Blok if __name__ == "__main__" menjalankan kode hanya saat berkas dieksekusi langsung.',
    ],
    tugas: `<p>Variabel <code>saldo</code> bernilai 100000. Tambahkan 50000 lalu kurangi 30000, simpan hasil akhirnya di <code>saldo_akhir</code>. Lakukan berurutan dengan tiga baris kode.</p>`,
    starter: `saldo = 100000
# tambah 50000 lalu kurangi 30000 secara berurutan
saldo_akhir = saldo
print(saldo_akhir)
`,
    solution: `saldo = 100000
saldo = saldo + 50000
saldo = saldo - 30000
saldo_akhir = saldo
print(saldo_akhir)
`,
    test: `assert saldo_akhir == 120000, "100000 + 50000 - 30000 = 120000"`,
  }),

  'k3-m0-b6': MATERI_ART({
    tujuan: 'Kamu mengenal pip, virtual environment, dan editor kode sebagai peralatan dasar programmer Python.',
    isi: `
<h3>pip: pemasang pustaka</h3>
<p><b>pip</b> adalah alat untuk memasang pustaka Python dari PyPI (gudang pustaka resmi). Contoh di terminal:</p>
<pre><code>pip install pandas
pip install numpy==1.26.0
pip list</code></pre>
<p>Tanda <code>==</code> mengunci versi tertentu. Daftar pustaka beserta versinya biasanya disimpan di berkas <code>requirements.txt</code> agar orang lain bisa memasang hal yang sama dengan <code>pip install -r requirements.txt</code>.</p>
<h3>Virtual environment</h3>
<p>Proyek berbeda bisa butuh versi pustaka berbeda. Virtual environment (venv) membuat "ruang terpisah" untuk tiap proyek sehingga pustakanya tidak saling bentrok.</p>
<pre><code>python -m venv .venv
.venv\\Scripts\\activate        (Windows)
source .venv/bin/activate      (macOS/Linux)</code></pre>
<h3>Editor kode</h3>
<p>Kamu bisa menulis Python di editor teks apa pun, tetapi editor kode seperti <b>Visual Studio Code</b> memberi bantuan berupa pewarnaan sintaks, saran otomatis, dan penjalan kode. Alternatif: PyCharm dan Jupyter.</p>
<h3>Contoh: membaca requirements.txt</h3>
<pre class="run"><code>isi = """numpy==1.26.0
pandas==2.1.4
matplotlib==3.8.2"""

versi = {}
for baris in isi.splitlines():
    nama, nomor = baris.split("==")
    versi[nama] = nomor
print(versi)
print(versi["pandas"])</code></pre>`,
    ringkasan: [
      'pip memasang pustaka dari PyPI, dan requirements.txt mencatat daftar beserta versinya.',
      'Virtual environment memisahkan pustaka antar proyek.',
      'Editor kode seperti VS Code mempercepat penulisan dengan pewarnaan dan saran otomatis.',
    ],
    tugas: `<p>Ubah teks <code>isi</code> (satu pustaka per baris, berformat <code>nama==versi</code>) menjadi dictionary <code>versi</code> berisi nama sebagai kunci dan versi sebagai nilai.</p>`,
    starter: `isi = """requests==2.31.0
flask==3.0.0"""
versi = {}
# isi dictionary dengan perulangan

print(versi)
`,
    solution: `isi = """requests==2.31.0
flask==3.0.0"""
versi = {}
for baris in isi.splitlines():
    nama, nomor = baris.split("==")
    versi[nama] = nomor

print(versi)
`,
    test: `assert versi == {"requests": "2.31.0", "flask": "3.0.0"}, "pisahkan tiap baris di tanda =="`,
  }),

  'k3-m0-b7': MATERI_ART({
    tujuan: 'Kamu bisa membaca pesan error Python (traceback) dan memperbaiki kesalahan yang paling umum.',
    isi: `
<h3>Anatomi sebuah error</h3>
<p>Saat kode bermasalah, Python menampilkan <b>traceback</b>: jejak yang menunjukkan di baris mana masalah terjadi, diakhiri jenis dan penjelasan error. Baca dari bawah ke atas: baris terakhir adalah inti masalahnya.</p>
<ul>
<li><b>SyntaxError</b>: penulisan salah (kurung tidak ditutup, titik dua terlupa). Kode bahkan tidak mulai jalan.</li>
<li><b>NameError</b>: memakai nama yang belum dibuat (salah ketik variabel).</li>
<li><b>TypeError</b>: tipe tidak cocok, misalnya <code>"5" + 3</code>.</li>
<li><b>ValueError</b>: tipe benar tetapi nilai tidak cocok, misalnya <code>int("abc")</code>.</li>
<li><b>ZeroDivisionError</b>: membagi dengan nol.</li>
<li><b>IndexError</b> dan <b>KeyError</b>: indeks atau kunci tidak ada.</li>
<li><b>IndentationError</b>: indentasi (spasi di awal baris) tidak konsisten.</li>
</ul>
<h3>Menangkap error dengan try/except</h3>
<p>Bila error mungkin terjadi, tangani dengan <code>try</code> dan <code>except</code> agar program tidak berhenti mendadak.</p>
<pre class="run"><code>def bagi(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "tidak bisa dibagi nol"

print(bagi(10, 2))
print(bagi(10, 0))

try:
    int("abc")
except ValueError as e:
    print("Error:", e)</code></pre>
<h3>Strategi memperbaiki</h3>
<ol>
<li>Baca baris terakhir traceback dan nomor barisnya.</li>
<li>Periksa baris itu dan baris sebelumnya.</li>
<li>Cetak nilai variabel dengan <code>print</code> untuk memastikan isinya sesuai dugaan.</li>
<li>Kecilkan masalah: jalankan potongan kecil kode secara terpisah.</li>
</ol>`,
    ringkasan: [
      'Traceback dibaca dari bawah: jenis error dan pesannya menunjukkan inti masalah.',
      'Error umum: SyntaxError, NameError, TypeError, ValueError, ZeroDivisionError, IndexError, KeyError.',
      'try/except menangani error yang mungkin terjadi tanpa menghentikan program.',
    ],
    tugas: `<p>Lengkapi <code>ke_angka(teks)</code>: kembalikan <code>int(teks)</code>, tetapi bila teks tidak bisa diubah (memunculkan <code>ValueError</code>) kembalikan <code>0</code>.</p>`,
    starter: `def ke_angka(teks):
    return None

print(ke_angka("42"), ke_angka("abc"))
`,
    solution: `def ke_angka(teks):
    try:
        return int(teks)
    except ValueError:
        return 0

print(ke_angka("42"), ke_angka("abc"))
`,
    test: `assert ke_angka("42") == 42
assert ke_angka("abc") == 0
assert ke_angka("") == 0`,
  }),

  'k3-m0-b8': MATERI_ART({
    tujuan: 'Kamu bisa menyusun rencana belajar Python yang realistis dengan target mingguan.',
    isi: `
<h3>Peta perjalanan</h3>
<p>Kelas ini berdurasi sekitar 60 jam dan terbagi dalam 14 modul. Modul 2 (Berinteraksi dengan Data), Modul 5 (Control Flow), dan Modul 8 (Subprogram) paling berat dan paling berharga. Beri diri sendiri waktu lebih lama di sana.</p>
<h3>Menyusun target mingguan</h3>
<ol>
<li>Tentukan jam belajar per minggu yang jujur dengan jadwalmu.</li>
<li>Bagi total jam kelas dengan jam per minggu untuk mendapat perkiraan lama.</li>
<li>Tambahkan cadangan 20 persen untuk minggu yang tidak berjalan sesuai rencana.</li>
<li>Tetapkan satu proyek kecil sebagai tujuan akhir, misalnya program pengelola catatan keuangan.</li>
</ol>
<pre class="run"><code>import math

total_jam = 60
jam_per_minggu = 6
minggu_inti = math.ceil(total_jam / jam_per_minggu)
minggu_dengan_cadangan = math.ceil(minggu_inti * 1.2)
print("Perkiraan:", minggu_inti, "minggu, dengan cadangan:", minggu_dengan_cadangan, "minggu")</code></pre>
<h3>Ukur kemajuan dengan hasil</h3>
<p>Ukuran kemajuan yang baik bukan jam yang dihabiskan, tetapi hal yang bisa kamu buat. Setiap akhir modul, tanyakan: "Apa yang sekarang bisa kubuat yang sebelumnya tidak bisa?"</p>`,
    ringkasan: [
      'Kelas ini sekitar 60 jam dalam 14 modul, dengan Modul 2, 5, dan 8 sebagai yang terberat.',
      'Rencana mingguan = total jam dibagi jam per minggu, ditambah cadangan sekitar 20 persen.',
      'Ukur kemajuan dari hal yang bisa kamu buat, bukan dari lamanya belajar.',
    ],
    tugas: `<p>Hitung dengan <code>total_jam = 60</code> dan <code>jam_per_minggu = 8</code>: <code>minggu_inti</code> (dibulatkan ke atas) dan <code>minggu_cadangan</code> (<code>minggu_inti * 1.2</code> dibulatkan ke atas).</p>`,
    starter: `import math

total_jam = 60
jam_per_minggu = 8
minggu_inti = None
minggu_cadangan = None
print(minggu_inti, minggu_cadangan)
`,
    solution: `import math

total_jam = 60
jam_per_minggu = 8
minggu_inti = math.ceil(total_jam / jam_per_minggu)
minggu_cadangan = math.ceil(minggu_inti * 1.2)
print(minggu_inti, minggu_cadangan)
`,
    test: `assert minggu_inti == 8, "60 / 8 = 7,5 dibulatkan ke atas menjadi 8"
assert minggu_cadangan == 10, "8 * 1,2 = 9,6 dibulatkan ke atas menjadi 10"`,
  }),
});
