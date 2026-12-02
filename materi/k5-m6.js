// Kelas 5 (Analisis Data), Modul 6: Data Visualization (7 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k5-m6-b1': ART(
    'Kamu memahami prinsip visualisasi yang efektif dan bisa memilih jenis grafik sesuai tujuan.',
    `<h3>Grafik untuk menjawab pertanyaan</h3>
<table>
<tr><th>Tujuan</th><th>Grafik</th></tr>
<tr><td>Membandingkan kategori</td><td>Batang (bar)</td></tr>
<tr><td>Perubahan terhadap waktu</td><td>Garis</td></tr>
<tr><td>Sebaran satu variabel</td><td>Histogram, boxplot</td></tr>
<tr><td>Hubungan dua variabel</td><td>Scatter</td></tr>
<tr><td>Bagian dari keseluruhan</td><td>Batang bertumpuk; pie hanya untuk sedikit kategori</td></tr>
</table>
<p>Prinsip: satu pesan per grafik, judul yang menyampaikan temuan, label sumbu dan satuan, sumbu batang mulai dari nol, warna seperlunya, dan hapus hiasan yang tidak membawa informasi.</p>
<pre class="run"><code>PETA = {"bandingkan": "bar", "waktu": "line", "sebaran": "histogram", "hubungan": "scatter"}
print(PETA["waktu"])</code></pre>`,
    ['Pilih grafik sesuai tujuan: bandingkan, waktu, sebaran, hubungan, bagian dari keseluruhan.', 'Satu pesan per grafik, dengan judul, label, dan satuan.', 'Sumbu batang mulai dari nol dan hapus hiasan tak berguna.'],
    '<p>Tulis <code>pilih_grafik(tujuan)</code> yang mengembalikan <code>"bar"</code> untuk <code>"bandingkan"</code>, <code>"line"</code> untuk <code>"waktu"</code>, <code>"histogram"</code> untuk <code>"sebaran"</code>, <code>"scatter"</code> untuk <code>"hubungan"</code>, dan <code>"tabel"</code> untuk tujuan lain.</p>',
    'def pilih_grafik(tujuan):\n    return None\n\nprint(pilih_grafik("waktu"))\n',
    'def pilih_grafik(tujuan):\n    return {"bandingkan": "bar", "waktu": "line", "sebaran": "histogram", "hubungan": "scatter"}.get(tujuan, "tabel")\n\nprint(pilih_grafik("waktu"))\n',
    'assert [pilih_grafik(t) for t in ["bandingkan", "waktu", "sebaran", "hubungan", "lain"]] == ["bar", "line", "histogram", "scatter", "tabel"]'),

  'k5-m6-b2': ART(
    'Kamu bisa membuat grafik dasar dengan matplotlib memakai Figure dan Axes, lengkap dengan judul dan label.',
    `<h3>Figure dan Axes</h3>
<p>Matplotlib bekerja dengan <b>Figure</b> (kanvas) dan <b>Axes</b> (area gambar). Pola yang disarankan: <code>fig, ax = plt.subplots()</code>, lalu gambar lewat <code>ax</code>. Di editor ini kita memakai backend <code>Agg</code> dan memeriksa objeknya (di notebook, tambahkan <code>plt.show()</code>).</p>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(5, 3))
ax.plot(["Jan", "Feb", "Mar"], [120, 135, 110], marker="o")
ax.set_title("Omzet Bulanan")
ax.set_xlabel("Bulan")
ax.set_ylabel("Juta rupiah")
print(ax.get_title(), ax.get_ylabel(), len(ax.lines))</code></pre>`,
    ['Figure adalah kanvas dan Axes adalah area gambar.', 'Gunakan fig, ax = plt.subplots() dan gambar lewat ax.', 'Selalu beri judul dan label sumbu.'],
    '<p>Tulis <code>buat_garis(x, y, judul)</code> yang membuat grafik garis dan mengembalikan <code>(judul_axes, jumlah_titik)</code>: judul yang terpasang dan jumlah titik data pada garis pertama. Tutup figure dengan <code>plt.close(fig)</code>.</p>',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef buat_garis(x, y, judul):\n    return "", 0\n\nprint(buat_garis([1, 2], [3, 4], "T"))\n',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef buat_garis(x, y, judul):\n    fig, ax = plt.subplots()\n    ax.plot(x, y)\n    ax.set_title(judul)\n    hasil = ax.get_title(), len(ax.lines[0].get_xdata())\n    plt.close(fig)\n    return hasil\n\nprint(buat_garis([1, 2], [3, 4], "T"))\n',
    'assert buat_garis([1, 2, 3], [3, 4, 5], "Tren") == ("Tren", 3)\nassert buat_garis([1], [1], "X") == ("X", 1)'),

  'k5-m6-b3': ART(
    'Kamu bisa membuat grafik batang yang terurut dan mudah dibaca, termasuk batang horizontal untuk label panjang.',
    `<h3>Grafik batang</h3>
<p>Urutkan batang dari terbesar ke terkecil (kecuali kategori punya urutan alami seperti bulan) agar perbandingan mudah. Pakai batang horizontal (<code>barh</code>) bila label panjang, dan tampilkan nilai di ujung batang dengan <code>bar_label</code>. Mulai sumbu dari nol.</p>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
data = {"Kopi": 50, "Teh": 30, "Roti": 42}
urut = sorted(data.items(), key=lambda p: p[1], reverse=True)
fig, ax = plt.subplots()
batang = ax.bar([k for k, _ in urut], [v for _, v in urut])
ax.bar_label(batang)
print([t.get_text() for t in ax.get_xticklabels()])</code></pre>`,
    ['Urutkan batang dari terbesar ke terkecil kecuali ada urutan alami.', 'Batang horizontal cocok untuk label panjang.', 'bar_label menampilkan nilai di ujung batang.'],
    '<p>Tulis <code>batang_urut(data)</code> yang membuat grafik batang dari dictionary, diurutkan menurun menurut nilai, dan mengembalikan <code>(label_sumbu_x, tinggi_batang)</code> sebagai dua list (label dari xticklabels). Tutup figure.</p>',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef batang_urut(data):\n    return [], []\n\nprint(batang_urut({"a": 1}))\n',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef batang_urut(data):\n    urut = sorted(data.items(), key=lambda p: p[1], reverse=True)\n    fig, ax = plt.subplots()\n    batang = ax.bar([k for k, _ in urut], [v for _, v in urut])\n    fig.canvas.draw()\n    hasil = [t.get_text() for t in ax.get_xticklabels()], [b.get_height() for b in batang]\n    plt.close(fig)\n    return hasil\n\nprint(batang_urut({"a": 1}))\n',
    'assert batang_urut({"Kopi": 50, "Teh": 30, "Roti": 42}) == (["Kopi", "Roti", "Teh"], [50, 42, 30])'),

  'k5-m6-b4': ART(
    'Kamu bisa membuat histogram, boxplot, dan scatter plot untuk melihat sebaran dan hubungan.',
    `<h3>Sebaran dan hubungan</h3>
<ul><li><b>Histogram</b>: bentuk distribusi satu variabel; jumlah bin memengaruhi kesan.</li><li><b>Boxplot</b>: ringkasan lima angka dan pencilan, ideal untuk membandingkan kelompok.</li><li><b>Scatter</b>: hubungan dua variabel numerik; ukuran atau warna titik dapat menambah dimensi.</li></ul>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
data = [1, 2, 2, 3, 3, 3, 4, 4, 5, 9]
fig, ax = plt.subplots()
jumlah, batas, _ = ax.hist(data, bins=4)
print(jumlah.tolist(), batas.tolist())</code></pre>`,
    ['Histogram menunjukkan bentuk distribusi dan jumlah bin memengaruhi kesan.', 'Boxplot meringkas lima angka dan membandingkan kelompok.', 'Scatter menunjukkan hubungan dua variabel numerik.'],
    '<p>Tulis <code>hitung_bin(data, bins)</code> yang membuat histogram dengan <code>ax.hist(data, bins=bins)</code> dan mengembalikan list jumlah per bin (int). Tutup figure.</p>',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef hitung_bin(data, bins):\n    return []\n\nprint(hitung_bin([1, 2], 2))\n',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef hitung_bin(data, bins):\n    fig, ax = plt.subplots()\n    jumlah, _, _ = ax.hist(data, bins=bins)\n    plt.close(fig)\n    return [int(v) for v in jumlah]\n\nprint(hitung_bin([1, 2], 2))\n',
    'assert hitung_bin([1, 2, 2, 3, 3, 3, 4, 4, 5, 9], 4) == [3, 5, 1, 1]\nassert sum(hitung_bin(list(range(50)), 5)) == 50'),

  'k5-m6-b5': ART(
    'Kamu bisa menyusun beberapa grafik dalam satu gambar dengan subplots dan menambahkan anotasi.',
    `<h3>Panel dan anotasi</h3>
<p><code>plt.subplots(baris, kolom)</code> membuat banyak panel. Gunakan <code>fig.tight_layout()</code> agar tidak bertumpuk. Anotasi (<code>ax.annotate</code>, <code>ax.axhline</code>) menandai titik penting seperti puncak atau target, sehingga pembaca langsung melihat poinnya.</p>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
fig, axes = plt.subplots(2, 2, figsize=(6, 4))
axes[0, 0].plot([1, 2, 3], [3, 1, 2])
axes[0, 0].axhline(2, color="red", linestyle="--")
fig.tight_layout()
print(len(fig.axes), axes.shape)</code></pre>`,
    ['subplots(baris, kolom) membuat banyak panel dalam satu gambar.', 'tight_layout mencegah panel bertumpuk.', 'Anotasi dan garis acuan menandai titik penting.'],
    '<p>Tulis <code>jumlah_panel(baris, kolom)</code> yang membuat <code>plt.subplots(baris, kolom)</code> dan mengembalikan jumlah Axes pada figure (int). Tutup figure.</p>',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef jumlah_panel(baris, kolom):\n    return 0\n\nprint(jumlah_panel(1, 2))\n',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndef jumlah_panel(baris, kolom):\n    fig, _ = plt.subplots(baris, kolom)\n    n = len(fig.axes)\n    plt.close(fig)\n    return n\n\nprint(jumlah_panel(1, 2))\n',
    'assert jumlah_panel(1, 2) == 2\nassert jumlah_panel(2, 3) == 6\nassert jumlah_panel(1, 1) == 1'),

  'k5-m6-b6': ART(
    'Kamu bisa membuat heatmap untuk matriks korelasi dan memilih warna yang aksesibel.',
    `<h3>Heatmap dan warna</h3>
<p>Heatmap mewarnai sel matriks menurut nilainya: ideal untuk matriks korelasi atau tabel silang besar. Pilih palet yang sesuai: <b>sekuensial</b> (terang ke gelap) untuk besaran, <b>divergen</b> (dua warna dengan titik tengah netral) untuk nilai positif/negatif seperti korelasi. Hindari pelangi, dan jangan mengandalkan merah-hijau saja karena banyak orang buta warna. Tambahkan angka di sel untuk ketepatan.</p>
<pre class="run"><code>import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
m = np.array([[1, 0.8, -0.2], [0.8, 1, 0.1], [-0.2, 0.1, 1]])
fig, ax = plt.subplots()
gambar = ax.imshow(m, cmap="coolwarm", vmin=-1, vmax=1)
print(gambar.get_array().shape, gambar.get_clim())</code></pre>`,
    ['Heatmap mewarnai sel matriks menurut nilai.', 'Pakai palet divergen untuk korelasi dan sekuensial untuk besaran.', 'Hindari pelangi dan kombinasi merah-hijau saja; tambahkan angka di sel.'],
    '<p>Tulis <code>heatmap_info(m)</code> yang membuat <code>ax.imshow(m, vmin=-1, vmax=1)</code> dan mengembalikan <code>(bentuk, batas_warna)</code>: bentuk array sebagai tuple dan <code>get_clim()</code> sebagai tuple float. Tutup figure.</p>',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nimport numpy as np\n\ndef heatmap_info(m):\n    return (), ()\n\nprint(heatmap_info([[1, 0], [0, 1]]))\n',
    'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\nimport numpy as np\n\ndef heatmap_info(m):\n    fig, ax = plt.subplots()\n    g = ax.imshow(np.array(m), vmin=-1, vmax=1)\n    hasil = tuple(g.get_array().shape), tuple(float(v) for v in g.get_clim())\n    plt.close(fig)\n    return hasil\n\nprint(heatmap_info([[1, 0], [0, 1]]))\n',
    'assert heatmap_info([[1, 0.8, -0.2], [0.8, 1, 0.1], [-0.2, 0.1, 1]]) == ((3, 3), (-1.0, 1.0))\nassert heatmap_info([[1, 2]])[0] == (1, 2)'),

  'k5-m6-b7': ART(
    'Kamu bisa mengenali grafik yang menyesatkan dan menyusun grafik yang jujur untuk bercerita dengan data.',
    `<h3>Grafik jujur</h3>
<p>Beberapa cara grafik menyesatkan: sumbu batang tidak mulai dari nol (selisih kecil tampak besar), potongan periode yang dipilih-pilih, skala yang berbeda untuk perbandingan, dan 3D yang mendistorsi. Cerita yang baik: judul berisi temuan ("Omzet Jumat 2x lebih tinggi"), sorot bagian penting dengan warna sementara sisanya abu-abu, dan sertakan sumber dan satuan.</p>
<pre class="run"><code>def tinggi_tampak(a, b, mulai):
    return round((b - mulai) / (a - mulai), 2)
print(tinggi_tampak(98, 100, 0), tinggi_tampak(98, 100, 97))</code></pre>`,
    ['Sumbu yang tidak mulai dari nol membesar-besarkan selisih.', 'Judul sebaiknya menyampaikan temuan, dengan sorotan warna pada bagian penting.', 'Sertakan sumber dan satuan.'],
    '<p>Tulis <code>tinggi_tampak(a, b, mulai)</code> yang mengembalikan rasio tinggi batang <code>b</code> terhadap <code>a</code> bila sumbu dimulai dari <code>mulai</code> (<code>(b - mulai) / (a - mulai)</code>) dibulatkan 2 desimal.</p>',
    'def tinggi_tampak(a, b, mulai):\n    return 0.0\n\nprint(tinggi_tampak(98, 100, 0))\n',
    'def tinggi_tampak(a, b, mulai):\n    return round((b - mulai) / (a - mulai), 2)\n\nprint(tinggi_tampak(98, 100, 0))\n',
    'assert tinggi_tampak(98, 100, 0) == 1.02\nassert tinggi_tampak(98, 100, 97) == 3.0\nassert tinggi_tampak(50, 100, 0) == 2.0'),

  'k5-m6-b8': UJI('Data Visualization', [
    ['Untuk membandingkan omzet antar cabang, grafik yang paling tepat adalah...', ['Batang', 'Scatter', 'Histogram', 'Garis waktu'], 0, 'Batang membandingkan nilai antar kategori.'],
    ['Untuk menunjukkan tren omzet per bulan, grafik yang tepat adalah...', ['Pie', 'Garis', 'Heatmap', 'Boxplot'], 1, 'Garis memperlihatkan perubahan dari waktu ke waktu.'],
    ['Untuk melihat hubungan dua variabel numerik, gunakan...', ['Batang', 'Scatter plot', 'Pie', 'Tabel'], 1, 'Scatter memetakan pasangan nilai.'],
    ['Sumbu batang yang tidak dimulai dari nol dapat...', ['Memperjelas data', 'Membesar-besarkan perbedaan kecil', 'Tidak berpengaruh', 'Menghapus data'], 1, 'Tinggi batang tidak lagi sebanding dengan nilainya.'],
    ['Pola yang disarankan untuk membuat grafik dengan matplotlib adalah...', ['Hanya plt.plot terus', 'fig, ax = plt.subplots() lalu menggambar lewat ax', 'Menggambar di terminal', 'Tidak ada pola'], 1, 'Objek Figure dan Axes memberi kendali penuh.'],
    ['Boxplot terutama menunjukkan...', ['Tren waktu', 'Ringkasan lima angka dan pencilan', 'Proporsi', 'Peta'], 1, 'Min, Q1, median, Q3, maks, dan titik pencilan.'],
    ['Palet warna yang cocok untuk korelasi positif dan negatif adalah...', ['Sekuensial satu warna', 'Divergen dengan titik tengah netral', 'Pelangi', 'Acak'], 1, 'Dua warna berlawanan menandai tanda dan besar nilai.'],
    ['Judul grafik yang baik adalah...', ['"Grafik 1"', 'Kalimat yang menyampaikan temuan, misalnya "Omzet Jumat 2x lebih tinggi"', 'Kosong', 'Nama berkas'], 1, 'Judul yang menyampaikan temuan mengarahkan pembaca pada pesan.'],
    ['tight_layout berguna untuk...', ['Menambah data', 'Mencegah elemen grafik saling bertumpuk', 'Mengubah warna', 'Menghapus sumbu'], 1, 'Mengatur jarak antar panel dan label.'],
    ['Warna yang aman bagi penderita buta warna dengan menghindari...', ['Kombinasi merah-hijau saja sebagai pembeda', 'Biru', 'Abu-abu', 'Garis putus-putus'], 0, 'Banyak orang tak dapat membedakan merah dan hijau, jadi gunakan pembeda lain juga.'],
  ]),
});
