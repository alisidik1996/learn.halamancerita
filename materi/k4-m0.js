// Kelas 4 (Machine Learning untuk Pemula), Modul 0: Persiapan Belajar (7 artikel singkat).
Object.assign(window.MATERI, {
  'k4-m0-b1': ART(
    'Kamu tahu apa yang akan dipelajari di kelas Machine Learning ini dan apa yang perlu disiapkan.',
    `<h3>Selamat datang</h3>
<p>Machine learning (ML) adalah cara membuat komputer belajar pola dari data, lalu memakai pola itu untuk memprediksi hal baru. Rekomendasi film, filter spam, dan perkiraan harga rumah semuanya memakai ML. Kelas ini membawamu dari konsep dasar sampai membangun, mengevaluasi, dan menyetel model dengan scikit-learn.</p>
<h3>Peta kelas</h3>
<ul><li>Konsep dasar dan alur kerja ML.</li><li>Klasifikasi, regresi, dan clustering.</li><li>Feature engineering, overfitting, dan hyperparameter tuning.</li><li>Proyek akhir yang kamu simpan di portofolio.</li></ul>
<pre class="run"><code>modul = ["Konsep", "Workflow", "Klasifikasi", "Regresi", "Clustering", "Feature Engineering", "Overfitting", "Tuning"]
for no, nama in enumerate(modul, start=1):
    print(no, nama)</code></pre>`,
    ['ML membuat komputer belajar pola dari data untuk memprediksi hal baru.', 'Kelas ini mencakup klasifikasi, regresi, clustering, feature engineering, overfitting, dan tuning.', 'Kamu mengakhiri kelas dengan sebuah proyek untuk portofolio.'],
    '<p>Hitung jumlah modul inti di list <code>modul</code> ke variabel <code>jumlah</code>, dan simpan modul terakhir ke <code>terakhir</code>.</p>',
    'modul = ["Konsep", "Workflow", "Klasifikasi", "Regresi", "Clustering"]\njumlah = None\nterakhir = None\nprint(jumlah, terakhir)\n',
    'modul = ["Konsep", "Workflow", "Klasifikasi", "Regresi", "Clustering"]\njumlah = len(modul)\nterakhir = modul[-1]\nprint(jumlah, terakhir)\n',
    'assert jumlah == 5 and terakhir == "Clustering"'),

  'k4-m0-b2': ART(
    'Kamu tahu cara belajar ML yang efektif: eksperimen kecil, baca hasil, dan ulangi.',
    `<h3>Belajar ML itu eksperimen</h3>
<p>Pola belajar yang disarankan: baca konsepnya, jalankan contoh, ubah satu hal (misalnya jumlah data atau parameter), lalu amati bagaimana hasilnya berubah. ML penuh dengan "mengapa hasilnya begini?", dan menjawabnya lewat percobaan membangun intuisi lebih cepat daripada menghafal rumus.</p>
<ul><li>Catat hipotesis sebelum menjalankan: apa yang kamu kira akan terjadi?</li><li>Ubah <b>satu</b> hal per percobaan agar penyebabnya jelas.</li><li>Kunci angka acak (<code>seed</code>) supaya hasil bisa diulang.</li></ul>
<pre class="run"><code>import numpy as np
rng = np.random.default_rng(42)
print(rng.integers(1, 100, size=5))
rng = np.random.default_rng(42)
print(rng.integers(1, 100, size=5))   # sama persis karena seed sama</code></pre>`,
    ['Belajar ML paling efektif lewat eksperimen kecil dan membaca hasilnya.', 'Ubah satu hal per percobaan agar penyebab perubahan jelas.', 'Kunci seed agar hasil bisa diulang dan dibandingkan.'],
    '<p>Tulis fungsi <code>acak_tetap(seed)</code> yang mengembalikan list 3 bilangan bulat acak 1 sampai 99 memakai <code>np.random.default_rng(seed)</code> dan <code>integers</code>. Seed sama harus menghasilkan list sama.</p>',
    'import numpy as np\n\ndef acak_tetap(seed):\n    return []\n\nprint(acak_tetap(1))\n',
    'import numpy as np\n\ndef acak_tetap(seed):\n    rng = np.random.default_rng(seed)\n    return [int(x) for x in rng.integers(1, 100, size=3)]\n\nprint(acak_tetap(1))\n',
    'a = acak_tetap(7)\nassert len(a) == 3 and all(1 <= x <= 99 for x in a)\nassert a == acak_tetap(7)\nassert all(type(x) is int for x in a)'),

  'k4-m0-b3': ART(
    'Kamu mengenal pustaka utama untuk ML di Python dan fungsi masing-masing.',
    `<h3>Tumpukan pustaka ML</h3>
<ul>
<li><b>NumPy</b>: array dan hitungan numerik cepat.</li>
<li><b>pandas</b>: tabel data (DataFrame).</li>
<li><b>matplotlib</b>: grafik.</li>
<li><b>scikit-learn</b>: algoritma ML, pembagian data, evaluasi, dan tuning dengan antarmuka seragam.</li>
</ul>
<p>Semuanya bisa dijalankan di editor ini; pustaka akan dimuat otomatis saat pertama kali diimpor.</p>
<pre class="run"><code>import numpy as np
import sklearn
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4]])
y = np.array([2, 4, 6, 8])
model = LinearRegression().fit(X, y)
print(model.predict([[5]]))</code></pre>`,
    ['NumPy untuk hitungan, pandas untuk tabel, matplotlib untuk grafik, scikit-learn untuk model.', 'Antarmuka scikit-learn seragam: buat model, fit, lalu predict.', 'Pustaka dimuat otomatis saat diimpor di editor ini.'],
    '<p>Latih <code>LinearRegression</code> pada <code>X = [[1],[2],[3]]</code> dan <code>y = [3,6,9]</code>, lalu simpan prediksi untuk input 10 (angka bulat) di <code>prediksi</code>.</p>',
    'from sklearn.linear_model import LinearRegression\n\nX = [[1], [2], [3]]\ny = [3, 6, 9]\nprediksi = None\nprint(prediksi)\n',
    'from sklearn.linear_model import LinearRegression\n\nX = [[1], [2], [3]]\ny = [3, 6, 9]\nmodel = LinearRegression().fit(X, y)\nprediksi = round(float(model.predict([[10]])[0]))\nprint(prediksi)\n',
    'assert prediksi == 30'),

  'k4-m0-b4': ART(
    'Kamu mengenal dataset yang dipakai sepanjang kelas dan cara memuatnya.',
    `<h3>Dataset bawaan scikit-learn</h3>
<p>Kita memakai dataset kecil yang sudah ada di scikit-learn: <b>iris</b> (jenis bunga), <b>breast cancer</b> (diagnosis), dan data buatan. Dataset kecil memudahkan kita fokus pada konsep. Setiap dataset punya <code>data</code> (fitur) dan <code>target</code> (label).</p>
<pre class="run"><code>from sklearn.datasets import load_iris

iris = load_iris()
print(iris.data.shape, iris.target.shape)
print(iris.feature_names)
print(list(iris.target_names))
print(iris.data[0], iris.target[0])</code></pre>`,
    ['Dataset bawaan scikit-learn kecil dan siap pakai.', 'Atribut data berisi fitur dan target berisi label.', 'feature_names dan target_names menjelaskan isi kolom dan kelas.'],
    '<p>Muat <code>load_iris()</code>. Simpan jumlah sampel di <code>n_sampel</code>, jumlah fitur di <code>n_fitur</code>, dan jumlah kelas unik di <code>n_kelas</code>.</p>',
    'from sklearn.datasets import load_iris\n\niris = load_iris()\nn_sampel = n_fitur = n_kelas = None\nprint(n_sampel, n_fitur, n_kelas)\n',
    'from sklearn.datasets import load_iris\n\niris = load_iris()\nn_sampel, n_fitur = iris.data.shape\nn_kelas = len(set(iris.target))\nprint(n_sampel, n_fitur, n_kelas)\n',
    'assert (n_sampel, n_fitur, n_kelas) == (150, 4, 3)'),

  'k4-m0-b5': ART(
    'Kamu bisa memakai NumPy untuk menyimpan dan mengolah data fitur sebagai array.',
    `<h3>Data ML adalah array</h3>
<p>Hampir semua algoritma ML menerima data berbentuk array dua dimensi: <b>baris = sampel</b>, <b>kolom = fitur</b>. Label disimpan sebagai array satu dimensi.</p>
<pre class="run"><code>import numpy as np

X = np.array([[170, 65], [160, 50], [180, 80]])   # tinggi, berat
print(X.shape)            # (3, 2): 3 sampel, 2 fitur
print(X.mean(axis=0))     # rata-rata tiap fitur
print(X[:, 0])            # semua nilai fitur pertama</code></pre>`,
    ['Data fitur berbentuk array 2D: baris untuk sampel dan kolom untuk fitur.', 'axis=0 meringkas per kolom (per fitur).', 'Slicing X[:, j] mengambil satu fitur.'],
    '<p>Dari array <code>X</code>, simpan rata-rata tiap kolom sebagai list Python (dibulatkan 1 desimal) di <code>rata</code>.</p>',
    'import numpy as np\n\nX = np.array([[170, 65], [160, 50], [180, 80]])\nrata = None\nprint(rata)\n',
    'import numpy as np\n\nX = np.array([[170, 65], [160, 50], [180, 80]])\nrata = [round(float(v), 1) for v in X.mean(axis=0)]\nprint(rata)\n',
    'assert rata == [170.0, 65.0]'),

  'k4-m0-b6': ART(
    'Kamu tahu bekal matematika minimal untuk ML dan bisa menghitung jarak dan rata-rata dengan kode.',
    `<h3>Matematika yang dibutuhkan</h3>
<p>Kamu tidak perlu jago matematika untuk mulai. Cukup paham: rata-rata dan simpangan baku, jarak antar titik, persamaan garis, dan sedikit peluang. Modul-modul berikut memperkenalkannya saat dibutuhkan, dan Kelas 6 membahasnya mendalam.</p>
<pre class="run"><code>import numpy as np

a = np.array([1, 2])
b = np.array([4, 6])
print(np.linalg.norm(a - b))     # jarak Euclid = 5.0
print(np.mean([2, 4, 6]), np.std([2, 4, 6]))</code></pre>`,
    ['Bekal dasar: rata-rata, simpangan baku, jarak, persamaan garis, dan peluang.', 'Jarak Euclid dihitung dengan norma selisih dua vektor.', 'Matematika diperkenalkan saat dibutuhkan, dan dibahas mendalam di Kelas 6.'],
    '<p>Tulis fungsi <code>jarak(a, b)</code> yang mengembalikan jarak Euclid dua titik (list angka sama panjang) sebagai float.</p>',
    'import numpy as np\n\ndef jarak(a, b):\n    return 0.0\n\nprint(jarak([1, 2], [4, 6]))\n',
    'import numpy as np\n\ndef jarak(a, b):\n    return float(np.linalg.norm(np.array(a) - np.array(b)))\n\nprint(jarak([1, 2], [4, 6]))\n',
    'assert jarak([1, 2], [4, 6]) == 5.0\nassert jarak([0, 0, 0], [1, 2, 2]) == 3.0\nassert jarak([3], [3]) == 0.0'),

  'k4-m0-b7': ART(
    'Kamu bisa menyusun rencana belajar yang realistis untuk menyelesaikan kelas ini.',
    `<h3>Rencana belajar</h3>
<p>Kelas ini berdurasi sekitar 90 jam. Bagi menjadi target mingguan, sisakan waktu untuk proyek akhir, dan beri cadangan 20 persen untuk minggu yang meleset. Ukur kemajuan dari model yang bisa kamu bangun, bukan dari jam belajar.</p>
<pre class="run"><code>import math
total_jam, per_minggu = 90, 8
minggu = math.ceil(total_jam / per_minggu)
print(minggu, "minggu;", math.ceil(minggu * 1.2), "minggu dengan cadangan")</code></pre>`,
    ['Kelas ini sekitar 90 jam, jadi bagi menjadi target mingguan.', 'Tambahkan cadangan sekitar 20 persen untuk minggu yang meleset.', 'Ukur kemajuan dari model yang bisa kamu bangun.'],
    '<p>Dengan <code>total_jam = 90</code> dan <code>per_minggu = 6</code>, hitung <code>minggu</code> (dibulatkan ke atas) dan <code>minggu_cadangan</code> (minggu dikali 1.2, dibulatkan ke atas).</p>',
    'import math\n\ntotal_jam, per_minggu = 90, 6\nminggu = minggu_cadangan = None\nprint(minggu, minggu_cadangan)\n',
    'import math\n\ntotal_jam, per_minggu = 90, 6\nminggu = math.ceil(total_jam / per_minggu)\nminggu_cadangan = math.ceil(minggu * 1.2)\nprint(minggu, minggu_cadangan)\n',
    'assert minggu == 15 and minggu_cadangan == 18'),
});
