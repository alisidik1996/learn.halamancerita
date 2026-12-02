// Kelas 1 Belajar Dasar Data Science, Modul 7: Penutup.
Object.assign(window.MATERI, {
  'k1-m7-b1': A({
    judul: 'Rangkuman Kelas dan Langkah Selanjutnya',
    tujuan: 'Kamu bisa merangkum konsep utama Kelas 1 dan menilai kesiapanmu untuk kelas berikutnya.',
    isi: `<h3>Rangkuman per modul</h3>
<table><thead><tr><th>Modul</th><th>Inti yang harus diingat</th></tr></thead><tbody>
<tr><td>The Power of Data</td><td>DIKW; jenis dan skala data; terstruktur sampai tidak terstruktur; sumber data; 5V big data; dimensi kualitas data; keputusan berbasis data.</td></tr>
<tr><td>Fundamental Data Science</td><td>Definisi dan tiga keahlian; siklus hidup (bisnis, data, persiapan, pemodelan, evaluasi, penerapan); peran tim data; statistik deskriptif; empat jenis analitik; etika dan UU PDP.</td></tr>
<tr><td>Menjelajahi Analisis Data</td><td>Enam langkah analisis; EDA dengan describe, value_counts, groupby; pembersihan data; visualisasi dan pola kesimpulan-bukti-tindakan.</td></tr>
<tr><td>Teknologi dan Perangkat</td><td>Peta tools; Python, R, SQL, spreadsheet; notebook; NumPy, pandas, Matplotlib, scikit-learn; SQL dasar; Git; big data dan cloud.</td></tr>
<tr><td>Machine Learning</td><td>Belajar dari contoh; supervised, unsupervised, reinforcement; klasifikasi dan regresi; fitur, label, data latih dan uji; overfitting; akurasi, MAE, baseline.</td></tr>
<tr><td>Mencari Peluang</td><td>Jalur karier; dataset dan pertanyaan proyek; mini proyek utuh; portofolio dan README; CV dan wawancara.</td></tr></tbody></table>
<h3>Periksa kesiapanmu</h3>
<p>Beri skor 1 sampai 5 untuk tiap topik. Topik dengan skor terendah adalah yang perlu diulang sebelum lanjut ke Kelas 2 (SQL).</p>
<pre class="run"><code>skor = {"jenis data": 4, "siklus hidup": 5, "EDA": 3, "pandas": 2, "machine learning": 3}
terlemah = sorted(skor, key=lambda k: (skor[k], k))[:2]
print("Ulangi dulu:", terlemah)</code></pre>`,
    ringkasan: ['Kelas 1 membangun fondasi: data, siklus data science, analisis, tools, ML, dan karier.', 'Nilai kesiapanmu per topik dan ulangi yang terlemah.', 'Kelas berikutnya: SQL untuk mengambil dan mengolah data dari basis data.'],
    tugas: '<p>Tulis fungsi <code>perlu_diulang(skor, batas)</code> yang mengembalikan list topik dengan skor di bawah <code>batas</code>, diurutkan dari skor terendah (bila sama, urut abjad).</p>',
    starter: 'def perlu_diulang(skor, batas):\n    return []\n\nprint(perlu_diulang({"EDA": 3, "pandas": 2, "SQL": 5}, 4))\n',
    solution: 'def perlu_diulang(skor, batas):\n    kurang = [k for k, v in skor.items() if v < batas]\n    return sorted(kurang, key=lambda k: (skor[k], k))\n\nprint(perlu_diulang({"EDA": 3, "pandas": 2, "SQL": 5}, 4))\n',
    test: 'assert perlu_diulang({"EDA": 3, "pandas": 2, "SQL": 5}, 4) == ["pandas", "EDA"]\nassert perlu_diulang({"b": 1, "a": 1}, 2) == ["a", "b"]\nassert perlu_diulang({"x": 5}, 3) == []',
  }),

  'k1-m7-b2': UJI('Penutup Kelas Belajar Dasar Data Science', [
    ['Urutan yang benar pada piramida DIKW dari bawah adalah...', ['Informasi, data, pengetahuan, kebijaksanaan', 'Data, informasi, pengetahuan, kebijaksanaan', 'Pengetahuan, data, informasi, kebijaksanaan', 'Data, pengetahuan, informasi, kebijaksanaan'], 1, 'Data diolah menjadi informasi, pola informasi menjadi pengetahuan, lalu dipakai untuk keputusan.'],
    ['Tahap siklus hidup yang memastikan hasil menjawab masalah bisnis adalah...', ['Persiapan data', 'Evaluasi', 'Pengumpulan', 'Visualisasi'], 1, 'Evaluasi menilai hasil terhadap tujuan bisnis sebelum diterapkan.'],
    ['Perintah pandas untuk menghitung frekuensi kategori adalah...', ['value_counts()', 'describe()', 'merge()', 'drop()'], 0, 'value_counts menghitung banyaknya tiap nilai di sebuah kolom.'],
    ['Data yang dipakai menilai model harus...', ['Sama dengan data latih', 'Tidak dilihat model saat pelatihan', 'Lebih sedikit dari 5 baris', 'Selalu bernilai nol'], 1, 'Data uji meniru data baru agar penilaian jujur.'],
    ['Alat untuk mencatat riwayat perubahan kode adalah...', ['Git', 'Excel', 'Tableau', 'BigQuery'], 0, 'Git mencatat setiap commit sehingga perubahan bisa ditelusuri dan dibatalkan.'],
    ['Poin portofolio yang paling dihargai perekrut adalah...', ['Jumlah proyek sebanyak mungkin', 'Proyek tuntas dengan masalah, proses, dan hasil yang jelas', 'Sertifikat tanpa proyek', 'Kode tanpa README'], 1, 'Kejelasan dan kedalaman menunjukkan cara berpikir dan kemampuan menyelesaikan masalah.'],
  ]),
});
