// Kelas 7 (Penerapan Data Science), Modul 7: Pengolahan Big Data dengan PySpark (7 artikel + 1 ujian).
// Catatan: PySpark tidak tersedia di editor browser. Contoh kode Spark ditampilkan sebagai referensi, latihan memakai Python murni yang meniru konsepnya.
Object.assign(window.MATERI, {
  'k7-m7-b1': ART(
    'Kamu memahami mengapa big data butuh pemrosesan terdistribusi dan bagaimana Spark membagi pekerjaan ke partisi.',
    `<h3>Mengapa Spark</h3>
<p>Satu komputer punya batas memori dan prosesor. Ketika data mencapai puluhan gigabita sampai terabita, pandas tidak lagi muat. <b>Apache Spark</b> membagi data menjadi <b>partisi</b> dan memprosesnya paralel di banyak mesin (<i>executor</i>) yang dikoordinasi oleh satu <i>driver</i>. Hasil antara disimpan di memori sehingga lebih cepat daripada pendahulunya, Hadoop MapReduce, yang menulis ke disk di tiap tahap.</p>
<p>Aturan praktis: ukuran partisi sekitar 128 MB. Terlalu sedikit partisi membuat sebagian mesin menganggur, terlalu banyak membuat overhead penjadwalan.</p>
<pre><code># Referensi (PySpark, tidak dijalankan di editor ini)
from pyspark.sql import SparkSession
spark = SparkSession.builder.appName("latihan").getOrCreate()
df = spark.read.parquet("s3://bucket/transaksi/")
print(df.rdd.getNumPartitions())</code></pre>
<pre class="run"><code>import math
print(math.ceil(1000 / 128))</code></pre>`,
    ['Spark membagi data ke partisi dan memprosesnya paralel di banyak mesin.', 'Driver mengoordinasi, executor mengerjakan.', 'Ukuran partisi sekitar 128 MB adalah titik awal yang wajar.'],
    '<p>Tulis <code>jumlah_partisi(ukuran_mb, ukuran_partisi_mb=128)</code> yang mengembalikan jumlah partisi (dibulatkan ke atas).</p>',
    'import math\n\ndef jumlah_partisi(ukuran_mb, ukuran_partisi_mb=128):\n    return 0\n\nprint(jumlah_partisi(1000))\n',
    'import math\n\ndef jumlah_partisi(ukuran_mb, ukuran_partisi_mb=128):\n    return math.ceil(ukuran_mb / ukuran_partisi_mb)\n\nprint(jumlah_partisi(1000))\n',
    'assert jumlah_partisi(1000) == 8\nassert jumlah_partisi(128) == 1\nassert jumlah_partisi(129) == 2\nassert jumlah_partisi(1000, 100) == 10'),

  'k7-m7-b2': ART(
    'Kamu memahami DataFrame Spark sebagai tabel terdistribusi dengan skema dan bisa meniru konsep baris-kolomnya.',
    `<h3>DataFrame Spark</h3>
<p>DataFrame Spark mirip tabel pandas: baris dan kolom bernama dengan <b>skema</b> bertipe, tetapi datanya tersebar di banyak partisi. Spark mengoptimalkan rencana eksekusi lewat Catalyst, sehingga lebih baik memakai operasi DataFrame bawaan daripada fungsi Python buatan sendiri. Tiap baris berupa objek <code>Row</code> yang bisa diakses seperti dict.</p>
<pre><code># Referensi (PySpark)
data = [("Ani", 25), ("Budi", 30)]
df = spark.createDataFrame(data, ["nama", "umur"])
df.filter(df.umur &gt; 26).show()</code></pre>
<pre class="run"><code>kolom = ["nama", "umur"]
print(dict(zip(kolom, ("Ani", 25))))</code></pre>`,
    ['DataFrame Spark adalah tabel terdistribusi dengan skema bertipe.', 'Operasi DataFrame bawaan dioptimalkan Catalyst, lebih baik daripada fungsi Python buatan.', 'Tiap baris adalah objek Row yang bisa diakses seperti dict.'],
    '<p>Tulis <code>ke_baris(kolom, data)</code> yang menerima list nama kolom dan list tuple data, lalu mengembalikan list dict (satu dict per baris).</p>',
    'def ke_baris(kolom, data):\n    return []\n\nprint(ke_baris(["nama", "umur"], [("Ani", 25)]))\n',
    'def ke_baris(kolom, data):\n    return [dict(zip(kolom, baris)) for baris in data]\n\nprint(ke_baris(["nama", "umur"], [("Ani", 25)]))\n',
    'assert ke_baris(["nama", "umur"], [("Ani", 25), ("Budi", 30)]) == [{"nama": "Ani", "umur": 25}, {"nama": "Budi", "umur": 30}]\nassert ke_baris(["a"], []) == []'),

  'k7-m7-b3': ART(
    'Kamu memahami evaluasi lazy Spark: transformation hanya mencatat rencana, action yang menjalankannya.',
    `<h3>Transformation dan action</h3>
<p>Spark menunda eksekusi. <b>Transformation</b> (<code>filter</code>, <code>select</code>, <code>withColumn</code>, <code>join</code>) hanya menambah langkah ke rencana. <b>Action</b> (<code>count</code>, <code>show</code>, <code>collect</code>, <code>write</code>) memicu eksekusi seluruh rencana. Keuntungan: Spark bisa menggabungkan dan menata ulang langkah demi efisiensi. Akibatnya, kesalahan sering baru muncul saat action dipanggil, dan memanggil action berulang tanpa <code>cache()</code> menghitung ulang semuanya.</p>
<p>Generator Python bekerja dengan prinsip serupa:</p>
<pre class="run"><code>g = (x * 2 for x in [1, -1, 3] if x > 0)
print(type(g).__name__)
print(list(g))</code></pre>`,
    ['Transformation hanya mencatat rencana, action memicu eksekusi.', 'Evaluasi lazy memungkinkan optimasi, tetapi menunda munculnya galat.', 'Gunakan cache() bila hasil antara dipakai berulang.'],
    '<p>Tulis <code>pipa_lazy(data)</code> yang mengembalikan <b>generator</b> (bukan list) berisi <code>x * 2</code> untuk tiap <code>x &gt; 0</code> di <code>data</code>. Tidak ada pekerjaan yang dilakukan sebelum generator dikonsumsi.</p>',
    'def pipa_lazy(data):\n    return list(data)\n\nprint(pipa_lazy([1, -1, 3]))\n',
    'def pipa_lazy(data):\n    return (x * 2 for x in data if x > 0)\n\nprint(list(pipa_lazy([1, -1, 3])))\n',
    'import inspect\ng = pipa_lazy([1, -1, 3, 0, 5])\nassert inspect.isgenerator(g)\nassert list(g) == [2, 6, 10]\nassert list(pipa_lazy([])) == []'),

  'k7-m7-b4': ART(
    'Kamu bisa meniru groupBy dan agg: mengelompokkan data lalu meringkasnya.',
    `<h3>groupBy dan agg</h3>
<p>Agregasi adalah operasi yang paling sering dijalankan di Spark. Di balik layar Spark mengagregasi parsial di tiap partisi, lalu mengacak (<i>shuffle</i>) hasil parsial berdasarkan kunci dan menggabungkannya. Shuffle mahal karena memindahkan data antar mesin, jadi kurangi data (filter dan select dulu) sebelum agregasi.</p>
<pre><code># Referensi (PySpark)
from pyspark.sql import functions as F
df.groupBy("kota").agg(F.count("*").alias("n"), F.sum("total").alias("omzet"))</code></pre>
<pre class="run"><code>from collections import defaultdict
hasil = defaultdict(lambda: [0, 0])
for kota, total in [("A", 10), ("A", 5), ("B", 7)]:
    hasil[kota][0] += 1
    hasil[kota][1] += total
print(dict(hasil))</code></pre>`,
    ['groupBy lalu agg meringkas data per kunci.', 'Agregasi memicu shuffle antar mesin yang mahal.', 'Kurangi data (filter, select) sebelum agregasi.'],
    '<p>Tulis <code>group_agg(rows, kunci, nilai)</code> yang menerima list dict, lalu mengembalikan dict <code>{nilai_kunci: (jumlah_baris, total_nilai)}</code>.</p>',
    'def group_agg(rows, kunci, nilai):\n    return {}\n\nprint(group_agg([{"k": "A", "v": 1}], "k", "v"))\n',
    'def group_agg(rows, kunci, nilai):\n    hasil = {}\n    for r in rows:\n        n, t = hasil.get(r[kunci], (0, 0))\n        hasil[r[kunci]] = (n + 1, t + r[nilai])\n    return hasil\n\nprint(group_agg([{"k": "A", "v": 1}], "k", "v"))\n',
    'rows = [{"kota": "A", "total": 10}, {"kota": "A", "total": 5}, {"kota": "B", "total": 7}]\nassert group_agg(rows, "kota", "total") == {"A": (2, 15), "B": (1, 7)}\nassert group_agg([], "kota", "total") == {}'),

  'k7-m7-b5': ART(
    'Kamu memahami partisi dan join terdistribusi serta bisa meniru hash partitioning dan inner join.',
    `<h3>Partisi dan join</h3>
<p>Untuk menggabungkan dua tabel besar, baris dengan kunci sama harus berada di mesin yang sama. Spark melakukannya dengan <b>hash partitioning</b>: <code>partisi = hash(kunci) mod jumlah_partisi</code>, sehingga kunci yang sama selalu mendarat di partisi yang sama. Bila salah satu tabel kecil, gunakan <b>broadcast join</b> yang mengirim tabel kecil ke semua mesin sehingga shuffle tabel besar dihindari. Kunci yang sangat tidak merata (<i>skew</i>) membuat satu partisi jauh lebih berat daripada lainnya.</p>
<pre><code># Referensi (PySpark)
from pyspark.sql.functions import broadcast
hasil = transaksi.join(broadcast(produk), "produk_id")</code></pre>
<pre class="run"><code>print([k % 3 for k in [1, 2, 3, 4, 5, 6]])</code></pre>`,
    ['Hash partitioning menempatkan kunci sama di partisi yang sama.', 'Broadcast join menghindari shuffle tabel besar bila tabel lain kecil.', 'Kunci yang tidak merata (skew) membuat satu partisi menjadi hambatan.'],
    '<p>Tulis <code>partisi(kunci, n)</code> yang mengembalikan dict <code>{nomor_partisi: [kunci...]}</code> dengan <code>nomor = kunci % n</code>, seluruh partisi 0 sampai n-1 hadir (boleh berisi list kosong), dan urutan kunci di tiap partisi mengikuti urutan masukan.</p>',
    'def partisi(kunci, n):\n    return {}\n\nprint(partisi([1, 2, 3, 4, 5, 6, 7], 3))\n',
    'def partisi(kunci, n):\n    hasil = {i: [] for i in range(n)}\n    for k in kunci:\n        hasil[k % n].append(k)\n    return hasil\n\nprint(partisi([1, 2, 3, 4, 5, 6, 7], 3))\n',
    'assert partisi([1, 2, 3, 4, 5, 6, 7], 3) == {0: [3, 6], 1: [1, 4, 7], 2: [2, 5]}\nassert partisi([], 2) == {0: [], 1: []}\nassert partisi([10, 20], 5) == {0: [10, 20], 1: [], 2: [], 3: [], 4: []}'),

  'k7-m7-b6': ART(
    'Kamu memahami window function dan bisa meniru total berjalan per grup.',
    `<h3>Window function</h3>
<p>Window function menghitung nilai untuk tiap baris berdasarkan "jendela" baris di sekitarnya tanpa menciutkan baris seperti groupBy. Contoh: total berjalan (<i>running total</i>), peringkat dalam grup, selisih dengan baris sebelumnya (<code>lag</code>). Jendela ditentukan oleh <code>partitionBy</code> (grup) dan <code>orderBy</code> (urutan).</p>
<pre><code># Referensi (PySpark)
from pyspark.sql import Window, functions as F
w = Window.partitionBy("grup").orderBy("urut")
df.withColumn("kumulatif", F.sum("nilai").over(w))</code></pre>
<pre class="run"><code>from itertools import accumulate
print(list(accumulate([1, 2, 3])))</code></pre>`,
    ['Window function menghitung per baris tanpa menciutkan jumlah baris.', 'partitionBy menentukan grup, orderBy menentukan urutan di dalam grup.', 'Contoh umum: total berjalan, peringkat, lag.'],
    '<p>Tulis <code>total_berjalan(rows)</code> yang menerima list tuple <code>(grup, urut, nilai)</code> dan mengembalikan list tuple <code>(grup, urut, nilai, kumulatif)</code> terurut menurut <code>(grup, urut)</code>, dengan kumulatif dihitung per grup.</p>',
    'def total_berjalan(rows):\n    return []\n\nprint(total_berjalan([("a", 1, 10)]))\n',
    'def total_berjalan(rows):\n    hasil = []\n    berjalan = {}\n    for g, u, v in sorted(rows, key=lambda r: (r[0], r[1])):\n        berjalan[g] = berjalan.get(g, 0) + v\n        hasil.append((g, u, v, berjalan[g]))\n    return hasil\n\nprint(total_berjalan([("a", 1, 10)]))\n',
    'rows = [("b", 1, 5), ("a", 2, 20), ("a", 1, 10), ("b", 2, 1)]\nassert total_berjalan(rows) == [("a", 1, 10, 10), ("a", 2, 20, 30), ("b", 1, 5, 5), ("b", 2, 1, 6)]\nassert total_berjalan([]) == []'),

  'k7-m7-b7': ART(
    'Kamu memahami format kolumnar (Parquet) dan bisa memperkirakan penghematan baca data dengan column pruning.',
    `<h3>Parquet dan column pruning</h3>
<p>CSV menyimpan data per baris sehingga membaca satu kolom tetap membaca seluruh file. <b>Parquet</b> menyimpan per kolom, terkompresi, dan memuat skema. Query yang hanya memerlukan beberapa kolom cukup membaca kolom itu (<b>column pruning</b>), dan filter bisa melompati blok data yang tidak relevan (<b>predicate pushdown</b>). Untuk data besar, simpan hasil olahan ke Parquet yang dipartisi menurut kolom yang sering difilter, misalnya tanggal.</p>
<pre><code># Referensi (PySpark)
df.write.partitionBy("tanggal").mode("overwrite").parquet("s3://bucket/olahan/")
spark.read.parquet("s3://bucket/olahan/").select("pelanggan", "total")</code></pre>
<pre class="run"><code>print(1000 * (8 + 8 + 16), 1000 * 8)</code></pre>`,
    ['Parquet menyimpan data per kolom dengan kompresi dan skema.', 'Column pruning membaca hanya kolom yang dibutuhkan.', 'Partisikan keluaran menurut kolom yang sering difilter.'],
    '<p>Tulis <code>estimasi_baca(n_baris, byte_per_kolom, dipilih)</code> yang mengembalikan tuple <code>(byte_format_baris, byte_kolumnar)</code>. Format baris membaca semua kolom, format kolumnar hanya kolom di list <code>dipilih</code>. <code>byte_per_kolom</code> adalah dict <code>{kolom: byte}</code>.</p>',
    'def estimasi_baca(n_baris, byte_per_kolom, dipilih):\n    return (0, 0)\n\nprint(estimasi_baca(1000, {"a": 8, "b": 8, "c": 16}, ["a"]))\n',
    'def estimasi_baca(n_baris, byte_per_kolom, dipilih):\n    semua = n_baris * sum(byte_per_kolom.values())\n    terpilih = n_baris * sum(byte_per_kolom[k] for k in dipilih)\n    return (semua, terpilih)\n\nprint(estimasi_baca(1000, {"a": 8, "b": 8, "c": 16}, ["a"]))\n',
    'b = {"a": 8, "b": 8, "c": 16}\nassert estimasi_baca(1000, b, ["a"]) == (32000, 8000)\nassert estimasi_baca(10, b, ["a", "c"]) == (320, 240)\nassert estimasi_baca(5, b, []) == (160, 0)'),

  'k7-m7-b8': UJI('Pengolahan Big Data dengan PySpark', [
    ['Spark mempercepat pemrosesan data besar terutama karena...', ['Memproses partisi secara paralel di banyak mesin', 'Menghapus data lama', 'Memakai satu inti prosesor', 'Menyimpan data di spreadsheet'], 0, 'Data dibagi menjadi partisi yang diproses bersamaan oleh banyak executor.'],
    ['Pada Spark, pernyataan yang benar tentang transformation adalah...', ['Langsung menjalankan perhitungan', 'Hanya mencatat rencana sampai ada action', 'Selalu menulis ke disk', 'Tidak bisa digabung'], 1, 'Evaluasi lazy menunda eksekusi sampai action seperti count atau write dipanggil.'],
    ['Yang termasuk action adalah...', ['filter', 'select', 'count', 'withColumn'], 2, 'count memicu eksekusi dan mengembalikan hasil, sementara yang lain adalah transformation.'],
    ['Shuffle mahal karena...', ['Memindahkan data antar mesin lewat jaringan', 'Menghapus kolom', 'Mengubah tipe data', 'Memperbesar skema'], 0, 'Data harus ditulis, dikirim, dan dibaca ulang antar executor.'],
    ['Broadcast join cocok bila...', ['Kedua tabel sangat besar', 'Salah satu tabel kecil', 'Tidak ada kunci', 'Data tidak punya skema'], 1, 'Tabel kecil dikirim ke semua mesin sehingga tabel besar tidak perlu diacak.'],
    ['Keuntungan utama Parquet dibanding CSV untuk analitik adalah...', ['Bisa dibuka di editor teks', 'Membaca hanya kolom yang diperlukan dan terkompresi', 'Tidak punya skema', 'Selalu lebih besar'], 1, 'Penyimpanan kolumnar memungkinkan column pruning dan kompresi lebih efisien.'],
    ['Window function berbeda dari groupBy karena...', ['Mengurangi jumlah baris menjadi satu per grup', 'Mempertahankan baris sambil menghitung berdasarkan jendela', 'Menghapus duplikat', 'Hanya bekerja pada teks'], 1, 'Window menghasilkan nilai per baris, misalnya total berjalan, tanpa menciutkan baris.'],
  ]),
});
