// Kelas 3 (Python), Modul 3: Ekspresi (4 artikel + 1 kuis coding + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m3-b1': MATERI_ART({
    tujuan: 'Kamu bisa menyusun ekspresi aritmetika yang benar, memakai fungsi bawaan untuk angka, dan menghitung harga dengan diskon dan pajak.',
    isi: `
<h3>Ekspresi dan pernyataan</h3>
<p><b>Ekspresi</b> adalah kode yang menghasilkan nilai, misalnya <code>3 * (4 + 2)</code> atau <code>harga * jumlah</code>. Python menghitungnya, lalu nilainya bisa disimpan, ditampilkan, atau dipakai di ekspresi lain. Berbeda dari pernyataan seperti <code>x = 5</code>, ekspresi selalu punya hasil.</p>
<h3>Fungsi bawaan untuk angka</h3>
<pre class="run"><code>print(abs(-7.5))               # nilai mutlak
print(round(3.14159, 2))        # bulatkan ke 2 desimal
print(round(2.5), round(3.5))   # pembulatan ke genap terdekat
print(pow(2, 10))               # sama dengan 2 ** 10
print(max(3, 9, 4), min(3, 9, 4))
print(sum([10, 20, 30]))
print(divmod(17, 5))</code></pre>
<p>Perhatikan <code>round(2.5)</code> menghasilkan 2, bukan 3. Python membulatkan angka yang tepat di tengah ke bilangan genap terdekat ("pembulatan bankir") untuk mengurangi bias. Jika kamu butuh pembulatan ke atas atau ke bawah, pakai modul <code>math</code>.</p>
<pre class="run"><code>import math

print(math.ceil(7.1), math.floor(7.9))
print(math.sqrt(144), math.pi)
print(math.ceil(11 / 4))     # berapa kendaraan untuk 11 orang bila muat 4?</code></pre>
<h3>Persentase, diskon, dan pajak</h3>
<p>Pekerjaan bisnis penuh dengan persentase. Ubah persen menjadi pecahan dengan membaginya 100. Diskon 20 persen berarti harga dikali (1 - 0.20). Pajak 11 persen berarti dikali (1 + 0.11). Urutan penerapan diskon dan pajak memengaruhi hasil, jadi tentukan aturannya dengan jelas.</p>
<pre class="run"><code>harga = 200000
diskon_persen = 20
ppn_persen = 11

setelah_diskon = harga * (1 - diskon_persen / 100)
total = setelah_diskon * (1 + ppn_persen / 100)
print(f"Setelah diskon: {setelah_diskon:,.0f}")
print(f"Total dengan PPN: {total:,.0f}")</code></pre>
<h3>Hati-hati dengan tipe hasil</h3>
<p>Ekspresi bisa menghasilkan <code>int</code> atau <code>float</code> bergantung operatornya. <code>6 / 3</code> adalah <code>2.0</code> (float), sedangkan <code>6 // 3</code> adalah <code>2</code> (int). Saat hasilnya akan dipakai sebagai jumlah barang atau nomor indeks, pastikan tipenya bulat.</p>
<h3>Studi kasus kecil: ongkos kirim</h3>
<p>Ongkos kirim Rp 8.000 per kilogram, dibulatkan ke atas ke kilogram penuh, dengan minimum 1 kg. Paket 2,3 kg dikenai 3 kg.</p>
<pre class="run"><code>import math

def ongkos(berat_kg):
    kg_ditagih = max(1, math.ceil(berat_kg))
    return kg_ditagih * 8000

print(ongkos(0.4), ongkos(2.3), ongkos(5))</code></pre>`,
    ringkasan: [
      'Ekspresi adalah kode yang menghasilkan nilai, dan bisa dipakai di dalam ekspresi lain.',
      'round membulatkan ke genap terdekat pada titik tengah, sedangkan math.ceil dan math.floor membulatkan ke atas dan ke bawah.',
      'Persentase diterapkan dengan membaginya 100, dan urutan diskon serta pajak memengaruhi hasil.',
    ],
    tugas: `<p>Tulis fungsi <code>harga_akhir(harga, diskon_persen, ppn_persen)</code>: terapkan diskon dulu, lalu PPN pada harga setelah diskon. Kembalikan hasil dibulatkan ke bilangan bulat dengan <code>round</code>.</p>`,
    starter: `def harga_akhir(harga, diskon_persen, ppn_persen):
    return None

print(harga_akhir(200000, 20, 11))
`,
    solution: `def harga_akhir(harga, diskon_persen, ppn_persen):
    setelah_diskon = harga * (1 - diskon_persen / 100)
    return round(setelah_diskon * (1 + ppn_persen / 100))

print(harga_akhir(200000, 20, 11))
`,
    test: `assert harga_akhir(200000, 20, 11) == 177600
assert harga_akhir(100000, 0, 11) == 111000
assert harga_akhir(50000, 10, 0) == 45000
assert isinstance(harga_akhir(100, 10, 11), int)`,
  }),

  'k3-m3-b2': MATERI_ART({
    tujuan: 'Kamu bisa menyusun ekspresi boolean dengan operator perbandingan dan and, or, not, serta memahami short-circuit dan truthiness.',
    isi: `
<h3>Perbandingan menghasilkan True atau False</h3>
<p>Operator perbandingan membandingkan dua nilai dan menghasilkan <code>bool</code>: <code>==</code> (sama), <code>!=</code> (tidak sama), <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>. Ingat: <code>=</code> adalah penugasan, <code>==</code> adalah perbandingan.</p>
<pre class="run"><code>umur = 20
print(umur == 20, umur != 20, umur &gt;= 17, umur &lt; 18)
print("kopi" == "Kopi")          # teks peka huruf besar-kecil
print("apel" &lt; "jeruk")          # urutan abjad</code></pre>
<h3>Perbandingan berantai</h3>
<p>Python membolehkan menulis seperti matematika: <code>18 &lt;= umur &lt; 60</code>. Ini lebih ringkas daripada <code>umur &gt;= 18 and umur &lt; 60</code>.</p>
<pre class="run"><code>suhu = 36.8
print(36.0 &lt;= suhu &lt;= 37.5)       # suhu normal?</code></pre>
<h3>Operator logika: and, or, not</h3>
<ul>
<li><code>a and b</code>: benar bila keduanya benar.</li>
<li><code>a or b</code>: benar bila salah satu benar.</li>
<li><code>not a</code>: membalik nilai.</li>
</ul>
<table>
<tr><th>a</th><th>b</th><th>a and b</th><th>a or b</th></tr>
<tr><td>True</td><td>True</td><td>True</td><td>True</td></tr>
<tr><td>True</td><td>False</td><td>False</td><td>True</td></tr>
<tr><td>False</td><td>True</td><td>False</td><td>True</td></tr>
<tr><td>False</td><td>False</td><td>False</td><td>False</td></tr>
</table>
<p>Prioritas: <code>not</code> lebih dulu, lalu <code>and</code>, lalu <code>or</code>. Kurung membuat maksudmu jelas bagi pembaca.</p>
<pre class="run"><code>umur = 25
punya_kartu = True
denda = 0

boleh_pinjam = umur &gt;= 17 and punya_kartu and denda == 0
print(boleh_pinjam)
print(not boleh_pinjam)</code></pre>
<h3>Short-circuit</h3>
<p>Python berhenti mengevaluasi begitu hasilnya pasti. Pada <code>a and b</code>, bila <code>a</code> salah, <code>b</code> tidak dievaluasi. Pada <code>a or b</code>, bila <code>a</code> benar, <code>b</code> diabaikan. Ini dimanfaatkan untuk pemeriksaan aman.</p>
<pre class="run"><code>daftar = []
# len(daftar) &gt; 0 salah, jadi daftar[0] tidak pernah dijalankan (kalau dijalankan: IndexError)
print(len(daftar) &gt; 0 and daftar[0] == 5)

nama = ""
tampil = nama or "Tamu"          # or mengembalikan nilai pertama yang truthy
print(tampil)</code></pre>
<h3>Truthiness</h3>
<p>Di dalam <code>if</code> dan operator logika, nilai non-boolean dianggap benar atau salah. Falsy: <code>0</code>, <code>0.0</code>, <code>""</code>, <code>[]</code>, <code>{}</code>, <code>set()</code>, dan <code>None</code>. Lainnya truthy. Karena itu <code>if daftar:</code> lazim dipakai untuk memeriksa "daftar tidak kosong".</p>
<h3>Studi kasus kecil: kelayakan diskon</h3>
<p>Diskon member diberikan bila pelanggan member dan belanja minimal 100.000, atau bila belanja minimal 500.000 siapa pun.</p>
<pre class="run"><code>def dapat_diskon(member, belanja):
    return (member and belanja &gt;= 100000) or belanja &gt;= 500000

print(dapat_diskon(True, 150000), dapat_diskon(False, 150000), dapat_diskon(False, 600000))</code></pre>`,
    ringkasan: [
      'Perbandingan menghasilkan True atau False, dan Python mendukung perbandingan berantai seperti 18 <= umur < 60.',
      'and, or, dan not dievaluasi dengan prioritas not, and, or, dan memakai short-circuit.',
      'Nilai 0, teks kosong, list kosong, dan None dianggap falsy; lainnya truthy.',
    ],
    tugas: `<p>Tulis fungsi <code>boleh_pinjam(umur, punya_kartu, denda)</code> yang bernilai <code>True</code> bila umur minimal 17, punya kartu, dan <code>denda</code> sama dengan 0. Selain itu <code>False</code>.</p>`,
    starter: `def boleh_pinjam(umur, punya_kartu, denda):
    return None

print(boleh_pinjam(20, True, 0))
`,
    solution: `def boleh_pinjam(umur, punya_kartu, denda):
    return umur >= 17 and punya_kartu and denda == 0

print(boleh_pinjam(20, True, 0))
`,
    test: `assert boleh_pinjam(20, True, 0) is True
assert boleh_pinjam(16, True, 0) is False
assert boleh_pinjam(20, False, 0) is False
assert boleh_pinjam(20, True, 5000) is False
assert boleh_pinjam(17, True, 0) is True, "tepat 17 diperbolehkan"`,
  }),

  'k3-m3-b3': MATERI_ART({
    tujuan: 'Kamu bisa memakai operator keanggotaan (in), identitas (is), dan operator teks untuk membuat pemeriksaan yang ringkas.',
    isi: `
<h3>Operator keanggotaan: in dan not in</h3>
<p><code>in</code> memeriksa apakah sebuah nilai ada di dalam koleksi (list, tuple, set, dictionary, atau teks). Hasilnya <code>True</code> atau <code>False</code>. Pada dictionary, yang diperiksa adalah kunci.</p>
<pre class="run"><code>vip = ["ani", "dodi", "eka"]
print("ani" in vip, "budi" in vip, "budi" not in vip)
print("kopi" in "kopi susu")             # potongan teks
print("harga" in {"nama": "Kopi", "harga": 18000})</code></pre>
<p>Untuk koleksi besar, set jauh lebih cepat untuk <code>in</code> daripada list karena set tidak menelusuri satu per satu.</p>
<h3>Operator identitas: is dan is not</h3>
<p><code>==</code> membandingkan <b>isi</b>, sedangkan <code>is</code> membandingkan apakah dua nama menunjuk ke <b>objek yang sama</b>. Dua list dengan isi sama adalah dua objek berbeda.</p>
<pre class="run"><code>a = [1, 2, 3]
b = [1, 2, 3]
c = a
print(a == b, a is b, a is c)</code></pre>
<p>Kapan memakai <code>is</code>? Hampir hanya untuk membandingkan dengan <code>None</code>, <code>True</code>, atau <code>False</code>: tulis <code>if x is None:</code>, bukan <code>x == None</code>. Itu gaya yang dianjurkan.</p>
<pre class="run"><code>hasil = None
if hasil is None:
    print("belum ada hasil")</code></pre>
<h3>Operator pada teks dan list</h3>
<p><code>+</code> menyambung, <code>*</code> mengulang, dan keduanya bekerja pada teks, list, dan tuple.</p>
<pre class="run"><code>print("ha" * 3)
print("Halo, " + "dunia")
print([0] * 4)
print([1, 2] + [3])
print("-" * 20)</code></pre>
<h3>Operator bitwise (sekilas)</h3>
<p>Ada operator yang bekerja pada bit: <code>&amp;</code>, <code>|</code>, <code>^</code>, <code>&lt;&lt;</code>, <code>&gt;&gt;</code>. Dalam analisis data kamu jarang memakainya langsung, tetapi <code>&amp;</code> dan <code>|</code> akan sering muncul di pandas untuk menggabungkan syarat. Kita akan bertemu di modul pustaka.</p>
<h3>Studi kasus kecil: memvalidasi kode produk</h3>
<p>Kode produk valid bila berupa teks, panjangnya tepat 6 karakter, diawali "ID", dan sisanya angka. Operator dan metode teks digabungkan menjadi satu ekspresi.</p>
<pre class="run"><code>def kode_valid(kode):
    return isinstance(kode, str) and len(kode) == 6 and kode.startswith("ID") and kode[2:].isdigit()

print(kode_valid("ID1234"), kode_valid("ID12A4"), kode_valid("XX1234"), kode_valid(123456))</code></pre>
<p>Perhatikan urutannya: <code>isinstance(kode, str)</code> ditaruh paling depan. Berkat short-circuit, bila <code>kode</code> bukan teks, <code>len(kode)</code> tidak sempat dijalankan dan tidak menimbulkan error.</p>`,
    ringkasan: [
      'in dan not in memeriksa keanggotaan pada list, set, dictionary (kunci), dan teks.',
      '== membandingkan isi, is membandingkan identitas objek, dan is dipakai untuk membandingkan dengan None.',
      '+ dan * bekerja pada teks dan list, dan short-circuit membuat rangkaian pemeriksaan menjadi aman.',
    ],
    tugas: `<p>Tulis fungsi <code>kode_valid(kode)</code> yang bernilai <code>True</code> bila <code>kode</code> berupa teks 6 karakter, diawali <code>"ID"</code>, dan 4 karakter sisanya angka. Gunakan satu ekspresi boolean.</p>`,
    starter: `def kode_valid(kode):
    return False

print(kode_valid("ID1234"), kode_valid("ID12A4"))
`,
    solution: `def kode_valid(kode):
    return isinstance(kode, str) and len(kode) == 6 and kode.startswith("ID") and kode[2:].isdigit()

print(kode_valid("ID1234"), kode_valid("ID12A4"))
`,
    test: `assert kode_valid("ID1234") is True
assert kode_valid("ID12A4") is False
assert kode_valid("XX1234") is False
assert kode_valid("ID123") is False
assert kode_valid(123456) is False, "bukan teks: tidak boleh error"`,
  }),

  'k3-m3-b4': MATERI_ART({
    tujuan: 'Kamu bisa membaca urutan evaluasi ekspresi yang rumit dan memakai ekspresi kondisional (ternary) untuk memilih nilai secara ringkas.',
    isi: `
<h3>Urutan prioritas lengkap</h3>
<p>Ketika satu ekspresi berisi banyak operator, Python mengikuti urutan prioritas (dari tertinggi):</p>
<ol>
<li>Kurung <code>( )</code></li>
<li>Pangkat <code>**</code></li>
<li>Tanda unary <code>-x</code></li>
<li><code>*</code> <code>/</code> <code>//</code> <code>%</code></li>
<li><code>+</code> <code>-</code></li>
<li>Perbandingan, <code>in</code>, <code>is</code></li>
<li><code>not</code>, lalu <code>and</code>, lalu <code>or</code></li>
</ol>
<pre class="run"><code>print(2 + 3 * 4 ** 2)              # 50
print(-2 ** 2)                      # -4, pangkat lebih dulu daripada tanda minus
print((-2) ** 2)                    # 4
print(5 &gt; 3 and 2 + 2 == 4 or False)  # True</code></pre>
<p>Jangan menghafalnya mati-matian. Aturan praktisnya: bila ragu, <b>beri kurung</b>. Kode yang jelas lebih berharga daripada kode yang "pintar" mengandalkan urutan prioritas.</p>
<h3>Ekspresi kondisional (ternary)</h3>
<p>Untuk memilih salah satu dari dua nilai berdasarkan syarat, ada bentuk satu baris: <code>nilai_jika_benar if syarat else nilai_jika_salah</code>.</p>
<pre class="run"><code>umur = 15
status = "dewasa" if umur &gt;= 18 else "anak"
print(status)

harga = 120000
ongkir = 0 if harga &gt;= 100000 else 15000
print("Ongkir:", ongkir)</code></pre>
<p>Bentuk ini ekspresi, sehingga bisa dipakai langsung di dalam f-string, argumen fungsi, atau list comprehension.</p>
<pre class="run"><code>stok = [0, 4, 25, 8]
label = ["habis" if s == 0 else "menipis" if s &lt; 10 else "aman" for s in stok]
print(label)</code></pre>
<p>Contoh kedua menumpuk dua ternary, tetapi lebih dari dua tingkat sulit dibaca. Pada kasus itu, gunakan <code>if/elif/else</code> biasa.</p>
<h3>Menggabungkan nilai bawaan dengan or</h3>
<p>Karena <code>or</code> mengembalikan nilai pertama yang truthy, ia dipakai sebagai nilai bawaan.</p>
<pre class="run"><code>def sapa(nama=None):
    return "Halo, " + (nama or "Tamu")

print(sapa("Rina"), "|", sapa(), "|", sapa(""))</code></pre>
<h3>Operator walrus (sekilas)</h3>
<p>Sejak Python 3.8 ada operator <code>:=</code> yang menyimpan nilai sekaligus memakainya dalam ekspresi. Berguna untuk menghindari penghitungan ganda, tetapi pemula tidak perlu terburu-buru memakainya.</p>
<pre class="run"><code>data = [3, 8, 1, 9]
if (n := len(data)) &gt; 3:
    print(f"data punya {n} elemen, lebih dari 3")</code></pre>
<h3>Studi kasus kecil: tarif parkir</h3>
<p>Tarif parkir: 2 jam pertama Rp 3.000, tiap jam berikutnya Rp 2.000, maksimum Rp 20.000 per hari. Ekspresi dengan <code>max</code> dan <code>min</code> menyelesaikannya tanpa banyak <code>if</code>.</p>
<pre class="run"><code>def tarif_parkir(jam):
    tarif = 3000 + max(jam - 2, 0) * 2000
    return min(tarif, 20000)

print(tarif_parkir(1), tarif_parkir(5), tarif_parkir(24))</code></pre>`,
    ringkasan: [
      'Urutan prioritas: kurung, pangkat, kali/bagi, tambah/kurang, perbandingan, not, and, or. Bila ragu, beri kurung.',
      'Ekspresi kondisional a if syarat else b memilih satu dari dua nilai dalam satu ekspresi.',
      'or sering dipakai sebagai nilai bawaan, dan max serta min membantu membatasi nilai tanpa banyak if.',
    ],
    tugas: `<p>Tulis fungsi <code>label_stok(stok)</code> yang mengembalikan <code>"habis"</code> bila stok 0, <code>"menipis"</code> bila stok kurang dari 10, selain itu <code>"aman"</code>. Gunakan ekspresi kondisional (satu <code>return</code>).</p>`,
    starter: `def label_stok(stok):
    return None

print([label_stok(s) for s in [0, 4, 25]])
`,
    solution: `def label_stok(stok):
    return "habis" if stok == 0 else "menipis" if stok < 10 else "aman"

print([label_stok(s) for s in [0, 4, 25]])
`,
    test: `assert label_stok(0) == "habis"
assert label_stok(9) == "menipis"
assert label_stok(10) == "aman"
assert label_stok(100) == "aman"`,
  }),

  'k3-m3-b5': MATERI_KUIS({
    ringkas: 'Menghitung indeks massa tubuh (BMI) dan mengelompokkan hasilnya ke dalam kategori memakai ekspresi aritmetika dan perbandingan.',
    tugas: `<p>Tulis fungsi <code>kategori_bmi(berat_kg, tinggi_cm)</code> yang mengembalikan tuple <code>(bmi, kategori)</code>.</p>
<ul>
<li><code>bmi</code> = berat dibagi kuadrat tinggi dalam meter, dibulatkan ke 1 desimal.</li>
<li><code>kategori</code> ditentukan dari BMI <b>sebelum</b> dibulatkan: kurang dari 18.5 adalah <code>"kurus"</code>; 18.5 sampai kurang dari 25 adalah <code>"normal"</code>; 25 sampai kurang dari 30 adalah <code>"berlebih"</code>; 30 atau lebih adalah <code>"obesitas"</code>.</li>
</ul>`,
    contoh: `<pre><code>kategori_bmi(70, 175)  -> (22.9, "normal")
kategori_bmi(50, 170)  -> (17.3, "kurus")
kategori_bmi(95, 170)  -> (32.9, "obesitas")</code></pre>`,
    kriteria: [
      'Fungsi bernama kategori_bmi dengan dua parameter berat_kg dan tinggi_cm.',
      'BMI dibulatkan ke 1 desimal, kategori memakai nilai sebelum pembulatan.',
      'Lolos semua kasus uji, termasuk nilai tepat pada batas 18.5, 25, dan 30.',
    ],
    penjelasan: `<p>Ubah tinggi dari sentimeter ke meter dengan membaginya 100, lalu BMI = <code>berat / tinggi_m ** 2</code>. Simpan nilai asli di variabel, gunakan nilai itu untuk menentukan kategori lewat rangkaian <code>if</code>/<code>elif</code> dari batas terendah, dan kembalikan <code>round(bmi, 1)</code> sebagai angka yang ditampilkan. Memakai nilai sebelum pembulatan mencegah kategori keliru bila BMI mendekati batas, misalnya 24.96 yang bila dibulatkan menjadi 25.0 tetapi sebenarnya masih normal.</p>`,
    starter: `def kategori_bmi(berat_kg, tinggi_cm):
    # hitung bmi, tentukan kategori, kembalikan (bmi_dibulatkan, kategori)
    return (0, "")

print(kategori_bmi(70, 175))
`,
    solution: `def kategori_bmi(berat_kg, tinggi_cm):
    tinggi_m = tinggi_cm / 100
    bmi = berat_kg / tinggi_m ** 2
    if bmi < 18.5:
        kategori = "kurus"
    elif bmi < 25:
        kategori = "normal"
    elif bmi < 30:
        kategori = "berlebih"
    else:
        kategori = "obesitas"
    return (round(bmi, 1), kategori)

print(kategori_bmi(70, 175))
`,
    test: `assert kategori_bmi(70, 175) == (22.9, "normal")
assert kategori_bmi(50, 170) == (17.3, "kurus")
assert kategori_bmi(95, 170) == (32.9, "obesitas")
assert kategori_bmi(80, 175) == (26.1, "berlebih")
assert kategori_bmi(30, 100) == (30.0, "obesitas"), "tepat 30 adalah obesitas"
assert kategori_bmi(25, 100) == (25.0, "berlebih"), "tepat 25 adalah berlebih"`,
  }),

  'k3-m3-b6': MATERI_UJIAN([
    { q: 'Hasil dari round(2.5) di Python adalah...',
      options: ['3', '2', '2.5', '3.0'], answer: 1,
      why: 'Python membulatkan angka yang tepat di tengah ke bilangan genap terdekat, sehingga 2.5 menjadi 2.' },
    { q: 'Hasil dari -2 ** 2 adalah...',
      options: ['4', '-4', '2', '-2'], answer: 1,
      why: 'Pangkat dievaluasi lebih dulu daripada tanda minus, jadi hasilnya -(2 ** 2) = -4.' },
    { q: 'Hasil dari math.ceil(11 / 4) adalah...',
      options: ['2', '3', '2.75', '4'], answer: 1,
      why: '11 / 4 = 2.75 dan ceil membulatkan ke atas menjadi 3.' },
    { q: 'Ekspresi yang benar untuk memeriksa umur dari 18 sampai kurang dari 60 adalah...',
      options: ['18 <= umur < 60', '18 < umur > 60', 'umur in 18..60', '18 <= umur and < 60'], answer: 0,
      why: 'Python mendukung perbandingan berantai 18 <= umur < 60, yang setara dengan dua perbandingan yang digabung and.' },
    { q: 'Apa hasil dari True or False and False ?',
      options: ['False', 'True', 'Error', 'None'], answer: 1,
      why: 'and diproses sebelum or: False and False = False, lalu True or False = True.' },
    { q: 'Mengapa len(daftar) > 0 and daftar[0] == 5 aman dijalankan pada daftar kosong?',
      options: ['Karena Python mengabaikan error', 'Karena short-circuit: bagian kedua tidak dievaluasi bila bagian pertama False', 'Karena daftar kosong dianggap berisi 5', 'Karena and selalu menghasilkan True'], answer: 1,
      why: 'Pada and, bila operan pertama False, hasil sudah pasti False sehingga operan kedua tidak dijalankan.' },
    { q: 'Manakah yang termasuk nilai falsy?',
      options: ['"0"', '[0]', '[]', '"False"'], answer: 2,
      why: 'List kosong adalah falsy. Teks "0", list berisi satu elemen, dan teks "False" semuanya truthy karena tidak kosong.' },
    { q: 'Cara yang dianjurkan untuk memeriksa nilai None adalah...',
      options: ['x == None', 'x is None', 'x = None', 'None in x'], answer: 1,
      why: 'None adalah objek tunggal, jadi dibandingkan dengan is. == None berfungsi tetapi tidak dianjurkan.' },
    { q: 'Setelah a = [1, 2]; b = [1, 2], hasil a == b dan a is b berturut-turut adalah...',
      options: ['True dan True', 'True dan False', 'False dan True', 'False dan False'], answer: 1,
      why: 'Isinya sama (==) tetapi keduanya dua objek berbeda sehingga is bernilai False.' },
    { q: 'Hasil dari "kopi" if 5 > 10 else "teh" adalah...',
      options: ['"kopi"', '"teh"', 'True', 'Error'], answer: 1,
      why: 'Syarat 5 > 10 salah, sehingga ekspresi kondisional memilih nilai setelah else, yaitu "teh".' },
  ], 'Ekspresi'),
});
