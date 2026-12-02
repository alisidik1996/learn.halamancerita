// Kelas 6 (Matematika untuk Data Science), Modul 0: Persiapan Belajar (8 artikel singkat).
Object.assign(window.MATERI, {
  'k6-m0-b1': ART(
    'Kamu tahu apa yang dipelajari di kelas Matematika untuk Data Science dan bagaimana ia terhubung dengan pekerjaan data.',
    `<h3>Matematika sebagai bahasa data</h3>
<p>Statistik menjelaskan data, probabilitas mengukur ketidakpastian, aljabar linear menyusun data sebagai vektor dan matriks, dan kalkulus menjelaskan bagaimana model belajar. Kelas ini membahas keempatnya lewat kode Python, bukan hanya rumus.</p>
<pre class="run"><code>import numpy as np
x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print(x.mean(), x.std())</code></pre>`,
    ['Statistik, probabilitas, aljabar linear, dan kalkulus adalah empat pilar.', 'Setiap konsep dipelajari lewat kode Python.', 'Tujuannya memahami cara kerja model, bukan menghafal rumus.'],
    '<p>Hitung rata-rata ke <code>rata</code> dan simpangan baku populasi ke <code>sd</code> dari <code>x</code> memakai NumPy (float).</p>',
    'import numpy as np\n\nx = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nrata = sd = None\nprint(rata, sd)\n',
    'import numpy as np\n\nx = np.array([2, 4, 4, 4, 5, 5, 7, 9])\nrata = float(x.mean())\nsd = float(x.std())\nprint(rata, sd)\n',
    'assert rata == 5.0 and sd == 2.0'),

  'k6-m0-b2': ART(
    'Kamu memahami mengapa matematika penting untuk data scientist dan bisa memetakan topik ke kegunaannya.',
    `<h3>Dari topik ke kegunaan</h3>
<ul><li><b>Statistik deskriptif</b>: meringkas data.</li><li><b>Probabilitas</b>: menghitung ketidakpastian dan risiko.</li><li><b>Statistik inferensial</b>: menarik kesimpulan populasi dari sampel, termasuk A/B testing.</li><li><b>Aljabar linear</b>: representasi data dan dasar PCA dan jaringan saraf.</li><li><b>Kalkulus</b>: optimasi model (gradient descent).</li></ul>
<pre class="run"><code>PETA = {"statistik": "meringkas data", "probabilitas": "mengukur ketidakpastian", "kalkulus": "optimasi model"}
print(PETA["kalkulus"])</code></pre>`,
    ['Tiap cabang matematika punya kegunaan langsung dalam data science.', 'Statistik inferensial mendasari A/B testing.', 'Aljabar linear dan kalkulus mendasari model dan pelatihannya.'],
    '<p>Tulis <code>kegunaan(topik)</code> yang mengembalikan: <code>"statistik"</code> menjadi <code>"meringkas data"</code>, <code>"probabilitas"</code> menjadi <code>"mengukur ketidakpastian"</code>, <code>"aljabar linear"</code> menjadi <code>"representasi data"</code>, <code>"kalkulus"</code> menjadi <code>"optimasi model"</code>, dan <code>"-"</code> untuk lainnya.</p>',
    'def kegunaan(topik):\n    return None\n\nprint(kegunaan("kalkulus"))\n',
    'def kegunaan(topik):\n    return {"statistik": "meringkas data", "probabilitas": "mengukur ketidakpastian", "aljabar linear": "representasi data", "kalkulus": "optimasi model"}.get(topik, "-")\n\nprint(kegunaan("kalkulus"))\n',
    'assert kegunaan("statistik") == "meringkas data" and kegunaan("aljabar linear") == "representasi data"\nassert kegunaan("kalkulus") == "optimasi model" and kegunaan("sejarah") == "-"'),

  'k6-m0-b3': ART(
    'Kamu mengenal pustaka matematika Python: math, NumPy, dan SciPy.',
    `<h3>Alat hitung</h3>
<ul><li><code>math</code>: fungsi dasar untuk angka tunggal.</li><li><b>NumPy</b>: array dan aljabar linear.</li><li><b>SciPy</b>: statistik, distribusi, uji hipotesis, dan optimasi (<code>scipy.stats</code>).</li></ul>
<pre class="run"><code>import math
import numpy as np
from scipy import stats
print(math.sqrt(16), np.linalg.norm([3, 4]), round(stats.norm.cdf(0), 2))</code></pre>`,
    ['math untuk angka tunggal, NumPy untuk array dan aljabar linear, SciPy untuk statistik.', 'scipy.stats menyediakan distribusi dan uji hipotesis.', 'Pustaka ini dimuat otomatis saat diimpor di editor.'],
    '<p>Hitung dengan SciPy peluang kumulatif normal standar <code>norm.cdf(1.96)</code> dibulatkan 3 desimal ke <code>p</code>.</p>',
    'from scipy import stats\n\np = None\nprint(p)\n',
    'from scipy import stats\n\np = round(float(stats.norm.cdf(1.96)), 3)\nprint(p)\n',
    'assert p == 0.975'),

  'k6-m0-b4': ART(
    'Kamu bisa membaca notasi sigma (penjumlahan) dan pi (perkalian) dan menerjemahkannya ke kode.',
    `<h3>Notasi</h3>
<p>Simbol Σ berarti "jumlahkan": Σ x_i = x_1 + x_2 + ... + x_n. Rata-rata = (1/n) Σ x_i. Simbol Π berarti "kalikan". Dalam kode, Σ menjadi <code>sum(...)</code> atau perulangan, dan Π menjadi <code>math.prod</code>.</p>
<pre class="run"><code>import math
x = [3, 5, 8]
print(sum(x) / len(x), math.prod(x), sum(v ** 2 for v in x))</code></pre>`,
    ['Σ berarti jumlahkan dan Π berarti kalikan.', 'Σ menjadi sum() dan Π menjadi math.prod di Python.', 'Rata-rata adalah Σ x_i dibagi n.'],
    '<p>Tulis <code>jumlah_kuadrat(x)</code> yang menghitung Σ x_i² dan <code>produk(x)</code> yang menghitung Π x_i.</p>',
    'def jumlah_kuadrat(x):\n    return 0\n\ndef produk(x):\n    return 0\n\nprint(jumlah_kuadrat([1, 2]))\n',
    'import math\n\ndef jumlah_kuadrat(x):\n    return sum(v ** 2 for v in x)\n\ndef produk(x):\n    return math.prod(x)\n\nprint(jumlah_kuadrat([1, 2]))\n',
    'assert jumlah_kuadrat([3, 5, 8]) == 98 and produk([3, 5, 8]) == 120\nassert jumlah_kuadrat([]) == 0 and produk([]) == 1'),

  'k6-m0-b5': ART(
    'Kamu bisa memahami fungsi sebagai aturan masukan-keluaran dan menggambarnya.',
    `<h3>Fungsi</h3>
<p>Fungsi memetakan tiap masukan x ke satu keluaran f(x), misalnya <code>f(x) = 2x + 1</code> (garis) atau <code>f(x) = x²</code> (parabola). Model ML pada dasarnya adalah fungsi dengan parameter. Kita memeriksa fungsi dengan menghitung nilainya pada banyak titik.</p>
<pre class="run"><code>import numpy as np
x = np.linspace(-2, 2, 5)
print(x, 2 * x + 1, x ** 2)</code></pre>`,
    ['Fungsi memetakan setiap masukan ke satu keluaran.', 'Model ML adalah fungsi dengan parameter.', 'Periksa fungsi dengan menghitung nilainya pada banyak titik.'],
    '<p>Tulis <code>nilai_fungsi(a, b, xs)</code> yang mengembalikan list <code>a * x + b</code> untuk tiap <code>x</code> di <code>xs</code>.</p>',
    'def nilai_fungsi(a, b, xs):\n    return []\n\nprint(nilai_fungsi(2, 1, [0, 1]))\n',
    'def nilai_fungsi(a, b, xs):\n    return [a * x + b for x in xs]\n\nprint(nilai_fungsi(2, 1, [0, 1]))\n',
    'assert nilai_fungsi(2, 1, [-2, 0, 3]) == [-3, 1, 7]\nassert nilai_fungsi(1, 0, []) == []'),

  'k6-m0-b6': ART(
    'Kamu bisa memakai eksponen dan logaritma yang sering muncul dalam data science.',
    `<h3>Eksponen dan logaritma</h3>
<p>Logaritma adalah kebalikan eksponen: <code>log_b(y) = x</code> berarti <code>b^x = y</code>. Logaritma mengubah perkalian menjadi penjumlahan, memampatkan skala besar (data miring), dan muncul dalam entropi, likelihood, dan fungsi loss. Bilangan e (sekitar 2.718) adalah dasar logaritma natural <code>ln</code>.</p>
<pre class="run"><code>import math
print(2 ** 10, math.log2(1024), math.log10(1000), round(math.log(math.e), 1), round(math.exp(1), 3))</code></pre>`,
    ['Logaritma adalah kebalikan eksponen.', 'Log mengubah perkalian menjadi penjumlahan dan memampatkan skala besar.', 'ln memakai bilangan e sebagai dasar.'],
    '<p>Tulis <code>berapa_kali_dibagi_dua(n)</code> yang mengembalikan berapa kali <code>n</code> bisa dibagi dua (pembagian bulat) sampai menjadi 1, tanpa perulangan, memakai <code>math.log2</code> dan <code>int</code>. Untuk <code>n = 1</code> hasilnya 0.</p>',
    'import math\n\ndef berapa_kali_dibagi_dua(n):\n    return 0\n\nprint(berapa_kali_dibagi_dua(8))\n',
    'import math\n\ndef berapa_kali_dibagi_dua(n):\n    return int(math.log2(n))\n\nprint(berapa_kali_dibagi_dua(8))\n',
    'assert [berapa_kali_dibagi_dua(n) for n in [1, 2, 8, 1000]] == [0, 1, 3, 9]'),

  'k6-m0-b7': ART(
    'Kamu tahu cara belajar matematika yang efektif: mengerjakan, memvisualisasikan, dan mengodekan.',
    `<h3>Cara belajar</h3>
<ul><li><b>Kerjakan contoh kecil dengan tangan</b> sebelum memakai kode.</li><li><b>Visualisasikan</b>: grafik membuat rumus terasa nyata.</li><li><b>Kodekan</b> rumus untuk memeriksa pemahamanmu.</li><li><b>Simulasi</b> untuk membangun intuisi probabilitas.</li></ul>
<pre class="run"><code>import random
random.seed(1)
koin = [random.choice("HT") for _ in range(1000)]
print(koin.count("H") / 1000)</code></pre>`,
    ['Kerjakan contoh kecil dengan tangan, lalu periksa dengan kode.', 'Visualisasi dan simulasi membangun intuisi.', 'Mengodekan rumus memeriksa pemahaman.'],
    '<p>Tulis <code>proporsi_kepala(n, seed)</code> yang melempar koin <code>n</code> kali dengan <code>random.Random(seed).choice("HT")</code> dan mengembalikan proporsi "H".</p>',
    'import random\n\ndef proporsi_kepala(n, seed):\n    return 0.0\n\nprint(proporsi_kepala(10, 0))\n',
    'import random\n\ndef proporsi_kepala(n, seed):\n    rng = random.Random(seed)\n    return sum(rng.choice("HT") == "H" for _ in range(n)) / n\n\nprint(proporsi_kepala(10, 0))\n',
    'a = proporsi_kepala(10000, 3)\nassert 0.47 < a < 0.53 and a == proporsi_kepala(10000, 3)'),

  'k6-m0-b8': ART(
    'Kamu bisa menyusun rencana belajar mingguan untuk kelas ini.',
    `<h3>Rencana</h3>
<p>Kelas ini sekitar 70 jam. Matematika butuh pengulangan, jadi jadwalkan sesi pendek sering, dan sisakan waktu untuk proyek akhir. Tambahkan cadangan 20 persen.</p>
<pre class="run"><code>import math
minggu = math.ceil(70 / 6)
print(minggu, math.ceil(minggu * 1.2))</code></pre>`,
    ['Kelas ini sekitar 70 jam.', 'Jadwalkan sesi pendek yang sering karena matematika butuh pengulangan.', 'Sisakan waktu proyek akhir dan cadangan 20 persen.'],
    '<p>Dengan <code>per_minggu = 7</code>, hitung <code>minggu</code> dan <code>dengan_cadangan</code> untuk 70 jam (cadangan = minggu x 1.2 dibulatkan ke atas).</p>',
    'import math\n\nper_minggu = 7\nminggu = dengan_cadangan = None\nprint(minggu, dengan_cadangan)\n',
    'import math\n\nper_minggu = 7\nminggu = math.ceil(70 / per_minggu)\ndengan_cadangan = math.ceil(minggu * 1.2)\nprint(minggu, dengan_cadangan)\n',
    'assert minggu == 10 and dengan_cadangan == 12'),
});
