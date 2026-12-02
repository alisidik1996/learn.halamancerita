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
    tugas: '<p>Tulis fungsi <code>usia_produktif(umur)</code> yang mengembalikan <code>True</code> bila umur di antara 15 sampai 64 (inklusif), memakai perbandingan berantai.</p>',
    starter: 'def usia_produktif(umur):\n    return False\n\nprint(usia_produktif(30))\n',
    solution: 'def usia_produktif(umur):\n    return 15 <= umur <= 64\n\nprint(usia_produktif(30))\n',
    test: 'assert usia_produktif(30) and usia_produktif(15) and usia_produktif(64)\nassert not usia_produktif(14) and not usia_produktif(65)',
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
    tugas: '<p>Tulis fungsi <code>boleh_pinjam(umur, punya_ktp, ada_tunggakan)</code> yang mengembalikan <code>True</code> bila umur minimal 21, punya KTP, dan tidak ada tunggakan.</p>',
    starter: 'def boleh_pinjam(umur, punya_ktp, ada_tunggakan):\n    return True\n\nprint(boleh_pinjam(25, True, False))\n',
    solution: 'def boleh_pinjam(umur, punya_ktp, ada_tunggakan):\n    return umur >= 21 and punya_ktp and not ada_tunggakan\n\nprint(boleh_pinjam(25, True, False))\n',
    test: 'assert boleh_pinjam(25, True, False) is True\nassert not boleh_pinjam(20, True, False) and not boleh_pinjam(30, False, False) and not boleh_pinjam(30, True, True)',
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
    tugas: '<p>Tulis fungsi <code>ada_kata_terlarang(teks, terlarang)</code> yang mengembalikan <code>True</code> bila salah satu kata dalam list <code>terlarang</code> muncul sebagai kata utuh di teks (abaikan huruf besar-kecil).</p>',
    starter: 'def ada_kata_terlarang(teks, terlarang):\n    return False\n\nprint(ada_kata_terlarang("Tempatnya JELEK", ["jelek"]))\n',
    solution: 'def ada_kata_terlarang(teks, terlarang):\n    kata = set(teks.lower().split())\n    return any(t.lower() in kata for t in terlarang)\n\nprint(ada_kata_terlarang("Tempatnya JELEK", ["jelek"]))\n',
    test: 'assert ada_kata_terlarang("Tempatnya JELEK", ["jelek"]) is True\nassert ada_kata_terlarang("kopinya enak", ["jelek"]) is False\nassert ada_kata_terlarang("jelekan sedikit", ["jelek"]) is False',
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
    tugas: '<p>Tulis fungsi <code>ongkir(total)</code> yang mengembalikan 0 bila total minimal 100000, dan 15000 bila kurang, dalam satu baris ekspresi kondisional.</p>',
    starter: 'def ongkir(total):\n    return 15000\n\nprint(ongkir(120000))\n',
    solution: 'def ongkir(total):\n    return 0 if total >= 100000 else 15000\n\nprint(ongkir(120000))\n',
    test: 'assert ongkir(120000) == 0 and ongkir(100000) == 0 and ongkir(99999) == 15000',
  }),

  'k3-m3-b5': K({
    judul: 'Kuis Coding: Kategori Indeks Massa Tubuh',
    ringkas: 'Gabungkan operator aritmetika, perbandingan, dan logika untuk mengategorikan BMI.',
    tugas: '<p>Tulis fungsi <code>kategori_bmi(berat_kg, tinggi_cm)</code>. Hitung <code>bmi = berat / (tinggi_m ** 2)</code>. Kembalikan tuple <code>(bmi dibulatkan 1 desimal, kategori)</code> dengan kategori: <code>"kurus"</code> bila bmi &lt; 18.5, <code>"normal"</code> bila 18.5 sampai &lt; 25, <code>"gemuk"</code> bila 25 sampai &lt; 30, dan <code>"obesitas"</code> bila 30 ke atas. Gunakan nilai bmi sebelum dibulatkan untuk menentukan kategori.</p>',
    contoh: '<pre><code>kategori_bmi(70, 175)  # (22.9, "normal")\nkategori_bmi(90, 170)  # (31.1, "obesitas")</code></pre>',
    kriteria: ['Tinggi diubah dari cm ke meter.', 'Batas kategori sesuai soal (batas bawah inklusif).', 'Mengembalikan tuple (bmi_bulat, kategori).'],
    penjelasan: '<p>Hitung bmi, lalu periksa batas dari yang terkecil dengan perbandingan berantai atau if-elif. Kategori ditentukan dari bmi asli agar nilai seperti 24.96 tidak salah masuk "gemuk" akibat pembulatan.</p>',
    starter: 'def kategori_bmi(berat_kg, tinggi_cm):\n    return (0.0, "")\n\nprint(kategori_bmi(70, 175))\n',
    solution: 'def kategori_bmi(berat_kg, tinggi_cm):\n    bmi = berat_kg / (tinggi_cm / 100) ** 2\n    if bmi < 18.5:\n        kat = "kurus"\n    elif bmi < 25:\n        kat = "normal"\n    elif bmi < 30:\n        kat = "gemuk"\n    else:\n        kat = "obesitas"\n    return (round(bmi, 1), kat)\n\nprint(kategori_bmi(70, 175))\n',
    test: 'assert kategori_bmi(70, 175) == (22.9, "normal")\nassert kategori_bmi(90, 170) == (31.1, "obesitas")\nassert kategori_bmi(50, 175)[1] == "kurus"\nassert kategori_bmi(80, 175)[1] == "gemuk"',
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
