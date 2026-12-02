// Kelas 5 Analisis Data, Modul 3: Pertimbangan dalam Pengolahan Data.
// Urutan: kualitas data -> bias -> kredibilitas sumber -> privasi -> keamanan -> etika & integritas analisis -> ujian.
Object.assign(window.MATERI, {
  'k5-m3-b1': A({
    judul: 'Dimensi Kualitas Data',
    tujuan: 'Kamu bisa menilai kualitas data dengan enam dimensi dan membuat laporan kualitas otomatis.',
    isi: `<h3>Enam dimensi</h3>
<table><thead><tr><th>Dimensi</th><th>Pertanyaan</th><th>Contoh pemeriksaan</th></tr></thead><tbody>
<tr><td>Kelengkapan</td><td>Ada nilai yang hilang?</td><td><code>isna().mean()</code></td></tr>
<tr><td>Validitas</td><td>Sesuai aturan format dan rentang?</td><td>rating 1-5, email berisi @</td></tr>
<tr><td>Akurasi</td><td>Sesuai kenyataan?</td><td>cocokkan sampel dengan sumber asli</td></tr>
<tr><td>Konsistensi</td><td>Sama di semua tempat?</td><td>total = jumlah × harga</td></tr>
<tr><td>Keunikan</td><td>Ada duplikat?</td><td><code>duplicated().sum()</code></td></tr>
<tr><td>Ketepatan waktu</td><td>Cukup baru?</td><td>tanggal data terbaru</td></tr></tbody></table>
<pre class="run"><code>${DATA_PY.pesanan}
cek = {
    "kosong_%": round(100 * pesanan.isna().mean().max(), 1),
    "rating_tidak_valid": int((~pesanan["rating"].between(1, 5)).sum()),
    "total_tidak_konsisten": int((pesanan["total"] != pesanan["jumlah"] * pesanan["harga"]).sum()),
    "id_duplikat": int(pesanan["id_pesanan"].duplicated().sum()),
    "data_terbaru": str(pesanan["tanggal"].max().date()),
}
print(cek)</code></pre>`,
    ringkasan: ['Kualitas data dinilai dari kelengkapan, validitas, akurasi, konsistensi, keunikan, ketepatan waktu.', 'Setiap dimensi bisa diperiksa otomatis dengan pandas.', 'Laporan kualitas dibuat sebelum analisis.'],
    tugas: '<p>Tulis fungsi <code>laporan_kualitas(df)</code> untuk df berkolom <code>id</code>, <code>jumlah</code>, <code>harga</code>, <code>total</code>, <code>rating</code> yang mengembalikan dictionary <code>{"kosong": total sel kosong, "duplikat_id": jumlah id duplikat, "rating_invalid": rating di luar 1-5 (abaikan kosong), "total_salah": baris dengan total ≠ jumlah × harga}</code>.</p>',
    starter: 'def laporan_kualitas(df):\n    return {}\n',
    solution: 'def laporan_kualitas(df):\n    r = df["rating"].dropna()\n    return {\n        "kosong": int(df.isna().sum().sum()),\n        "duplikat_id": int(df["id"].duplicated().sum()),\n        "rating_invalid": int((~r.between(1, 5)).sum()),\n        "total_salah": int((df["total"] != df["jumlah"] * df["harga"]).sum()),\n    }\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"id": [1, 2, 2], "jumlah": [1, 2, 1], "harga": [10, 10, 10], "total": [10, 25, 10], "rating": [5, 7, None]})\nassert laporan_kualitas(df) == {"kosong": 1, "duplikat_id": 1, "rating_invalid": 1, "total_salah": 1}',
  }),

  'k5-m3-b2': A({
    judul: 'Bias dalam Data dan Analisis',
    tujuan: 'Kamu bisa mengenali bias sampel, survivorship, konfirmasi, dan historis serta dampaknya pada kesimpulan.',
    isi: `<h3>Jenis bias</h3>
<table><thead><tr><th>Bias</th><th>Contoh</th><th>Dampak</th></tr></thead><tbody>
<tr><td>Bias sampel</td><td>survei hanya lewat aplikasi</td><td>pengguna non-aplikasi tidak terwakili</td></tr>
<tr><td>Survivorship</td><td>menganalisis hanya pelanggan yang masih aktif</td><td>alasan pelanggan pergi tidak terlihat</td></tr>
<tr><td>Konfirmasi</td><td>hanya mencari data yang mendukung dugaan</td><td>kesimpulan dipaksakan</td></tr>
<tr><td>Historis</td><td>data lama mencerminkan diskriminasi</td><td>analisis atau model meneruskannya</td></tr>
<tr><td>Respons</td><td>yang mengisi ulasan cenderung sangat puas atau sangat kecewa</td><td>rating tidak mewakili mayoritas</td></tr></tbody></table>
<h3>Cara mengurangi</h3>
<ul><li>Bandingkan komposisi sampel dengan populasi.</li><li>Tanyakan "siapa yang tidak ada di data ini?"</li><li>Rumuskan hipotesis sebelum melihat data dan uji alternatifnya.</li></ul>
<pre class="run"><code>import pandas as pd
populasi = pd.Series({"18-24": 0.25, "25-34": 0.30, "35-44": 0.25, "45+": 0.20})
sampel = pd.Series({"18-24": 0.45, "25-34": 0.35, "35-44": 0.15, "45+": 0.05})
print((sampel - populasi).round(2))
print("bobot koreksi:", (populasi / sampel).round(2).to_dict())</code></pre>`,
    ringkasan: ['Bias sampel, survivorship, konfirmasi, historis, dan respons memengaruhi kesimpulan.', 'Bandingkan komposisi sampel dengan populasi.', 'Tanyakan siapa yang tidak ada di data.'],
    tugas: '<p>Tulis fungsi <code>bobot_koreksi(populasi, sampel)</code> yang menerima dua dictionary proporsi per kelompok dan mengembalikan dictionary bobot <code>populasi / sampel</code> dibulatkan 2 desimal.</p>',
    starter: 'def bobot_koreksi(populasi, sampel):\n    return {}\n',
    solution: 'def bobot_koreksi(populasi, sampel):\n    return {k: round(populasi[k] / sampel[k], 2) for k in populasi}\n',
    test: 'assert bobot_koreksi({"muda": 0.5, "tua": 0.5}, {"muda": 0.8, "tua": 0.2}) == {"muda": 0.62, "tua": 2.5}',
  }),

  'k5-m3-b3': A({
    judul: 'Kredibilitas Sumber Data: Kriteria ROCCC',
    tujuan: 'Kamu bisa menilai apakah sebuah sumber data layak dipakai dengan kriteria ROCCC.',
    isi: `<h3>ROCCC</h3>
<ul><li><b>Reliable</b>: akurat, lengkap, tidak bias.</li><li><b>Original</b>: dari sumber asli atau bisa ditelusuri ke sana.</li><li><b>Comprehensive</b>: memuat informasi yang dibutuhkan untuk menjawab pertanyaan.</li><li><b>Current</b>: cukup baru.</li><li><b>Cited</b>: ada sumber, metodologi, dan lisensi yang jelas.</li></ul>
<p>Data dari BPS, kementerian, atau sistem internal perusahaan umumnya kredibel. Data dari unggahan anonim tanpa metodologi perlu diperiksa ulang sebelum dipakai.</p>
<pre class="run"><code>sumber = {
    "BPS: Statistik Ekonomi 2024": {"reliable": 1, "original": 1, "comprehensive": 1, "current": 1, "cited": 1},
    "Unggahan forum anonim": {"reliable": 0, "original": 0, "comprehensive": 1, "current": 1, "cited": 0},
}
for nama, n in sumber.items():
    print(f"{nama:30} skor ROCCC {sum(n.values())}/5")</code></pre>`,
    ringkasan: ['ROCCC: reliable, original, comprehensive, current, cited.', 'Sumber resmi dan sistem internal umumnya kredibel.', 'Sumber tanpa metodologi perlu diverifikasi.'],
    tugas: '<p>Tulis fungsi <code>layak(nilai, minimal=4)</code> yang menerima dictionary skor ROCCC (0/1) dan mengembalikan <code>True</code> bila total minimal <code>minimal</code> dan kriteria <code>"cited"</code> bernilai 1.</p>',
    starter: 'def layak(nilai, minimal=4):\n    return True\n',
    solution: 'def layak(nilai, minimal=4):\n    return sum(nilai.values()) >= minimal and nilai.get("cited") == 1\n',
    test: 'assert layak({"reliable": 1, "original": 1, "comprehensive": 1, "current": 1, "cited": 1}) is True\nassert layak({"reliable": 1, "original": 1, "comprehensive": 1, "current": 1, "cited": 0}) is False',
  }),

  'k5-m3-b4': A({
    judul: 'Privasi Data: Data Pribadi, UU PDP, dan Anonimisasi',
    tujuan: 'Kamu memahami data pribadi menurut UU PDP dan bisa menerapkan pseudonimisasi serta minimisasi data.',
    isi: `<h3>Data pribadi</h3>
<p>UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi membedakan data pribadi <b>umum</b> (nama, jenis kelamin, kewarganegaraan) dan <b>spesifik</b> (kesehatan, biometrik, data anak, keuangan pribadi, catatan kejahatan). Pengolahan harus punya dasar hukum (misalnya persetujuan), tujuan jelas, dan dibatasi seperlunya.</p>
<h3>Teknik melindungi</h3>
<ul><li><b>Minimisasi</b>: ambil hanya kolom yang dibutuhkan analisis.</li>
<li><b>Pseudonimisasi</b>: ganti identitas dengan kode (hash dengan garam/salt rahasia).</li>
<li><b>Generalisasi</b>: umur jadi kelompok umur, alamat jadi kota.</li>
<li><b>Agregasi</b>: laporkan ringkasan, sembunyikan kelompok yang terlalu kecil.</li></ul>
<pre class="run"><code>import hashlib
import pandas as pd
GARAM = "rahasia-proyek"          # simpan di luar kode di sistem nyata
df = pd.DataFrame({"nama": ["Ani", "Budi"], "nik": ["3273011", "3171022"], "umur": [23, 41], "belanja": [150000, 90000]})
df["id"] = df["nik"].apply(lambda x: hashlib.sha256((GARAM + x).encode()).hexdigest()[:10])
df["kelompok_umur"] = pd.cut(df["umur"], [0, 24, 34, 44, 120], labels=["<25", "25-34", "35-44", "45+"])
print(df[["id", "kelompok_umur", "belanja"]])</code></pre>`,
    ringkasan: ['UU PDP mengatur data pribadi umum dan spesifik.', 'Minimisasi, pseudonimisasi, generalisasi, dan agregasi melindungi privasi.', 'Hash identitas dengan garam rahasia, bukan hash polos.'],
    tugas: '<p>Tulis fungsi <code>pseudonim(nilai, garam)</code> yang mengembalikan 10 karakter pertama hash SHA-256 dari <code>garam + nilai</code>.</p>',
    starter: 'import hashlib\n\ndef pseudonim(nilai, garam):\n    return nilai\n',
    solution: 'import hashlib\n\ndef pseudonim(nilai, garam):\n    return hashlib.sha256((garam + nilai).encode()).hexdigest()[:10]\n',
    test: 'import hashlib\nassert pseudonim("3273011", "x") == hashlib.sha256(b"x3273011").hexdigest()[:10]\nassert pseudonim("a", "g1") != pseudonim("a", "g2") and len(pseudonim("a", "g")) == 10',
  }),

  'k5-m3-b5': A({
    judul: 'Keamanan Data: Akses, Enkripsi, dan Penanganan Berkas',
    tujuan: 'Kamu memahami praktik keamanan dasar saat mengolah data: hak akses minimum, enkripsi, dan penyimpanan rahasia.',
    isi: `<h3>Praktik dasar</h3>
<ul><li><b>Hak akses minimum</b>: analyst hanya diberi akses baca pada tabel yang dibutuhkan.</li>
<li><b>Jangan menyimpan rahasia di kode</b>: kata sandi basis data dan kunci API disimpan di environment variable atau pengelola rahasia, dan berkas <code>.env</code> masuk <code>.gitignore</code>.</li>
<li><b>Enkripsi</b>: saat transit (HTTPS, koneksi basis data terenkripsi) dan saat disimpan (disk terenkripsi).</li>
<li><b>Jangan membagikan data mentah lewat chat atau email pribadi</b>; gunakan folder bersama berizin.</li>
<li><b>Integritas berkas</b>: hash (checksum) memastikan berkas tidak berubah saat dikirim.</li></ul>
<pre class="run"><code>import hashlib, os
os.environ.setdefault("DB_PASSWORD", "contoh-saja")
sandi = os.environ.get("DB_PASSWORD")
print("sandi dibaca dari environment:", "*" * len(sandi))
isi = b"id,total\\n1,150000\\n"
print("checksum:", hashlib.sha256(isi).hexdigest()[:16])
print("berubah?", hashlib.sha256(isi + b" ").hexdigest()[:16] != hashlib.sha256(isi).hexdigest()[:16])</code></pre>`,
    ringkasan: ['Berikan hak akses minimum.', 'Simpan rahasia di environment variable, bukan di kode.', 'Enkripsi data dan periksa integritas berkas dengan checksum.'],
    tugas: '<p>Tulis fungsi <code>ada_rahasia(kode)</code> yang mengembalikan <code>True</code> bila teks kode mengandung pola rahasia seperti <code>password =</code>, <code>api_key =</code>, atau <code>secret =</code> diikuti string literal (abaikan huruf besar-kecil dan spasi di sekitar =).</p>',
    starter: 'def ada_rahasia(kode):\n    return False\n',
    solution: 'import re\n\ndef ada_rahasia(kode):\n    return bool(re.search(r"(password|api_key|secret)\\s*=\\s*[\\"\']", kode, re.IGNORECASE))\n',
    test: 'assert ada_rahasia(\'API_KEY = "abc123"\') is True and ada_rahasia("password=\'x\'") is True\nassert ada_rahasia(\'api_key = os.environ["API_KEY"]\') is False',
  }),

  'k5-m3-b6': A({
    judul: 'Etika dan Integritas Analisis: Simpson\'s Paradox dan Cherry-Picking',
    tujuan: 'Kamu bisa mengenali kesalahan analisis yang menyesatkan dan menyajikan hasil secara jujur.',
    isi: `<h3>Kesalahan yang sering terjadi</h3>
<ul><li><b>Cherry-picking</b>: memilih periode atau segmen yang mendukung cerita.</li>
<li><b>Simpson's paradox</b>: tren pada setiap kelompok berbalik saat data digabung karena komposisi kelompok berbeda.</li>
<li><b>Grafik menyesatkan</b>: sumbu y terpotong, skala tidak konsisten.</li>
<li><b>Mengabaikan ukuran sampel</b>: rating 5.0 dari 2 ulasan dibandingkan 4.6 dari 2.000 ulasan.</li></ul>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({
    "cabang": ["A", "A", "B", "B"], "promo": ["ya", "tidak", "ya", "tidak"],
    "pengunjung": [100, 900, 900, 100], "beli": [30, 225, 90, 5],
})
df["konversi"] = (df["beli"] / df["pengunjung"]).round(3)
print(df)
total = df.groupby("promo")[["beli", "pengunjung"]].sum()
print((total["beli"] / total["pengunjung"]).round(3))</code></pre>
<p>Di setiap cabang, promo menaikkan konversi (A: 0.30 vs 0.25; B: 0.10 vs 0.05). Tetapi setelah digabung, promo tampak lebih buruk (0.12 vs 0.23) karena promo banyak dijalankan di cabang B yang konversinya rendah. Analisis per segmen menyelamatkan kesimpulan.</p>`,
    ringkasan: ['Hindari cherry-picking, grafik menyesatkan, dan mengabaikan ukuran sampel.', 'Simpson\'s paradox: tren per kelompok bisa berbalik saat digabung.', 'Periksa per segmen dan laporkan batasan.'],
    tugas: '<p>Tulis fungsi <code>rating_terpercaya(rata, n, min_ulasan)</code> yang menerima dua list sejajar (rating rata-rata dan jumlah ulasan) dan mengembalikan indeks produk dengan rating tertinggi di antara produk yang ulasannya minimal <code>min_ulasan</code>, atau -1 bila tidak ada.</p>',
    starter: 'def rating_terpercaya(rata, n, min_ulasan):\n    return rata.index(max(rata))\n',
    solution: 'def rating_terpercaya(rata, n, min_ulasan):\n    kandidat = [i for i in range(len(rata)) if n[i] >= min_ulasan]\n    return max(kandidat, key=lambda i: rata[i]) if kandidat else -1\n',
    test: 'assert rating_terpercaya([5.0, 4.6, 4.8], [2, 2000, 300], 30) == 2\nassert rating_terpercaya([5.0], [2], 30) == -1',
  }),

  'k5-m3-b7': UJI('Pertimbangan dalam Pengolahan Data', [
    ['Kolom rating berisi nilai 7 padahal skala 1-5 adalah masalah...', ['Kelengkapan', 'Validitas', 'Keunikan', 'Ketepatan waktu'], 1, 'Nilai tidak sesuai aturan rentang.'],
    ['Menganalisis alasan sukses hanya dari usaha yang masih bertahan adalah contoh bias...', ['Respons', 'Survivorship', 'Historis', 'Konfirmasi'], 1, 'Usaha yang gagal tidak ada di data.'],
    ['Huruf C terakhir pada ROCCC berarti...', ['Clean', 'Cited', 'Cheap', 'Complex'], 1, 'Sumber dan metodologi harus jelas.'],
    ['Data kesehatan dan biometrik menurut UU PDP termasuk...', ['Data umum', 'Data pribadi spesifik', 'Data publik', 'Bukan data pribadi'], 1, 'Data spesifik butuh perlindungan lebih ketat.'],
    ['Teknik mengganti NIK dengan kode hash bergaram disebut...', ['Agregasi', 'Pseudonimisasi', 'Normalisasi', 'Scaling'], 1, 'Identitas diganti kode yang tidak langsung mengungkap orangnya.'],
    ['Kunci API sebaiknya disimpan di...', ['Kode Python', 'Notebook yang dibagikan', 'Environment variable atau pengelola rahasia', 'Nama berkas'], 2, 'Kode dan notebook mudah tersebar.'],
    ['Simpson\'s paradox terjadi ketika...', ['Data terlalu besar', 'Tren per kelompok berbalik saat data digabung', 'Rata-rata sama dengan median', 'Tidak ada data kosong'], 1, 'Perbedaan komposisi kelompok membalik kesimpulan gabungan.'],
    ['Membandingkan rating 5.0 dari 2 ulasan dengan 4.6 dari 2.000 ulasan secara langsung mengabaikan...', ['Ukuran sampel', 'Warna grafik', 'Tipe data', 'Format tanggal'], 0, 'Sedikit ulasan membuat rata-rata tidak stabil.'],
  ]),
});
