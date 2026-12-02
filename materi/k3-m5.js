// Kelas 3 Python, Modul 5: Control Flow.
// Urutan: if/elif/else -> for -> while -> break/continue & pola perulangan -> (py-3 lama) -> ujian.
Object.assign(window.MATERI, {
  'k3-m5-b1': A({
    judul: 'Percabangan: if, elif, dan else',
    tujuan: 'Kamu bisa membuat program yang memilih jalur berbeda berdasarkan kondisi, termasuk percabangan bertingkat.',
    isi: `<h3>Bentuk percabangan</h3>
<pre><code>if kondisi1:
    ...        # jalan bila kondisi1 benar
elif kondisi2:
    ...        # dicek hanya bila kondisi1 salah
else:
    ...        # bila semua kondisi salah</code></pre>
<p>Python memeriksa dari atas dan menjalankan <b>hanya satu</b> cabang pertama yang benar. Karena itu urutan kondisi penting: periksa batas dari yang paling ketat atau dari ujung ke ujung secara konsisten.</p>
<h3>Percabangan bersarang dan guard clause</h3>
<p>if di dalam if dipakai bila keputusan berlapis, tetapi terlalu dalam membuat sulit dibaca. Pola <b>guard clause</b> menangani kasus khusus lebih dulu lalu <code>return</code>.</p>
<pre class="run"><code>def nilai_huruf(skor):
    if not 0 <= skor <= 100:          # guard clause
        return "tidak valid"
    if skor >= 85:
        return "A"
    elif skor >= 70:
        return "B"
    elif skor >= 55:
        return "C"
    else:
        return "D"

for s in [92, 70, 60, 30, 120]:
    print(s, nilai_huruf(s))</code></pre>`,
    ringkasan: ['if, elif, else menjalankan satu cabang pertama yang kondisinya benar.', 'Urutan kondisi menentukan hasil.', 'Guard clause menangani kasus khusus lebih dulu agar kode tidak bersarang dalam.'],
    tugas: '<p>Tulis fungsi <code>tarif_parkir(jam)</code>: jam pertama 5000, setiap jam berikutnya 3000, maksimal 20000 per hari. Jam 0 atau negatif menghasilkan 0.</p>',
    starter: 'def tarif_parkir(jam):\n    return 5000\n\nprint(tarif_parkir(3))\n',
    solution: 'def tarif_parkir(jam):\n    if jam <= 0:\n        return 0\n    biaya = 5000 + (jam - 1) * 3000\n    if biaya > 20000:\n        return 20000\n    return biaya\n\nprint(tarif_parkir(3))\n',
    test: 'assert tarif_parkir(0) == 0 and tarif_parkir(1) == 5000 and tarif_parkir(3) == 11000\nassert tarif_parkir(10) == 20000',
  }),

  'k3-m5-b2': A({
    judul: 'Perulangan for dan range',
    tujuan: 'Kamu bisa mengulang perintah untuk setiap elemen data dan untuk deret angka dengan range.',
    isi: `<h3>for</h3>
<p><code>for x in wadah:</code> mengulang blok untuk setiap elemen list, string, tuple, set, atau dictionary. Pada dictionary, gunakan <code>.items()</code> untuk mendapat kunci dan nilai.</p>
<h3>range</h3>
<ul><li><code>range(5)</code>: 0, 1, 2, 3, 4</li><li><code>range(1, 6)</code>: 1 sampai 5</li><li><code>range(10, 0, -2)</code>: 10, 8, 6, 4, 2</li></ul>
<h3>Pola akumulasi</h3>
<p>Siapkan variabel penampung sebelum loop, perbarui di dalam loop: total, hitungan, list hasil, atau nilai terbesar sejauh ini.</p>
<pre class="run"><code>penjualan = {"Senin": 120, "Selasa": 95, "Rabu": 150}
total = 0
for hari, n in penjualan.items():
    total += n
    print(f"{hari:7} {n:4} kumulatif {total}")
genap = []
for i in range(1, 11):
    if i % 2 == 0:
        genap.append(i)
print(genap)
for huruf in "data":
    print(huruf.upper(), end=" ")</code></pre>`,
    ringkasan: ['for mengulang blok untuk setiap elemen wadah.', 'range(awal, akhir, langkah) membuat deret angka tanpa menyertakan akhir.', 'Pola akumulasi: siapkan penampung, perbarui di dalam loop.'],
    tugas: '<p>Tulis fungsi <code>kumulatif(data)</code> yang mengembalikan list jumlah kumulatif, misalnya <code>[120, 95, 150]</code> menjadi <code>[120, 215, 365]</code>.</p>',
    starter: 'def kumulatif(data):\n    return []\n\nprint(kumulatif([120, 95, 150]))\n',
    solution: 'def kumulatif(data):\n    hasil, total = [], 0\n    for x in data:\n        total += x\n        hasil.append(total)\n    return hasil\n\nprint(kumulatif([120, 95, 150]))\n',
    test: 'assert kumulatif([120, 95, 150]) == [120, 215, 365]\nassert kumulatif([]) == []\nassert kumulatif([1, -1, 2]) == [1, 0, 2]',
  }),

  'k3-m5-b3': A({
    judul: 'Perulangan while: Mengulang Selama Kondisi Benar',
    tujuan: 'Kamu bisa memakai while untuk perulangan yang jumlahnya belum diketahui dan menghindari loop tak berujung.',
    isi: `<h3>while</h3>
<pre><code>while kondisi:
    ...   # diulang selama kondisi benar</code></pre>
<p>Gunakan <code>while</code> bila jumlah ulangan belum diketahui di awal: menunggu masukan valid, mensimulasikan tabungan sampai mencapai target, atau memproses antrean sampai kosong. Pastikan ada sesuatu di dalam loop yang pada akhirnya membuat kondisi salah; bila tidak, loop berjalan selamanya.</p>
<h3>for atau while</h3>
<p>Bila mengolah setiap elemen data atau jumlah ulangan pasti, pakai <code>for</code>. Bila berhenti bergantung pada keadaan, pakai <code>while</code>.</p>
<pre class="run"><code>saldo, target, bulan = 1_000_000, 1_500_000, 0
while saldo < target:
    saldo *= 1.05            # bunga 5% per bulan (contoh)
    bulan += 1
print(bulan, "bulan, saldo", round(saldo))
antrean = ["Ani", "Budi", "Citra"]
while antrean:
    print("melayani", antrean.pop(0))</code></pre>`,
    ringkasan: ['while mengulang selama kondisi benar.', 'Pastikan ada langkah yang akhirnya membuat kondisi salah.', 'for untuk jumlah ulangan pasti, while untuk berhenti berdasarkan keadaan.'],
    tugas: '<p>Tulis fungsi <code>bulan_capai(awal, target, bunga)</code> yang mengembalikan jumlah bulan sampai saldo mencapai atau melewati target, dengan saldo dikali <code>(1 + bunga)</code> setiap bulan. Bila awal sudah mencapai target, kembalikan 0.</p>',
    starter: 'def bulan_capai(awal, target, bunga):\n    return 0\n\nprint(bulan_capai(1000000, 1500000, 0.05))\n',
    solution: 'def bulan_capai(awal, target, bunga):\n    bulan, saldo = 0, awal\n    while saldo < target:\n        saldo *= 1 + bunga\n        bulan += 1\n    return bulan\n\nprint(bulan_capai(1000000, 1500000, 0.05))\n',
    test: 'assert bulan_capai(1000000, 1500000, 0.05) == 9\nassert bulan_capai(100, 100, 0.1) == 0\nassert bulan_capai(100, 121, 0.1) == 2',
  }),

  'k3-m5-b4': A({
    judul: 'break, continue, dan Pola Perulangan Umum',
    tujuan: 'Kamu bisa mengendalikan loop dengan break dan continue serta menulis pola pencarian, penyaringan, dan loop bersarang.',
    isi: `<h3>break dan continue</h3>
<ul><li><code>break</code> menghentikan loop seketika.</li><li><code>continue</code> melompati sisa blok dan lanjut ke elemen berikutnya.</li>
<li><code>for ... else</code>: blok <code>else</code> dijalankan bila loop selesai <b>tanpa</b> break, berguna untuk "tidak ditemukan".</li></ul>
<h3>Pola umum</h3>
<table><thead><tr><th>Pola</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Pencarian</td><td>cari pesanan pertama di atas Rp100.000, lalu break</td></tr>
<tr><td>Penyaringan</td><td>lewati data kosong dengan continue</td></tr>
<tr><td>Maksimum manual</td><td>simpan nilai terbesar sejauh ini</td></tr>
<tr><td>Loop bersarang</td><td>setiap kombinasi baris dan kolom</td></tr></tbody></table>
<pre class="run"><code>data = [45000, None, 120000, 80000, None, 150000]
for i, x in enumerate(data):
    if x is None:
        continue
    if x > 100000:
        print("pertama di atas 100rb: indeks", i, x)
        break
else:
    print("tidak ada")
for baris in range(1, 4):
    print(" ".join(f"{baris * k:3}" for k in range(1, 4)))</code></pre>`,
    ringkasan: ['break menghentikan loop, continue melompat ke putaran berikutnya.', 'for ... else menjalankan else bila loop tidak di-break.', 'Pola umum: pencarian, penyaringan, maksimum, loop bersarang.'],
    tugas: '<p>Tulis fungsi <code>indeks_pertama_lebih(data, batas)</code> yang mengabaikan nilai <code>None</code> dan mengembalikan indeks elemen pertama yang lebih besar dari batas, atau <code>-1</code> bila tidak ada.</p>',
    starter: 'def indeks_pertama_lebih(data, batas):\n    return -1\n\nprint(indeks_pertama_lebih([45000, None, 120000], 100000))\n',
    solution: 'def indeks_pertama_lebih(data, batas):\n    for i, x in enumerate(data):\n        if x is None:\n            continue\n        if x > batas:\n            return i\n    return -1\n\nprint(indeks_pertama_lebih([45000, None, 120000], 100000))\n',
    test: 'assert indeks_pertama_lebih([45000, None, 120000], 100000) == 2\nassert indeks_pertama_lebih([None, 1], 5) == -1\nassert indeks_pertama_lebih([9, 10], 8) == 0',
  }),

  'k3-m5-b6': UJI('Control Flow', [
    ['Pada if-elif-else, berapa cabang yang dijalankan?', ['Semua yang benar', 'Hanya cabang pertama yang benar', 'Cabang terakhir', 'Tidak ada'], 1, 'Setelah satu cabang benar dijalankan, cabang lain dilewati.'],
    ['list(range(3, 0, -1)) menghasilkan...', ['[3, 2, 1]', '[3, 2, 1, 0]', '[0, 1, 2, 3]', '[]'], 0, 'Mulai 3, turun 1, berhenti sebelum 0.'],
    ['Perulangan yang cocok untuk "ulangi sampai saldo mencapai target" adalah...', ['for dengan range tetap', 'while', 'if', 'try'], 1, 'Jumlah ulangan tidak diketahui di awal.'],
    ['Perintah yang melompati sisa blok dan lanjut ke elemen berikutnya adalah...', ['break', 'continue', 'pass', 'return'], 1, 'continue melanjutkan ke putaran berikutnya.'],
    ['Blok else pada for dijalankan bila...', ['Loop di-break', 'Loop selesai tanpa break', 'Loop kosong saja', 'Selalu'], 1, 'else menandakan loop tidak dihentikan oleh break.'],
    ['Risiko terbesar memakai while adalah...', ['Lebih lambat', 'Loop tak berujung bila kondisi tidak pernah salah', 'Tidak bisa memakai if', 'Tidak bisa memakai list'], 1, 'Pastikan ada langkah yang akhirnya membuat kondisi salah.'],
    ['Untuk menjumlahkan semua elemen list dalam loop, variabel total sebaiknya dibuat...', ['Di dalam loop', 'Sebelum loop', 'Setelah loop', 'Tidak perlu'], 1, 'Penampung disiapkan sebelum loop agar tidak direset tiap putaran.'],
  ]),
});
