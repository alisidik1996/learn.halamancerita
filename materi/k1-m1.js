// Kelas 1, Modul 1: The Power of Data (7 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k1-m1-b1': MATERI_ART({
    tujuan: 'Kamu bisa membedakan data, informasi, dan pengetahuan, dan mengubah data mentah menjadi informasi lewat hitungan sederhana.',
    isi: `
<h3>Data bukan sama dengan informasi</h3>
<p><b>Data</b> adalah catatan fakta apa adanya: angka, teks, tanggal, gambar. Dengan sendirinya data belum banyak berguna. Sebuah baris seperti <code>Senin, 12 transaksi</code> hanyalah fakta. Informasi baru muncul ketika data itu diolah dan diberi konteks.</p>
<p>Para ahli sering menggambarkannya sebagai tangga dengan empat anak tangga:</p>
<ul>
<li><b>Data</b>: fakta mentah. "Senin 12, Selasa 9, Rabu 15."</li>
<li><b>Informasi</b>: data yang sudah diolah. "Rata-rata 12 transaksi per hari."</li>
<li><b>Pengetahuan</b>: pola yang dipahami. "Rabu selalu paling ramai karena hari pasar."</li>
<li><b>Keputusan</b>: tindakan berdasarkan pengetahuan. "Tambah satu pegawai tiap Rabu."</li>
</ul>
<h3>Contoh: dari catatan kasir ke informasi</h3>
<p>Seorang pemilik kedai kopi mencatat jumlah cangkir terjual selama lima hari. Daftar angka itu adalah data. Dengan <code>sum</code> dan <code>len</code>, kita ubah menjadi informasi.</p>
<pre class="run"><code>cangkir = [42, 38, 55, 47, 60]     # data mentah: cangkir terjual Senin-Jumat

total = sum(cangkir)
rata_rata = total / len(cangkir)

print("Total cangkir:", total)
print("Rata-rata per hari:", rata_rata)</code></pre>
<p>Angka 242 dan 48,4 itu informasi. Kamu bisa langsung memakainya untuk menjawab "berapa stok biji kopi yang harus disiapkan per hari?".</p>
<h3>Mengapa jumlah data jadi penting</h3>
<p>Beberapa dekade lalu data terkumpul lewat formulir kertas. Sekarang aplikasi, sensor, dan transaksi digital menghasilkan data setiap detik. Kelimpahan ini membuka peluang, tetapi juga masalah: tanpa cara mengolah, data hanya menumpuk. Di sinilah data science berperan.</p>
<pre class="run"><code>kemarin = 38
hari_ini = 55
selisih = hari_ini - kemarin
persen = selisih / kemarin * 100
print("Naik", selisih, "cangkir atau", round(persen, 1), "persen")</code></pre>`,
    ringkasan: [
      'Data adalah fakta mentah, informasi adalah data yang sudah diolah dan diberi konteks.',
      'Pengetahuan muncul dari pola yang dipahami, lalu mendasari keputusan.',
      'Hitungan sederhana seperti total dan rata-rata sudah cukup mengubah data menjadi informasi.',
    ],
    tugas: `<p>Penjualan roti harian (Senin sampai Minggu) tercatat di list <code>roti</code>. Hitung total di <code>total</code> dan rata-rata di <code>rata_rata</code>.</p>`,
    starter: `roti = [30, 28, 35, 33, 50, 65, 59]
total = None
rata_rata = None
print(total, rata_rata)
`,
    solution: `roti = [30, 28, 35, 33, 50, 65, 59]
total = sum(roti)
rata_rata = total / len(roti)
print(total, rata_rata)
`,
    test: `assert total == 300, "total harus 300"
assert abs(rata_rata - 300 / 7) < 0.001, "rata-rata = total / jumlah hari"`,
  }),

  'k1-m1-b2': MATERI_ART({
    tujuan: 'Kamu bisa mengelompokkan data menjadi numerik atau kategorikal, lalu menurunkannya ke jenis yang lebih rinci.',
    isi: `
<h3>Mengapa jenis data penting</h3>
<p>Cara menganalisis data bergantung pada jenisnya. Rata-rata tinggi badan masuk akal. Rata-rata "kota asal" tidak. Mengenali jenis data adalah langkah pertama sebelum memilih hitungan atau grafik yang tepat.</p>
<h3>Dua kelompok besar</h3>
<p><b>Data numerik (kuantitatif)</b> berupa angka yang bisa dihitung atau diukur.</p>
<ul>
<li><b>Diskret</b>: hasil menghitung, bilangan bulat. Contoh: jumlah anak, jumlah pesanan.</li>
<li><b>Kontinu</b>: hasil mengukur, bisa berbentuk pecahan. Contoh: tinggi badan 165,4 cm, suhu 31,2 derajat.</li>
</ul>
<p><b>Data kategorikal (kualitatif)</b> berupa label atau kelompok.</p>
<ul>
<li><b>Nominal</b>: kategori tanpa urutan. Contoh: golongan darah, kota, warna.</li>
<li><b>Ordinal</b>: kategori dengan urutan. Contoh: tingkat kepuasan (buruk, cukup, baik), jenjang pendidikan.</li>
</ul>
<p>Hati-hati dengan angka yang sebenarnya label. Kode pos 40115 berupa angka, tetapi menjumlahkan kode pos tidak bermakna, jadi ia kategorikal.</p>
<h3>Contoh: memeriksa jenis lewat Python</h3>
<pre class="run"><code>def jenis_data(nilai):
    if isinstance(nilai, (int, float)):
        return "numerik"
    return "kategorikal"

print(jenis_data(165.4))        # tinggi badan
print(jenis_data("Surabaya"))   # kota
print(jenis_data(3))            # jumlah anak</code></pre>
<p><code>def</code> membuat fungsi, yaitu potongan kode bernama yang bisa dipakai berulang. <code>isinstance(nilai, (int, float))</code> memeriksa apakah nilai bertipe int atau float, dan <code>return</code> mengirim jawabannya.</p>
<pre class="run"><code>def jenis_data(nilai):
    return "numerik" if isinstance(nilai, (int, float)) else "kategorikal"

responden = [
    {"nama": "Sari", "umur": 29, "kepuasan": "baik"},
    {"nama": "Budi", "umur": 41, "kepuasan": "cukup"},
]
for r in responden:
    print(r["nama"], jenis_data(r["umur"]), jenis_data(r["kepuasan"]))</code></pre>
<p>Perhatikan bahwa <code>kepuasan</code> bersifat ordinal. Python hanya melihatnya sebagai teks, jadi kamu yang harus ingat bahwa urutannya bermakna.</p>`,
    ringkasan: [
      'Data numerik dibagi diskret (hasil menghitung) dan kontinu (hasil mengukur).',
      'Data kategorikal dibagi nominal (tanpa urutan) dan ordinal (berurutan).',
      'Angka yang berfungsi sebagai label, seperti kode pos, tetap kategorikal.',
    ],
    tugas: `<p>Lengkapi fungsi <code>jenis_lengkap(nilai)</code>: kembalikan <code>"diskret"</code> bila nilai bilangan bulat (<code>int</code>), <code>"kontinu"</code> bila <code>float</code>, dan <code>"kategorikal"</code> bila selain itu.</p>`,
    starter: `def jenis_lengkap(nilai):
    # tulis logikamu di sini
    return None

print(jenis_lengkap(3), jenis_lengkap(36.6), jenis_lengkap("baik"))
`,
    solution: `def jenis_lengkap(nilai):
    if isinstance(nilai, int):
        return "diskret"
    if isinstance(nilai, float):
        return "kontinu"
    return "kategorikal"

print(jenis_lengkap(3), jenis_lengkap(36.6), jenis_lengkap("baik"))
`,
    test: `assert jenis_lengkap(3) == "diskret", "3 adalah int: diskret"
assert jenis_lengkap(36.6) == "kontinu", "36.6 adalah float: kontinu"
assert jenis_lengkap("baik") == "kategorikal", "teks adalah kategorikal"
assert jenis_lengkap(0) == "diskret"`,
  }),

  'k1-m1-b3': MATERI_ART({
    tujuan: 'Kamu bisa membedakan data terstruktur, semi-terstruktur, dan tidak terstruktur, serta membaca data berformat JSON.',
    isi: `
<h3>Bentuk data menentukan cara mengolahnya</h3>
<p>Selain jenis nilainya, data juga dibedakan dari <b>bentuk penyimpanannya</b>.</p>
<ul>
<li><b>Terstruktur</b>: tersusun rapi dalam baris dan kolom dengan aturan tetap. Contoh: tabel transaksi di basis data, lembar kerja Excel.</li>
<li><b>Semi-terstruktur</b>: punya penanda atau label, tetapi tiap catatan bisa berbeda isinya. Contoh: JSON dari API, XML, log server.</li>
<li><b>Tidak terstruktur</b>: tanpa susunan baku. Contoh: foto, video, rekaman suara, ulasan produk, isi email.</li>
</ul>
<p>Diperkirakan sebagian besar data di dunia berbentuk tidak terstruktur, tetapi data terstruktur paling mudah dianalisis. Banyak pekerjaan data science sebenarnya mengubah data tidak terstruktur menjadi terstruktur, misalnya mengubah ulasan menjadi skor sentimen.</p>
<h3>Contoh: membaca JSON</h3>
<p>JSON adalah format teks yang sangat umum dipakai API. Strukturnya mirip dictionary Python. Modul <code>json</code> bawaan Python mengubahnya menjadi objek yang bisa diolah.</p>
<pre class="run"><code>import json

teks = '{"kota": "Medan", "suhu": 31.5, "hujan": false}'
cuaca = json.loads(teks)          # teks -> dictionary

print(cuaca["kota"])
print(cuaca["suhu"] + 1)
print(type(cuaca))</code></pre>
<h3>Contoh: JSON berisi banyak catatan</h3>
<pre class="run"><code>import json

teks = '''[
  {"menu": "nasi goreng", "harga": 18000, "terjual": 25},
  {"menu": "mie ayam", "harga": 15000, "terjual": 40}
]'''
daftar = json.loads(teks)
omzet = sum(item["harga"] * item["terjual"] for item in daftar)
print("Omzet:", omzet)</code></pre>
<p>Catatan pertama bisa saja punya kolom tambahan yang tidak dimiliki catatan kedua. Fleksibilitas inilah yang membedakan semi-terstruktur dari tabel kaku.</p>`,
    ringkasan: [
      'Terstruktur = tabel rapi, semi-terstruktur = berlabel tetapi fleksibel (JSON), tidak terstruktur = foto, teks bebas, audio.',
      'Data tidak terstruktur perlu diubah dulu menjadi terstruktur sebelum dianalisis.',
      'json.loads mengubah teks JSON menjadi dictionary atau list di Python.',
    ],
    tugas: `<p>Variabel <code>teks</code> berisi JSON berisi daftar siswa dan nilainya. Ubah menjadi objek Python di <code>siswa</code>, lalu hitung rata-rata nilai di <code>rata_rata</code>.</p>`,
    starter: `import json

teks = '[{"nama": "Ani", "nilai": 80}, {"nama": "Bima", "nilai": 90}, {"nama": "Citra", "nilai": 70}]'
siswa = None
rata_rata = None
print(rata_rata)
`,
    solution: `import json

teks = '[{"nama": "Ani", "nilai": 80}, {"nama": "Bima", "nilai": 90}, {"nama": "Citra", "nilai": 70}]'
siswa = json.loads(teks)
rata_rata = sum(s["nilai"] for s in siswa) / len(siswa)
print(rata_rata)
`,
    test: `assert isinstance(siswa, list) and len(siswa) == 3, "siswa harus list berisi 3 catatan"
assert abs(rata_rata - 80) < 0.001, "rata-rata nilai = 80"`,
  }),

  'k1-m1-b4': MATERI_ART({
    tujuan: 'Kamu mengenal sumber-sumber data yang umum dan bisa merangkum hasil survei sederhana dengan Python.',
    isi: `
<h3>Dari mana data datang?</h3>
<p>Sebelum menganalisis, data harus dikumpulkan. Sumbernya dibagi dua:</p>
<ul>
<li><b>Data primer</b>: dikumpulkan sendiri untuk tujuan tertentu. Contoh: survei kepuasan pelanggan, wawancara, eksperimen.</li>
<li><b>Data sekunder</b>: sudah dikumpulkan pihak lain. Contoh: data statistik BPS, portal data.go.id, dataset di Kaggle, laporan keuangan perusahaan.</li>
</ul>
<p>Cara pengumpulan yang umum: formulir dan survei, sensor (suhu, GPS), catatan transaksi, log aplikasi, mengambil data lewat API, dan web scraping. Setiap cara punya kelebihan. Survei bisa menjawab pertanyaan yang sangat spesifik, tetapi mahal dan terbatas jumlahnya. Log aplikasi melimpah dan murah, tetapi hanya merekam apa yang sudah dilakukan pengguna.</p>
<h3>Hati-hati dengan siapa yang terwakili</h3>
<p>Survei yang hanya disebar lewat grup WhatsApp kantor tidak mewakili seluruh pelanggan. Siapa yang ikut mengisi dan siapa yang tidak akan memengaruhi kesimpulan. Ini disebut <b>bias sampel</b>, dan akan kita bahas lagi di modul berikutnya.</p>
<h3>Contoh: merangkum hasil survei</h3>
<p>Misalkan 8 pelanggan ditanya tingkat kepuasannya. Kita hitung berapa banyak jawaban untuk tiap pilihan.</p>
<pre class="run"><code>jawaban = ["puas", "puas", "cukup", "tidak puas", "puas", "cukup", "puas", "cukup"]

hitung = {}
for j in jawaban:
    hitung[j] = hitung.get(j, 0) + 1     # tambah 1; mulai dari 0 bila belum ada

print(hitung)</code></pre>
<p><code>hitung.get(j, 0)</code> mengambil hitungan saat ini, atau 0 bila jawaban itu belum pernah muncul. Pola ini sangat sering dipakai untuk menghitung frekuensi.</p>
<pre class="run"><code>jawaban = ["puas", "puas", "cukup", "tidak puas", "puas", "cukup", "puas", "cukup"]
persen_puas = jawaban.count("puas") / len(jawaban) * 100
print(persen_puas, "persen pelanggan puas")</code></pre>`,
    ringkasan: [
      'Data primer dikumpulkan sendiri, data sekunder berasal dari pihak lain seperti BPS atau Kaggle.',
      'Cara pengumpulan memengaruhi siapa yang terwakili, dan ini bisa menimbulkan bias.',
      'Pola dict dengan .get(kunci, 0) berguna untuk menghitung frekuensi.',
    ],
    tugas: `<p>Hitung berapa kali tiap warna muncul di list <code>pilihan</code>. Simpan di dictionary <code>frekuensi</code> (contoh bentuk: <code>{"biru": 2, ...}</code>).</p>`,
    starter: `pilihan = ["biru", "merah", "biru", "hijau", "biru", "merah"]
frekuensi = {}
# isi frekuensi dengan perulangan

print(frekuensi)
`,
    solution: `pilihan = ["biru", "merah", "biru", "hijau", "biru", "merah"]
frekuensi = {}
for p in pilihan:
    frekuensi[p] = frekuensi.get(p, 0) + 1

print(frekuensi)
`,
    test: `assert frekuensi == {"biru": 3, "merah": 2, "hijau": 1}, "biru 3, merah 2, hijau 1"`,
  }),

  'k1-m1-b5': MATERI_ART({
    tujuan: 'Kamu bisa mengenali masalah umum pada kualitas data dan membersihkannya dengan cara dasar.',
    isi: `
<h3>Sampah masuk, sampah keluar</h3>
<p>Ada pepatah di dunia data: <i>garbage in, garbage out</i>. Analisis secanggih apa pun menghasilkan kesimpulan salah bila datanya bermasalah. Karena itu pemeriksaan kualitas data biasanya memakan porsi waktu terbesar di proyek.</p>
<h3>Masalah yang paling sering muncul</h3>
<ul>
<li><b>Nilai kosong (missing)</b>: kolom tidak terisi, misalnya pelanggan tidak mencantumkan usia.</li>
<li><b>Duplikat</b>: satu transaksi tercatat dua kali karena tombol ditekan ganda.</li>
<li><b>Tidak konsisten</b>: "Jakarta", "jakarta", dan "DKI Jakarta" untuk kota yang sama.</li>
<li><b>Salah format atau satuan</b>: tanggal ditulis 05/06/2024 (5 Juni atau 6 Mei?), berat ada yang gram dan ada yang kilogram.</li>
<li><b>Pencilan (outlier)</b>: nilai ekstrem yang bisa jadi salah ketik (usia 250) atau bisa jadi benar (transaksi besar).</li>
</ul>
<h3>Contoh: membersihkan daftar umur</h3>
<p>Di Python, nilai kosong sering diwakili <code>None</code>. Kita saring dulu, baru hitung.</p>
<pre class="run"><code>umur = [25, 31, None, 28, 250, 31, None]

terisi = [u for u in umur if u is not None]       # buang yang kosong
wajar = [u for u in terisi if 0 &lt;= u &lt;= 100]       # buang yang mustahil

print("Awal:", len(umur), "data")
print("Setelah dibersihkan:", wajar)
print("Rata-rata umur:", sum(wajar) / len(wajar))</code></pre>
<p>Kurung siku dengan <code>for</code> dan <code>if</code> di dalamnya disebut <b>list comprehension</b>: cara ringkas membangun list baru dari list lama dengan syarat tertentu.</p>
<h3>Contoh: menyeragamkan teks dan membuang duplikat</h3>
<pre class="run"><code>kota = ["Jakarta", "jakarta ", "BANDUNG", "Bandung", "Jakarta"]
seragam = [k.strip().title() for k in kota]    # buang spasi, huruf awal besar
unik = sorted(set(seragam))                     # set membuang duplikat
print(seragam)
print(unik)</code></pre>
<p>Sebelum menghapus data, tanyakan dulu: kenapa nilainya kosong? Menghapus 40 persen baris karena ada satu kolom kosong bisa membuang informasi berharga.</p>`,
    ringkasan: [
      'Masalah kualitas umum: nilai kosong, duplikat, format tidak konsisten, dan pencilan.',
      'Pembersihan dasar meliputi menyaring None, menyeragamkan teks, dan membuang duplikat.',
      'Pahami penyebab masalah sebelum membuang data, supaya tidak kehilangan informasi penting.',
    ],
    tugas: `<p>Dari list <code>nilai</code> yang berisi <code>None</code>, buat list <code>bersih</code> tanpa <code>None</code>, lalu hitung rata-ratanya di <code>rata_rata</code>.</p>`,
    starter: `nilai = [80, None, 70, 90, None, 60]
bersih = []
rata_rata = None
print(bersih, rata_rata)
`,
    solution: `nilai = [80, None, 70, 90, None, 60]
bersih = [n for n in nilai if n is not None]
rata_rata = sum(bersih) / len(bersih)
print(bersih, rata_rata)
`,
    test: `assert bersih == [80, 70, 90, 60], "bersih hanya berisi nilai yang terisi, urutan tetap"
assert abs(rata_rata - 75) < 0.001, "rata-rata dari 4 nilai = 75"`,
  }),

  'k1-m1-b6': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan bagaimana data memengaruhi keputusan dan mengenali risiko etika serta bias dalam penggunaannya.',
    isi: `
<h3>Data mengubah cara orang memutuskan</h3>
<p>Dulu keputusan sering bertumpu pada firasat dan pengalaman. Kini banyak organisasi memakai data sebagai pijakan:</p>
<ul>
<li><b>Ritel</b>: menentukan barang yang harus selalu tersedia di tiap cabang.</li>
<li><b>Transportasi</b>: menghitung tarif dan memperkirakan kemacetan.</li>
<li><b>Kesehatan</b>: memprediksi daerah yang berisiko wabah.</li>
<li><b>Pertanian</b>: memperkirakan masa tanam dari data cuaca.</li>
</ul>
<p>Firasat tidak hilang, tetapi diuji dengan bukti. Keputusan menjadi lebih bisa dipertanggungjawabkan: "kita menambah stok karena penjualan naik 18 persen tiga bulan berturut-turut."</p>
<h3>Contoh: aturan keputusan berbasis angka</h3>
<pre class="run"><code>penjualan_lalu = 200
penjualan_kini = 236

kenaikan = (penjualan_kini - penjualan_lalu) / penjualan_lalu * 100
print("Kenaikan:", kenaikan, "persen")

if kenaikan &gt; 10:
    print("Keputusan: tambah stok bulan depan")
else:
    print("Keputusan: stok tetap")</code></pre>
<p><code>if</code> dan <code>else</code> membuat program memilih tindakan sesuai kondisi. Aturan seperti ini sederhana, tetapi prinsipnya sama dengan sistem yang lebih rumit: ada angka, ada ambang batas, ada tindakan.</p>
<h3>Data juga membawa tanggung jawab</h3>
<ul>
<li><b>Privasi</b>: data pribadi (nama, NIK, lokasi) harus dilindungi. Di Indonesia ada Undang-Undang Pelindungan Data Pribadi (UU PDP).</li>
<li><b>Bias</b>: model belajar dari data masa lalu. Bila data lama memperlakukan sekelompok orang secara tidak adil, model bisa mengulanginya.</li>
<li><b>Salah tafsir</b>: korelasi bukan sebab-akibat. Penjualan es krim dan kasus tenggelam sama-sama naik di musim panas, tetapi es krim tidak menyebabkan tenggelam.</li>
</ul>
<p>Pertanyaan yang baik sebelum memakai data: apakah ini sah dipakai, siapa yang bisa dirugikan, dan apakah kesimpulanku benar-benar didukung angkanya?</p>`,
    ringkasan: [
      'Data membuat keputusan lebih bisa dipertanggungjawabkan, tetapi tidak menggantikan penilaian manusia.',
      'Aturan keputusan sederhana terdiri dari angka, ambang batas, dan tindakan.',
      'Privasi, bias, dan salah tafsir korelasi adalah risiko etika yang harus diperhatikan.',
    ],
    tugas: `<p>Hitung kenaikan omzet dari <code>lalu</code> ke <code>kini</code> dalam persen (simpan di <code>kenaikan</code>). Bila kenaikan lebih dari 10 persen, isi <code>keputusan</code> dengan <code>"tambah stok"</code>, selain itu <code>"stok tetap"</code>.</p>`,
    starter: `lalu = 500000
kini = 540000
kenaikan = None
keputusan = None
print(kenaikan, keputusan)
`,
    solution: `lalu = 500000
kini = 540000
kenaikan = (kini - lalu) / lalu * 100
if kenaikan > 10:
    keputusan = "tambah stok"
else:
    keputusan = "stok tetap"
print(kenaikan, keputusan)
`,
    test: `assert abs(kenaikan - 8) < 0.001, "kenaikan = (540000-500000)/500000*100 = 8"
assert keputusan == "stok tetap", "8 persen tidak lebih dari 10, jadi stok tetap"`,
  }),

  'k1-m1-b7': MATERI_ART({
    tujuan: 'Kamu bisa menerjemahkan pertanyaan bisnis menjadi metrik yang dapat dihitung dan menemukan nilai tertinggi dari data.',
    isi: `
<h3>Pertanyaan dulu, angka kemudian</h3>
<p>Data tidak berbicara sendiri. Kamu perlu mengajukan pertanyaan yang spesifik, lalu memilih <b>metrik</b>: angka yang dipakai untuk mengukur jawabannya.</p>
<p>Perhatikan perbedaannya:</p>
<ul>
<li>Pertanyaan kabur: "Apakah tokoku bagus?"</li>
<li>Pertanyaan tajam: "Hari apa omzet tertinggi, dan berapa rata-rata omzet harian bulan ini?"</li>
</ul>
<p>Pertanyaan kedua langsung memberi tahu data apa yang dibutuhkan (omzet per hari) dan hitungan apa yang dipakai (nilai maksimum dan rata-rata). Metrik yang umum: total, rata-rata, persentase, jumlah unik, dan pertumbuhan dibanding periode lalu.</p>
<h3>Contoh: hari terbaik</h3>
<pre class="run"><code>omzet = {"Senin": 450000, "Selasa": 380000, "Rabu": 520000,
         "Kamis": 410000, "Jumat": 610000}

hari_terbaik = max(omzet, key=omzet.get)    # kunci dengan nilai terbesar
print("Hari terbaik:", hari_terbaik, "dengan omzet", omzet[hari_terbaik])

rata = sum(omzet.values()) / len(omzet)
print("Rata-rata harian:", rata)</code></pre>
<p><code>max(omzet, key=omzet.get)</code> mencari kunci yang nilainya paling besar. Tanpa <code>key</code>, <code>max</code> hanya membandingkan nama hari secara abjad.</p>
<h3>Contoh: membandingkan dengan rata-rata</h3>
<pre class="run"><code>omzet = {"Senin": 450000, "Selasa": 380000, "Rabu": 520000,
         "Kamis": 410000, "Jumat": 610000}
rata = sum(omzet.values()) / len(omzet)
di_atas_rata = [hari for hari, nilai in omzet.items() if nilai &gt; rata]
print("Hari di atas rata-rata:", di_atas_rata)</code></pre>
<p>Dari sini muncul wawasan yang bisa ditindaklanjuti: Rabu dan Jumat unggul, jadi promosi bisa difokuskan pada hari yang lemah.</p>`,
    ringkasan: [
      'Pertanyaan yang tajam memudahkan memilih data dan metrik yang tepat.',
      'Metrik umum: total, rata-rata, persentase, dan pertumbuhan.',
      'max(dict, key=dict.get) mencari kunci dengan nilai tertinggi.',
    ],
    tugas: `<p>Dari dictionary <code>kunjungan</code> (pengunjung per hari), cari hari dengan pengunjung terbanyak di <code>hari_ramai</code> dan hari dengan pengunjung tersedikit di <code>hari_sepi</code>.</p>`,
    starter: `kunjungan = {"Senin": 120, "Selasa": 95, "Rabu": 130, "Kamis": 110, "Jumat": 180, "Sabtu": 240, "Minggu": 210}
hari_ramai = None
hari_sepi = None
print(hari_ramai, hari_sepi)
`,
    solution: `kunjungan = {"Senin": 120, "Selasa": 95, "Rabu": 130, "Kamis": 110, "Jumat": 180, "Sabtu": 240, "Minggu": 210}
hari_ramai = max(kunjungan, key=kunjungan.get)
hari_sepi = min(kunjungan, key=kunjungan.get)
print(hari_ramai, hari_sepi)
`,
    test: `assert hari_ramai == "Sabtu", "pengunjung terbanyak: Sabtu (240)"
assert hari_sepi == "Selasa", "pengunjung tersedikit: Selasa (95)"`,
  }),

  'k1-m1-b8': MATERI_UJIAN([
    { q: 'Daftar angka penjualan harian yang belum diolah paling tepat disebut...',
      options: ['Pengetahuan', 'Data', 'Keputusan', 'Informasi'], answer: 1,
      why: 'Fakta mentah yang belum diolah adalah data. Informasi baru muncul setelah data diolah, misalnya menjadi rata-rata.' },
    { q: 'Manakah yang merupakan data kategorikal ordinal?',
      options: ['Golongan darah', 'Tinggi badan', 'Tingkat kepuasan: buruk, cukup, baik', 'Jumlah anak'], answer: 2,
      why: 'Tingkat kepuasan adalah kategori yang punya urutan, jadi ordinal. Golongan darah nominal, tinggi badan kontinu, jumlah anak diskret.' },
    { q: 'Hasil menghitung jumlah pesanan per hari termasuk data...',
      options: ['Numerik kontinu', 'Kategorikal nominal', 'Numerik diskret', 'Tidak terstruktur'], answer: 2,
      why: 'Menghitung menghasilkan bilangan bulat, yaitu numerik diskret. Mengukur (suhu, tinggi) menghasilkan data kontinu.' },
    { q: 'Data dari API berformat JSON paling tepat digolongkan sebagai data...',
      options: ['Terstruktur penuh', 'Tidak terstruktur', 'Primer', 'Semi-terstruktur'], answer: 3,
      why: 'JSON punya label (kunci) tetapi tiap catatan bisa berbeda isinya, itulah ciri semi-terstruktur.' },
    { q: 'Sebuah toko menyebar survei hanya lewat grup WhatsApp pelanggan setianya. Risiko utamanya adalah...',
      options: ['Data menjadi tidak terstruktur', 'Bias sampel karena tidak mewakili semua pelanggan', 'Data menjadi kontinu', 'Data otomatis sekunder'], answer: 1,
      why: 'Hanya pelanggan setia yang terjangkau, sehingga hasilnya belum tentu mewakili seluruh pelanggan: bias sampel.' },
    { q: 'Data statistik penduduk yang diunduh dari situs BPS termasuk...',
      options: ['Data sekunder', 'Data primer', 'Data kualitatif saja', 'Data tidak valid'], answer: 0,
      why: 'Data yang dikumpulkan pihak lain lalu kamu pakai adalah data sekunder. Data primer dikumpulkan sendiri.' },
    { q: 'Kolom kota berisi "Jakarta", "jakarta", dan "DKI Jakarta". Masalah kualitas data apa ini?',
      options: ['Nilai kosong', 'Pencilan', 'Ketidakkonsistenan', 'Duplikat murni'], answer: 2,
      why: 'Satu hal ditulis dengan beberapa cara berbeda, itu ketidakkonsistenan. Harus diseragamkan sebelum dihitung.' },
    { q: 'Usia pelanggan tercatat 250 tahun. Langkah paling tepat pertama adalah...',
      options: ['Langsung menghapus seluruh kolom usia', 'Membiarkannya karena komputer tidak salah', 'Memeriksa asalnya, kemungkinan salah ketik, lalu memperbaiki atau menandainya', 'Mengubahnya menjadi 0'], answer: 2,
      why: 'Nilai mustahil perlu diselidiki dulu. Menghapus semuanya membuang informasi, dan mengabaikannya merusak hasil hitungan.' },
    { q: 'Penjualan es krim dan kasus tenggelam sama-sama naik saat musim panas. Kesimpulan yang benar adalah...',
      options: ['Es krim menyebabkan tenggelam', 'Tenggelam menyebabkan es krim laku', 'Data pasti salah', 'Keduanya berkorelasi, tetapi belum tentu sebab-akibat'], answer: 3,
      why: 'Keduanya dipengaruhi faktor lain, yaitu musim panas. Korelasi tidak otomatis berarti sebab-akibat.' },
    { q: 'Metrik mana yang paling tepat untuk menjawab "Berapa rata-rata omzet per hari bulan ini?"',
      options: ['Total omzet dibagi jumlah hari', 'Jumlah nilai unik', 'Nilai terkecil', 'Jumlah hari libur'], answer: 0,
      why: 'Rata-rata dihitung dengan total dibagi banyaknya data, di sini total omzet dibagi jumlah hari.' },
  ], 'The Power of Data'),
});
