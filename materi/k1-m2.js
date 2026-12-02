// Kelas 1 Belajar Dasar Data Science, Modul 2: Fundamental Data Science.
// Urutan: definisi -> siklus hidup -> peran -> statistik deskriptif -> jenis analitik -> etika -> ujian.
Object.assign(window.MATERI, {
  'k1-m2-b1': A({
    judul: 'Apa Itu Data Science dan Bedanya dengan BI, Machine Learning, dan AI',
    tujuan: 'Kamu bisa mendefinisikan data science, menyebut tiga bidang keahlian pembentuknya, dan membedakannya dari bidang yang sering tertukar.',
    isi: `<h3>Definisi</h3>
<p><b>Data science</b> adalah bidang yang memakai metode ilmiah, statistik, dan pemrograman untuk mengambil wawasan dari data dan membantu pengambilan keputusan. Hasilnya bisa berupa laporan analisis, dashboard, model prediksi, atau sistem rekomendasi.</p>
<h3>Tiga keahlian yang beririsan</h3>
<ul><li><b>Matematika dan statistik</b>: memastikan kesimpulan sahih dan bukan kebetulan.</li>
<li><b>Pemrograman dan komputasi</b>: mengolah data dalam jumlah besar secara otomatis dan bisa diulang.</li>
<li><b>Pengetahuan domain</b>: memahami konteks bisnis sehingga pertanyaan dan tafsirannya tepat.</li></ul>
<h3>Bidang yang sering tertukar</h3>
<table><thead><tr><th>Bidang</th><th>Fokus</th><th>Contoh hasil</th></tr></thead><tbody>
<tr><td>Business Intelligence</td><td>Apa yang sudah terjadi</td><td>dashboard omzet bulanan</td></tr>
<tr><td>Statistik</td><td>Inferensi dan ketidakpastian dari sampel</td><td>uji apakah promo menaikkan penjualan</td></tr>
<tr><td>Machine Learning</td><td>Algoritma yang belajar pola dari data</td><td>model prediksi pelanggan berhenti</td></tr>
<tr><td>Artificial Intelligence</td><td>Sistem yang meniru kemampuan manusia</td><td>chatbot, pengenalan wajah</td></tr>
<tr><td><b>Data Science</b></td><td>Menggabungkan semuanya untuk menjawab pertanyaan bisnis</td><td>analisis churn sampai rekomendasi tindakan</td></tr></tbody></table>
<h3>Contoh penerapan di Indonesia</h3>
<ul><li>E-commerce: rekomendasi produk dan deteksi penipuan transaksi.</li>
<li>Transportasi daring: perkiraan waktu tiba dan penentuan tarif dinamis.</li>
<li>Perbankan: skor kredit untuk pinjaman.</li>
<li>Pemerintahan: pemetaan penerima bantuan sosial dari data BPS.</li></ul>
<pre class="run"><code>keahlian = {"statistik": 4, "pemrograman": 2, "domain": 3}   # skala 1-5
terlemah = min(keahlian, key=keahlian.get)
print("Fokus belajar berikutnya:", terlemah)</code></pre>`,
    ringkasan: ['Data science mengambil wawasan dari data dengan statistik, pemrograman, dan pengetahuan domain.', 'BI melihat masa lalu, ML adalah alat pembelajaran pola, AI adalah payung yang lebih luas.', 'Data science dipakai luas: e-commerce, transportasi, perbankan, dan pemerintahan.'],
    tugas: '<p>Tulis fungsi <code>bidang(contoh_hasil)</code> yang mengembalikan <code>"BI"</code> untuk <code>"dashboard"</code>, <code>"ML"</code> untuk <code>"model prediksi"</code>, <code>"Statistik"</code> untuk <code>"uji hipotesis"</code>, dan <code>"AI"</code> untuk <code>"chatbot"</code>. Selain itu <code>"Data Science"</code>.</p>',
    starter: 'def bidang(contoh_hasil):\n    return ""\n\nprint(bidang("dashboard"))\n',
    solution: 'def bidang(contoh_hasil):\n    peta = {"dashboard": "BI", "model prediksi": "ML", "uji hipotesis": "Statistik", "chatbot": "AI"}\n    return peta.get(contoh_hasil, "Data Science")\n\nprint(bidang("dashboard"))\n',
    test: 'assert bidang("dashboard") == "BI" and bidang("model prediksi") == "ML"\nassert bidang("uji hipotesis") == "Statistik" and bidang("chatbot") == "AI"\nassert bidang("analisis churn") == "Data Science"',
  }),

  'k1-m2-b2': A({
    judul: 'Siklus Hidup Proyek Data Science',
    tujuan: 'Kamu bisa menjelaskan tahapan siklus hidup proyek data science dan apa keluaran tiap tahapnya.',
    isi: `<h3>Enam tahap (berdasarkan CRISP-DM)</h3>
<table><thead><tr><th>Tahap</th><th>Pertanyaan kunci</th><th>Keluaran</th></tr></thead><tbody>
<tr><td>1. Pemahaman bisnis</td><td>Masalah apa yang ingin diselesaikan dan bagaimana mengukur sukses?</td><td>rumusan masalah, metrik sukses</td></tr>
<tr><td>2. Pemahaman data</td><td>Data apa yang ada, seberapa baik kualitasnya?</td><td>kamus data, laporan eksplorasi</td></tr>
<tr><td>3. Persiapan data</td><td>Bagaimana membersihkan dan membentuk data?</td><td>dataset bersih siap dianalisis</td></tr>
<tr><td>4. Pemodelan / analisis</td><td>Metode apa yang menjawab pertanyaan?</td><td>model atau hasil analisis</td></tr>
<tr><td>5. Evaluasi</td><td>Apakah hasilnya menjawab masalah bisnis?</td><td>metrik, keputusan lanjut atau ulang</td></tr>
<tr><td>6. Penerapan (deployment)</td><td>Bagaimana hasil dipakai sehari-hari?</td><td>dashboard, API, laporan rutin, pemantauan</td></tr></tbody></table>
<p>Siklusnya <b>iteratif</b>: temuan di tahap evaluasi sering membawa kembali ke pemahaman data atau bisnis. Dalam praktik, persiapan data biasanya menyita porsi waktu terbesar.</p>
<h3>Contoh: proyek prediksi stok toko kopi</h3>
<ul><li>Bisnis: kurangi stok kopi yang kedaluwarsa tanpa kehabisan stok.</li>
<li>Data: riwayat penjualan harian per cabang.</li>
<li>Persiapan: isi hari yang kosong, gabungkan data hari libur.</li>
<li>Pemodelan: perkirakan penjualan minggu depan.</li>
<li>Evaluasi: bandingkan perkiraan dengan penjualan nyata.</li>
<li>Penerapan: laporan otomatis setiap Senin untuk manajer cabang.</li></ul>
<pre class="run"><code>tahap = ["pemahaman bisnis", "pemahaman data", "persiapan data", "pemodelan", "evaluasi", "penerapan"]
for i, t in enumerate(tahap, 1):
    print(i, t)</code></pre>`,
    ringkasan: ['Siklus hidup: pemahaman bisnis, pemahaman data, persiapan, pemodelan, evaluasi, penerapan.', 'Tiap tahap punya keluaran yang jelas.', 'Prosesnya iteratif dan persiapan data biasanya paling lama.'],
    tugas: '<p>Tulis fungsi <code>tahap_untuk(kegiatan)</code> yang memetakan kegiatan ke tahapnya: <code>"menentukan metrik sukses"</code> ke <code>"pemahaman bisnis"</code>, <code>"membuat kamus data"</code> ke <code>"pemahaman data"</code>, <code>"menghapus duplikat"</code> ke <code>"persiapan data"</code>, <code>"melatih model"</code> ke <code>"pemodelan"</code>, <code>"menghitung akurasi"</code> ke <code>"evaluasi"</code>, <code>"membuat dashboard rutin"</code> ke <code>"penerapan"</code>. Lainnya <code>None</code>.</p>',
    starter: 'def tahap_untuk(kegiatan):\n    return None\n\nprint(tahap_untuk("melatih model"))\n',
    solution: 'def tahap_untuk(kegiatan):\n    peta = {\n        "menentukan metrik sukses": "pemahaman bisnis",\n        "membuat kamus data": "pemahaman data",\n        "menghapus duplikat": "persiapan data",\n        "melatih model": "pemodelan",\n        "menghitung akurasi": "evaluasi",\n        "membuat dashboard rutin": "penerapan",\n    }\n    return peta.get(kegiatan)\n\nprint(tahap_untuk("melatih model"))\n',
    test: 'assert tahap_untuk("melatih model") == "pemodelan"\nassert tahap_untuk("menghapus duplikat") == "persiapan data"\nassert tahap_untuk("membuat dashboard rutin") == "penerapan"\nassert tahap_untuk("makan siang") is None',
  }),

  'k1-m2-b3': A({
    judul: 'Peran dalam Tim Data: Analyst, Scientist, Engineer, dan ML Engineer',
    tujuan: 'Kamu bisa membedakan tanggung jawab, keterampilan, dan alat utama dari setiap peran di tim data.',
    isi: `<h3>Peran utama</h3>
<table><thead><tr><th>Peran</th><th>Tanggung jawab</th><th>Keterampilan dan alat</th></tr></thead><tbody>
<tr><td><b>Data Analyst</b></td><td>Menjawab pertanyaan bisnis, membuat laporan dan dashboard</td><td>SQL, spreadsheet, pandas, Tableau/Looker/Power BI, statistik deskriptif</td></tr>
<tr><td><b>Data Scientist</b></td><td>Membangun model prediksi, eksperimen, analisis lanjutan</td><td>Python, statistik, machine learning, komunikasi</td></tr>
<tr><td><b>Data Engineer</b></td><td>Membangun pipeline agar data tersedia, bersih, dan tepat waktu</td><td>SQL, Python, Airflow, Spark, gudang data</td></tr>
<tr><td><b>ML Engineer</b></td><td>Memasang dan merawat model di produksi</td><td>Python, Docker, API, cloud, MLOps</td></tr></tbody></table>
<p>Di perusahaan kecil, satu orang sering merangkap beberapa peran. Di perusahaan besar, peran lebih terpisah dan ada peran tambahan seperti analytics engineer dan data product manager.</p>
<h3>Satu proyek, banyak peran</h3>
<p>Pada proyek rekomendasi produk: data engineer menyiapkan tabel riwayat belanja, data scientist membangun dan menguji model, ML engineer memasang model ke aplikasi, dan data analyst memantau dampaknya pada penjualan.</p>
<pre class="run"><code>tim = {"Data Engineer": "pipeline", "Data Scientist": "model", "ML Engineer": "deployment", "Data Analyst": "dashboard"}
for peran, tugas in tim.items():
    print(f"{peran:15} -> {tugas}")</code></pre>`,
    ringkasan: ['Analyst menjawab pertanyaan bisnis, scientist membangun model, engineer membangun pipeline.', 'ML engineer memasang dan merawat model di produksi.', 'Di tim kecil satu orang merangkap beberapa peran.'],
    tugas: '<p>Tulis fungsi <code>peran(tugas)</code>: bila teks tugas mengandung <code>"pipeline"</code> kembalikan <code>"Data Engineer"</code>, <code>"dashboard"</code> atau <code>"laporan"</code> kembalikan <code>"Data Analyst"</code>, <code>"deploy"</code> kembalikan <code>"ML Engineer"</code>, <code>"model"</code> kembalikan <code>"Data Scientist"</code>. Periksa sesuai urutan itu dan abaikan huruf besar-kecil. Selain itu <code>"Tidak diketahui"</code>.</p>',
    starter: 'def peran(tugas):\n    return ""\n\nprint(peran("Membuat dashboard penjualan"))\n',
    solution: 'def peran(tugas):\n    t = tugas.lower()\n    if "pipeline" in t:\n        return "Data Engineer"\n    if "dashboard" in t or "laporan" in t:\n        return "Data Analyst"\n    if "deploy" in t:\n        return "ML Engineer"\n    if "model" in t:\n        return "Data Scientist"\n    return "Tidak diketahui"\n\nprint(peran("Membuat dashboard penjualan"))\n',
    test: 'assert peran("Membuat dashboard penjualan") == "Data Analyst"\nassert peran("Membangun pipeline harian") == "Data Engineer"\nassert peran("Deploy model ke server") == "ML Engineer"\nassert peran("Melatih model churn") == "Data Scientist"\nassert peran("Rapat") == "Tidak diketahui"',
  }),

  'k1-m2-b4': A({
    judul: 'Statistik Deskriptif: Pusat dan Sebaran Data',
    tujuan: 'Kamu bisa menghitung dan menafsirkan rata-rata, median, modus, rentang, dan simpangan baku.',
    isi: `<h3>Ukuran pemusatan</h3>
<ul><li><b>Rata-rata (mean)</b>: jumlah dibagi banyak data. Peka terhadap nilai ekstrem.</li>
<li><b>Median</b>: nilai tengah setelah diurutkan. Tahan terhadap nilai ekstrem.</li>
<li><b>Modus</b>: nilai yang paling sering muncul. Cocok untuk data kategori.</li></ul>
<h3>Ukuran sebaran</h3>
<ul><li><b>Rentang</b>: maksimum dikurangi minimum.</li>
<li><b>Simpangan baku</b>: rata-rata jarak data dari rata-ratanya. Makin besar, makin beragam datanya.</li></ul>
<h3>Mengapa median penting</h3>
<p>Gaji lima karyawan 5, 6, 6, 7, dan 50 juta. Rata-ratanya 14,8 juta, padahal empat dari lima orang bergaji di bawah 8 juta. Median 6 juta lebih mewakili. Karena itu statistik pendapatan sering dilaporkan dengan median.</p>
<pre class="run"><code>${DATA_PY.toko}
print("Rata-rata omzet:", toko["omzet"].mean())
print("Median omzet:", toko["omzet"].median())
print("Modus produk:", toko["produk"].mode()[0])
print("Rentang:", toko["omzet"].max() - toko["omzet"].min())
print("Simpangan baku:", round(toko["omzet"].std(), 1))
print(toko["omzet"].describe())</code></pre>`,
    ringkasan: ['Mean, median, dan modus mengukur pusat data.', 'Rentang dan simpangan baku mengukur sebaran.', 'Median lebih tahan terhadap nilai ekstrem daripada rata-rata.'],
    tugas: '<p>Tulis fungsi <code>ringkas(data)</code> yang menerima list angka dan mengembalikan dictionary <code>{"mean": ..., "median": ..., "rentang": ...}</code>. Mean dibulatkan 2 desimal.</p>',
    starter: 'import statistics\n\ndef ringkas(data):\n    return {"mean": 0, "median": 0, "rentang": 0}\n\nprint(ringkas([5, 6, 6, 7, 50]))\n',
    solution: 'import statistics\n\ndef ringkas(data):\n    return {\n        "mean": round(statistics.mean(data), 2),\n        "median": statistics.median(data),\n        "rentang": max(data) - min(data),\n    }\n\nprint(ringkas([5, 6, 6, 7, 50]))\n',
    test: 'assert ringkas([5, 6, 6, 7, 50]) == {"mean": 14.8, "median": 6, "rentang": 45}\nassert ringkas([1, 2, 3, 4]) == {"mean": 2.5, "median": 2.5, "rentang": 3}',
  }),

  'k1-m2-b5': A({
    judul: 'Empat Jenis Analitik: Deskriptif, Diagnostik, Prediktif, Preskriptif',
    tujuan: 'Kamu bisa menggolongkan pertanyaan bisnis ke jenis analitik yang tepat.',
    isi: `<h3>Empat jenis analitik</h3>
<table><thead><tr><th>Jenis</th><th>Pertanyaan</th><th>Contoh pada toko kopi</th><th>Teknik umum</th></tr></thead><tbody>
<tr><td><b>Deskriptif</b></td><td>Apa yang terjadi?</td><td>Berapa omzet Februari?</td><td>agregasi, dashboard</td></tr>
<tr><td><b>Diagnostik</b></td><td>Mengapa terjadi?</td><td>Mengapa omzet Jakarta turun?</td><td>perbandingan segmen, korelasi</td></tr>
<tr><td><b>Prediktif</b></td><td>Apa yang akan terjadi?</td><td>Berapa penjualan kopi minggu depan?</td><td>regresi, machine learning</td></tr>
<tr><td><b>Preskriptif</b></td><td>Apa yang sebaiknya dilakukan?</td><td>Berapa stok optimal tiap cabang?</td><td>optimasi, simulasi</td></tr></tbody></table>
<p>Makin ke bawah, nilainya makin tinggi tetapi butuh data dan metode yang lebih matang. Banyak organisasi masih kuat di analitik deskriptif; itu wajar dan tetap berharga.</p>
<h3>Contoh deskriptif dan diagnostik</h3>
<pre class="run"><code>${DATA_PY.toko}
toko["bulan"] = toko["tanggal"].str[:7]
print("Deskriptif: omzet per bulan")
print(toko.groupby("bulan")["omzet"].sum())
print("Diagnostik: omzet Jakarta per produk per bulan")
jkt = toko[toko["kota"] == "Jakarta"]
print(jkt.pivot_table(index="produk", columns="bulan", values="omzet", aggfunc="sum", fill_value=0))</code></pre>
<p>Diagnostik menunjukkan penurunan Jakarta terutama berasal dari kopi: Rp200.000 di Januari menjadi tidak ada transaksi kopi sama sekali di Februari.</p>`,
    ringkasan: ['Deskriptif: apa yang terjadi; diagnostik: mengapa.', 'Prediktif: apa yang akan terjadi; preskriptif: apa yang sebaiknya dilakukan.', 'Makin lanjut jenisnya, makin besar nilai dan kebutuhan datanya.'],
    tugas: '<p>Tulis fungsi <code>jenis_analitik(pertanyaan)</code>: bila diawali <code>"Berapa"</code> atau <code>"Apa yang terjadi"</code> kembalikan <code>"deskriptif"</code>; diawali <code>"Mengapa"</code> kembalikan <code>"diagnostik"</code>; mengandung <code>"akan"</code> kembalikan <code>"prediktif"</code>; mengandung <code>"sebaiknya"</code> kembalikan <code>"preskriptif"</code>. Periksa <code>"sebaiknya"</code> dan <code>"akan"</code> lebih dulu.</p>',
    starter: 'def jenis_analitik(pertanyaan):\n    return ""\n\nprint(jenis_analitik("Mengapa omzet turun?"))\n',
    solution: 'def jenis_analitik(pertanyaan):\n    if "sebaiknya" in pertanyaan:\n        return "preskriptif"\n    if "akan" in pertanyaan:\n        return "prediktif"\n    if pertanyaan.startswith("Mengapa"):\n        return "diagnostik"\n    if pertanyaan.startswith("Berapa") or pertanyaan.startswith("Apa yang terjadi"):\n        return "deskriptif"\n    return "tidak diketahui"\n\nprint(jenis_analitik("Mengapa omzet turun?"))\n',
    test: 'assert jenis_analitik("Mengapa omzet turun?") == "diagnostik"\nassert jenis_analitik("Berapa omzet Februari?") == "deskriptif"\nassert jenis_analitik("Berapa penjualan yang akan terjadi minggu depan?") == "prediktif"\nassert jenis_analitik("Berapa stok yang sebaiknya disiapkan?") == "preskriptif"',
  }),

  'k1-m2-b6': A({
    judul: 'Etika, Privasi, dan Bias dalam Data Science',
    tujuan: 'Kamu memahami prinsip etika data, kewajiban pelindungan data pribadi, dan bagaimana bias bisa masuk ke analisis atau model.',
    isi: `<h3>Prinsip etika data</h3>
<ul><li><b>Persetujuan dan tujuan</b>: data dipakai sesuai tujuan yang disetujui pemiliknya.</li>
<li><b>Minimalisasi</b>: kumpulkan hanya data yang benar-benar dibutuhkan.</li>
<li><b>Keamanan</b>: batasi akses, enkripsi, dan jangan menyebarkan data pribadi.</li>
<li><b>Transparansi</b>: jelaskan bagaimana keputusan berbasis data dibuat.</li>
<li><b>Keadilan</b>: hasil tidak boleh merugikan kelompok tertentu secara tidak adil.</li></ul>
<p>Di Indonesia, UU Pelindungan Data Pribadi (UU No. 27 Tahun 2022) mengatur hak pemilik data dan kewajiban pengendali data, termasuk sanksi atas kebocoran.</p>
<h3>Bias dalam data</h3>
<ul><li><b>Bias sampel</b>: survei hanya lewat aplikasi tidak mewakili orang yang tidak memakai ponsel pintar.</li>
<li><b>Bias historis</b>: model rekrutmen yang belajar dari data lama bisa meniru diskriminasi masa lalu.</li>
<li><b>Bias konfirmasi</b>: analis hanya mencari data yang mendukung dugaan awalnya.</li></ul>
<h3>Contoh: anonimisasi sederhana</h3>
<pre class="run"><code>import hashlib
import pandas as pd
df = pd.DataFrame({"nama": ["Ani", "Budi"], "telepon": ["0812111", "0813222"], "belanja": [75000, 50000]})
df["id_pelanggan"] = df["telepon"].apply(lambda t: hashlib.sha256(t.encode()).hexdigest()[:8])
aman = df.drop(columns=["nama", "telepon"])
print(aman)</code></pre>
<p>Kolom identitas diganti dengan kode, sehingga analisis tetap bisa membedakan pelanggan tanpa membuka identitas mereka.</p>`,
    ringkasan: ['Etika data: persetujuan, minimalisasi, keamanan, transparansi, keadilan.', 'UU PDP No. 27 Tahun 2022 melindungi data pribadi di Indonesia.', 'Bias sampel, historis, dan konfirmasi dapat merusak kesimpulan dan model.'],
    tugas: '<p>Tulis fungsi <code>buang_identitas(df, kolom_pribadi)</code> yang mengembalikan DataFrame baru tanpa kolom-kolom pada list <code>kolom_pribadi</code> yang memang ada di df (abaikan nama kolom yang tidak ada).</p>',
    starter: 'import pandas as pd\n\ndef buang_identitas(df, kolom_pribadi):\n    return df\n\ndf = pd.DataFrame({"nama": ["Ani"], "nik": ["327"], "belanja": [75000]})\nprint(buang_identitas(df, ["nama", "nik", "alamat"]))\n',
    solution: 'import pandas as pd\n\ndef buang_identitas(df, kolom_pribadi):\n    ada = [k for k in kolom_pribadi if k in df.columns]\n    return df.drop(columns=ada)\n\ndf = pd.DataFrame({"nama": ["Ani"], "nik": ["327"], "belanja": [75000]})\nprint(buang_identitas(df, ["nama", "nik", "alamat"]))\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"nama": ["Ani"], "nik": ["327"], "belanja": [75000]})\nh = buang_identitas(df, ["nama", "nik", "alamat"])\nassert list(h.columns) == ["belanja"]\nassert list(df.columns) == ["nama", "nik", "belanja"]',
  }),

  'k1-m2-b7': UJI('Fundamental Data Science', [
    ['Tiga keahlian yang beririsan dalam data science adalah...', ['Desain, akuntansi, hukum', 'Statistik, pemrograman, pengetahuan domain', 'Jaringan, hardware, keamanan', 'Pemasaran, penjualan, HR'], 1, 'Data science memadukan statistik, pemrograman, dan pemahaman konteks bisnis.'],
    ['Dashboard omzet bulanan paling dekat dengan bidang...', ['Business Intelligence', 'Reinforcement learning', 'Computer vision', 'Robotika'], 0, 'BI berfokus melaporkan apa yang sudah terjadi melalui laporan dan dashboard.'],
    ['Tahap siklus hidup yang biasanya paling memakan waktu adalah...', ['Penerapan', 'Persiapan data', 'Presentasi', 'Pemilihan warna grafik'], 1, 'Membersihkan dan membentuk data hampir selalu menyita porsi waktu terbesar.'],
    ['Peran yang membangun pipeline agar data tersedia tepat waktu adalah...', ['Data Analyst', 'Data Engineer', 'Product Designer', 'Data Scientist'], 1, 'Data engineer membangun dan merawat aliran data dari sumber ke gudang data.'],
    ['Gaji 5, 6, 6, 7, dan 50 juta. Ukuran pusat yang paling mewakili adalah...', ['Rata-rata', 'Median', 'Maksimum', 'Rentang'], 1, 'Median 6 juta tidak terpengaruh nilai ekstrem 50 juta.'],
    ['"Mengapa omzet Jakarta turun di Februari?" termasuk analitik...', ['Deskriptif', 'Diagnostik', 'Prediktif', 'Preskriptif'], 1, 'Pertanyaan "mengapa" mencari penyebab, itulah analitik diagnostik.'],
    ['"Berapa stok kopi yang sebaiknya disiapkan tiap cabang?" termasuk analitik...', ['Deskriptif', 'Diagnostik', 'Prediktif', 'Preskriptif'], 3, 'Analitik preskriptif merekomendasikan tindakan.'],
    ['Survei yang hanya disebar lewat aplikasi ponsel berisiko menimbulkan...', ['Bias sampel', 'Overfitting', 'Data terenkripsi', 'Big data'], 0, 'Orang yang tidak memakai aplikasi tidak terwakili sehingga sampel tidak mewakili populasi.'],
    ['Prinsip minimalisasi data berarti...', ['Menghapus semua data', 'Mengumpulkan hanya data yang dibutuhkan untuk tujuan tertentu', 'Memperkecil ukuran file', 'Memakai sampel kecil'], 1, 'Data yang tidak perlu tidak dikumpulkan sehingga risiko kebocoran berkurang.'],
    ['Siklus hidup data science disebut iteratif karena...', ['Selalu selesai sekali jalan', 'Temuan di satu tahap bisa membawa kembali ke tahap sebelumnya', 'Tidak punya urutan', 'Hanya terdiri dari satu tahap'], 1, 'Evaluasi sering mengungkap kebutuhan data atau rumusan masalah yang perlu diperbaiki.'],
  ]),
});
