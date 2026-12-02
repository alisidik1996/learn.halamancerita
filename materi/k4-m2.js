// Kelas 4 (ML), Modul 2: Machine Learning Workflow (18 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m2-b1': ART(
    'Kamu bisa merumuskan masalah ML: tujuan bisnis, target yang diprediksi, jenis tugas, dan ukuran keberhasilan.',
    `<h3>Mulai dari pertanyaan, bukan dari algoritma</h3>
<p>Proyek ML yang gagal sering gagal sejak awal karena masalahnya tidak jelas. Tanyakan: <b>keputusan apa</b> yang akan dibantu model? <b>Apa yang diprediksi</b> (target)? <b>Data apa</b> yang tersedia saat prediksi dibuat? <b>Bagaimana</b> kita tahu model berhasil?</p>
<ul><li>Target kategori: klasifikasi.</li><li>Target angka: regresi.</li><li>Tanpa target: clustering.</li></ul>
<pre class="run"><code>def tentukan_tugas(target):
    if all(isinstance(t, (int, float)) for t in target) and len(set(target)) &gt; 10:
        return "regresi"
    return "klasifikasi"

print(tentukan_tugas([340, 410, 520, 275, 390, 610, 450, 480, 330, 700, 515]))
print(tentukan_tugas(["lulus", "gagal", "lulus"]))</code></pre>`,
    ['Mulai dari keputusan bisnis, target, data yang tersedia, dan ukuran keberhasilan.', 'Jenis target menentukan jenis tugas: kategori, angka, atau tanpa target.', 'Rumuskan masalah sebelum memilih algoritma.'],
    '<p>Tulis <code>tentukan_tugas(target)</code>: <code>"regresi"</code> bila semua target angka dan jumlah nilai unik lebih dari 10; selain itu <code>"klasifikasi"</code>.</p>',
    'def tentukan_tugas(target):\n    return None\n\nprint(tentukan_tugas([1, 0, 1]))\n',
    'def tentukan_tugas(target):\n    if all(isinstance(t, (int, float)) for t in target) and len(set(target)) > 10:\n        return "regresi"\n    return "klasifikasi"\n\nprint(tentukan_tugas([1, 0, 1]))\n',
    'assert tentukan_tugas([1, 0, 1, 1]) == "klasifikasi"\nassert tentukan_tugas(list(range(30))) == "regresi"\nassert tentukan_tugas(["a", "b"]) == "klasifikasi"'),

  'k4-m2-b2': ART(
    'Kamu memahami sumber dan cara mengumpulkan data untuk ML, serta menggabungkan beberapa sumber.',
    `<h3>Sumber data</h3>
<p>Data bisa berasal dari basis data internal, berkas CSV, API, log aplikasi, survei, atau dataset publik (data.go.id, Kaggle). Pertimbangkan: apakah data mewakili situasi nyata, cukup banyak, cukup baru, dan legal dipakai?</p>
<p>Sering kita harus menggabungkan beberapa sumber memakai kolom kunci seperti id pelanggan.</p>
<pre class="run"><code>a = [{"id": 1, "umur": 25}, {"id": 2, "umur": 31}]
b = [{"id": 2, "kota": "Bandung"}, {"id": 1, "kota": "Jakarta"}]
b_idx = {r["id"]: r for r in b}
print([{**r, **b_idx[r["id"]]} for r in a])</code></pre>`,
    ['Data bisa berasal dari basis data, berkas, API, log, survei, atau dataset publik.', 'Nilai sumber: mewakili kasus nyata, cukup banyak, baru, dan legal.', 'Penggabungan sumber memakai kolom kunci.'],
    '<p>Tulis <code>gabung(a, b)</code> yang menggabungkan dua list dictionary berdasarkan kunci <code>"id"</code> (hanya id yang ada di <code>a</code>); kolom dari <code>b</code> ditambahkan ke baris <code>a</code>. Bila id tidak ada di <code>b</code>, baris <code>a</code> dibiarkan.</p>',
    'def gabung(a, b):\n    return a\n\nprint(gabung([{"id": 1}], [{"id": 1, "x": 5}]))\n',
    'def gabung(a, b):\n    idx = {r["id"]: r for r in b}\n    return [{**r, **idx.get(r["id"], {})} for r in a]\n\nprint(gabung([{"id": 1}], [{"id": 1, "x": 5}]))\n',
    'assert gabung([{"id": 1, "u": 2}, {"id": 3, "u": 9}], [{"id": 1, "k": "B"}]) == [{"id": 1, "u": 2, "k": "B"}, {"id": 3, "u": 9}]\nassert gabung([], [{"id": 1}]) == []'),

  'k4-m2-b3': ART(
    'Kamu bisa memahami data awal lewat ringkasan statistik tiap kolom.',
    `<h3>Kenali data sebelum memodelkannya</h3>
<p>Langkah pertama setelah data terkumpul: lihat bentuknya, tipe kolom, nilai kosong, dan ringkasan statistik (min, maks, rata-rata, median). Ringkasan ini sering langsung membocorkan masalah: umur 250 tahun, harga negatif, atau kolom yang hampir kosong.</p>
<pre class="run"><code>import numpy as np
umur = [22, 25, 31, 29, 250]
print(min(umur), max(umur), np.mean(umur), np.median(umur))</code></pre>
<p>Rata-rata 71,4 dan median 29 berjauhan: tanda adanya pencilan.</p>`,
    ['Lihat bentuk, tipe, nilai kosong, dan ringkasan statistik tiap kolom.', 'Rata-rata dan median yang berjauhan menandakan pencilan.', 'Ringkasan membantu menemukan nilai mustahil lebih awal.'],
    '<p>Tulis <code>ringkas(nilai)</code> yang mengembalikan tuple <code>(min, maks, rata, median)</code> dengan rata dibulatkan 1 desimal.</p>',
    'import numpy as np\n\ndef ringkas(nilai):\n    return None\n\nprint(ringkas([1, 2, 3]))\n',
    'import numpy as np\n\ndef ringkas(nilai):\n    return (min(nilai), max(nilai), round(float(np.mean(nilai)), 1), float(np.median(nilai)))\n\nprint(ringkas([1, 2, 3]))\n',
    'assert ringkas([22, 25, 31, 29, 250]) == (22, 250, 71.4, 29.0)\nassert ringkas([5]) == (5, 5, 5.0, 5.0)'),

  'k4-m2-b4': ART(
    'Kamu bisa membersihkan data dasar: membuang duplikat, menyeragamkan teks, dan mengonversi tipe.',
    `<h3>Pembersihan</h3>
<p>Masalah umum: baris ganda, penulisan tidak konsisten ("Jakarta" vs "jakarta "), angka tersimpan sebagai teks, dan format tanggal berbeda. Pembersihan harus dicatat agar bisa diulang pada data baru.</p>
<pre class="run"><code>mentah = [("Ani", " 25 "), ("ani", "25"), ("Budi", "31")]
bersih = {(n.strip().title(), int(u)) for n, u in mentah}
print(sorted(bersih))</code></pre>`,
    ['Bersihkan duplikat, ketidakkonsistenan teks, dan tipe data yang salah.', 'Urutan penting: seragamkan teks dulu agar duplikat terdeteksi.', 'Catat langkah pembersihan agar bisa diulang pada data baru.'],
    '<p>Tulis <code>bersihkan(baris)</code> yang menerima list pasangan <code>(nama, umur_teks)</code>, menyeragamkan nama (<code>strip().title()</code>), mengubah umur menjadi <code>int</code>, membuang duplikat, dan mengembalikan list terurut.</p>',
    'def bersihkan(baris):\n    return []\n\nprint(bersihkan([("ani", "25")]))\n',
    'def bersihkan(baris):\n    return sorted({(n.strip().title(), int(u)) for n, u in baris})\n\nprint(bersihkan([("ani", "25")]))\n',
    'assert bersihkan([("Ani", " 25 "), ("ani", "25"), ("Budi", "31")]) == [("Ani", 25), ("Budi", 31)]\nassert bersihkan([]) == []'),

  'k4-m2-b5': ART(
    'Kamu bisa menangani nilai kosong (missing values) dengan membuang atau mengisinya.',
    `<h3>Dua pilihan utama</h3>
<ul><li><b>Membuang</b> baris atau kolom (bila nilai kosong sedikit atau kolomnya hampir kosong).</li><li><b>Mengisi (imputasi)</b> dengan median, rata-rata, modus, atau nilai khusus.</li></ul>
<p>Median lebih aman daripada rata-rata bila ada pencilan. Hitung nilai pengisi dari <b>data latih saja</b>, lalu terapkan ke data uji agar tidak bocor.</p>
<pre class="run"><code>import numpy as np
x = [10, None, 30, 20, None]
med = np.median([v for v in x if v is not None])
print([med if v is None else v for v in x])</code></pre>`,
    ['Nilai kosong bisa dibuang atau diisi (imputasi).', 'Median lebih tahan terhadap pencilan daripada rata-rata.', 'Hitung nilai pengisi dari data latih saja agar tidak terjadi kebocoran.'],
    '<p>Tulis <code>isi_median(x)</code> yang mengganti <code>None</code> di list <code>x</code> dengan median nilai yang ada (float) dan mengembalikan list baru.</p>',
    'def isi_median(x):\n    return x\n\nprint(isi_median([1, None, 3]))\n',
    'import numpy as np\n\ndef isi_median(x):\n    med = float(np.median([v for v in x if v is not None]))\n    return [med if v is None else v for v in x]\n\nprint(isi_median([1, None, 3]))\n',
    'assert isi_median([10, None, 30, 20, None]) == [10, 20.0, 30, 20, 20.0]\nassert isi_median([1, 2]) == [1, 2]'),

  'k4-m2-b6': ART(
    'Kamu bisa mendeteksi pencilan dengan aturan IQR.',
    `<h3>Aturan IQR</h3>
<p>Hitung kuartil 1 (Q1) dan kuartil 3 (Q3), lalu IQR = Q3 - Q1. Nilai di bawah <code>Q1 - 1.5 x IQR</code> atau di atas <code>Q3 + 1.5 x IQR</code> dianggap pencilan. Pencilan belum tentu salah; periksa dulu sebelum dibuang.</p>
<pre class="run"><code>import numpy as np
x = np.array([10, 12, 11, 13, 12, 95])
q1, q3 = np.percentile(x, [25, 75])
iqr = q3 - q1
print(x[(x &lt; q1 - 1.5 * iqr) | (x &gt; q3 + 1.5 * iqr)])</code></pre>`,
    ['IQR = Q3 - Q1, dan pencilan berada di luar Q1 - 1.5 IQR sampai Q3 + 1.5 IQR.', 'Pencilan belum tentu salah, jadi periksa dulu sebelum membuang.', 'Pencilan memengaruhi rata-rata dan banyak model.'],
    '<p>Tulis <code>pencilan_iqr(x)</code> yang mengembalikan list nilai pencilan menurut aturan IQR (percentile NumPy bawaan) sesuai urutan asli.</p>',
    'def pencilan_iqr(x):\n    return []\n\nprint(pencilan_iqr([10, 12, 11, 13, 12, 95]))\n',
    'import numpy as np\n\ndef pencilan_iqr(x):\n    q1, q3 = np.percentile(x, [25, 75])\n    iqr = q3 - q1\n    return [v for v in x if v < q1 - 1.5 * iqr or v > q3 + 1.5 * iqr]\n\nprint(pencilan_iqr([10, 12, 11, 13, 12, 95]))\n',
    'assert pencilan_iqr([10, 12, 11, 13, 12, 95]) == [95]\nassert pencilan_iqr([1, 2, 3, 4, 5]) == []\nassert pencilan_iqr([1, 50, 2, 3, 2, 3, -40]) == [50, -40]'),

  'k4-m2-b7': ART(
    'Kamu bisa mengubah fitur kategorikal menjadi angka dengan one-hot encoding.',
    `<h3>Model butuh angka</h3>
<p>Kebanyakan algoritma tidak bisa memakai teks seperti "Bandung". <b>One-hot encoding</b> membuat satu kolom biner per kategori. Untuk kategori berurutan (kecil, sedang, besar) gunakan <b>ordinal encoding</b>. Jangan memberi angka 1, 2, 3 pada kategori tak berurutan, karena model akan mengira ada urutannya.</p>
<pre class="run"><code>kota = ["Bandung", "Jakarta", "Bandung", "Medan"]
kategori = sorted(set(kota))
print(kategori)
print([[1 if k == c else 0 for c in kategori] for k in kota])</code></pre>`,
    ['One-hot membuat satu kolom biner untuk tiap kategori.', 'Ordinal encoding untuk kategori berurutan.', 'Jangan memberi angka berurutan pada kategori yang tidak berurutan.'],
    '<p>Tulis <code>one_hot(nilai, kategori)</code> yang mengembalikan list vektor 0/1 untuk tiap elemen <code>nilai</code>, kolom mengikuti urutan <code>kategori</code>.</p>',
    'def one_hot(nilai, kategori):\n    return []\n\nprint(one_hot(["a"], ["a", "b"]))\n',
    'def one_hot(nilai, kategori):\n    return [[1 if v == c else 0 for c in kategori] for v in nilai]\n\nprint(one_hot(["a"], ["a", "b"]))\n',
    'assert one_hot(["b", "a", "b"], ["a", "b"]) == [[0, 1], [1, 0], [0, 1]]\nassert one_hot([], ["x"]) == []'),

  'k4-m2-b8': ART(
    'Kamu memahami mengapa fitur perlu diskalakan dan bisa melakukan standarisasi dan min-max scaling.',
    `<h3>Skala fitur</h3>
<p>Fitur bersatuan berbeda (usia 0-100, gaji jutaan) membuat algoritma berbasis jarak (k-NN, SVM, clustering) didominasi fitur berskala besar. Dua cara umum: <b>standarisasi</b> (z-score: rata-rata 0, simpangan baku 1) dan <b>min-max</b> (0 sampai 1). Hitung parameter skala dari data latih saja.</p>
<pre class="run"><code>import numpy as np
x = np.array([2.0, 4.0, 6.0])
print((x - x.mean()) / x.std())
print((x - x.min()) / (x.max() - x.min()))</code></pre>`,
    ['Fitur berskala berbeda mengganggu algoritma berbasis jarak.', 'Standarisasi: (x - rata) / simpangan baku; min-max: (x - min) / (maks - min).', 'Hitung parameter skala dari data latih saja.'],
    '<p>Tulis <code>standarisasi(x)</code> yang mengembalikan list z-score (simpangan baku populasi), dibulatkan 3 desimal.</p>',
    'import numpy as np\n\ndef standarisasi(x):\n    return []\n\nprint(standarisasi([2, 4, 6]))\n',
    'import numpy as np\n\ndef standarisasi(x):\n    a = np.array(x, dtype=float)\n    return [round(float(v), 3) for v in (a - a.mean()) / a.std()]\n\nprint(standarisasi([2, 4, 6]))\n',
    'assert standarisasi([2, 4, 6]) == [-1.225, 0.0, 1.225]\nassert standarisasi([1, 3]) == [-1.0, 1.0]'),

  'k4-m2-b9': ART(
    'Kamu bisa memilih fitur yang relevan lewat korelasi dengan target.',
    `<h3>Tidak semua fitur berguna</h3>
<p>Fitur tak relevan menambah derau dan memperlambat model. Pendekatan sederhana: hitung korelasi tiap fitur dengan target, simpan yang kuat. Waspadai fitur yang berkorelasi tinggi satu sama lain (redundan).</p>
<pre class="run"><code>import numpy as np
luas = [30, 45, 60, 80]
harga = [300, 420, 590, 810]
print(round(np.corrcoef(luas, harga)[0, 1], 3))</code></pre>`,
    ['Fitur tak relevan menambah derau dan memperlambat model.', 'Korelasi dengan target adalah ukuran seleksi sederhana.', 'Waspadai fitur yang saling berkorelasi tinggi.'],
    '<p>Tulis <code>fitur_terpilih(fitur, target, batas)</code>: <code>fitur</code> dictionary nama ke list nilai. Kembalikan list nama (terurut abjad) yang nilai mutlak korelasinya dengan <code>target</code> minimal <code>batas</code>.</p>',
    'import numpy as np\n\ndef fitur_terpilih(fitur, target, batas):\n    return []\n\nprint(fitur_terpilih({"a": [1, 2, 3]}, [2, 4, 6], 0.5))\n',
    'import numpy as np\n\ndef fitur_terpilih(fitur, target, batas):\n    return sorted(k for k, v in fitur.items() if abs(np.corrcoef(v, target)[0, 1]) >= batas)\n\nprint(fitur_terpilih({"a": [1, 2, 3]}, [2, 4, 6], 0.5))\n',
    'f = {"luas": [30, 45, 60, 80], "acak": [5, 1, 4, 2], "kamar": [1, 2, 2, 3]}\nassert fitur_terpilih(f, [300, 420, 590, 810], 0.9) == ["kamar", "luas"]\nassert fitur_terpilih(f, [300, 420, 590, 810], 0.99) == ["luas"]'),

  'k4-m2-b10': ART(
    'Kamu bisa membagi data dengan stratifikasi agar proporsi kelas terjaga di data latih dan uji.',
    `<h3>Stratified split</h3>
<p>Pada data tidak seimbang, pembagian acak biasa bisa membuat data uji nyaris tanpa kelas minoritas. Parameter <code>stratify=y</code> menjaga proporsi kelas sama di kedua bagian. Gunakan <code>random_state</code> agar hasil bisa diulang.</p>
<pre class="run"><code>from collections import Counter
from sklearn.model_selection import train_test_split

y = [0] * 90 + [1] * 10
X = list(range(100))
_, _, y_latih, y_uji = train_test_split(X, y, test_size=0.2, random_state=0, stratify=y)
print(Counter(y_latih), Counter(y_uji))</code></pre>`,
    ['Stratifikasi menjaga proporsi kelas pada data latih dan uji.', 'Penting untuk data tidak seimbang.', 'Pakai random_state agar pembagian bisa diulang.'],
    '<p>Tulis <code>hitung_uji(y, rasio, seed)</code> yang membagi indeks dengan <code>train_test_split(..., stratify=y)</code> dan mengembalikan dictionary jumlah tiap kelas pada data <b>uji</b>.</p>',
    'from collections import Counter\nfrom sklearn.model_selection import train_test_split\n\ndef hitung_uji(y, rasio, seed):\n    return {}\n\nprint(hitung_uji([0] * 8 + [1] * 2, 0.5, 0))\n',
    'from collections import Counter\nfrom sklearn.model_selection import train_test_split\n\ndef hitung_uji(y, rasio, seed):\n    _, _, _, y_uji = train_test_split(list(range(len(y))), y, test_size=rasio, random_state=seed, stratify=y)\n    return dict(Counter(y_uji))\n\nprint(hitung_uji([0] * 8 + [1] * 2, 0.5, 0))\n',
    'assert hitung_uji([0] * 80 + [1] * 20, 0.25, 1) == {0: 20, 1: 5}\nassert hitung_uji([0] * 8 + [1] * 2, 0.5, 0) == {0: 4, 1: 1}'),

  'k4-m2-b11': ART(
    'Kamu memahami cross-validation dan bisa membuat pembagian k-fold sendiri.',
    `<h3>Satu pembagian saja belum cukup andal</h3>
<p>Skor pada satu data uji bisa kebetulan bagus atau jelek. <b>K-fold cross-validation</b> membagi data menjadi k bagian; tiap bagian bergiliran menjadi data uji sementara sisanya untuk latihan. Skor akhirnya adalah rata-rata dari k percobaan, sehingga lebih stabil.</p>
<pre class="run"><code>n, k = 10, 5
indeks = list(range(n))
ukuran = n // k
for f in range(k):
    uji = indeks[f * ukuran:(f + 1) * ukuran]
    print("fold", f, "uji:", uji)</code></pre>`,
    ['K-fold bergiliran memakai tiap bagian sebagai data uji.', 'Skor rata-rata k percobaan lebih stabil daripada satu pembagian.', 'cross_val_score menjalankannya otomatis di scikit-learn.'],
    '<p>Tulis <code>kfold(n, k)</code> yang mengembalikan list <code>k</code> list indeks uji (berurutan). Bila <code>n</code> tidak habis dibagi <code>k</code>, <code>n % k</code> fold pertama berukuran satu lebih besar.</p>',
    'def kfold(n, k):\n    return []\n\nprint(kfold(10, 5))\n',
    'def kfold(n, k):\n    dasar, sisa = divmod(n, k)\n    hasil, mulai = [], 0\n    for i in range(k):\n        ukuran = dasar + (1 if i < sisa else 0)\n        hasil.append(list(range(mulai, mulai + ukuran)))\n        mulai += ukuran\n    return hasil\n\nprint(kfold(10, 5))\n',
    'assert kfold(10, 5) == [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]]\nassert kfold(7, 3) == [[0, 1, 2], [3, 4], [5, 6]]\nassert sum(len(f) for f in kfold(11, 4)) == 11'),

  'k4-m2-b12': ART(
    'Kamu bisa memilih keluarga model berdasarkan ukuran data, kebutuhan interpretasi, dan jenis fitur.',
    `<h3>Tidak ada model terbaik untuk semua</h3>
<ul><li>Data kecil dan butuh penjelasan: regresi linear/logistik, pohon keputusan.</li><li>Data tabular menengah: random forest, gradient boosting (biasanya kuat).</li><li>Fitur berskala berbeda: butuh scaling untuk k-NN, SVM.</li><li>Gambar, suara, teks besar: deep learning.</li></ul>
<p>Selalu mulai dari model sederhana sebagai pembanding sebelum mencoba yang rumit.</p>
<pre class="run"><code>def pilih_model(n_sampel, butuh_interpretasi):
    if butuh_interpretasi:
        return "logistic regression / decision tree"
    return "random forest" if n_sampel &gt;= 1000 else "k-NN / logistic regression"
print(pilih_model(200, False), "|", pilih_model(5000, False))</code></pre>`,
    ['Pilih model berdasarkan ukuran data, kebutuhan interpretasi, dan jenis fitur.', 'Data tabular sering cocok dengan random forest atau gradient boosting.', 'Mulai dari model sederhana sebagai pembanding.'],
    '<p>Lengkapi <code>pilih_model(n_sampel, butuh_interpretasi)</code> seperti aturan di contoh.</p>',
    'def pilih_model(n_sampel, butuh_interpretasi):\n    return None\n\nprint(pilih_model(200, False))\n',
    'def pilih_model(n_sampel, butuh_interpretasi):\n    if butuh_interpretasi:\n        return "logistic regression / decision tree"\n    return "random forest" if n_sampel >= 1000 else "k-NN / logistic regression"\n\nprint(pilih_model(200, False))\n',
    'assert pilih_model(200, False) == "k-NN / logistic regression"\nassert pilih_model(5000, False) == "random forest"\nassert pilih_model(5000, True) == "logistic regression / decision tree"\nassert pilih_model(1000, False) == "random forest"'),

  'k4-m2-b13': ART(
    'Kamu bisa melatih dan mengevaluasi model pada data latih dan uji dengan benar.',
    `<h3>Melatih model</h3>
<p>Latih hanya dengan data latih (<code>fit</code>), lalu nilai dengan data uji (<code>score</code>). Bandingkan skor latih dan uji: selisih besar adalah tanda overfitting (dibahas di Modul 7).</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_iris(return_X_y=True)
Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.3, random_state=1)
m = DecisionTreeClassifier(random_state=1).fit(Xl, yl)
print(round(m.score(Xl, yl), 3), round(m.score(Xu, yu), 3))</code></pre>`,
    ['fit hanya dengan data latih, score dengan data uji.', 'Bandingkan skor latih dan uji untuk mendeteksi overfitting.', 'Gunakan random_state agar hasil bisa diulang.'],
    '<p>Tulis <code>latih_pohon(seed)</code> yang melatih <code>DecisionTreeClassifier(random_state=seed)</code> pada iris (<code>test_size=0.3, random_state=seed</code>) dan mengembalikan <code>(skor_latih, skor_uji)</code> sebagai float.</p>',
    'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef latih_pohon(seed):\n    return 0.0, 0.0\n\nprint(latih_pohon(1))\n',
    'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef latih_pohon(seed):\n    X, y = load_iris(return_X_y=True)\n    Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.3, random_state=seed)\n    m = DecisionTreeClassifier(random_state=seed).fit(Xl, yl)\n    return float(m.score(Xl, yl)), float(m.score(Xu, yu))\n\nprint(latih_pohon(1))\n',
    'a, b = latih_pohon(1)\nassert a == 1.0 and 0.85 <= b <= 1.0\nassert latih_pohon(1) == (a, b)'),

  'k4-m2-b14': ART(
    'Kamu bisa menghitung metrik klasifikasi (akurasi, presisi, recall, F1) dari hasil prediksi.',
    `<h3>Metrik dari confusion matrix</h3>
<p>Dari TP, FP, FN, TN: <b>akurasi</b> = (TP+TN)/semua; <b>presisi</b> = TP/(TP+FP); <b>recall</b> = TP/(TP+FN); <b>F1</b> = 2 x presisi x recall / (presisi + recall). Pilih metrik sesuai biaya kesalahan: skrining penyakit mengutamakan recall, filter email penting mengutamakan presisi.</p>
<pre class="run"><code>aktual   = [1, 1, 0, 0, 1, 0]
prediksi = [1, 0, 0, 1, 1, 0]
tp = sum(a == 1 and p == 1 for a, p in zip(aktual, prediksi))
fp = sum(a == 0 and p == 1 for a, p in zip(aktual, prediksi))
fn = sum(a == 1 and p == 0 for a, p in zip(aktual, prediksi))
print(tp, fp, fn)</code></pre>`,
    ['Akurasi, presisi, recall, dan F1 dihitung dari TP, FP, FN, dan TN.', 'F1 adalah rata-rata harmonik presisi dan recall.', 'Pilih metrik sesuai biaya kesalahan.'],
    '<p>Tulis <code>metrik(aktual, prediksi)</code> yang mengembalikan dictionary <code>akurasi</code>, <code>presisi</code>, <code>recall</code>, dan <code>f1</code> (dibulatkan 3 desimal). Bila penyebut 0, nilainya 0.0.</p>',
    'def metrik(aktual, prediksi):\n    return {}\n\nprint(metrik([1, 0], [1, 0]))\n',
    'def metrik(aktual, prediksi):\n    p = list(zip(aktual, prediksi))\n    tp = sum(a == 1 and q == 1 for a, q in p)\n    fp = sum(a == 0 and q == 1 for a, q in p)\n    fn = sum(a == 1 and q == 0 for a, q in p)\n    pres = tp / (tp + fp) if tp + fp else 0.0\n    rec = tp / (tp + fn) if tp + fn else 0.0\n    f1 = 2 * pres * rec / (pres + rec) if pres + rec else 0.0\n    return {"akurasi": round(sum(a == q for a, q in p) / len(p), 3), "presisi": round(pres, 3), "recall": round(rec, 3), "f1": round(f1, 3)}\n\nprint(metrik([1, 0], [1, 0]))\n',
    'assert metrik([1, 1, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0]) == {"akurasi": 0.667, "presisi": 0.667, "recall": 0.667, "f1": 0.667}\nassert metrik([0, 0], [0, 0])["presisi"] == 0.0\nassert metrik([1, 1], [1, 1])["f1"] == 1.0'),

  'k4-m2-b15': ART(
    'Kamu bisa menggabungkan prapemrosesan dan model dalam satu Pipeline untuk mencegah kebocoran data.',
    `<h3>Pipeline</h3>
<p>Pipeline merangkai langkah (misalnya scaling lalu model) menjadi satu objek. Saat <code>fit</code>, semua langkah belajar hanya dari data latih; saat <code>predict</code>, data baru otomatis melewati langkah yang sama. Ini mencegah kebocoran data dan membuat kode rapi.</p>
<pre class="run"><code>from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import load_iris

X, y = load_iris(return_X_y=True)
pipa = make_pipeline(StandardScaler(), LogisticRegression(max_iter=200))
print(round(pipa.fit(X, y).score(X, y), 3))</code></pre>`,
    ['Pipeline merangkai prapemrosesan dan model dalam satu objek.', 'Langkah belajar hanya dari data latih saat fit.', 'Data baru otomatis melewati langkah yang sama saat predict.'],
    '<p>Tulis <code>skor_pipa(seed)</code>: bagi iris (<code>test_size=0.3, random_state=seed</code>), latih <code>make_pipeline(StandardScaler(), LogisticRegression(max_iter=200))</code>, kembalikan skor uji (float).</p>',
    'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\n\ndef skor_pipa(seed):\n    return 0.0\n\nprint(skor_pipa(0))\n',
    'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\n\ndef skor_pipa(seed):\n    X, y = load_iris(return_X_y=True)\n    Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.3, random_state=seed)\n    pipa = make_pipeline(StandardScaler(), LogisticRegression(max_iter=200))\n    return float(pipa.fit(Xl, yl).score(Xu, yu))\n\nprint(skor_pipa(0))\n',
    'a = skor_pipa(0)\nassert 0.9 <= a <= 1.0 and isinstance(a, float)'),

  'k4-m2-b16': ART(
    'Kamu bisa menyimpan dan memuat model terlatih agar bisa dipakai kembali tanpa melatih ulang.',
    `<h3>Menyimpan model</h3>
<p>Melatih model bisa lama; hasilnya perlu disimpan. Pilihan umum: <code>pickle</code> bawaan Python atau <code>joblib</code>. Muat model hanya dari sumber tepercaya, karena pickle bisa menjalankan kode saat dimuat. Simpan juga versi pustaka dan langkah prapemrosesan (gunakan Pipeline).</p>
<pre class="run"><code>import pickle
from sklearn.linear_model import LinearRegression

m = LinearRegression().fit([[1], [2], [3]], [2, 4, 6])
data = pickle.dumps(m)
m2 = pickle.loads(data)
print(m2.predict([[10]]))</code></pre>`,
    ['pickle atau joblib menyimpan model terlatih ke berkas atau bytes.', 'Muat model hanya dari sumber tepercaya.', 'Simpan model sebagai Pipeline beserta catatan versi pustaka.'],
    '<p>Tulis <code>salin_model(model)</code> yang menyimpan model ke bytes dengan <code>pickle.dumps</code> lalu memuatnya kembali dengan <code>pickle.loads</code> dan mengembalikan model hasil muat.</p>',
    'import pickle\n\ndef salin_model(model):\n    return model\n\nprint(salin_model)\n',
    'import pickle\n\ndef salin_model(model):\n    return pickle.loads(pickle.dumps(model))\n\nprint(salin_model)\n',
    'from sklearn.linear_model import LinearRegression\nm = LinearRegression().fit([[1], [2], [3]], [3, 6, 9])\nm2 = salin_model(m)\nassert m2 is not m\nassert round(float(m2.predict([[4]])[0])) == 12'),

  'k4-m2-b17': ART(
    'Kamu memahami deployment dan pemantauan model, termasuk data drift.',
    `<h3>Model yang sudah dipakai harus dipantau</h3>
<p>Deployment berarti menyediakan model agar bisa dipakai: lewat API, aplikasi, atau proses terjadwal. Setelah itu data di dunia nyata bisa berubah (<b>data drift</b>), sehingga performa menurun diam-diam. Pantau distribusi fitur, performa, dan siapkan jadwal pelatihan ulang.</p>
<pre class="run"><code>def drift(rata_lama, std_lama, rata_baru, batas=2):
    return abs(rata_baru - rata_lama) &gt; batas * std_lama
print(drift(100, 10, 135), drift(100, 10, 105))</code></pre>`,
    ['Deployment menyediakan model lewat API, aplikasi, atau proses terjadwal.', 'Data drift membuat performa menurun diam-diam.', 'Pantau fitur dan performa, lalu latih ulang bila perlu.'],
    '<p>Tulis <code>ada_drift(rata_lama, std_lama, rata_baru, batas=2)</code> yang bernilai <code>True</code> bila selisih mutlak rata-rata baru dan lama lebih dari <code>batas</code> kali <code>std_lama</code>.</p>',
    'def ada_drift(rata_lama, std_lama, rata_baru, batas=2):\n    return False\n\nprint(ada_drift(100, 10, 135))\n',
    'def ada_drift(rata_lama, std_lama, rata_baru, batas=2):\n    return abs(rata_baru - rata_lama) > batas * std_lama\n\nprint(ada_drift(100, 10, 135))\n',
    'assert ada_drift(100, 10, 135) is True\nassert ada_drift(100, 10, 105) is False\nassert ada_drift(100, 10, 120) is False\nassert ada_drift(100, 10, 120.1) is True'),

  'k4-m2-b18': ART(
    'Kamu bisa mendokumentasikan proyek ML agar dapat direproduksi dan dipahami orang lain.',
    `<h3>Dokumentasi dan reproduksibilitas</h3>
<p>Catat: tujuan, sumber dan versi data, langkah prapemrosesan, algoritma dan hyperparameter, seed acak, metrik, keterbatasan, serta versi pustaka (<code>pip freeze</code>). Rangkuman ini sering disebut <b>model card</b>.</p>
<pre class="run"><code>kartu = {"model": "Random Forest", "metrik": "F1 = 0.91", "data": "pelanggan_2024.csv"}
print("\\n".join(f"{k}: {v}" for k, v in kartu.items()))</code></pre>`,
    ['Dokumentasikan tujuan, data, prapemrosesan, model, hyperparameter, seed, dan metrik.', 'Catat versi pustaka agar hasil bisa direproduksi.', 'Model card merangkum penggunaan dan keterbatasan model.'],
    '<p>Tulis <code>model_card(info)</code> yang mengubah dictionary menjadi teks berisi baris <code>kunci: nilai</code> (urutan dictionary) dipisah baris baru, tanpa baris baru di akhir.</p>',
    'def model_card(info):\n    return ""\n\nprint(model_card({"a": 1}))\n',
    'def model_card(info):\n    return "\\n".join(f"{k}: {v}" for k, v in info.items())\n\nprint(model_card({"a": 1}))\n',
    'assert model_card({"model": "RF", "f1": 0.91}) == "model: RF\\nf1: 0.91"\nassert model_card({}) == ""'),

  'k4-m2-b19': UJI('Machine Learning Workflow', [
    ['Langkah pertama proyek ML yang benar adalah...', ['Memilih algoritma terbaru', 'Merumuskan masalah dan ukuran keberhasilan', 'Melatih model', 'Menyimpan model'], 1, 'Proyek harus dimulai dari keputusan yang dibantu, target, dan ukuran keberhasilan, bukan dari algoritma.'],
    ['Untuk mengisi nilai kosong pada data berpencilan, pilihan yang lebih aman adalah...', ['Rata-rata', 'Median', 'Maksimum', 'Nol selalu'], 1, 'Median tidak mudah tertarik pencilan seperti rata-rata.'],
    ['Pencilan menurut aturan IQR berada di luar...', ['Q1 sampai Q3', 'Q1 - 1.5 IQR sampai Q3 + 1.5 IQR', 'Rata-rata plus minus 1', 'Min sampai maks'], 1, 'Batas bawah Q1 - 1.5 IQR dan batas atas Q3 + 1.5 IQR dipakai untuk menandai pencilan.'],
    ['Fitur kategori kota tanpa urutan sebaiknya diubah dengan...', ['Memberi angka 1, 2, 3', 'One-hot encoding', 'Dihapus selalu', 'Dikuadratkan'], 1, 'One-hot tidak menimbulkan urutan semu antar kategori.'],
    ['Mengapa parameter scaling dihitung dari data latih saja?', ['Agar lebih cepat', 'Agar tidak terjadi kebocoran informasi dari data uji', 'Karena data uji tidak boleh diskalakan', 'Tidak ada alasan'], 1, 'Memakai statistik data uji saat latihan membocorkan informasi sehingga skor uji terlalu optimistis.'],
    ['Stratified split berguna terutama ketika...', ['Data sangat sedikit fitur', 'Kelas tidak seimbang', 'Target berupa angka', 'Tidak ada target'], 1, 'Stratifikasi menjaga proporsi kelas sama di data latih dan uji.'],
    ['Keuntungan k-fold cross-validation adalah...', ['Skor lebih stabil dari satu pembagian', 'Tanpa data uji', 'Selalu lebih cepat', 'Menghapus pencilan'], 0, 'Rata-rata dari k percobaan mengurangi pengaruh kebetulan satu pembagian.'],
    ['Untuk skrining penyakit serius, metrik yang paling diutamakan biasanya...', ['Presisi', 'Recall', 'Waktu latih', 'Jumlah fitur'], 1, 'Melewatkan pasien sakit (false negative) berbahaya, jadi recall dikejar.'],
    ['Manfaat utama Pipeline adalah...', ['Menambah fitur otomatis', 'Menggabungkan prapemrosesan dan model serta mencegah kebocoran data', 'Mengganti data uji', 'Mempercepat internet'], 1, 'Pipeline memastikan semua langkah belajar dari data latih saja dan diterapkan sama pada data baru.'],
    ['Data drift berarti...', ['Model rusak karena listrik', 'Distribusi data di dunia nyata berubah sehingga performa bisa menurun', 'Data bertambah banyak', 'Fitur dihapus'], 1, 'Perubahan distribusi data membuat model yang tadinya akurat menjadi kurang akurat tanpa disadari.'],
  ]),
});
