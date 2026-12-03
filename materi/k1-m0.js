// Kelas 1 Belajar Dasar Data Science, Modul 0: Persiapan Belajar.
// Urutan: tujuan kelas -> cara belajar -> lingkungan kerja -> Python secukupnya -> pandas pertama -> dataset kelas -> strategi belajar -> etika & sumber.
Object.assign(window.MATERI, {
  'k1-m0-b1': A({
    judul: 'Tentang Kelas Ini dan Peta Belajarnya',
    tujuan: 'Kamu tahu apa yang akan dipelajari di Kelas 1, urutan modulnya, dan hasil yang bisa kamu tunjukkan setelah selesai.',
    isi: `<h3>Untuk siapa kelas ini</h3>
<p>Kelas ini untuk kamu yang ingin memahami data science dari nol: apa itu data, bagaimana proyek data dikerjakan, siapa saja yang terlibat, alat apa yang dipakai, apa itu machine learning, dan bagaimana mulai membangun portofolio. Kamu tidak perlu latar belakang statistik atau pemrograman. Semua kode di kelas ini pendek dan dijelaskan baris demi baris.</p>
<h3>Peta modul</h3>
<table><thead><tr><th>Modul</th><th>Pertanyaan yang dijawab</th></tr></thead><tbody>
<tr><td>1. The Power of Data</td><td>Apa itu data, jenis-jenisnya, dari mana asalnya, dan kenapa kualitasnya penting?</td></tr>
<tr><td>2. Fundamental Data Science</td><td>Apa itu data science, bagaimana siklus hidup proyeknya, dan apa saja perannya?</td></tr>
<tr><td>3. Menjelajahi Analisis Data</td><td>Bagaimana langkah analisis data dari pertanyaan sampai kesimpulan?</td></tr>
<tr><td>4. Teknologi dan Perangkat</td><td>Alat apa yang dipakai data scientist dan kapan memakai masing-masing?</td></tr>
<tr><td>5. Machine Learning</td><td>Bagaimana komputer belajar dari data dan bagaimana menilai modelnya?</td></tr>
<tr><td>6. Mencari Peluang</td><td>Bagaimana membuat proyek, portofolio, dan masuk ke dunia kerja data?</td></tr>
<tr><td>7. Penutup</td><td>Apa yang sudah dikuasai dan apa langkah selanjutnya?</td></tr></tbody></table>
<h3>Hasil akhir yang diharapkan</h3>
<ul><li>Bisa menjelaskan data science dan siklus hidupnya dengan bahasa sendiri.</li>
<li>Bisa membaca tabel data dengan pandas dan menjawab pertanyaan sederhana darinya.</li>
<li>Bisa membedakan jenis analitik dan jenis machine learning.</li>
<li>Punya rencana proyek portofolio pertama.</li></ul>
<h3>Contoh: daftar modul sebagai data</h3>
<p>Bahkan rencana belajar bisa diperlakukan sebagai data. Di bawah ini daftar modul disimpan dalam <i>list</i> Python, lalu dihitung jumlahnya dan dicetak satu per satu.</p>
<pre class="run"><code>modul = ["The Power of Data", "Fundamental Data Science", "Menjelajahi Analisis Data",
         "Teknologi dan Perangkat", "Machine Learning", "Mencari Peluang", "Penutup"]
print("Jumlah modul inti:", len(modul))
for nomor, judul in enumerate(modul, start=1):
    print(nomor, judul)</code></pre>`,
    ringkasan: ['Kelas 1 membahas data, data science, analisis data, tools, machine learning, dan portofolio.', 'Tiap modul menjawab satu pertanyaan besar dan saling berurutan.', 'Hasil akhirnya pemahaman konsep, kemampuan membaca data dengan pandas, dan rencana proyek.'],
    tugas: '<p>Jalankan kode di editor untuk melihat daftar modul. Modul ke berapa yang membahas <b>Machine Learning</b>? Isi <code>jawaban</code> dengan angkanya, misalnya <code>jawaban = 3</code>.</p>',
    ...JAWAB({ kode: `modul = ["The Power of Data", "Fundamental Data Science", "Menjelajahi Analisis Data",
         "Teknologi dan Perangkat", "Machine Learning", "Mencari Peluang", "Penutup"]
for nomor, judul in enumerate(modul, start=1):
    print(nomor, judul)`, isian: '5', cek: 'assert jawaban == 5, "lihat lagi nomor di depan Machine Learning"' }),
  }),

  'k1-m0-b2': A({
    judul: 'Cara Belajar di Platform Ini',
    tujuan: 'Kamu bisa memakai artikel, contoh kode, editor, tombol Periksa Jawaban, ujian, dan catatan dengan efektif.',
    isi: `<h3>Bagian-bagian halaman</h3>
<ul><li><b>Panel materi (tengah)</b>: penjelasan, tabel, dan contoh kode. Tombol <b>Jalankan contoh</b> menjalankan kode langsung di browser.</li>
<li><b>Editor (kanan)</b>: tempat kamu mengerjakan latihan <i>Coba sendiri</i>. <b>Jalankan</b> untuk mencoba, <b>Periksa Jawaban</b> untuk dinilai otomatis.</li>
<li><b>Solusi</b>: contoh jawaban. Buka setelah mencoba sendiri, bukan sebelumnya.</li>
<li><b>Ujian modul</b>: soal pilihan ganda di akhir modul. Lulus bila skor minimal 70%.</li>
<li><b>Catatan</b> dan <b>Pomodoro</b>: menyimpan ringkasan pribadi dan menjaga fokus 25 menit.</li></ul>
<h3>Pola belajar yang disarankan</h3>
<ol><li>Baca tujuan belajar agar tahu apa yang dicari.</li>
<li>Baca penjelasan, lalu jalankan contoh dan ubah sedikit angkanya untuk melihat apa yang berubah.</li>
<li>Kerjakan latihan tanpa melihat solusi. Pesan error adalah petunjuk, bukan kegagalan.</li>
<li>Tulis tiga poin ringkasan dengan kata-katamu sendiri di Catatan.</li></ol>
<h3>Membaca pesan error</h3>
<p>Pesan error Python dibaca dari baris terakhir. Contoh <code>NameError: name 'totl' is not defined</code> berarti ada nama yang salah ketik. <code>TypeError</code> biasanya berarti tipe datanya tidak cocok, misalnya menjumlahkan teks dengan angka.</p>
<pre class="run"><code>harga = "25000"          # teks, bukan angka
jumlah = 3
print(int(harga) * jumlah)   # ubah ke angka dulu dengan int()</code></pre>`,
    ringkasan: ['Panel tengah untuk materi, editor kanan untuk latihan yang dinilai otomatis.', 'Coba sendiri dulu, baru buka solusi; pesan error dibaca dari baris terakhir.', 'Ringkas tiap artikel dengan kata-katamu sendiri di Catatan.'],
    tugas: '<p>Kode di editor menghasilkan teks berulang, bukan angka, karena <code>harga</code> masih berupa teks. Ubah baris <code>total = harga * jumlah</code> menjadi <code>total = int(harga) * jumlah</code>, jalankan, lalu tekan Periksa Jawaban.</p>',
    ...EDIT({ awal: 'harga = "25000"\njumlah = 3\ntotal = harga * jumlah\nprint(total)', akhir: 'harga = "25000"\njumlah = 3\ntotal = int(harga) * jumlah\nprint(total)', cek: 'assert total == 75000, "total harus 75000; pakai int(harga)"' }),
  }),

  'k1-m0-b3': A({
    judul: 'Menyiapkan Lingkungan Kerja: Python, Jupyter, dan Google Colab',
    tujuan: 'Kamu tahu pilihan lingkungan kerja data science dan bisa memilih yang cocok untuk mulai.',
    isi: `<h3>Tiga pilihan untuk mulai</h3>
<table><thead><tr><th>Pilihan</th><th>Kelebihan</th><th>Kekurangan</th></tr></thead><tbody>
<tr><td><b>Editor di platform ini</b></td><td>Tanpa instalasi, langsung jalan di browser.</td><td>Untuk latihan, bukan proyek besar.</td></tr>
<tr><td><b>Google Colab</b></td><td>Gratis, berbasis notebook, pustaka populer sudah terpasang, ada GPU.</td><td>Butuh internet dan akun Google; sesi bisa terputus.</td></tr>
<tr><td><b>Anaconda / Python + Jupyter di laptop</b></td><td>Bekerja offline, kontrol penuh atas versi pustaka.</td><td>Perlu instalasi dan perawatan.</td></tr></tbody></table>
<h3>Instalasi lokal secara singkat</h3>
<ol><li>Pasang Python 3 dari python.org (centang "Add Python to PATH" di Windows) atau pasang Anaconda yang sudah membawa Jupyter.</li>
<li>Buka terminal dan pasang pustaka: <code>pip install pandas matplotlib scikit-learn jupyter</code>.</li>
<li>Jalankan <code>jupyter notebook</code>, lalu buat notebook baru.</li></ol>
<h3>Memeriksa versi</h3>
<p>Saat bekerja dengan orang lain, catat versi Python dan pustaka. Perbedaan versi kadang membuat kode berperilaku berbeda.</p>
<pre class="run"><code>import sys
import pandas as pd
print("Python", sys.version.split()[0])
print("pandas", pd.__version__)</code></pre>`,
    ringkasan: ['Untuk mulai cukup editor ini atau Google Colab, tanpa instalasi.', 'Untuk proyek sendiri, pasang Python atau Anaconda beserta Jupyter.', 'Catat versi Python dan pustaka agar hasil bisa diulang.'],
    tugas: '<p>Jalankan kode untuk melihat versi Python dan pandas di editor ini. Lalu jawab: layanan notebook gratis berbasis cloud dari Google yang dibahas di artikel ini bernama apa? Isi <code>jawaban</code> dengan teks, misalnya <code>jawaban = "nama layanan"</code>.</p>',
    ...JAWAB({ kode: 'import sys\nimport pandas as pd\nprint("Python", sys.version.split()[0])\nprint("pandas", pd.__version__)', isian: '"Google Colab"', cek: 'assert "colab" in str(jawaban).lower(), "jawabannya layanan notebook dari Google"' }),
  }),

  'k1-m0-b4': A({
    judul: 'Dasar Python Secukupnya untuk Kelas Ini',
    tujuan: 'Kamu bisa memakai variabel, tipe data dasar, list, dictionary, perulangan, dan fungsi sederhana.',
    isi: `<h3>Variabel dan tipe data</h3>
<p>Variabel adalah nama untuk menyimpan nilai. Tipe yang paling sering dipakai: <code>int</code> (bilangan bulat), <code>float</code> (desimal), <code>str</code> (teks), dan <code>bool</code> (True/False).</p>
<h3>List dan dictionary</h3>
<p><b>List</b> menyimpan banyak nilai berurutan, misalnya daftar penjualan harian. <b>Dictionary</b> menyimpan pasangan kunci dan nilai, misalnya data satu pelanggan.</p>
<h3>Perulangan dan fungsi</h3>
<p><code>for</code> mengulang perintah untuk tiap elemen. <code>def</code> membuat fungsi agar langkah yang sama bisa dipakai ulang.</p>
<pre class="run"><code>penjualan = [120, 95, 150, 80]          # list
pelanggan = {"nama": "Ani", "kota": "Bandung"}   # dictionary

total = 0
for nilai in penjualan:
    total = total + nilai

def rata_rata(data):
    return sum(data) / len(data)

print("Total:", total)
print("Rata-rata:", rata_rata(penjualan))
print(pelanggan["nama"], "tinggal di", pelanggan["kota"])</code></pre>
<p>Hanya bagian ini yang kamu perlukan untuk Kelas 1. Python lebih lengkap dibahas di Kelas 3.</p>`,
    ringkasan: ['Tipe dasar: int, float, str, bool.', 'List untuk data berurutan, dictionary untuk pasangan kunci dan nilai.', 'for mengulang langkah, def membungkus langkah menjadi fungsi.'],
    tugas: '<p>Lengkapi dua baris yang masih bernilai 0: isi <code>total</code> dengan <code>sum(penjualan)</code> dan <code>rata</code> dengan <code>total / len(penjualan)</code>. Jalankan, lalu Periksa Jawaban.</p>',
    ...EDIT({ awal: 'penjualan = [120, 95, 150, 80]\ntotal = 0      # ganti dengan sum(penjualan)\nrata = 0       # ganti dengan total / len(penjualan)\nprint("Total:", total)\nprint("Rata-rata:", rata)', akhir: 'penjualan = [120, 95, 150, 80]\ntotal = sum(penjualan)\nrata = total / len(penjualan)\nprint("Total:", total)\nprint("Rata-rata:", rata)', cek: 'assert total == 445, "total belum benar"\nassert rata == 111.25, "rata-rata belum benar"' }),
  }),

  'k1-m0-b5': A({
    judul: 'Mengenal pandas: Membaca Tabel Pertamamu',
    tujuan: 'Kamu bisa membuat DataFrame, melihat isinya, memilih kolom, dan menghitung ringkasan sederhana.',
    isi: `<h3>Apa itu pandas</h3>
<p>pandas adalah pustaka Python untuk mengolah data tabel. Struktur utamanya <b>DataFrame</b>: tabel dengan baris dan kolom bernama, mirip lembar spreadsheet. Satu kolom disebut <b>Series</b>.</p>
<h3>Perintah pertama yang wajib dikenal</h3>
<table><thead><tr><th>Perintah</th><th>Fungsi</th></tr></thead><tbody>
<tr><td><code>pd.read_csv("file.csv")</code></td><td>Membaca file CSV menjadi DataFrame.</td></tr>
<tr><td><code>df.head()</code></td><td>Melihat 5 baris pertama.</td></tr>
<tr><td><code>df.shape</code></td><td>Jumlah baris dan kolom.</td></tr>
<tr><td><code>df["kolom"]</code></td><td>Mengambil satu kolom.</td></tr>
<tr><td><code>df["kolom"].sum()</code>, <code>.mean()</code></td><td>Total dan rata-rata kolom angka.</td></tr></tbody></table>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "produk": ["Kopi", "Teh", "Roti"],
    "terjual": [30, 45, 20],
    "harga": [25000, 15000, 18000],
})
print(df)
print("Ukuran:", df.shape)
print("Total terjual:", df["terjual"].sum())
df["omzet"] = df["terjual"] * df["harga"]   # kolom baru hasil perhitungan
print(df)</code></pre>
<p>Perhatikan bahwa perkalian <code>df["terjual"] * df["harga"]</code> berlaku untuk semua baris sekaligus. Inilah yang membuat pandas cepat dan ringkas.</p>`,
    ringkasan: ['DataFrame adalah tabel berkolom bernama, satu kolom disebut Series.', 'head, shape, dan pemilihan kolom adalah langkah pertama mengenal data.', 'Operasi pada kolom berlaku untuk semua baris sekaligus.'],
    tugas: '<p>Jalankan kode untuk melihat tabel beserta kolom <code>omzet</code>. Produk apa yang omzetnya paling besar? Isi <code>jawaban</code> dengan nama produknya.</p>',
    ...JAWAB({ kode: 'import pandas as pd\ndf = pd.DataFrame({"produk": ["Kopi", "Teh", "Roti"], "terjual": [30, 45, 20], "harga": [25000, 15000, 18000]})\ndf["omzet"] = df["terjual"] * df["harga"]\nprint(df)', isian: '"Kopi"', cek: 'assert str(jawaban).strip().lower() == "kopi", "bandingkan angka di kolom omzet"' }),
  }),

  'k1-m0-b6': A({
    judul: 'Dataset Latihan Kelas: Penjualan Toko Kopi',
    tujuan: 'Kamu mengenal dataset penjualan yang dipakai sepanjang kelas: kolomnya, artinya, dan pertanyaan yang bisa dijawab darinya.',
    isi: `<h3>Latar cerita</h3>
<p>Sebuah toko kopi punya cabang di Bandung, Jakarta, dan Surabaya. Pemiliknya mencatat setiap transaksi: tanggal, kota, produk, jumlah, dan harga satuan. Sepanjang kelas, kita akan memakai data ini untuk berlatih menjawab pertanyaan bisnis.</p>
<h3>Kamus data</h3>
<table><thead><tr><th>Kolom</th><th>Arti</th><th>Tipe</th></tr></thead><tbody>
<tr><td>tanggal</td><td>Tanggal transaksi</td><td>teks tanggal (YYYY-MM-DD)</td></tr>
<tr><td>kota</td><td>Cabang tempat transaksi</td><td>kategori</td></tr>
<tr><td>produk</td><td>Kopi, Teh, atau Roti</td><td>kategori</td></tr>
<tr><td>jumlah</td><td>Banyak barang dibeli</td><td>bilangan bulat</td></tr>
<tr><td>harga</td><td>Harga satuan dalam rupiah</td><td>bilangan bulat</td></tr>
<tr><td>omzet</td><td>jumlah dikali harga</td><td>bilangan bulat</td></tr></tbody></table>
<p>Kamus data seperti ini wajib ada di setiap proyek. Tanpanya, orang lain (termasuk dirimu enam bulan lagi) akan salah membaca kolom.</p>
<h3>Pertanyaan yang bisa dijawab</h3>
<ul><li>Berapa omzet total, dan cabang mana yang paling besar?</li><li>Produk apa yang paling laku?</li><li>Apakah omzet Februari naik dibanding Januari?</li></ul>
<pre class="run"><code>${DATA_PY.toko}
print(toko.head())
print("Baris dan kolom:", toko.shape)
print("Omzet total:", toko["omzet"].sum())
print(toko["kota"].value_counts())</code></pre>`,
    ringkasan: ['Dataset kelas berisi transaksi toko kopi di tiga kota.', 'Kamus data menjelaskan arti dan tipe setiap kolom.', 'Data yang sama bisa menjawab banyak pertanyaan bisnis.'],
    tugas: '<p>Jalankan kode untuk menghitung banyaknya transaksi per kota. Berapa transaksi yang terjadi di <b>Jakarta</b>? Isi <code>jawaban</code> dengan angkanya.</p>',
    ...JAWAB({ kode: `${DATA_PY.toko}
print(toko["kota"].value_counts())`, isian: '5', cek: 'assert jawaban == 5, "lihat angka di samping Jakarta"' }),
  }),

  'k1-m0-b7': A({
    judul: 'Strategi Belajar Efektif dan Target Mingguan',
    tujuan: 'Kamu bisa menyusun jadwal belajar yang realistis dan memantau kemajuannya.',
    isi: `<h3>Prinsip belajar yang terbukti membantu</h3>
<ul><li><b>Sedikit tetapi rutin</b>: 45 menit setiap hari lebih efektif daripada 5 jam sekali seminggu.</li>
<li><b>Praktik aktif</b>: menjalankan dan mengubah kode lebih membekas daripada membaca saja.</li>
<li><b>Mengingat kembali</b>: tutup materi lalu jelaskan ulang dengan kata-katamu. Ujian modul membantu ini.</li>
<li><b>Target yang terukur</b>: "menyelesaikan Modul 1 minggu ini" lebih jelas daripada "belajar data science".</li></ul>
<h3>Menghitung jadwal</h3>
<p>Bila kamu punya waktu 5 jam per minggu dan sebuah kelas butuh sekitar 11 jam, kelas itu selesai dalam 3 minggu. Sisakan cadangan untuk minggu yang sibuk.</p>
<pre class="run"><code>import math
jam_kelas = 11
jam_per_minggu = 5
print("Perkiraan minggu:", math.ceil(jam_kelas / jam_per_minggu))
progres = {"Modul 0": True, "Modul 1": True, "Modul 2": False}
selesai = sum(progres.values())
print(f"Progres: {selesai}/{len(progres)} modul")</code></pre>`,
    ringkasan: ['Belajar rutin dalam porsi kecil lebih efektif daripada sekaligus.', 'Praktik aktif dan mengingat kembali memperkuat pemahaman.', 'Target harus terukur dan dipantau.'],
    tugas: '<p>Ubah <code>jam_per_minggu</code> menjadi waktu belajar yang realistis untukmu (angka 1 sampai 40), lalu jalankan untuk melihat perkiraan minggu yang dibutuhkan kelas ini.</p>',
    ...EDIT({ awal: 'import math\njam_kelas = 11\njam_per_minggu = 0      # ganti dengan jam belajarmu per minggu\nminggu = math.ceil(jam_kelas / jam_per_minggu)\nprint("Perkiraan selesai dalam", minggu, "minggu")', akhir: 'import math\njam_kelas = 11\njam_per_minggu = 5\nminggu = math.ceil(jam_kelas / jam_per_minggu)\nprint("Perkiraan selesai dalam", minggu, "minggu")', cek: 'assert 1 <= jam_per_minggu <= 40, "isi angka 1 sampai 40"\nassert minggu == math.ceil(11 / jam_per_minggu)' }),
  }),

  'k1-m0-b8': A({
    judul: 'Sumber Belajar, Komunitas, dan Etika Memakai Data',
    tujuan: 'Kamu tahu tempat mencari data dan bantuan, serta aturan dasar memakai data secara etis.',
    isi: `<h3>Sumber data dan belajar</h3>
<ul><li><b>Data terbuka</b>: Satu Data Indonesia (data.go.id), Badan Pusat Statistik (bps.go.id), Kaggle Datasets, UCI Machine Learning Repository.</li>
<li><b>Dokumentasi resmi</b>: dokumentasi pandas, scikit-learn, dan Python adalah rujukan paling akurat.</li>
<li><b>Komunitas</b>: forum diskusi, grup komunitas data lokal, Stack Overflow. Saat bertanya, sertakan kode, pesan error, dan apa yang sudah dicoba.</li></ul>
<h3>Etika dasar</h3>
<ul><li><b>Hormati lisensi</b>: baca syarat pemakaian dataset sebelum dipakai, terutama untuk publikasi.</li>
<li><b>Lindungi data pribadi</b>: nama, NIK, nomor telepon, dan alamat adalah data pribadi yang dilindungi UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022). Jangan unggah ke publik.</li>
<li><b>Jujur dengan hasil</b>: jangan memilih-milih data agar kesimpulan sesuai keinginan.</li></ul>
<h3>Contoh: menyamarkan data pribadi</h3>
<pre class="run"><code>def samarkan_telepon(nomor):
    return nomor[:4] + "*" * (len(nomor) - 6) + nomor[-2:]

print(samarkan_telepon("081234567890"))</code></pre>`,
    ringkasan: ['data.go.id, BPS, Kaggle, dan UCI adalah sumber data terbuka yang umum.', 'Bertanya dengan menyertakan kode dan pesan error mempercepat bantuan.', 'Hormati lisensi, lindungi data pribadi, dan jujur dengan hasil.'],
    tugas: '<p>Jalankan kode untuk melihat kolom-kolom sebuah tabel pelanggan. Kolom mana saja yang termasuk <b>data pribadi</b> yang harus dilindungi? Isi <code>jawaban</code> dengan list nama kolomnya, misalnya <code>jawaban = ["kolom1", "kolom2"]</code>.</p>',
    ...JAWAB({ kode: 'kolom = ["nama", "nomor_hp", "kota", "total_belanja", "jumlah_transaksi"]\nprint(kolom)', isian: '["nama", "nomor_hp"]', cek: 'assert set(jawaban) == {"nama", "nomor_hp"}, "data pribadi adalah yang bisa mengenali orangnya"' }),
  }),
});
