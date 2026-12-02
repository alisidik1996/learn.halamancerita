// Kelas 6 (Matematika), Modul 7: Penutup (1 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k6-m7-b1': ART(
    'Kamu merangkum seluruh isi kelas dan tahu langkah belajar berikutnya.',
    `<h3>Yang sudah kamu pelajari</h3>
<ul><li><b>Statistik deskriptif</b>: ukuran pemusatan dan sebaran, korelasi, regresi sederhana.</li>
<li><b>Probabilitas</b>: aturan peluang, peluang bersyarat, teorema Bayes, nilai harapan.</li>
<li><b>Distribusi</b>: binomial, Poisson, seragam, normal, eksponensial, simulasi Monte Carlo, dan teorema limit pusat.</li>
<li><b>Statistik inferensial</b>: interval kepercayaan, uji hipotesis, uji z dan t, regresi linear, chi-square, ANOVA, bootstrap.</li>
<li><b>A/B testing</b>: desain, ukuran sampel, uji, dan jebakan umum.</li>
<li><b>Matematika untuk AI</b>: vektor, matriks, eigen dan PCA, gradien, gradient descent, backpropagation, neuron, citra dan konvolusi, representasi teks, time series, dan ARIMA.</li></ul>
<h3>Langkah berikutnya</h3>
<p>Terapkan semuanya pada data nyata: ambil dataset yang kamu minati, rumuskan pertanyaan, pilih metode yang tepat, dan laporkan hasilnya dengan jujur tentang ketidakpastian. Lanjutkan ke kelas penerapan data science untuk mengerjakan proyek dari ujung ke ujung.</p>
<pre class="run"><code>import statistics
d = [1, 2, 3, 4, 5, 6, 7, 8, 9]
print(min(d), statistics.quantiles(d, n=4, method="inclusive"), max(d))</code></pre>`,
    ['Statistik dan probabilitas memberi alat untuk menilai ketidakpastian.', 'Uji hipotesis dan interval kepercayaan harus dibaca bersama ukuran efek.', 'Matematika vektor, turunan, dan gradien adalah mesin di balik pelatihan model.'],
    '<p>Tulis <code>lima_angka(data)</code> yang mengembalikan tuple <code>(min, Q1, median, Q3, max)</code> memakai <code>statistics.quantiles(data, n=4, method="inclusive")</code>.</p>',
    'import statistics\n\ndef lima_angka(data):\n    return ()\n\nprint(lima_angka([1, 2, 3, 4, 5, 6, 7, 8, 9]))\n',
    'import statistics\n\ndef lima_angka(data):\n    q1, q2, q3 = statistics.quantiles(data, n=4, method="inclusive")\n    return (min(data), q1, q2, q3, max(data))\n\nprint(lima_angka([1, 2, 3, 4, 5, 6, 7, 8, 9]))\n',
    'assert lima_angka([1, 2, 3, 4, 5, 6, 7, 8, 9]) == (1, 3.0, 5.0, 7.0, 9)\nassert lima_angka([1, 2, 3, 4]) == (1, 1.75, 2.5, 3.25, 4)'),

  'k6-m7-b2': UJI('Penutup Kelas Matematika dan Statistik', [
    ['Untuk membandingkan rata-rata dua kelompok independen dengan variansi mungkin berbeda, uji yang tepat adalah...', ['Uji t Welch', 'Chi-square', 'Korelasi Pearson', 'Softmax'], 0, 'Uji Welch tidak mengandaikan variansi kedua kelompok sama.'],
    ['P-value kecil berarti...', ['H0 pasti salah', 'Data sulit dijelaskan bila H0 benar', 'Efek pasti besar', 'Sampel bias'], 1, 'P-value adalah peluang hasil sekstrem itu bila H0 benar; ia tidak menunjukkan besar efek.'],
    ['Teorema limit pusat membantu karena...', ['Rata-rata sampel besar mendekati normal sehingga banyak uji dapat dipakai', 'Mengubah data menjadi seragam', 'Menghilangkan pencilan', 'Menjamin data normal'], 0, 'Pendekatan normal untuk rata-rata sampel memungkinkan uji z, uji t, dan interval kepercayaan.'],
    ['Pada gradient descent, bobot diperbarui dengan...', ['Menambah gradien', 'Mengurangi learning rate dikali gradien', 'Mengalikan dengan loss', 'Mengacak nilai'], 1, 'w ← w - η·gradien menggerakkan bobot ke arah penurunan loss.'],
    ['Korelasi tinggi antara dua variabel...', ['Membuktikan sebab-akibat', 'Menunjukkan hubungan statistik, bukan otomatis sebab-akibat', 'Selalu bernilai 1', 'Tidak berguna'], 1, 'Korelasi bisa muncul karena variabel pengganggu atau kebetulan; eksperimen acak diperlukan untuk kausalitas.'],
  ]),
});
