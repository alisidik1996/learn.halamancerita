// Kelas 3 Memulai Pemrograman dengan Python, Modul 0: Persiapan Belajar.
// Urutan: tentang kelas -> kenapa Python -> cara latihan -> instalasi -> cara menjalankan -> pip & venv -> membaca error -> berpikir algoritmik.
Object.assign(window.MATERI, {
  'k3-m0-b1': A({
    judul: 'Tentang Kelas Python dan Peta Belajarnya',
    tujuan: 'Kamu tahu isi kelas Python, urutan modulnya, dan kemampuan yang dimiliki setelah selesai.',
    isi: `<h3>Dari nol sampai siap dipakai untuk data</h3>
<p>Kelas ini mengajarkan Python dari dasar: menulis perintah, menyimpan data, membuat keputusan, mengulang, membungkus kode dalam fungsi dan kelas, menulis kode rapi, mengujinya, sampai memakai library populer seperti NumPy, pandas, dan matplotlib.</p>
<table><thead><tr><th>Modul</th><th>Isi</th></tr></thead><tbody>
<tr><td>1. Berkenalan dengan Python</td><td>sintaks, variabel, tipe data dasar, operator, string, print</td></tr>
<tr><td>2. Berinteraksi dengan Data</td><td>input, list, tuple, set, dictionary, berkas teks dan CSV</td></tr>
<tr><td>3. Ekspresi</td><td>operator perbandingan, logika, keanggotaan, prioritas</td></tr>
<tr><td>4. Aksi Sekuensial</td><td>urutan eksekusi, penugasan, fungsi bawaan, modul</td></tr>
<tr><td>5. Control Flow</td><td>if, for, while, break/continue, pola perulangan</td></tr>
<tr><td>6. Array</td><td>operasi array, pencarian, pengurutan, NumPy dasar</td></tr>
<tr><td>7. Matriks</td><td>list 2 dimensi, operasi matriks, NumPy 2D</td></tr>
<tr><td>8. Subprogram</td><td>fungsi, parameter, return, scope, lambda, rekursi</td></tr>
<tr><td>9. OOP</td><td>kelas, objek, atribut, method, pewarisan, enkapsulasi</td></tr>
<tr><td>10. Style Guide</td><td>PEP 8, penamaan, komentar, docstring, type hint, linter</td></tr>
<tr><td>11. Unit Testing</td><td>assert, unittest, pytest</td></tr>
<tr><td>12. Library Populer</td><td>math, statistics, datetime, collections, re, json, NumPy, pandas, matplotlib, requests</td></tr></tbody></table>
<pre class="run"><code>print("Halo, Python!")
print("Kelas ini punya", 14, "modul")</code></pre>`,
    ringkasan: ['Kelas ini mengajarkan Python dari sintaks dasar sampai library populer.', 'Urutannya: data, ekspresi, alur, struktur data, fungsi, OOP, gaya, pengujian, library.', 'Setiap artikel diakhiri latihan yang dinilai otomatis.'],
    tugas: '<p>Tulis fungsi <code>sapa(nama)</code> yang mengembalikan teks <code>"Halo, NAMA!"</code>, misalnya <code>sapa("Ani")</code> menghasilkan <code>"Halo, Ani!"</code>.</p>',
    starter: 'def sapa(nama):\n    return ""\n\nprint(sapa("Ani"))\n',
    solution: 'def sapa(nama):\n    return "Halo, " + nama + "!"\n\nprint(sapa("Ani"))\n',
    test: 'assert sapa("Ani") == "Halo, Ani!"\nassert sapa("Budi") == "Halo, Budi!"',
  }),

  'k3-m0-b2': A({
    judul: 'Kenapa Python untuk Data Science',
    tujuan: 'Kamu bisa menjelaskan keunggulan Python dan bidang-bidang yang memakainya.',
    isi: `<h3>Keunggulan Python</h3>
<ul><li><b>Sintaks mudah dibaca</b>: mirip bahasa Inggris, memakai indentasi alih-alih kurung kurawal.</li>
<li><b>Ekosistem library</b>: NumPy, pandas, scikit-learn, TensorFlow, PyTorch, matplotlib, FastAPI.</li>
<li><b>Serbaguna</b>: analisis data, machine learning, web, otomatisasi, skrip sistem.</li>
<li><b>Komunitas besar</b>: dokumentasi, tutorial, dan jawaban forum melimpah.</li>
<li><b>Gratis dan open source</b>.</li></ul>
<h3>Kekurangan yang perlu diketahui</h3>
<p>Python lebih lambat dibanding C atau Java untuk perhitungan murni. Itulah sebabnya library data seperti NumPy ditulis dengan C di baliknya: kamu menulis Python yang ringkas, perhitungan berat dikerjakan kode cepat.</p>
<pre class="run"><code>import time
data = list(range(1_000_000))
t = time.time(); total = 0
for x in data:
    total += x
lambat = time.time() - t
t = time.time(); total2 = sum(data); cepat = time.time() - t
print(total == total2, "loop manual lebih lambat:", lambat > cepat)</code></pre>`,
    ringkasan: ['Python mudah dibaca, serbaguna, dan punya ekosistem data terlengkap.', 'Python murni lebih lambat, tetapi library seperti NumPy memakai kode C yang cepat.', 'Gunakan fungsi bawaan dan library daripada loop manual untuk data besar.'],
    tugas: '<p>Tulis fungsi <code>total(data)</code> yang mengembalikan jumlah semua angka dalam list memakai fungsi bawaan <code>sum</code>.</p>',
    starter: 'def total(data):\n    return 0\n\nprint(total([1, 2, 3]))\n',
    solution: 'def total(data):\n    return sum(data)\n\nprint(total([1, 2, 3]))\n',
    test: 'assert total([1, 2, 3]) == 6\nassert total([]) == 0\nassert total(list(range(101))) == 5050',
  }),

  'k3-m0-b3': A({
    judul: 'Cara Menulis, Menjalankan, dan Memeriksa Kode di Platform Ini',
    tujuan: 'Kamu bisa memakai editor, tombol Jalankan, Periksa Jawaban, dan memahami bedanya print dengan return.',
    isi: `<h3>Alur latihan</h3>
<ol><li>Baca soal di bagian <b>Coba sendiri</b>.</li><li>Tulis kode di editor kanan, tekan <b>Jalankan</b> untuk melihat output.</li><li>Tekan <b>Periksa Jawaban</b>: sistem menjalankan tes otomatis (<code>assert</code>) terhadap fungsimu.</li></ol>
<h3>print atau return</h3>
<p>Sebagian besar latihan meminta fungsi yang <b>mengembalikan</b> nilai dengan <code>return</code>. <code>print</code> hanya menampilkan ke layar; tes tidak bisa membaca hasil print. Fungsi tanpa return menghasilkan <code>None</code>.</p>
<pre class="run"><code>def dobel_print(x):
    print(x * 2)

def dobel_return(x):
    return x * 2

a = dobel_print(5)     # menampilkan 10, tetapi a bernilai None
b = dobel_return(5)    # b bernilai 10
print("a =", a, "| b =", b)</code></pre>`,
    ringkasan: ['Jalankan untuk mencoba, Periksa Jawaban untuk dinilai dengan tes otomatis.', 'return mengembalikan nilai, print hanya menampilkan.', 'Fungsi tanpa return menghasilkan None.'],
    tugas: '<p>Perbaiki fungsi <code>kuadrat(x)</code> agar <b>mengembalikan</b> x pangkat dua, bukan mencetaknya.</p>',
    starter: 'def kuadrat(x):\n    print(x ** 2)\n\nprint(kuadrat(4))\n',
    solution: 'def kuadrat(x):\n    return x ** 2\n\nprint(kuadrat(4))\n',
    test: 'assert kuadrat(4) == 16\nassert kuadrat(-3) == 9',
  }),

  'k3-m0-b4': A({
    judul: 'Memasang Python di Komputer',
    tujuan: 'Kamu bisa memasang Python di Windows, macOS, atau Linux dan memeriksa instalasinya.',
    isi: `<h3>Langkah instalasi</h3>
<ul><li><b>Windows</b>: unduh installer dari python.org, centang <i>Add python.exe to PATH</i>, lalu Install Now.</li>
<li><b>macOS</b>: unduh dari python.org atau pasang lewat Homebrew (<code>brew install python</code>).</li>
<li><b>Linux</b>: umumnya sudah terpasang; bila belum, <code>sudo apt install python3 python3-pip</code>.</li>
<li>Alternatif: <b>Anaconda</b> memasang Python beserta Jupyter dan library data sekaligus.</li></ul>
<h3>Memeriksa instalasi</h3>
<pre><code>python --version      # Windows
python3 --version     # macOS/Linux</code></pre>
<p>Python 2 sudah tidak didukung sejak 2020. Pastikan versinya 3.x. Di dalam program, versi bisa dibaca lewat modul <code>sys</code>.</p>
<pre class="run"><code>import sys
print(sys.version_info.major, sys.version_info.minor)
print("Python 3?", sys.version_info.major == 3)</code></pre>`,
    ringkasan: ['Unduh Python dari python.org dan centang Add to PATH di Windows.', 'Anaconda memasang Python beserta alat data science.', 'Periksa dengan python --version; gunakan Python 3.'],
    tugas: '<p>Tulis fungsi <code>versi_cukup(mayor, minor)</code> yang mengembalikan <code>True</code> bila versi minimal 3.8.</p>',
    starter: 'def versi_cukup(mayor, minor):\n    return False\n\nprint(versi_cukup(3, 11))\n',
    solution: 'def versi_cukup(mayor, minor):\n    return (mayor, minor) >= (3, 8)\n\nprint(versi_cukup(3, 11))\n',
    test: 'assert versi_cukup(3, 11) and versi_cukup(3, 8) and versi_cukup(4, 0)\nassert not versi_cukup(3, 7) and not versi_cukup(2, 7)',
  }),

  'k3-m0-b5': A({
    judul: 'Tiga Cara Menjalankan Python: Interaktif, Skrip, dan Notebook',
    tujuan: 'Kamu bisa menjalankan kode Python dengan mode interaktif, file skrip, dan notebook, serta tahu kapan memakai masing-masing.',
    isi: `<h3>Tiga cara</h3>
<table><thead><tr><th>Cara</th><th>Perintah</th><th>Cocok untuk</th></tr></thead><tbody>
<tr><td>Interaktif (REPL)</td><td>ketik <code>python</code> di terminal</td><td>mencoba satu-dua baris</td></tr>
<tr><td>Skrip</td><td><code>python hitung.py</code></td><td>program utuh yang dijalankan berulang</td></tr>
<tr><td>Notebook</td><td>Jupyter atau Google Colab</td><td>eksplorasi data dengan tabel dan grafik</td></tr></tbody></table>
<p>Editor yang umum: VS Code, PyCharm, atau Jupyter. Skrip Python bisa menerima argumen dari terminal lewat <code>sys.argv</code>, sehingga satu program bisa dipakai untuk masukan berbeda.</p>
<pre class="run"><code>import sys
argumen = ["hitung.py", "5", "7"]        # meniru: python hitung.py 5 7
a, b = int(argumen[1]), int(argumen[2])
print("Jumlah:", a + b)
print("Argumen asli program ini:", sys.argv[:1])</code></pre>`,
    ringkasan: ['REPL untuk mencoba cepat, skrip untuk program utuh, notebook untuk eksplorasi.', 'Skrip dijalankan dengan python nama_file.py.', 'sys.argv berisi argumen yang diberikan dari terminal.'],
    tugas: '<p>Tulis fungsi <code>jumlah_argumen(argv)</code> yang menerima list seperti <code>["hitung.py", "5", "7"]</code> dan mengembalikan jumlah semua argumen angka setelah nama file.</p>',
    starter: 'def jumlah_argumen(argv):\n    return 0\n\nprint(jumlah_argumen(["hitung.py", "5", "7"]))\n',
    solution: 'def jumlah_argumen(argv):\n    return sum(int(a) for a in argv[1:])\n\nprint(jumlah_argumen(["hitung.py", "5", "7"]))\n',
    test: 'assert jumlah_argumen(["hitung.py", "5", "7"]) == 12\nassert jumlah_argumen(["x.py"]) == 0\nassert jumlah_argumen(["x.py", "1", "2", "3"]) == 6',
  }),

  'k3-m0-b6': A({
    judul: 'pip dan Virtual Environment',
    tujuan: 'Kamu bisa memasang library dengan pip dan memisahkan library tiap proyek dengan virtual environment.',
    isi: `<h3>pip</h3>
<p><b>pip</b> adalah pemasang library Python dari PyPI (Python Package Index).</p>
<pre><code>pip install pandas            # pasang
pip install pandas==2.2.2     # versi tertentu
pip list                      # lihat yang terpasang
pip freeze &gt; requirements.txt # catat versi
pip install -r requirements.txt</code></pre>
<h3>Virtual environment</h3>
<p>Proyek A mungkin butuh pandas 1.5, proyek B pandas 2.2. Virtual environment membuat folder library terpisah per proyek.</p>
<pre><code>python -m venv .venv
.venv\\Scripts\\activate      # Windows
source .venv/bin/activate    # macOS/Linux</code></pre>
<p>Folder <code>.venv</code> tidak di-commit ke Git; cukup <code>requirements.txt</code>.</p>
<pre class="run"><code>teks = """pandas==2.2.2
numpy==1.26.4
requests"""
for baris in teks.splitlines():
    print(baris.split("=="))</code></pre>`,
    ringkasan: ['pip memasang library dari PyPI.', 'requirements.txt mencatat versi library agar bisa dipasang ulang.', 'Virtual environment memisahkan library tiap proyek.'],
    tugas: '<p>Tulis fungsi <code>baca_requirements(teks)</code> yang mengembalikan dictionary <code>{nama: versi}</code>. Baris tanpa <code>==</code> bernilai <code>None</code>, baris kosong dan komentar <code>#</code> diabaikan.</p>',
    starter: 'def baca_requirements(teks):\n    return {}\n\nprint(baca_requirements("pandas==2.2.2\\nrequests"))\n',
    solution: 'def baca_requirements(teks):\n    hasil = {}\n    for baris in teks.splitlines():\n        baris = baris.strip()\n        if not baris or baris.startswith("#"):\n            continue\n        if "==" in baris:\n            nama, versi = baris.split("==", 1)\n            hasil[nama] = versi\n        else:\n            hasil[baris] = None\n    return hasil\n\nprint(baca_requirements("pandas==2.2.2\\nrequests"))\n',
    test: 'assert baca_requirements("pandas==2.2.2\\nrequests") == {"pandas": "2.2.2", "requests": None}\nassert baca_requirements("# data\\n\\nnumpy==1.26.4") == {"numpy": "1.26.4"}',
  }),

  'k3-m0-b7': A({
    judul: 'Membaca Pesan Error dan Traceback',
    tujuan: 'Kamu bisa membaca traceback, mengenali jenis error yang umum, dan menanganinya dengan try-except.',
    isi: `<h3>Membaca traceback</h3>
<p>Saat error, Python menampilkan <b>traceback</b>: urutan pemanggilan sampai baris yang bermasalah. Baca dari <b>bawah</b>: baris terakhir menyebut jenis error dan pesannya, baris di atasnya menunjukkan file dan nomor baris.</p>
<table><thead><tr><th>Error</th><th>Penyebab umum</th></tr></thead><tbody>
<tr><td>SyntaxError</td><td>salah tulis: titik dua atau kurung hilang</td></tr>
<tr><td>IndentationError</td><td>indentasi tidak konsisten</td></tr>
<tr><td>NameError</td><td>nama variabel belum dibuat atau salah ketik</td></tr>
<tr><td>TypeError</td><td>tipe tidak cocok, misalnya "5" + 3</td></tr>
<tr><td>ValueError</td><td>nilai tidak sesuai, misalnya int("abc")</td></tr>
<tr><td>IndexError / KeyError</td><td>indeks list atau kunci dictionary tidak ada</td></tr>
<tr><td>ZeroDivisionError</td><td>pembagian dengan nol</td></tr></tbody></table>
<pre class="run"><code>for teks in ["42", "abc"]:
    try:
        angka = int(teks)
        print("Berhasil:", angka)
    except ValueError as e:
        print("Gagal mengubah", repr(teks), "->", e)</code></pre>`,
    ringkasan: ['Baca traceback dari bawah: jenis error, pesan, lalu lokasinya.', 'Kenali SyntaxError, NameError, TypeError, ValueError, IndexError, KeyError.', 'try-except menangani error yang memang bisa terjadi.'],
    tugas: '<p>Tulis fungsi <code>ke_angka(teks)</code> yang mengembalikan <code>int(teks)</code>, atau <code>None</code> bila teks tidak bisa diubah menjadi angka.</p>',
    starter: 'def ke_angka(teks):\n    return int(teks)\n\nprint(ke_angka("42"))\n',
    solution: 'def ke_angka(teks):\n    try:\n        return int(teks)\n    except ValueError:\n        return None\n\nprint(ke_angka("42"))\n',
    test: 'assert ke_angka("42") == 42\nassert ke_angka("abc") is None\nassert ke_angka("-7") == -7',
  }),

  'k3-m0-b8': A({
    judul: 'Berpikir Algoritmik: Memecah Masalah Menjadi Langkah',
    tujuan: 'Kamu bisa menyusun algoritma dari masalah sehari-hari dalam bentuk langkah dan pseudocode sebelum menulis kode.',
    isi: `<h3>Algoritma</h3>
<p>Algoritma adalah urutan langkah yang jelas untuk menyelesaikan masalah. Sebelum menulis kode, tulis langkahnya dalam bahasa sehari-hari (<b>pseudocode</b>). Pola dasarnya: <b>masukan, proses, keluaran</b>.</p>
<h3>Contoh: menghitung total belanja dengan diskon</h3>
<pre><code>MASUKAN daftar harga
total = 0
UNTUK setiap harga dalam daftar:
    total = total + harga
JIKA total &gt;= 100000:
    total = total - 10% dari total
KELUARAN total</code></pre>
<pre class="run"><code>def total_belanja(harga):
    total = 0
    for h in harga:
        total += h
    if total >= 100000:
        total = total * 0.9
    return total

print(total_belanja([30000, 50000, 40000]))
print(total_belanja([20000, 15000]))</code></pre>
<p>Tiga struktur dasar semua algoritma: <b>urutan</b> (langkah berurutan), <b>percabangan</b> (jika ... maka), dan <b>perulangan</b> (ulangi untuk setiap ...).</p>`,
    ringkasan: ['Algoritma adalah langkah jelas dari masukan ke keluaran.', 'Tulis pseudocode sebelum kode.', 'Struktur dasar: urutan, percabangan, perulangan.'],
    tugas: '<p>Tulis fungsi <code>ongkir(berat_kg)</code>: berat sampai 1 kg ongkos 10000, setiap kg berikutnya (dibulatkan ke atas) tambah 5000. Contoh 2.3 kg menghasilkan 20000.</p>',
    starter: 'import math\n\ndef ongkir(berat_kg):\n    return 10000\n\nprint(ongkir(2.3))\n',
    solution: 'import math\n\ndef ongkir(berat_kg):\n    if berat_kg <= 1:\n        return 10000\n    return 10000 + 5000 * math.ceil(berat_kg - 1)\n\nprint(ongkir(2.3))\n',
    test: 'assert ongkir(0.5) == 10000 and ongkir(1) == 10000\nassert ongkir(2.3) == 20000 and ongkir(3) == 20000',
  }),
});
