// Kelas 3 Python, Modul 3: Ekspresi.
// Urutan: ekspresi & perbandingan -> logika -> keanggotaan & identitas -> prioritas & ekspresi kondisional -> kuis -> ujian.
Object.assign(window.MATERI, {
  'k3-m3-b1': A({
    judul: 'Ekspresi dan Operator Perbandingan',
    tujuan: 'Kamu bisa membedakan ekspresi dan pernyataan, serta memakai operator perbandingan yang menghasilkan True atau False.',
    isi: `<h3>Ekspresi</h3>
<p><b>Ekspresi</b> adalah potongan kode yang menghasilkan nilai: <code>3 + 4</code>, <code>harga * 2</code>, <code>len(nama)</code>. <b>Pernyataan</b> adalah perintah yang dijalankan: <code>x = 5</code>, <code>if</code>, <code>for</code>. Ekspresi bisa diletakkan di mana pun nilai dibutuhkan.</p>
<h3>Operator perbandingan</h3>
<table><thead><tr><th>Operator</th><th>Arti</th></tr></thead><tbody>
<tr><td><code>==</code> / <code>!=</code></td><td>sama / tidak sama</td></tr>
<tr><td><code>&lt; &gt; &lt;= &gt;=</code></td><td>lebih kecil, lebih besar, dan seterusnya</td></tr></tbody></table>
<p>Python mengizinkan perbandingan berantai: <code>18 &lt;= umur &lt; 60</code>. String dibandingkan menurut urutan karakter (huruf besar lebih kecil dari huruf kecil). Jangan tertukar: <code>=</code> menugaskan, <code>==</code> membandingkan.</p>
<pre class="run"><code>umur = 25
print(umur >= 18, umur == 30, umur != 30)
print(18 <= umur < 60)
print("apel" < "jeruk", "Zebra" < "apel")
print(0.1 + 0.2 == 0.3, abs((0.1 + 0.2) - 0.3) < 1e-9)</code></pre>`,
    ringkasan: ['Ekspresi menghasilkan nilai; pernyataan menjalankan perintah.', 'Operator perbandingan menghasilkan True atau False dan bisa dirangkai.', 'Bandingkan float dengan toleransi, bukan ==.'],
    tugas: '<p>Usia produktif adalah 15 sampai 64 tahun. Ganti <code>None</code> dengan perbandingan berantai <code>15 &lt;= umur &lt;= 64</code>.</p>',
    ...EDIT({ awal: `umur = 30
usia_produktif = None      # tulis perbandingan berantai di sini
print("Usia produktif?", usia_produktif)`, akhir: `umur = 30
usia_produktif = 15 <= umur <= 64
print("Usia produktif?", usia_produktif)`, cek: 'assert umur == 30, "jangan ubah umur"\nassert usia_produktif is True, "15 <= umur <= 64 menghasilkan True untuk umur 30"' }),
  }),

  'k3-m3-b2': A({
    judul: 'Operator Logika: and, or, not, dan Nilai Truthy',
    tujuan: 'Kamu bisa menggabungkan kondisi dengan and, or, not dan memahami short-circuit serta nilai truthy/falsy.',
    isi: `<h3>Tabel kebenaran</h3>
<table><thead><tr><th>a</th><th>b</th><th>a and b</th><th>a or b</th></tr></thead><tbody>
<tr><td>True</td><td>True</td><td>True</td><td>True</td></tr><tr><td>True</td><td>False</td><td>False</td><td>True</td></tr>
<tr><td>False</td><td>True</td><td>False</td><td>True</td></tr><tr><td>False</td><td>False</td><td>False</td><td>False</td></tr></tbody></table>
<p><code>not</code> membalik nilai. <code>not</code> dikerjakan lebih dulu, lalu <code>and</code>, lalu <code>or</code>.</p>
<h3>Short-circuit dan truthy</h3>
<p><code>and</code> berhenti di nilai falsy pertama; <code>or</code> berhenti di nilai truthy pertama. Nilai <b>falsy</b>: <code>False, 0, 0.0, "", [], {}, None</code>; lainnya truthy. Ini dipakai untuk pola nilai bawaan: <code>nama = masukan or "Tamu"</code>, dan untuk pemeriksaan aman: <code>len(data) &gt; 0 and data[0] &gt; 10</code>.</p>
<pre class="run"><code>umur, punya_ktp = 20, True
print(umur >= 17 and punya_ktp)
print(not punya_ktp or umur > 60)
masukan = ""
print(masukan or "Tamu")
data = []
print(len(data) > 0 and data[0] > 10)    # tidak error karena berhenti di False</code></pre>`,
    ringkasan: ['and butuh keduanya benar, or cukup salah satu, not membalik.', 'Short-circuit menghentikan evaluasi lebih awal.', 'Falsy: False, 0, string kosong, list kosong, None.'],
    tugas: '<p>Pinjaman boleh diberikan bila umur minimal 21, punya KTP, dan <b>tidak</b> punya tunggakan. Ganti <code>None</code> dengan <code>umur &gt;= 21 and punya_ktp and not ada_tunggakan</code>, lalu coba ubah <code>ada_tunggakan</code> menjadi <code>True</code> untuk melihat hasilnya berubah (kembalikan ke <code>False</code> sebelum memeriksa).</p>',
    ...EDIT({ awal: `umur = 25
punya_ktp = True
ada_tunggakan = False
boleh_pinjam = None        # gabungkan tiga syarat dengan and dan not
print("Boleh pinjam?", boleh_pinjam)`, akhir: `umur = 25
punya_ktp = True
ada_tunggakan = False
boleh_pinjam = umur >= 21 and punya_ktp and not ada_tunggakan
print("Boleh pinjam?", boleh_pinjam)`, cek: `assert (umur, punya_ktp, ada_tunggakan) == (25, True, False), "kembalikan nilai umur, punya_ktp, dan ada_tunggakan ke semula"
assert boleh_pinjam is True, "ketiga syarat terpenuhi, hasilnya True"` }),
  }),

  'k3-m3-b3': A({
    judul: 'Operator Keanggotaan (in) dan Identitas (is)',
    tujuan: 'Kamu bisa memeriksa keberadaan nilai dengan in dan membedakan is dengan ==.',
    isi: `<h3>in dan not in</h3>
<p><code>x in wadah</code> bernilai True bila x ada di wadah: string (substring), list, tuple, set, atau kunci dictionary.</p>
<ul><li><code>"kopi" in "es kopi susu"</code> → True</li><li><code>3 in [1, 2, 3]</code> → True</li><li><code>"Kopi" in {"Kopi": 18000}</code> → True (memeriksa kunci)</li></ul>
<p>Untuk pencarian berulang di data besar, ubah list menjadi set dulu karena <code>in</code> pada set jauh lebih cepat.</p>
<h3>is dan ==</h3>
<p><code>==</code> membandingkan <b>nilai</b>; <code>is</code> memeriksa apakah dua nama menunjuk <b>objek yang sama</b>. Gunakan <code>is</code> hanya untuk <code>None</code>: <code>if x is None</code>.</p>
<pre class="run"><code>kata_kasar = {"bodoh", "jelek"}
ulasan = "kopinya enak tapi tempatnya jelek"
print(any(k in ulasan for k in kata_kasar))
a = [1, 2]; b = [1, 2]; c = a
print(a == b, a is b, a is c)
nilai = None
print(nilai is None)</code></pre>`,
    ringkasan: ['in memeriksa keanggotaan pada string, list, set, dan kunci dictionary.', 'Pencarian di set jauh lebih cepat daripada di list.', '== membandingkan nilai, is membandingkan objek; is dipakai untuk None.'],
    tugas: '<p>Periksa apakah komentar mengandung kata terlarang. Ganti <code>None</code> dengan <code>"judi" in teks or "pinjol" in teks</code>.</p>',
    ...EDIT({ awal: `teks = "promo judi online gratis"
ada_kata_terlarang = None     # pakai operator in
print("Perlu disaring?", ada_kata_terlarang)`, akhir: `teks = "promo judi online gratis"
ada_kata_terlarang = "judi" in teks or "pinjol" in teks
print("Perlu disaring?", ada_kata_terlarang)`, cek: 'assert teks == "promo judi online gratis", "jangan ubah teks"\nassert ada_kata_terlarang is True, "teks mengandung kata judi"' }),
  }),

  'k3-m3-b4': A({
    judul: 'Prioritas Operator dan Ekspresi Kondisional',
    tujuan: 'Kamu memahami urutan pengerjaan operator dan bisa menulis ekspresi kondisional satu baris.',
    isi: `<h3>Urutan prioritas (tinggi ke rendah)</h3>
<ol><li><code>()</code> kurung</li><li><code>**</code> pangkat</li><li><code>-x</code> negatif</li><li><code>* / // %</code></li><li><code>+ -</code></li><li>perbandingan <code>== != &lt; &gt; &lt;= &gt;= in is</code></li><li><code>not</code></li><li><code>and</code></li><li><code>or</code></li></ol>
<p>Contoh jebakan: <code>-2 ** 2</code> hasilnya <code>-4</code> karena pangkat dikerjakan sebelum tanda negatif. Bila ragu, pakai kurung; kode lebih mudah dibaca.</p>
<h3>Ekspresi kondisional</h3>
<p><code>nilai_jika_benar if kondisi else nilai_jika_salah</code> menghasilkan nilai dalam satu baris: <code>status = "lulus" if nilai &gt;= 70 else "ulang"</code>. Cocok untuk pilihan sederhana; untuk logika panjang gunakan if biasa.</p>
<pre class="run"><code>print(2 + 3 * 4, (2 + 3) * 4)
print(-2 ** 2, (-2) ** 2)
print(10 - 4 - 3, 2 ** 3 ** 2)       # kiri ke kanan; pangkat kanan ke kiri
nilai = 75
print("lulus" if nilai >= 70 else "ulang")
total = 120000
ongkir = 0 if total >= 100000 else 15000
print(ongkir)</code></pre>`,
    ringkasan: ['Pangkat dikerjakan sebelum kali-bagi, lalu tambah-kurang, lalu perbandingan dan logika.', 'Gunakan kurung bila ragu agar jelas.', 'Ekspresi kondisional: a if kondisi else b.'],
    tugas: '<p>Gratis ongkir bila total belanja minimal 100000, selain itu 15000. Ganti <code>0</code> dengan ekspresi kondisional <code>0 if total &gt;= 100000 else 15000</code>.</p>',
    ...EDIT({ awal: `total = 85000
ongkir = 0               # tulis ekspresi kondisional di sini
bayar = total + ongkir
print("Ongkir:", ongkir, "| Bayar:", bayar)`, akhir: `total = 85000
ongkir = 0 if total >= 100000 else 15000
bayar = total + ongkir
print("Ongkir:", ongkir, "| Bayar:", bayar)`, cek: 'assert total == 85000, "jangan ubah total"\nassert ongkir == 15000 and bayar == 100000, "belanja 85000 belum gratis ongkir"' }),
  }),

  'k3-m3-b5': K({
    judul: 'Kuis Coding: Kategori Indeks Massa Tubuh',
    ringkas: 'Gabungkan operator aritmetika, perbandingan, dan logika untuk mengategorikan BMI.',
    tugas: '<p>Hitung BMI dari <code>berat_kg</code> dan <code>tinggi_cm</code>: <code>bmi = berat_kg / (tinggi_cm / 100) ** 2</code>. Simpan <code>bmi_bulat = round(bmi, 1)</code>. Tentukan <code>kategori</code> dari <code>bmi</code> (bukan yang dibulatkan) dengan ekspresi kondisional: <code>"kurus"</code> bila &lt; 18.5, <code>"normal"</code> bila &lt; 25, <code>"gemuk"</code> bila &lt; 30, selain itu <code>"obesitas"</code>.</p>',
    contoh: '<pre><code>berat_kg = 70, tinggi_cm = 175  # bmi_bulat 22.9, kategori "normal"\nberat_kg = 90, tinggi_cm = 170  # bmi_bulat 31.1, kategori "obesitas"</code></pre>',
    kriteria: ['Tinggi diubah dari cm ke meter sebelum dikuadratkan.', 'Batas kategori sesuai soal dan memakai bmi asli.', 'bmi_bulat dibulatkan 1 desimal.'],
    penjelasan: '<p>Tanda kurung memastikan tinggi dibagi 100 dulu, baru dikuadratkan, karena <code>**</code> lebih dulu dikerjakan daripada <code>/</code>. Ekspresi kondisional bisa dirangkai: <code>"kurus" if bmi &lt; 18.5 else "normal" if bmi &lt; 25 else ...</code>, diperiksa dari kiri ke kanan.</p>',
    ...EDIT({ awal: `berat_kg = 70
tinggi_cm = 175

bmi = 0              # rumus BMI
bmi_bulat = 0        # bmi dibulatkan 1 desimal
kategori = ""        # ekspresi kondisional berantai
print(bmi_bulat, kategori)`, akhir: `berat_kg = 70
tinggi_cm = 175

bmi = berat_kg / (tinggi_cm / 100) ** 2
bmi_bulat = round(bmi, 1)
kategori = "kurus" if bmi < 18.5 else "normal" if bmi < 25 else "gemuk" if bmi < 30 else "obesitas"
print(bmi_bulat, kategori)`, cek: `assert (berat_kg, tinggi_cm) == (70, 175), "jangan ubah berat dan tinggi"
assert bmi_bulat == 22.9, "bmi 70 kg dan 175 cm adalah 22.9; periksa tanda kurung"
assert kategori == "normal", "bmi 22.9 termasuk normal"` }),
  }),

  'k3-m3-b6': UJI('Ekspresi', [
    ['Hasil 18 <= 20 < 25 adalah...', ['True', 'False', 'Error', '20'], 0, 'Perbandingan berantai: 18 <= 20 dan 20 < 25 keduanya benar.'],
    ['Hasil True and not False or False adalah...', ['True', 'False', 'None', 'Error'], 0, 'not dulu (True), lalu and (True), lalu or (True).'],
    ['Manakah nilai falsy?', ['"0"', '[0]', '0', '" "'], 2, 'Angka 0 falsy; string "0" dan list berisi elemen bernilai truthy.'],
    ['Hasil "kopi" in "es kopi susu" adalah...', ['True', 'False', 'Error', '"kopi"'], 0, 'in pada string memeriksa substring.'],
    ['Cara yang tepat memeriksa variabel kosong bernilai None adalah...', ['x == "None"', 'x is None', 'x = None', 'not x == 0'], 1, 'Konvensi Python memakai is untuk None.'],
    ['Hasil -3 ** 2 adalah...', ['9', '-9', '6', '-6'], 1, 'Pangkat dikerjakan sebelum tanda negatif.'],
    ['Ekspresi kondisional yang benar adalah...', ['if x > 0: "positif" else "lain"', '"positif" if x > 0 else "lain"', 'x > 0 ? "positif" : "lain"', '"positif" when x > 0'], 1, 'Bentuknya: nilai_benar if kondisi else nilai_salah.'],
    ['nama = "" or "Tamu" menghasilkan nama bernilai...', ['""', '"Tamu"', 'True', 'None'], 1, 'or mengembalikan nilai truthy pertama.'],
  ]),
});
