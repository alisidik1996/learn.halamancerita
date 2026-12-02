// Kelas 4 (ML), Modul 1: Hi, Machine Learning! (11 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m1-b1': ART(
    'Kamu bisa menjelaskan apa itu machine learning dan bedanya dengan pemrograman biasa lewat contoh yang bisa dijalankan.',
    `<h3>Aturan ditulis manusia vs aturan dipelajari komputer</h3>
<p>Pada pemrograman biasa, kamu menulis <b>aturan</b>: "jika belanja di atas 500 ribu, beri diskon". Pada machine learning, kamu memberi <b>data beserta jawabannya</b>, dan komputer menemukan aturannya sendiri. Aturan hasil belajar itu disebut <b>model</b>.</p>
<p>Contoh paling sederhana: menebak lulus atau tidak dari jam belajar. Kita biarkan data menentukan batasnya.</p>
<pre class="run"><code>jam_lulus = [6, 7, 8, 9]
jam_gagal = [1, 2, 3, 4]
ambang = (sum(jam_lulus) / 4 + sum(jam_gagal) / 4) / 2     # titik tengah dua kelompok
print("ambang:", ambang)
print("5 jam ->", "lulus" if 5 &gt;= ambang else "gagal")</code></pre>
<p>Ambang 5.0 tidak kita tulis sendiri: ia dipelajari dari data. Algoritma sungguhan melakukan hal serupa dengan banyak fitur dan rumus lebih canggih.</p>`,
    ['Pemrograman biasa: manusia menulis aturan; ML: aturan dipelajari dari data dan jawaban.', 'Hasil belajar disebut model yang dipakai memprediksi data baru.', 'Contoh paling sederhana: ambang yang dipelajari dari dua kelompok data.'],
    '<p>Tulis <code>pelajari_ambang(positif, negatif)</code> yang mengembalikan titik tengah antara rata-rata <code>positif</code> dan rata-rata <code>negatif</code>.</p>',
    'def pelajari_ambang(positif, negatif):\n    return 0\n\nprint(pelajari_ambang([6, 8], [2, 4]))\n',
    'def pelajari_ambang(positif, negatif):\n    return (sum(positif) / len(positif) + sum(negatif) / len(negatif)) / 2\n\nprint(pelajari_ambang([6, 8], [2, 4]))\n',
    'assert pelajari_ambang([6, 8], [2, 4]) == 5.0\nassert pelajari_ambang([10], [0]) == 5.0\nassert pelajari_ambang([9, 11], [1, 3, 5]) == 6.5'),

  'k4-m1-b2': ART(
    'Kamu bisa membedakan AI, machine learning, deep learning, dan data science serta hubungannya.',
    `<h3>Lingkaran di dalam lingkaran</h3>
<ul>
<li><b>AI (kecerdasan buatan)</b>: payung terluas, yaitu membuat mesin berperilaku cerdas.</li>
<li><b>Machine learning</b>: bagian AI yang belajar pola dari data.</li>
<li><b>Deep learning</b>: bagian ML yang memakai jaringan saraf berlapis banyak. Unggul pada gambar, suara, dan teks.</li>
<li><b>Data science</b>: bidang yang memakai statistik, pemrograman, dan ML untuk menjawab pertanyaan dari data. Berpotongan dengan semuanya.</li>
</ul>
<pre class="run"><code>cakupan = {"AI": 4, "Machine learning": 3, "Deep learning": 2}
for nama, tingkat in sorted(cakupan.items(), key=lambda p: -p[1]):
    print("  " * (4 - tingkat) + nama)</code></pre>`,
    ['AI adalah payung terluas, ML bagiannya, dan deep learning bagian dari ML.', 'Deep learning memakai jaringan saraf berlapis dan unggul pada gambar, suara, dan teks.', 'Data science memakai ML sebagai salah satu alat untuk menjawab pertanyaan dari data.'],
    '<p>Tulis <code>lebih_luas(a, b)</code> yang mengembalikan bidang yang lebih luas dari dua nama (urutan luas: <code>"AI"</code> > <code>"ML"</code> > <code>"DL"</code>).</p>',
    'URUTAN = ["AI", "ML", "DL"]\n\ndef lebih_luas(a, b):\n    return None\n\nprint(lebih_luas("DL", "ML"))\n',
    'URUTAN = ["AI", "ML", "DL"]\n\ndef lebih_luas(a, b):\n    return a if URUTAN.index(a) < URUTAN.index(b) else b\n\nprint(lebih_luas("DL", "ML"))\n',
    'assert lebih_luas("DL", "ML") == "ML"\nassert lebih_luas("AI", "DL") == "AI"\nassert lebih_luas("ML", "AI") == "AI"'),

  'k4-m1-b3': ART(
    'Kamu bisa mengenali contoh penerapan ML di sekitarmu dan menentukan jenis tugas ML-nya.',
    `<h3>ML ada di mana-mana</h3>
<ul>
<li><b>E-commerce</b>: rekomendasi produk, prediksi pelanggan berhenti.</li>
<li><b>Perbankan</b>: deteksi penipuan, penilaian kredit.</li>
<li><b>Transportasi</b>: perkiraan waktu tiba dan harga.</li>
<li><b>Kesehatan</b>: membantu membaca citra medis.</li>
<li><b>Pertanian</b>: prediksi panen dan deteksi penyakit tanaman.</li>
</ul>
<p>Setiap masalah bisa dipetakan ke jenis tugas: memprediksi <b>kategori</b> (klasifikasi), <b>angka</b> (regresi), atau <b>mengelompokkan</b> tanpa label (clustering).</p>
<pre class="run"><code>kasus = {"email spam atau bukan": "klasifikasi", "harga rumah": "regresi", "segmen pelanggan": "clustering"}
for k, v in kasus.items():
    print(f"{k:25} -> {v}")</code></pre>`,
    ['ML dipakai di e-commerce, perbankan, transportasi, kesehatan, dan pertanian.', 'Tugas ML dipetakan menjadi klasifikasi (kategori), regresi (angka), atau clustering (kelompok).', 'Mengenali jenis tugas adalah langkah pertama memilih algoritma.'],
    '<p>Tulis <code>jenis_tugas(deskripsi)</code>: bila deskripsi mengandung kata <code>"harga"</code> atau <code>"jumlah"</code> kembalikan <code>"regresi"</code>; bila mengandung <code>"kelompok"</code> atau <code>"segmen"</code> kembalikan <code>"clustering"</code>; selain itu <code>"klasifikasi"</code>.</p>',
    'def jenis_tugas(deskripsi):\n    return None\n\nprint(jenis_tugas("prediksi harga mobil"))\n',
    'def jenis_tugas(deskripsi):\n    d = deskripsi.lower()\n    if "harga" in d or "jumlah" in d:\n        return "regresi"\n    if "kelompok" in d or "segmen" in d:\n        return "clustering"\n    return "klasifikasi"\n\nprint(jenis_tugas("prediksi harga mobil"))\n',
    'assert jenis_tugas("prediksi harga mobil") == "regresi"\nassert jenis_tugas("segmen pelanggan") == "clustering"\nassert jenis_tugas("apakah email spam") == "klasifikasi"\nassert jenis_tugas("Jumlah penjualan besok") == "regresi"'),

  'k4-m1-b4': ART(
    'Kamu bisa membedakan supervised, unsupervised, dan reinforcement learning dan memilih yang sesuai.',
    `<h3>Tiga cara belajar</h3>
<ul>
<li><b>Supervised</b>: data punya label. Model belajar memetakan fitur ke label. Cabangnya klasifikasi dan regresi.</li>
<li><b>Unsupervised</b>: tanpa label. Model mencari struktur, misalnya clustering dan reduksi dimensi.</li>
<li><b>Reinforcement</b>: agen belajar dari hadiah dan hukuman saat berinteraksi dengan lingkungan, misalnya game dan robot.</li>
</ul>
<p>Pertanyaan pembeda: <i>adakah kolom jawaban yang ingin diprediksi?</i> Bila ada, supervised.</p>
<pre class="run"><code>def jenis_belajar(punya_label, ada_hadiah=False):
    if ada_hadiah:
        return "reinforcement"
    return "supervised" if punya_label else "unsupervised"

print(jenis_belajar(True), jenis_belajar(False), jenis_belajar(False, True))</code></pre>`,
    ['Supervised memakai label, unsupervised mencari struktur tanpa label, reinforcement belajar dari hadiah.', 'Supervised punya dua cabang: klasifikasi dan regresi.', 'Pertanyaan pembeda: adakah kolom jawaban yang ingin diprediksi?'],
    '<p>Lengkapi <code>jenis_belajar(punya_label, ada_hadiah=False)</code> seperti contoh: hadiah menang atas label.</p>',
    'def jenis_belajar(punya_label, ada_hadiah=False):\n    return None\n\nprint(jenis_belajar(True))\n',
    'def jenis_belajar(punya_label, ada_hadiah=False):\n    if ada_hadiah:\n        return "reinforcement"\n    return "supervised" if punya_label else "unsupervised"\n\nprint(jenis_belajar(True))\n',
    'assert jenis_belajar(True) == "supervised"\nassert jenis_belajar(False) == "unsupervised"\nassert jenis_belajar(True, True) == "reinforcement"'),

  'k4-m1-b5': ART(
    'Kamu memahami istilah sampel, fitur, label, dan model, serta bisa memisahkan fitur dan label dari sebuah tabel.',
    `<h3>Kosakata dasar</h3>
<ul>
<li><b>Sampel (instance)</b>: satu baris data, misalnya satu rumah.</li>
<li><b>Fitur (feature)</b>: kolom masukan, misalnya luas dan jumlah kamar.</li>
<li><b>Label/target</b>: kolom jawaban yang diprediksi, misalnya harga.</li>
<li><b>Model</b>: aturan hasil belajar yang memetakan fitur ke label.</li>
</ul>
<p>Konvensinya: fitur disimpan di <code>X</code> (huruf besar, 2 dimensi) dan label di <code>y</code> (huruf kecil, 1 dimensi).</p>
<pre class="run"><code>data = [
    {"luas": 36, "kamar": 2, "harga": 340},
    {"luas": 45, "kamar": 3, "harga": 410},
]
X = [[d["luas"], d["kamar"]] for d in data]
y = [d["harga"] for d in data]
print(X, y)</code></pre>`,
    ['Sampel adalah satu baris, fitur adalah kolom masukan, label adalah kolom jawaban.', 'Model memetakan fitur ke label.', 'Konvensi: X untuk fitur (2 dimensi) dan y untuk label (1 dimensi).'],
    '<p>Tulis <code>pisah_xy(data, kolom_label)</code> yang mengembalikan <code>(X, y)</code>: <code>X</code> list berisi nilai semua kolom selain <code>kolom_label</code> (urutan kunci dictionary), <code>y</code> list nilai kolom label.</p>',
    'def pisah_xy(data, kolom_label):\n    return [], []\n\nprint(pisah_xy([{"a": 1, "b": 2, "y": 9}], "y"))\n',
    'def pisah_xy(data, kolom_label):\n    X = [[v for k, v in d.items() if k != kolom_label] for d in data]\n    y = [d[kolom_label] for d in data]\n    return X, y\n\nprint(pisah_xy([{"a": 1, "b": 2, "y": 9}], "y"))\n',
    'X, y = pisah_xy([{"a": 1, "b": 2, "y": 9}, {"a": 3, "b": 4, "y": 7}], "y")\nassert X == [[1, 2], [3, 4]] and y == [9, 7]\nassert pisah_xy([], "y") == ([], [])'),

  'k4-m1-b6': ART(
    'Kamu memahami alur sederhana ML (data, latih, prediksi, evaluasi) dan baseline sebagai pembanding.',
    `<h3>Alur dasar</h3>
<ol><li>Siapkan data (fitur dan label).</li><li>Bagi menjadi data latih dan data uji.</li><li>Latih model dengan data latih.</li><li>Prediksi data uji.</li><li>Bandingkan prediksi dengan label asli.</li></ol>
<h3>Selalu punya baseline</h3>
<p>Sebelum mencoba model rumit, buat tebakan paling sederhana, misalnya selalu menebak kelas terbanyak. Model yang tidak mengalahkan baseline tidak berguna.</p>
<pre class="run"><code>from collections import Counter

label = ["spam", "bukan", "bukan", "bukan", "spam", "bukan"]
terbanyak = Counter(label).most_common(1)[0][0]
akurasi = sum(1 for l in label if l == terbanyak) / len(label)
print(terbanyak, round(akurasi, 3))</code></pre>`,
    ['Alur dasar: data, bagi, latih, prediksi, evaluasi.', 'Baseline adalah tebakan sederhana, misalnya selalu kelas terbanyak.', 'Model harus mengalahkan baseline agar berguna.'],
    '<p>Tulis <code>baseline(label)</code> yang mengembalikan tuple <code>(kelas_terbanyak, akurasi)</code>, akurasi dibulatkan 3 desimal.</p>',
    'def baseline(label):\n    return None, 0.0\n\nprint(baseline(["a", "b", "a"]))\n',
    'from collections import Counter\n\ndef baseline(label):\n    kelas, jumlah = Counter(label).most_common(1)[0]\n    return kelas, round(jumlah / len(label), 3)\n\nprint(baseline(["a", "b", "a"]))\n',
    'assert baseline(["a", "b", "a"]) == ("a", 0.667)\nassert baseline(["x"] * 4) == ("x", 1.0)\nassert baseline(["spam", "bukan", "bukan", "bukan", "spam", "bukan"]) == ("bukan", 0.667)'),

  'k4-m1-b7': ART(
    'Kamu bisa membangun model k-nearest neighbors (k-NN) sederhana dari nol untuk memahami cara model "belajar".',
    `<h3>k-NN: tanya tetangga terdekat</h3>
<p>Ide k-NN: untuk memprediksi titik baru, cari titik data latih yang paling dekat, lalu ikuti label mereka. Dengan k = 1, ikuti label satu tetangga terdekat. Tidak ada rumus rumit, hanya jarak.</p>
<pre class="run"><code>import numpy as np

X = np.array([[1, 1], [2, 1], [8, 9], [9, 8]])
y = ["kecil", "kecil", "besar", "besar"]

def nn(titik):
    jarak = np.linalg.norm(X - np.array(titik), axis=1)
    return y[int(np.argmin(jarak))]

print(nn([2, 2]), nn([7, 8]))</code></pre>`,
    ['k-NN memprediksi dengan label tetangga terdekat dari data latih.', 'Inti algoritmanya hanya perhitungan jarak.', 'Model k-NN "belajar" dengan menyimpan data latih.'],
    '<p>Tulis <code>nn_prediksi(X, y, titik)</code> (k = 1) yang mengembalikan label titik latih terdekat (jarak Euclid) dari <code>titik</code>.</p>',
    'import numpy as np\n\ndef nn_prediksi(X, y, titik):\n    return None\n\nprint(nn_prediksi([[0, 0], [10, 10]], ["a", "b"], [9, 9]))\n',
    'import numpy as np\n\ndef nn_prediksi(X, y, titik):\n    jarak = np.linalg.norm(np.array(X) - np.array(titik), axis=1)\n    return y[int(np.argmin(jarak))]\n\nprint(nn_prediksi([[0, 0], [10, 10]], ["a", "b"], [9, 9]))\n',
    'assert nn_prediksi([[0, 0], [10, 10]], ["a", "b"], [9, 9]) == "b"\nassert nn_prediksi([[1, 1], [2, 1], [8, 9]], ["k", "k", "b"], [2, 2]) == "k"\nassert nn_prediksi([[5, 5]], ["x"], [100, 100]) == "x"'),

  'k4-m1-b8': ART(
    'Kamu memahami mengapa data dibagi menjadi data latih dan data uji dan bisa melakukannya dengan kode.',
    `<h3>Menguji pada data yang belum pernah dilihat</h3>
<p>Siswa yang diuji dengan soal latihan yang sama persis bisa saja hanya menghafal. Model juga. Maka sebagian data (misalnya 20 persen) disimpan sebagai <b>data uji</b> dan tidak dipakai saat melatih. Skor pada data uji mencerminkan kemampuan pada data baru.</p>
<pre class="run"><code>import numpy as np

n = 10
rng = np.random.default_rng(0)
indeks = rng.permutation(n)
batas = int(n * 0.8)
latih, uji = indeks[:batas], indeks[batas:]
print(sorted(latih.tolist()), sorted(uji.tolist()))</code></pre>
<p>Di scikit-learn: <code>train_test_split(X, y, test_size=0.2, random_state=0)</code>.</p>`,
    ['Data uji disimpan terpisah untuk mengukur kemampuan pada data baru.', 'Acak data sebelum dibagi dan kunci seed agar hasil bisa diulang.', 'scikit-learn menyediakan train_test_split.'],
    '<p>Tulis <code>bagi_indeks(n, rasio_uji, seed)</code> yang mengembalikan <code>(latih, uji)</code> berupa dua list indeks (terurut naik) setelah mengacak <code>range(n)</code> dengan <code>np.random.default_rng(seed).permutation</code>. Jumlah uji = <code>round(n * rasio_uji)</code>.</p>',
    'import numpy as np\n\ndef bagi_indeks(n, rasio_uji, seed):\n    return [], []\n\nprint(bagi_indeks(10, 0.2, 0))\n',
    'import numpy as np\n\ndef bagi_indeks(n, rasio_uji, seed):\n    idx = np.random.default_rng(seed).permutation(n)\n    n_uji = round(n * rasio_uji)\n    uji = sorted(int(i) for i in idx[:n_uji])\n    latih = sorted(int(i) for i in idx[n_uji:])\n    return latih, uji\n\nprint(bagi_indeks(10, 0.2, 0))\n',
    'latih, uji = bagi_indeks(10, 0.2, 0)\nassert len(uji) == 2 and len(latih) == 8\nassert sorted(latih + uji) == list(range(10)) and not set(latih) & set(uji)\nassert bagi_indeks(10, 0.2, 0) == (latih, uji)'),

  'k4-m1-b9': ART(
    'Kamu mengenal antarmuka seragam scikit-learn (fit, predict, score) dan bisa melatih model pertamamu.',
    `<h3>Tiga langkah yang sama untuk hampir semua model</h3>
<ol><li><code>model = AlgoritmaX(parameter)</code>: buat model.</li><li><code>model.fit(X_latih, y_latih)</code>: latih.</li><li><code>model.predict(X_uji)</code>: prediksi, dan <code>model.score(X_uji, y_uji)</code> untuk akurasi.</li></ol>
<p>Karena antarmukanya seragam, mengganti algoritma cukup mengganti baris pertama.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)
X_latih, X_uji, y_latih, y_uji = train_test_split(X, y, test_size=0.2, random_state=0)
model = KNeighborsClassifier(n_neighbors=3).fit(X_latih, y_latih)
print(round(model.score(X_uji, y_uji), 3))</code></pre>`,
    ['Antarmuka scikit-learn: buat model, fit, lalu predict atau score.', 'Mengganti algoritma cukup mengganti baris pembuatan model.', 'score pada data uji memberi akurasi untuk klasifikasi.'],
    '<p>Tulis <code>akurasi_knn(k)</code>: muat iris, bagi dengan <code>test_size=0.2, random_state=0</code>, latih <code>KNeighborsClassifier(n_neighbors=k)</code>, kembalikan akurasi uji (float).</p>',
    'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef akurasi_knn(k):\n    return 0.0\n\nprint(akurasi_knn(3))\n',
    'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\ndef akurasi_knn(k):\n    X, y = load_iris(return_X_y=True)\n    Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.2, random_state=0)\n    return float(KNeighborsClassifier(n_neighbors=k).fit(Xl, yl).score(Xu, yu))\n\nprint(akurasi_knn(3))\n',
    'a = akurasi_knn(3)\nassert 0.9 <= a <= 1.0 and isinstance(a, float)\nassert akurasi_knn(1) > 0.9'),

  'k4-m1-b10': ART(
    'Kamu memahami batasan ML: kualitas data, bias, dan data tidak seimbang, serta bisa memeriksa keseimbangan kelas.',
    `<h3>ML bukan sihir</h3>
<ul>
<li><b>Garbage in, garbage out</b>: data buruk menghasilkan model buruk.</li>
<li><b>Bias</b>: model meniru pola data lama, termasuk ketidakadilan di dalamnya.</li>
<li><b>Data tidak seimbang</b>: bila 95 persen data berkelas A, model yang selalu menebak A tampak akurat 95 persen padahal tak berguna.</li>
<li><b>Korelasi bukan sebab-akibat</b>.</li>
</ul>
<pre class="run"><code>from collections import Counter
label = ["normal"] * 95 + ["penipuan"] * 5
for k, n in Counter(label).items():
    print(k, n / len(label))</code></pre>`,
    ['Kualitas data menentukan kualitas model, dan bias pada data diwarisi model.', 'Data tidak seimbang membuat akurasi menyesatkan.', 'Periksa proporsi kelas sebelum melatih model.'],
    '<p>Tulis <code>proporsi_kelas(label)</code> yang mengembalikan dictionary kelas ke proporsi (dibulatkan 3 desimal), dan <code>tidak_seimbang(label, batas=0.2)</code> yang bernilai <code>True</code> bila proporsi kelas terkecil kurang dari <code>batas</code>.</p>',
    'def proporsi_kelas(label):\n    return {}\n\ndef tidak_seimbang(label, batas=0.2):\n    return False\n\nprint(proporsi_kelas(["a", "a", "b"]))\n',
    'from collections import Counter\n\ndef proporsi_kelas(label):\n    return {k: round(n / len(label), 3) for k, n in Counter(label).items()}\n\ndef tidak_seimbang(label, batas=0.2):\n    return min(proporsi_kelas(label).values()) < batas\n\nprint(proporsi_kelas(["a", "a", "b"]))\n',
    'assert proporsi_kelas(["a", "a", "b"]) == {"a": 0.667, "b": 0.333}\nassert tidak_seimbang(["n"] * 95 + ["p"] * 5) is True\nassert tidak_seimbang(["a", "b"] * 5) is False'),

  'k4-m1-b11': ART(
    'Kamu memahami tanggung jawab etika dalam ML: privasi, keadilan, dan transparansi.',
    `<h3>Model memengaruhi manusia</h3>
<ul>
<li><b>Privasi</b>: lindungi data pribadi; kumpulkan hanya yang perlu. Di Indonesia berlaku UU Pelindungan Data Pribadi.</li>
<li><b>Keadilan</b>: periksa apakah model berkinerja buruk pada kelompok tertentu.</li>
<li><b>Transparansi</b>: jelaskan batas kemampuan model dan jangan membesar-besarkan akurasi.</li>
<li><b>Akuntabilitas</b>: manusia tetap bertanggung jawab atas keputusan yang memakai model.</li>
</ul>
<pre class="run"><code>def samarkan_email(email):
    nama, domain = email.split("@")
    return nama[0] + "***@" + domain

print(samarkan_email("rina.wati@mail.com"))</code></pre>`,
    ['Lindungi privasi dan kumpulkan hanya data yang diperlukan.', 'Periksa keadilan model pada berbagai kelompok.', 'Bersikap transparan tentang batas kemampuan model.'],
    '<p>Tulis <code>samarkan_nomor(nomor)</code> yang mengganti semua digit kecuali 3 digit terakhir dengan <code>*</code>. Contoh: <code>"081234567890"</code> menjadi <code>"*********890"</code>.</p>',
    'def samarkan_nomor(nomor):\n    return nomor\n\nprint(samarkan_nomor("081234567890"))\n',
    'def samarkan_nomor(nomor):\n    return "*" * (len(nomor) - 3) + nomor[-3:]\n\nprint(samarkan_nomor("081234567890"))\n',
    'assert samarkan_nomor("081234567890") == "*********890"\nassert samarkan_nomor("12345") == "**345"'),

  'k4-m1-b12': UJI('Hi, Machine Learning!', [
    ['Perbedaan utama ML dengan pemrograman biasa adalah...', ['ML tidak memakai data', 'Pada ML aturan dipelajari dari data dan jawabannya', 'ML tidak butuh komputer', 'Pemrograman biasa memakai label'], 1, 'Pada pemrograman biasa manusia menulis aturan, sedangkan pada ML komputer menemukan aturan (model) dari data beserta jawabannya.'],
    ['Hubungan yang benar antara AI, ML, dan deep learning adalah...', ['DL mencakup AI', 'ML bagian dari AI dan DL bagian dari ML', 'AI bagian dari DL', 'Ketiganya terpisah'], 1, 'AI payung terluas, ML adalah cabangnya, dan deep learning cabang ML yang memakai jaringan saraf berlapis.'],
    ['Memprediksi harga rumah dari luas dan lokasi adalah tugas...', ['Klasifikasi', 'Regresi', 'Clustering', 'Reinforcement'], 1, 'Jawabannya berupa angka kontinu (harga), jadi regresi.'],
    ['Data pelanggan tanpa label ingin dikelompokkan menurut kemiripan. Ini...', ['Supervised', 'Unsupervised', 'Reinforcement', 'Regresi'], 1, 'Tanpa label dan mencari struktur adalah unsupervised learning (clustering).'],
    ['Dalam X dan y pada scikit-learn, X berisi...', ['Label', 'Fitur berbentuk array 2 dimensi', 'Hasil prediksi', 'Nama model'], 1, 'X menyimpan fitur (baris sampel, kolom fitur), sedangkan y menyimpan label.'],
    ['Mengapa data dibagi menjadi data latih dan uji?', ['Agar komputer lebih cepat', 'Untuk mengukur kemampuan model pada data yang belum pernah dilihat', 'Untuk mengurangi fitur', 'Agar data seimbang'], 1, 'Data uji tidak dipakai saat belajar sehingga skornya mencerminkan performa pada data baru.'],
    ['Urutan pemakaian scikit-learn yang benar adalah...', ['predict, fit, buat model', 'buat model, fit, predict', 'fit, buat model, predict', 'score, fit, buat model'], 1, 'Buat objek model, latih dengan fit, lalu prediksi dengan predict atau nilai dengan score.'],
    ['Pada data berisi 95 persen kelas A, model yang selalu menebak A memiliki akurasi sekitar...', ['5 persen', '50 persen', '95 persen', '0 persen'], 2, 'Akurasinya tinggi tetapi tidak berguna. Itu sebabnya data tidak seimbang membuat akurasi menyesatkan.'],
    ['Baseline berguna sebagai...', ['Model terbaik', 'Pembanding sederhana yang harus dikalahkan model', 'Pengganti data uji', 'Cara menghapus fitur'], 1, 'Model yang tidak lebih baik dari tebakan sederhana tidak memberi nilai tambah.'],
    ['Praktik etis dalam ML mencakup...', ['Mengumpulkan semua data pribadi sebanyak mungkin', 'Melindungi privasi dan memeriksa keadilan model', 'Menyembunyikan batas kemampuan model', 'Mengabaikan bias data'], 1, 'Etika ML meliputi privasi, keadilan, transparansi, dan akuntabilitas.'],
  ]),
});
