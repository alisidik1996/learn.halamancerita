// Kelas 7 (Penerapan Data Science), Modul 0: Persiapan Belajar (7 artikel).
Object.assign(window.MATERI, {
  'k7-m0-b1': ART(
    'Kamu memahami isi dan tujuan kelas penerapan data science, lalu bisa menyusun jadwal belajarmu.',
    `<h3>Tentang kelas ini</h3>
<p>Kelas ini membawamu dari teori ke praktik. Kamu akan mengerjakan proyek dari ujung ke ujung: merumuskan masalah, menyiapkan data, membuat dashboard, mengelompokkan pelanggan, membangun skor kredit, mengolah data besar, lalu menjalankan hasilnya di lingkungan cloud. Dua proyek (submission) menjadi bahan portofoliomu.</p>
<p>Kelas ini mengandaikan kamu sudah nyaman dengan Python, pandas, statistik dasar, dan machine learning pemula. Bila belum, ulangi kelas sebelumnya lebih dulu.</p>
<p>Perkiraan total waktu belajar kelas ini sekitar 110 jam. Dengan jadwal tetap per pekan, kamu bisa memperkirakan kapan selesai.</p>
<pre class="run"><code>import math
print(math.ceil(110 / 10))</code></pre>`,
    ['Kelas ini berfokus pada proyek dari ujung ke ujung dan portofolio.', 'Prasyarat: Python, pandas, statistik dasar, dan dasar machine learning.', 'Jadwal tetap per pekan membuat target selesai lebih realistis.'],
    '<p>Tulis <code>rencana_belajar(total_jam, jam_per_minggu)</code> yang mengembalikan jumlah pekan (bulat ke atas) yang dibutuhkan.</p>',
    'import math\n\ndef rencana_belajar(total_jam, jam_per_minggu):\n    return 0\n\nprint(rencana_belajar(110, 10))\n',
    'import math\n\ndef rencana_belajar(total_jam, jam_per_minggu):\n    return math.ceil(total_jam / jam_per_minggu)\n\nprint(rencana_belajar(110, 10))\n',
    'assert rencana_belajar(110, 10) == 11\nassert rencana_belajar(110, 7) == 16\nassert rencana_belajar(5, 10) == 1'),

  'k7-m0-b2': ART(
    'Kamu bisa membedakan peran data analyst, data scientist, dan data engineer.',
    `<h3>Peran dalam tim data</h3>
<ul><li><b>Data Analyst</b>: menjawab pertanyaan bisnis lewat laporan, KPI, dan dashboard.</li>
<li><b>Data Scientist</b>: membangun model prediktif atau eksperimen statistik untuk memecahkan masalah.</li>
<li><b>Data Engineer</b>: membangun dan merawat pipeline serta infrastruktur agar data tersedia, bersih, dan tepat waktu.</li></ul>
<p>Pada praktiknya peran saling beririsan, terutama di perusahaan kecil. Memahami peran lain membuatmu lebih mudah berkolaborasi: data scientist yang paham kendala pipeline akan membuat model yang lebih mudah dipasang.</p>
<pre class="run"><code>tugas = "membuat dashboard penjualan"
print("dashboard" in tugas)</code></pre>`,
    ['Analyst menjawab pertanyaan bisnis, scientist membangun model, engineer membangun pipeline.', 'Peran saling beririsan, terutama pada tim kecil.', 'Memahami peran lain mempermudah kolaborasi.'],
    '<p>Tulis <code>peran_cocok(tugas)</code>: bila tugas mengandung kata "pipeline", "etl", atau "infrastruktur" kembalikan <code>"Data Engineer"</code>; bila mengandung "dashboard", "laporan", atau "kpi" kembalikan <code>"Data Analyst"</code>; bila mengandung "model", "prediksi", atau "machine learning" kembalikan <code>"Data Scientist"</code>; selain itu <code>"Tidak diketahui"</code>. Abaikan huruf besar-kecil.</p>',
    'def peran_cocok(tugas):\n    return ""\n\nprint(peran_cocok("membuat dashboard penjualan"))\n',
    'def peran_cocok(tugas):\n    t = tugas.lower()\n    aturan = [\n        ("Data Engineer", ["pipeline", "etl", "infrastruktur"]),\n        ("Data Analyst", ["dashboard", "laporan", "kpi"]),\n        ("Data Scientist", ["model", "prediksi", "machine learning"]),\n    ]\n    for peran, kata in aturan:\n        if any(k in t for k in kata):\n            return peran\n    return "Tidak diketahui"\n\nprint(peran_cocok("membuat dashboard penjualan"))\n',
    'assert peran_cocok("Membangun pipeline ETL harian") == "Data Engineer"\nassert peran_cocok("membuat dashboard penjualan") == "Data Analyst"\nassert peran_cocok("melatih model prediksi churn") == "Data Scientist"\nassert peran_cocok("menyusun jadwal rapat") == "Tidak diketahui"'),

  'k7-m0-b3': ART(
    'Kamu bisa menyiapkan lingkungan kerja yang rapi dengan virtual environment dan requirements.',
    `<h3>Lingkungan kerja yang bisa diulang</h3>
<p>Setiap proyek sebaiknya punya <b>virtual environment</b> sendiri agar versi paket tidak bentrok antar proyek. Perintah umumnya:</p>
<pre><code>python -m venv .venv
.venv\\Scripts\\activate        # Windows
source .venv/bin/activate      # macOS/Linux
pip install pandas==2.2.2 scikit-learn==1.5.0
pip freeze &gt; requirements.txt</code></pre>
<p>File <code>requirements.txt</code> mencatat paket dan versinya, sehingga orang lain (atau server) dapat membangun ulang lingkungan yang sama dengan <code>pip install -r requirements.txt</code>.</p>
<pre class="run"><code>baris = "pandas==2.2.2"
print(baris.split("=="))</code></pre>`,
    ['Virtual environment memisahkan paket tiap proyek.', 'requirements.txt mencatat versi paket agar lingkungan bisa dibangun ulang.', 'Pin versi (==) mencegah hasil berubah karena pembaruan paket.'],
    '<p>Tulis <code>parse_requirements(teks)</code> yang mengubah teks requirements menjadi dict <code>{paket: versi}</code>. Abaikan baris kosong dan komentar (diawali <code>#</code>). Baris tanpa <code>==</code> memiliki versi <code>None</code>.</p>',
    'def parse_requirements(teks):\n    return {}\n\nprint(parse_requirements("pandas==2.2.2\\nnumpy"))\n',
    'def parse_requirements(teks):\n    hasil = {}\n    for baris in teks.splitlines():\n        baris = baris.strip()\n        if not baris or baris.startswith("#"):\n            continue\n        if "==" in baris:\n            nama, versi = baris.split("==", 1)\n            hasil[nama.strip()] = versi.strip()\n        else:\n            hasil[baris] = None\n    return hasil\n\nprint(parse_requirements("pandas==2.2.2\\nnumpy"))\n',
    'teks = "# analisis\\npandas==2.2.2\\n\\nnumpy\\nscikit-learn==1.5.0\\n"\nassert parse_requirements(teks) == {"pandas": "2.2.2", "numpy": None, "scikit-learn": "1.5.0"}\nassert parse_requirements("") == {}'),

  'k7-m0-b4': ART(
    'Kamu bisa menyusun struktur folder proyek data science yang rapi dan memahami dasar Git.',
    `<h3>Struktur proyek</h3>
<p>Struktur yang konsisten membuat proyek mudah dipahami orang lain:</p>
<pre><code>proyek/
  README.md        # tujuan, cara menjalankan, hasil utama
  data/raw/        # data asli, jangan diubah
  data/processed/  # data hasil pembersihan
  notebooks/       # eksplorasi
  src/             # kode yang dipakai ulang
  tests/           # uji otomatis</code></pre>
<h3>Git dasar</h3>
<p>Git mencatat riwayat perubahan. Alur harian: <code>git add</code>, <code>git commit -m "pesan jelas"</code>, <code>git push</code>. Jangan commit data besar, kunci API, atau file <code>.env</code>; daftarkan di <code>.gitignore</code>.</p>
<pre class="run"><code>print(sorted(["src", "tests", "README.md"]))</code></pre>`,
    ['Struktur folder konsisten mempermudah kolaborasi.', 'Data mentah tidak diubah; hasil olahan disimpan terpisah.', 'Jangan commit rahasia atau data besar, gunakan .gitignore.'],
    '<p>Tulis <code>struktur_proyek(nama)</code> yang mengembalikan list terurut (<code>sorted</code>) berisi path berikut dengan awalan <code>nama + "/"</code>: <code>README.md</code>, <code>data/raw</code>, <code>data/processed</code>, <code>notebooks</code>, <code>src</code>, <code>tests</code>.</p>',
    'def struktur_proyek(nama):\n    return []\n\nprint(struktur_proyek("churn"))\n',
    'def struktur_proyek(nama):\n    isi = ["README.md", "data/raw", "data/processed", "notebooks", "src", "tests"]\n    return sorted(nama + "/" + p for p in isi)\n\nprint(struktur_proyek("churn"))\n',
    'h = struktur_proyek("churn")\nassert len(h) == 6 and h == sorted(h)\nassert "churn/data/raw" in h and "churn/README.md" in h\nassert all(p.startswith("churn/") for p in h)'),

  'k7-m0-b5': ART(
    'Kamu memahami struktur notebook Jupyter dan kapan memakai notebook atau skrip.',
    `<h3>Notebook dan skrip</h3>
<p>Notebook (<code>.ipynb</code>) cocok untuk eksplorasi dan penyajian karena kode, grafik, dan narasi berada bersama. Skrip atau modul (<code>.py</code>) cocok untuk kode produksi karena mudah diuji dan dijalankan terjadwal. Praktik yang baik: eksplorasi di notebook, lalu pindahkan fungsi yang stabil ke <code>src/</code>.</p>
<p>Secara teknis notebook adalah JSON dengan daftar <code>cells</code>, tiap sel punya <code>cell_type</code> (<code>code</code> atau <code>markdown</code>). Jalankan sel berurutan sebelum membagikan, dan bersihkan keluaran besar.</p>
<pre class="run"><code>nb = {"cells": [{"cell_type": "markdown"}, {"cell_type": "code"}]}
print([c["cell_type"] for c in nb["cells"]])</code></pre>`,
    ['Notebook untuk eksplorasi dan narasi, skrip untuk kode produksi.', 'Notebook adalah JSON berisi daftar sel code dan markdown.', 'Pindahkan fungsi stabil dari notebook ke modul agar bisa diuji.'],
    '<p>Tulis <code>hitung_sel(nb)</code> yang mengembalikan dict <code>{"code": jumlah, "markdown": jumlah}</code> dari notebook berbentuk dict.</p>',
    'def hitung_sel(nb):\n    return {}\n\nprint(hitung_sel({"cells": [{"cell_type": "code"}]}))\n',
    'def hitung_sel(nb):\n    hasil = {"code": 0, "markdown": 0}\n    for sel in nb["cells"]:\n        if sel["cell_type"] in hasil:\n            hasil[sel["cell_type"]] += 1\n    return hasil\n\nprint(hitung_sel({"cells": [{"cell_type": "code"}]}))\n',
    'nb = {"cells": [{"cell_type": "markdown"}, {"cell_type": "code"}, {"cell_type": "code"}]}\nassert hitung_sel(nb) == {"code": 2, "markdown": 1}\nassert hitung_sel({"cells": []}) == {"code": 0, "markdown": 0}'),

  'k7-m0-b6': ART(
    'Kamu memahami reproducibility dan bisa membuat proses acak yang hasilnya dapat diulang.',
    `<h3>Reproducibility</h3>
<p>Analisis yang tidak bisa diulang tidak bisa dipercaya. Sumber ketidakstabilan umum: proses acak tanpa seed, versi paket berbeda, data sumber yang berubah, dan sel notebook yang dijalankan tidak berurutan. Cara menjaganya: tetapkan seed (<code>random.seed</code>, <code>numpy.random.default_rng(seed)</code>, <code>random_state</code> di scikit-learn), catat versi paket, simpan salinan data, dan jalankan notebook dari atas ke bawah.</p>
<pre class="run"><code>import random
print(random.Random(1).randint(0, 100), random.Random(1).randint(0, 100))</code></pre>`,
    ['Tetapkan seed pada semua proses acak.', 'Catat versi paket dan simpan versi data yang dipakai.', 'Jalankan notebook dari atas ke bawah sebelum dibagikan.'],
    '<p>Tulis <code>acak_stabil(seed, n)</code> yang mengembalikan list berisi <code>n</code> bilangan bulat acak 0 sampai 100 dari <code>random.Random(seed)</code> (<code>randint(0, 100)</code>). Seed sama harus menghasilkan list sama.</p>',
    'import random\n\ndef acak_stabil(seed, n):\n    return []\n\nprint(acak_stabil(1, 5))\n',
    'import random\n\ndef acak_stabil(seed, n):\n    rng = random.Random(seed)\n    return [rng.randint(0, 100) for _ in range(n)]\n\nprint(acak_stabil(1, 5))\n',
    'a = acak_stabil(42, 10)\nassert len(a) == 10 and all(0 <= x <= 100 for x in a)\nassert a == acak_stabil(42, 10)\nassert a != acak_stabil(43, 10)'),

  'k7-m0-b7': ART(
    'Kamu tahu cara membangun portofolio dari proyek di kelas ini dan menilai kesiapannya.',
    `<h3>Portofolio yang meyakinkan</h3>
<p>Perekrut ingin melihat bahwa kamu bisa menyelesaikan masalah nyata. Portofolio yang baik berisi: masalah yang jelas, data dan sumbernya, proses yang bisa diulang, hasil yang dijelaskan dengan bahasa bisnis, dan batasan yang jujur. Tiap proyek di GitHub sebaiknya punya README dengan tujuan, cara menjalankan, dan temuan utama, lengkap dengan gambar.</p>
<p>Gunakan daftar periksa untuk menilai proyekmu sebelum dipublikasikan.</p>
<pre class="run"><code>cek = {"README": True, "Seed tetap": False}
print(sum(cek.values()), len(cek))</code></pre>`,
    ['Portofolio menampilkan masalah, proses, hasil, dan batasan.', 'README yang jelas adalah pintu masuk proyek di GitHub.', 'Daftar periksa membantu menilai kesiapan sebelum dipublikasikan.'],
    '<p>Tulis <code>skor_portofolio(cek)</code> yang menerima dict <code>{item: True/False}</code> dan mengembalikan persentase item yang terpenuhi sebagai bilangan bulat (dibulatkan dengan <code>round</code>). Dict kosong menghasilkan 0.</p>',
    'def skor_portofolio(cek):\n    return -1\n\nprint(skor_portofolio({"README": True, "Seed tetap": False}))\n',
    'def skor_portofolio(cek):\n    if not cek:\n        return 0\n    return round(100 * sum(1 for v in cek.values() if v) / len(cek))\n\nprint(skor_portofolio({"README": True, "Seed tetap": False}))\n',
    'assert skor_portofolio({"README": True, "Seed tetap": False}) == 50\nassert skor_portofolio({"a": True, "b": True, "c": False}) == 67\nassert skor_portofolio({}) == 0'),
});
