// Kelas 1, Modul 5: Machine Learning untuk Data Science (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k1-m5-b1': MATERI_ART({
    tujuan: 'Kamu bisa menjelaskan apa itu machine learning, bedanya dengan pemrograman biasa, dan melihat contoh paling sederhana dari "belajar dari data".',
    isi: `
<h3>Pemrograman biasa vs machine learning</h3>
<p>Pada pemrograman biasa, manusia menulis <b>aturan</b>. Program menerima data dan aturan, lalu menghasilkan jawaban. Misalnya: "jika total belanja lebih dari 500 ribu, beri diskon."</p>
<p>Pada <b>machine learning</b> (ML) arahnya dibalik. Kita memberikan <b>data beserta jawabannya</b>, lalu komputer mencari sendiri aturannya. Aturan hasil belajar itu disebut <b>model</b>. Setelah itu model dipakai untuk memprediksi data baru.</p>
<ul>
<li>Pemrograman biasa: data + aturan, hasilnya jawaban.</li>
<li>Machine learning: data + jawaban, hasilnya aturan (model).</li>
</ul>
<p>ML berguna ketika aturannya terlalu rumit atau terlalu banyak untuk ditulis tangan, misalnya mengenali spam, memprediksi pelanggan yang akan berhenti, atau menandai transaksi mencurigakan.</p>
<h3>Contoh: komputer "belajar" sebuah ambang</h3>
<p>Misalkan kita punya data jam belajar siswa dan hasil ujiannya. Daripada menebak batas jam belajar agar lulus, kita biarkan data yang menentukan.</p>
<pre class="run"><code>jam_lulus = [6, 7, 8, 7, 9]      # jam belajar siswa yang lulus
jam_gagal = [1, 2, 3, 2, 4]      # jam belajar siswa yang gagal

rata_lulus = sum(jam_lulus) / len(jam_lulus)
rata_gagal = sum(jam_gagal) / len(jam_gagal)
ambang = (rata_lulus + rata_gagal) / 2       # titik tengah kedua kelompok

print("Ambang yang dipelajari:", ambang)

def prediksi(jam):
    return "lulus" if jam &gt;= ambang else "gagal"

print(prediksi(5), prediksi(2))</code></pre>
<p>Itulah model ML paling sederhana yang mungkin. Kita tidak menulis angka 4,7 sendiri, angka itu dipelajari dari data. Jika datanya berubah, ambangnya ikut berubah.</p>
<h3>Cakupan ML di dunia nyata</h3>
<p>Rekomendasi film, filter spam, penerjemah, deteksi penipuan kartu kredit, perkiraan waktu tiba ojek online: semuanya memakai ML. Pada dasarnya semuanya mengikuti pola sederhana yang sama seperti contoh di atas, hanya dengan data lebih banyak dan rumus lebih canggih.</p>`,
    ringkasan: [
      'Pemrograman biasa memakai aturan buatan manusia, ML mempelajari aturan dari data dan jawaban.',
      'Hasil belajar disebut model, yang kemudian dipakai memprediksi data baru.',
      'ML berguna saat aturan terlalu rumit untuk ditulis manual.',
    ],
    tugas: `<p>Hitung ambang yang "dipelajari" dari data: di <code>ambang</code> simpan titik tengah antara rata-rata <code>sering</code> (pelanggan yang kembali) dan rata-rata <code>jarang</code> (pelanggan yang tidak kembali). Jumlah kunjungan per bulan sudah disediakan.</p>`,
    starter: `sering = [8, 10, 9, 12]     # kunjungan per bulan: pelanggan yang kembali
jarang = [1, 2, 3, 2]      # kunjungan per bulan: pelanggan yang tidak kembali
ambang = None
print(ambang)
`,
    solution: `sering = [8, 10, 9, 12]
jarang = [1, 2, 3, 2]
rata_sering = sum(sering) / len(sering)
rata_jarang = sum(jarang) / len(jarang)
ambang = (rata_sering + rata_jarang) / 2
print(ambang)
`,
    test: `assert abs(ambang - 5.875) < 0.001, "(9.75 + 2) / 2 = 5.875"`,
  }),

  'k1-m5-b2': MATERI_ART({
    tujuan: 'Kamu bisa membedakan supervised learning, unsupervised learning, dan reinforcement learning, serta memilih jenis yang cocok untuk suatu masalah.',
    isi: `
<h3>Tiga cara komputer belajar</h3>
<p><b>Supervised learning (belajar dengan pengawasan)</b>: data latih sudah disertai jawaban (label). Model belajar memetakan masukan ke jawaban. Contoh: foto kucing yang sudah diberi label "kucing" atau "bukan kucing"; riwayat pelanggan beserta catatan apakah mereka berhenti berlangganan.</p>
<p><b>Unsupervised learning (belajar tanpa pengawasan)</b>: data tidak punya label. Model mencari struktur tersembunyi, misalnya mengelompokkan pelanggan yang mirip (clustering). Tidak ada jawaban benar yang diberikan di awal.</p>
<p><b>Reinforcement learning (belajar dari hadiah)</b>: agen mencoba tindakan di sebuah lingkungan dan menerima hadiah atau hukuman. Dipakai pada permainan, robot, dan sistem kendali.</p>
<p>Pertanyaan pembeda paling mudah: <i>apakah datamu punya kolom jawaban yang ingin diprediksi?</i> Jika ya, supervised. Jika tidak dan kamu hanya ingin menemukan pola, unsupervised.</p>
<h3>Contoh: pengelompokan sederhana tanpa label</h3>
<p>Berikut total belanja enam pelanggan (ribu rupiah). Kita tidak punya label, tetapi bisa memisahkannya menjadi dua kelompok berdasarkan rata-rata.</p>
<pre class="run"><code>belanja = [10, 12, 11, 90, 95, 100]
rata = sum(belanja) / len(belanja)

kelompok = {"rendah": [], "tinggi": []}
for b in belanja:
    if b &lt; rata:
        kelompok["rendah"].append(b)
    else:
        kelompok["tinggi"].append(b)

print("Rata-rata:", rata)
print(kelompok)</code></pre>
<p>Kita tidak mengatakan siapa "pelanggan hemat" dan siapa "pelanggan boros". Pembagian itu muncul dari data. Algoritma sungguhan seperti k-means melakukan hal serupa dengan lebih cermat dan untuk banyak kolom sekaligus.</p>
<h3>Contoh: memilih jenis belajar</h3>
<pre class="run"><code>def jenis_belajar(punya_label):
    return "supervised" if punya_label else "unsupervised"

print(jenis_belajar(True))     # data riwayat pelanggan + status berhenti
print(jenis_belajar(False))    # hanya data belanja, tanpa jawaban</code></pre>`,
    ringkasan: [
      'Supervised memakai data berlabel, unsupervised mencari pola pada data tanpa label.',
      'Reinforcement learning belajar dari hadiah dan hukuman atas tindakan.',
      'Pertanyaan pembeda: apakah ada kolom jawaban yang ingin diprediksi?',
    ],
    tugas: `<p>Pisahkan <code>durasi</code> (menit penggunaan aplikasi) menjadi dua kelompok berdasarkan rata-ratanya: yang di bawah rata-rata masuk <code>sebentar</code>, sisanya masuk <code>lama</code> (keduanya list).</p>`,
    starter: `durasi = [5, 7, 6, 40, 45, 38]
sebentar = []
lama = []
# isi kedua list berdasarkan rata-rata

print(sebentar, lama)
`,
    solution: `durasi = [5, 7, 6, 40, 45, 38]
sebentar = []
lama = []
rata = sum(durasi) / len(durasi)
for d in durasi:
    if d < rata:
        sebentar.append(d)
    else:
        lama.append(d)

print(sebentar, lama)
`,
    test: `assert sebentar == [5, 7, 6], "yang di bawah rata-rata (23.5)"
assert lama == [40, 45, 38], "sisanya masuk lama"`,
  }),

  'k1-m5-b3': MATERI_ART({
    tujuan: 'Kamu bisa membedakan masalah regresi dan klasifikasi dan menentukan jenis yang tepat untuk sebuah pertanyaan prediksi.',
    isi: `
<h3>Dua jenis tugas pada supervised learning</h3>
<p>Dalam supervised learning, jenis jawaban yang ingin diprediksi menentukan tugasnya.</p>
<ul>
<li><b>Regresi</b>: jawabannya <b>angka kontinu</b>. Contoh: harga rumah, suhu besok, jumlah penjualan bulan depan.</li>
<li><b>Klasifikasi</b>: jawabannya <b>kategori</b>. Contoh: email spam atau bukan, pelanggan akan berhenti atau tetap, jenis penyakit tanaman.</li>
</ul>
<p>Kalau kamu bisa menjawab "berapa?", itu regresi. Kalau jawabannya "yang mana?" atau "ya atau tidak?", itu klasifikasi.</p>
<h3>Contoh regresi: memprediksi harga</h3>
<p>Misalkan sebuah model mempelajari bahwa harga kontrakan naik Rp 0,8 juta untuk tiap tambahan 1 meter persegi, dengan harga dasar Rp 5 juta. Modelnya berbentuk garis lurus.</p>
<pre class="run"><code>def prediksi_harga(luas_m2):
    return 5 + 0.8 * luas_m2        # hasil dalam juta rupiah

print(prediksi_harga(20))
print(prediksi_harga(36))</code></pre>
<p>Angka 5 dan 0,8 adalah parameter model. Pada regresi linear sungguhan, komputer yang mencari kedua angka itu dari data harga rumah nyata.</p>
<h3>Contoh klasifikasi: menentukan kategori</h3>
<pre class="run"><code>def kategori_harga(harga_juta):
    if harga_juta &lt; 10:
        return "murah"
    if harga_juta &lt; 25:
        return "sedang"
    return "mahal"

for luas in [10, 30, 50]:
    h = 5 + 0.8 * luas
    print(luas, "m2 ->", h, "juta ->", kategori_harga(h))</code></pre>
<p>Perhatikan: masalah yang sama bisa dibingkai sebagai regresi (berapa harganya?) atau klasifikasi (murah, sedang, atau mahal?). Pilihan bergantung pada keputusan yang akan kamu ambil.</p>
<h3>Mengukur kesalahan berbeda</h3>
<p>Regresi dinilai dari seberapa jauh angka prediksi dari angka sebenarnya (selisih). Klasifikasi dinilai dari seberapa sering kategorinya benar. Karena itu ukuran evaluasinya berbeda, dan kita bahas di artikel tentang evaluasi model.</p>`,
    ringkasan: [
      'Regresi memprediksi angka kontinu, klasifikasi memprediksi kategori.',
      'Pertanyaan "berapa?" cenderung regresi, "yang mana?" cenderung klasifikasi.',
      'Satu masalah bisa dibingkai sebagai regresi atau klasifikasi sesuai kebutuhan keputusan.',
    ],
    tugas: `<p>Tulis fungsi <code>jenis_tugas(contoh)</code> yang mengembalikan <code>"regresi"</code> bila <code>contoh</code> berupa angka (<code>int</code> atau <code>float</code>) dan <code>"klasifikasi"</code> bila berupa teks. Ini mewakili jenis jawaban yang ingin diprediksi.</p>`,
    starter: `def jenis_tugas(contoh):
    return None

print(jenis_tugas(36.5), jenis_tugas("spam"))
`,
    solution: `def jenis_tugas(contoh):
    if isinstance(contoh, (int, float)):
        return "regresi"
    return "klasifikasi"

print(jenis_tugas(36.5), jenis_tugas("spam"))
`,
    test: `assert jenis_tugas(36.5) == "regresi"
assert jenis_tugas(12) == "regresi"
assert jenis_tugas("spam") == "klasifikasi"
assert jenis_tugas("berhenti") == "klasifikasi"`,
  }),

  'k1-m5-b4': MATERI_ART({
    tujuan: 'Kamu memahami istilah fitur dan label, dan bisa membagi data menjadi data latih dan data uji.',
    isi: `
<h3>Fitur dan label</h3>
<p>Setiap baris data latih terdiri dari dua bagian:</p>
<ul>
<li><b>Fitur (features)</b>: kolom masukan yang dipakai model untuk menebak. Contoh: luas rumah, jumlah kamar, lokasi.</li>
<li><b>Label (target)</b>: kolom jawaban yang ingin diprediksi. Contoh: harga rumah.</li>
</ul>
<p>Memilih fitur yang relevan adalah bagian penting pekerjaan. Fitur yang tidak berhubungan, seperti warna cat pintu untuk memprediksi harga, hanya menambah derau.</p>
<h3>Mengapa data harus dibagi dua</h3>
<p>Bayangkan seorang siswa yang mengerjakan soal latihan, lalu diuji dengan soal yang <b>sama persis</b>. Nilai tinggi belum membuktikan ia paham, bisa jadi ia hanya menghafal. Pada ML berlaku hal yang sama. Karena itu data dibagi:</p>
<ul>
<li><b>Data latih (training set)</b>: dipakai model untuk belajar. Biasanya sekitar 70-80 persen.</li>
<li><b>Data uji (test set)</b>: disimpan dan tidak disentuh selama belajar, dipakai untuk mengukur kemampuan model pada data yang belum pernah dilihat.</li>
</ul>
<h3>Contoh: membagi data 80:20</h3>
<pre class="run"><code>import random

data = list(range(1, 11))            # sepuluh baris data
random.seed(1)                       # supaya pembagian bisa diulang
random.shuffle(data)                 # acak dulu agar tidak berurutan

batas = int(len(data) * 0.8)
latih = data[:batas]
uji = data[batas:]

print("Latih:", latih)
print("Uji  :", uji)</code></pre>
<p>Mengacak sebelum membagi penting. Jika data terurut menurut tanggal atau kelas, pembagian tanpa acak bisa membuat data uji berbeda sifatnya dari data latih.</p>
<h3>Contoh: memisahkan fitur dan label</h3>
<pre class="run"><code>baris = [
    {"luas": 36, "kamar": 2, "harga": 340},
    {"luas": 45, "kamar": 3, "harga": 410},
]
X = [[b["luas"], b["kamar"]] for b in baris]    # fitur
y = [b["harga"] for b in baris]                 # label
print(X)
print(y)</code></pre>
<p>Dalam pustaka scikit-learn, kamu akan melihat nama <code>X</code> (huruf besar, fitur) dan <code>y</code> (huruf kecil, label) berulang kali. Itu konvensi umum.</p>`,
    ringkasan: [
      'Fitur adalah masukan model, label adalah jawaban yang ingin diprediksi.',
      'Data dibagi menjadi data latih (belajar) dan data uji (mengukur kemampuan pada data baru).',
      'Acak data sebelum dibagi, dan kunci seed agar hasilnya bisa diulang.',
    ],
    tugas: `<p>Tulis fungsi <code>bagi_data(data, rasio_latih)</code> yang mengembalikan dua list: bagian awal sebanyak <code>int(len(data) * rasio_latih)</code> elemen sebagai data latih, dan sisanya sebagai data uji. (Tanpa mengacak, agar hasilnya pasti.)</p>`,
    starter: `def bagi_data(data, rasio_latih):
    # kembalikan (latih, uji)
    return None, None

latih, uji = bagi_data(list(range(10)), 0.8)
print(latih, uji)
`,
    solution: `def bagi_data(data, rasio_latih):
    batas = int(len(data) * rasio_latih)
    return data[:batas], data[batas:]

latih, uji = bagi_data(list(range(10)), 0.8)
print(latih, uji)
`,
    test: `l, u = bagi_data(list(range(10)), 0.8)
assert l == list(range(8)) and u == [8, 9], "10 data dengan rasio 0.8: 8 latih, 2 uji"
l, u = bagi_data(list(range(5)), 0.6)
assert l == [0, 1, 2] and u == [3, 4], "5 data dengan rasio 0.6: 3 latih, 2 uji"`,
  }),

  'k1-m5-b5': MATERI_ART({
    tujuan: 'Kamu memahami overfitting dan underfitting, mengenali tandanya dari perbandingan akurasi latih dan uji, dan tahu cara mengatasinya.',
    isi: `
<h3>Model yang menghafal</h3>
<p>Seorang siswa yang menghafal semua jawaban soal latihan akan nilai sempurna pada soal itu, tetapi gagal ketika soalnya diubah sedikit. Model ML bisa bernasib sama. Itulah <b>overfitting</b>: model terlalu cocok dengan data latih, termasuk derau dan kebetulannya, sehingga buruk pada data baru.</p>
<p>Kebalikannya, <b>underfitting</b>: model terlalu sederhana sehingga tidak menangkap pola, dan buruk bahkan pada data latih. Ibaratnya siswa yang belajar terlalu sedikit.</p>
<h3>Cara membaca tandanya</h3>
<ul>
<li><b>Overfitting</b>: akurasi latih tinggi, akurasi uji jauh lebih rendah.</li>
<li><b>Underfitting</b>: akurasi latih dan uji sama-sama rendah.</li>
<li><b>Model baik</b>: keduanya tinggi dan berdekatan.</li>
</ul>
<h3>Contoh: model penghafal</h3>
<pre class="run"><code># Model "penghafal": menyimpan jawaban persis dari data latih.
latih = {"A": "spam", "B": "bukan", "C": "spam"}

def prediksi_hafal(email):
    return latih.get(email, "tidak tahu")

print(prediksi_hafal("A"))   # sempurna di data latih
print(prediksi_hafal("D"))   # data baru: gagal total</code></pre>
<p>Model ini akurat 100 persen pada data latih, tetapi tidak berguna pada data baru. Model yang baik harus <b>menggeneralisasi</b>, yaitu menangkap pola yang berlaku umum.</p>
<h3>Contoh: diagnosis otomatis</h3>
<pre class="run"><code>def diagnosis(akurasi_latih, akurasi_uji):
    if akurasi_latih - akurasi_uji &gt; 0.15:
        return "overfitting"
    if akurasi_latih &lt; 0.7 and akurasi_uji &lt; 0.7:
        return "underfitting"
    return "baik"

print(diagnosis(0.99, 0.70))
print(diagnosis(0.55, 0.52))
print(diagnosis(0.88, 0.85))</code></pre>
<p>Batas 0,15 dan 0,7 di sini hanyalah contoh. Dalam praktik, batasnya bergantung pada masalah dan kebutuhan.</p>
<h3>Cara mengatasinya</h3>
<ul>
<li>Overfitting: tambah data, sederhanakan model, kurangi fitur yang tidak perlu, atau gunakan teknik regularisasi.</li>
<li>Underfitting: pakai model lebih ekspresif, tambah fitur yang relevan, atau latih lebih lama.</li>
</ul>`,
    ringkasan: [
      'Overfitting: bagus di data latih, buruk di data baru. Underfitting: buruk di keduanya.',
      'Bandingkan akurasi latih dan uji untuk mendiagnosisnya.',
      'Tujuan akhirnya generalisasi, yaitu bekerja baik pada data yang belum pernah dilihat.',
    ],
    tugas: `<p>Lengkapi <code>diagnosis(akurasi_latih, akurasi_uji)</code>: bila akurasi latih lebih tinggi dari akurasi uji sebesar lebih dari 0,15 kembalikan <code>"overfitting"</code>; bila keduanya di bawah 0,7 kembalikan <code>"underfitting"</code>; selain itu <code>"baik"</code>.</p>`,
    starter: `def diagnosis(akurasi_latih, akurasi_uji):
    return None

print(diagnosis(0.99, 0.70))
`,
    solution: `def diagnosis(akurasi_latih, akurasi_uji):
    if akurasi_latih - akurasi_uji > 0.15:
        return "overfitting"
    if akurasi_latih < 0.7 and akurasi_uji < 0.7:
        return "underfitting"
    return "baik"

print(diagnosis(0.99, 0.70))
`,
    test: `assert diagnosis(0.99, 0.70) == "overfitting"
assert diagnosis(0.55, 0.52) == "underfitting"
assert diagnosis(0.88, 0.85) == "baik"
assert diagnosis(0.90, 0.80) == "baik", "selisih 0.10 belum overfitting"`,
  }),

  'k1-m5-b6': MATERI_ART({
    tujuan: 'Kamu bisa menghitung akurasi, presisi, dan recall dari hasil prediksi, dan tahu mengapa akurasi saja bisa menipu.',
    isi: `
<h3>Seberapa bagus modelnya?</h3>
<p>Model harus dievaluasi pada data uji. Untuk klasifikasi dua kelas (misalnya "penipuan" dan "bukan"), semua hasil prediksi masuk ke empat kotak:</p>
<ul>
<li><b>TP</b> (true positive): diprediksi penipuan dan memang penipuan.</li>
<li><b>FP</b> (false positive): diprediksi penipuan padahal bukan.</li>
<li><b>FN</b> (false negative): diprediksi bukan penipuan padahal penipuan.</li>
<li><b>TN</b> (true negative): diprediksi bukan dan memang bukan.</li>
</ul>
<p>Dari keempatnya lahir tiga ukuran utama:</p>
<ul>
<li><b>Akurasi</b> = (TP + TN) / semua. Berapa persen tebakan yang benar.</li>
<li><b>Presisi</b> = TP / (TP + FP). Dari yang diprediksi positif, berapa yang benar.</li>
<li><b>Recall</b> = TP / (TP + FN). Dari yang sebenarnya positif, berapa yang berhasil ditemukan.</li>
</ul>
<h3>Contoh: menghitung dari daftar prediksi</h3>
<pre class="run"><code>aktual    = [1, 0, 1, 1, 0, 0, 1, 0]      # 1 = penipuan
prediksi  = [1, 0, 0, 1, 0, 1, 1, 0]

tp = sum(1 for a, p in zip(aktual, prediksi) if a == 1 and p == 1)
fp = sum(1 for a, p in zip(aktual, prediksi) if a == 0 and p == 1)
fn = sum(1 for a, p in zip(aktual, prediksi) if a == 1 and p == 0)
tn = sum(1 for a, p in zip(aktual, prediksi) if a == 0 and p == 0)

print("TP, FP, FN, TN =", tp, fp, fn, tn)
print("Akurasi:", (tp + tn) / len(aktual))
print("Presisi:", tp / (tp + fp))
print("Recall :", tp / (tp + fn))</code></pre>
<p><code>zip</code> menggabungkan dua list menjadi pasangan, sehingga kita bisa membandingkan prediksi dan kenyataan baris demi baris.</p>
<h3>Mengapa akurasi bisa menipu</h3>
<p>Bayangkan hanya 1 dari 100 transaksi yang penipuan. Model malas yang selalu menjawab "bukan penipuan" akurat 99 persen, tetapi tidak menangkap satu penipuan pun. Recall-nya 0. Pada data yang tidak seimbang, lihatlah presisi dan recall.</p>
<pre class="run"><code>aktual = [0] * 99 + [1]
prediksi = [0] * 100            # model malas
akurasi = sum(1 for a, p in zip(aktual, prediksi) if a == p) / 100
print("Akurasi model malas:", akurasi)</code></pre>
<p>Mana yang lebih penting, presisi atau recall? Tergantung biaya kesalahan. Untuk skrining penyakit, melewatkan pasien sakit (FN) jauh lebih berbahaya, jadi recall diutamakan. Untuk filter email penting, salah menandai email asli sebagai spam (FP) lebih merugikan, jadi presisi diutamakan.</p>`,
    ringkasan: [
      'Hasil klasifikasi dirangkum dalam TP, FP, FN, dan TN.',
      'Akurasi = benar / semua, presisi = TP / (TP + FP), recall = TP / (TP + FN).',
      'Pada data tidak seimbang, akurasi saja menipu; periksa juga presisi dan recall.',
    ],
    tugas: `<p>Dari <code>aktual</code> dan <code>prediksi</code>, hitung <code>akurasi</code> (persentase tebakan yang benar sebagai pecahan 0 sampai 1), <code>presisi</code>, dan <code>recall</code>.</p>`,
    starter: `aktual   = [1, 1, 0, 0, 1, 0, 1, 0, 0, 1]
prediksi = [1, 0, 0, 1, 1, 0, 1, 0, 0, 0]

akurasi = None
presisi = None
recall = None
print(akurasi, presisi, recall)
`,
    solution: `aktual   = [1, 1, 0, 0, 1, 0, 1, 0, 0, 1]
prediksi = [1, 0, 0, 1, 1, 0, 1, 0, 0, 0]

tp = sum(1 for a, p in zip(aktual, prediksi) if a == 1 and p == 1)
fp = sum(1 for a, p in zip(aktual, prediksi) if a == 0 and p == 1)
fn = sum(1 for a, p in zip(aktual, prediksi) if a == 1 and p == 0)
akurasi = sum(1 for a, p in zip(aktual, prediksi) if a == p) / len(aktual)
presisi = tp / (tp + fp)
recall = tp / (tp + fn)
print(akurasi, presisi, recall)
`,
    test: `assert abs(akurasi - 0.7) < 0.001, "7 dari 10 tebakan benar"
assert abs(presisi - 3 / 4) < 0.001, "TP=3, FP=1"
assert abs(recall - 3 / 5) < 0.001, "TP=3, FN=2"`,
  }),

  'k1-m5-b7': MATERI_UJIAN([
    { q: 'Perbedaan utama machine learning dengan pemrograman biasa adalah...',
      options: ['ML tidak memakai data', 'Pada ML aturan dipelajari dari data dan jawabannya, bukan ditulis manual', 'ML selalu lebih cepat', 'Pemrograman biasa tidak memakai variabel'], answer: 1,
      why: 'Pada pemrograman biasa, manusia menulis aturan. Pada ML, komputer menemukan aturan (model) dari data beserta jawabannya.' },
    { q: 'Data pelanggan berisi kolom "berhenti" (ya/tidak) yang ingin diprediksi. Ini adalah...',
      options: ['Unsupervised learning', 'Reinforcement learning', 'Tidak bisa dipakai ML', 'Supervised learning'], answer: 3,
      why: 'Ada kolom jawaban (label) yang ingin diprediksi, jadi ini supervised learning, tepatnya klasifikasi.' },
    { q: 'Mengelompokkan pelanggan yang mirip tanpa ada label disebut...',
      options: ['Regresi', 'Klasifikasi', 'Clustering (unsupervised)', 'Evaluasi'], answer: 2,
      why: 'Mencari kelompok alami pada data tanpa label adalah clustering, contoh unsupervised learning.' },
    { q: 'Memprediksi harga rumah dalam rupiah termasuk...',
      options: ['Klasifikasi', 'Clustering', 'Regresi', 'Reinforcement learning'], answer: 2,
      why: 'Jawabannya berupa angka kontinu (harga), sehingga ini regresi.' },
    { q: 'Memprediksi apakah sebuah email spam atau bukan termasuk...',
      options: ['Klasifikasi', 'Regresi', 'Clustering', 'Optimasi'], answer: 0,
      why: 'Jawabannya berupa kategori (spam atau bukan), sehingga ini klasifikasi.' },
    { q: 'Mengapa data dibagi menjadi data latih dan data uji?',
      options: ['Agar komputer bekerja lebih cepat', 'Untuk mengurangi jumlah fitur', 'Agar data menjadi seimbang', 'Untuk mengukur kemampuan model pada data yang belum pernah dilihat'], answer: 3,
      why: 'Data uji tidak dipakai saat belajar sehingga mencerminkan performa model pada data baru.' },
    { q: 'Akurasi latih 99 persen sedangkan akurasi uji 65 persen. Kemungkinan besar model mengalami...',
      options: ['Overfitting', 'Underfitting', 'Model sudah ideal', 'Data uji salah'], answer: 0,
      why: 'Selisih besar antara akurasi latih dan uji adalah tanda overfitting: model menghafal data latih.' },
    { q: 'Dari 100 transaksi, hanya 1 penipuan. Model yang selalu menjawab "bukan penipuan" memiliki...',
      options: ['Akurasi 99 persen tetapi recall 0', 'Akurasi 1 persen', 'Presisi dan recall tinggi', 'Akurasi 0 persen'], answer: 0,
      why: 'Model malas benar pada 99 transaksi (akurasi 99 persen), tetapi tidak menemukan satu penipuan pun sehingga recall 0.' },
    { q: 'Dari seluruh kasus yang SEBENARNYA positif, persentase yang berhasil ditemukan model dinamakan...',
      options: ['Akurasi', 'Presisi', 'Recall', 'Spesifisitas data uji'], answer: 2,
      why: 'Recall = TP dibagi (TP + FN), yaitu seberapa banyak kasus positif yang berhasil ditangkap.' },
    { q: 'Pada skrining penyakit serius, ukuran yang biasanya paling diutamakan adalah...',
      options: ['Presisi', 'Recall', 'Jumlah fitur', 'Waktu pelatihan'], answer: 1,
      why: 'Melewatkan pasien yang sakit (false negative) sangat berbahaya, sehingga recall dikejar setinggi mungkin.' },
  ], 'Machine Learning untuk Data Science'),
});
