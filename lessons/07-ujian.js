// Ujian pilihan ganda di akhir setiap modul. Urutan = urutan modul di CURRICULUM.
(function () {
  const C = window.CURRICULUM;
  const intro = (n) => `<p>Ujian akhir modul. Jawab semua soal, lalu tekan <b>Kumpulkan jawaban</b>. Kamu lulus jika skor minimal <b>70%</b>. Setiap jawaban disertai pembahasan, jadi gunakan juga untuk belajar. Editor di kanan bisa dipakai sebagai kertas coretan untuk mencoba kode sebelum menjawab.</p>`;
  const scratch = `# Ruang coba bebas untuk ujian ini.\n# Jalankan kode apa saja untuk memastikan jawabanmu.\n\n`;

  // ---------------------------------------------------------------- Python
  C[0].lessons.push({
    id: 'py-ujian', title: '📝 Ujian modul Python',
    html: intro(),
    starter: scratch, solution: scratch, test: '',
    quiz: [
      { q: 'Apa hasil dari <code>7 // 2</code> dan <code>7 % 2</code>?',
        options: ['3.5 dan 1', '3 dan 1', '3 dan 0.5', '4 dan 1'], answer: 1,
        why: '<code>//</code> adalah pembagian bulat (dibulatkan ke bawah) sehingga 3, dan <code>%</code> adalah sisa bagi sehingga 1.' },
      { q: 'Setelah menjalankan <code>x = [10, 20, 30, 40]</code>, apa isi <code>x[1:3]</code>?',
        options: ['[10, 20, 30]', '[20, 30, 40]', '[20, 30]', '[10, 20]'], answer: 2,
        why: 'Slicing <code>[awal:akhir]</code> mulai dari indeks 1 sampai SEBELUM indeks 3, yaitu indeks 1 dan 2: 20 dan 30.' },
      { q: 'Kode berikut menghasilkan apa?<pre><code>def f(a):\n    a * 2\nprint(f(4))</code></pre>',
        options: ['8', 'None', '4', 'Error'], answer: 1,
        why: 'Fungsi tidak memakai <code>return</code>, sehingga otomatis mengembalikan <code>None</code>. Perhitungan <code>a * 2</code> dibuang.' },
      { q: 'Bagaimana cara mengambil nilai dari dict <code>d = {"a": 1}</code> dengan kunci yang mungkin tidak ada, tanpa error?',
        options: ['<code>d["b"]</code>', '<code>d.get("b", 0)</code>', '<code>d[b]</code>', '<code>d.b</code>'], answer: 1,
        why: '<code>.get(kunci, default)</code> mengembalikan nilai default bila kunci tidak ada. <code>d["b"]</code> memunculkan KeyError.' },
      { q: 'Manakah list comprehension yang menghasilkan hanya bilangan genap dari <code>angka</code>?',
        options: ['<code>[n for n in angka if n % 2 == 0]</code>', '<code>[n % 2 == 0 for n in angka]</code>', '<code>[n if n % 2 for n in angka]</code>', '<code>[n for n in angka else n % 2]</code>'], answer: 0,
        why: '<code>if</code> di akhir berfungsi sebagai filter. Pilihan B menghasilkan list True/False, bukan angkanya.' },
      { q: 'Apa beda <code>=</code> dan <code>==</code> di Python?',
        options: ['Sama saja', '<code>=</code> menyimpan nilai ke variabel, <code>==</code> membandingkan dua nilai', '<code>=</code> membandingkan, <code>==</code> menyimpan', '<code>==</code> hanya untuk teks'], answer: 1,
        why: 'Satu tanda sama dengan adalah penugasan (assignment), dua tanda adalah perbandingan yang menghasilkan True atau False.' },
      { q: 'Apa yang terjadi saat menjalankan <code>"Umur " + 25</code>?',
        options: ['Menghasilkan "Umur 25"', 'Menghasilkan "Umur25"', 'TypeError karena str dan int tidak bisa dijumlahkan', 'Menghasilkan 25'], answer: 2,
        why: 'Python tidak menggabungkan teks dan angka otomatis. Gunakan <code>f"Umur {25}"</code> atau <code>"Umur " + str(25)</code>.' },
    ]
  });

  // ----------------------------------------------------------------- NumPy
  C[1].lessons.push({
    id: 'np-ujian', title: '📝 Ujian modul NumPy',
    html: intro(), starter: scratch, solution: scratch, test: '',
    quiz: [
      { q: 'Array <code>a = np.arange(12).reshape(3, 4)</code>. Berapa <code>a.shape</code> dan berapa nilai <code>a[1, 2]</code>?',
        options: ['(3, 4) dan 6', '(4, 3) dan 6', '(3, 4) dan 9', '(3, 4) dan 5'], answer: 0,
        why: 'Bentuknya 3 baris x 4 kolom. Baris 1 berisi 4,5,6,7, dan kolom 2 adalah 6.' },
      { q: 'Apa hasil <code>np.array([1, 2, 3]) * 2</code>?',
        options: ['[1, 2, 3, 1, 2, 3]', '[2, 4, 6]', 'Error', '12'], answer: 1,
        why: 'Operasi pada array berlaku untuk setiap elemen (vektorisasi). Pada list biasa, <code>*2</code> akan menggandakan isinya.' },
      { q: 'Pada <code>m</code> berbentuk (4, 3) berisi nilai siswa (baris) x mata pelajaran (kolom), manakah yang menghasilkan rata-rata PER MATA PELAJARAN?',
        options: ['<code>m.mean(axis=1)</code>', '<code>m.mean(axis=0)</code>', '<code>m.mean()</code>', '<code>m.sum(axis=0)</code>'], answer: 1,
        why: '<code>axis=0</code> meringkas ke bawah sehingga menghasilkan satu nilai per kolom (per mata pelajaran), hasilnya berbentuk (3,).' },
      { q: 'Bagaimana memilih elemen <code>x</code> yang lebih dari 5 DAN kurang dari 10?',
        options: ['<code>x[x &gt; 5 and x &lt; 10]</code>', '<code>x[(x &gt; 5) &amp; (x &lt; 10)]</code>', '<code>x[5 &lt; x &lt; 10]</code>', '<code>x[x &gt; 5, x &lt; 10]</code>'], answer: 1,
        why: 'Pada array, gabungkan kondisi dengan <code>&amp;</code> dan beri tanda kurung. <code>and</code> menimbulkan error "truth value is ambiguous".' },
      { q: 'Mengapa <code>np.random.default_rng(42)</code> memakai angka 42?',
        options: ['Agar angka acak lebih besar', 'Sebagai seed supaya hasil acak bisa diulang persis sama', 'Jumlah angka yang dihasilkan', 'Agar data berdistribusi normal'], answer: 1,
        why: 'Seed mengunci urutan bilangan acak sehingga analisis bisa direproduksi.' },
      { q: 'Data berisi 99 orang bergaji sekitar 5 juta dan 1 orang bergaji 500 juta. Ukuran pusat mana yang paling mewakili "gaji tipikal"?',
        options: ['Mean', 'Median', 'Jumlah', 'Nilai maksimum'], answer: 1,
        why: 'Median tidak terpengaruh nilai ekstrem, sedangkan mean tertarik jauh oleh satu gaji besar itu.' },
    ]
  });

  // ---------------------------------------------------------------- Pandas
  C[2].lessons.push({
    id: 'pd-ujian', title: '📝 Ujian modul Pandas',
    html: intro(), starter: scratch, solution: scratch, test: '',
    quiz: [
      { q: 'Apa beda <code>df.loc[0:2]</code> dan <code>df.iloc[0:2]</code>?',
        options: ['Tidak ada beda', '<code>loc</code> berbasis label dan batas akhir IKUT (3 baris); <code>iloc</code> berbasis posisi dan batas akhir TIDAK ikut (2 baris)', '<code>loc</code> hanya untuk kolom', '<code>iloc</code> berbasis label'], answer: 1,
        why: 'Ini perbedaan yang sering membingungkan. <code>loc[0:2]</code> mengambil label 0, 1, 2; <code>iloc[0:2]</code> mengambil posisi 0 dan 1.' },
      { q: 'Manakah cara yang BENAR memfilter baris dengan <code>kategori == "ATK"</code> dan <code>qty &gt; 5</code>?',
        options: ['<code>df[df.kategori == "ATK" and df.qty &gt; 5]</code>', '<code>df[(df.kategori == "ATK") &amp; (df.qty &gt; 5)]</code>', '<code>df[df.kategori == "ATK" &amp; df.qty &gt; 5]</code>', '<code>df.filter(kategori == "ATK", qty &gt; 5)</code>'], answer: 1,
        why: 'Gunakan <code>&amp;</code> dengan tanda kurung di setiap kondisi. Tanpa kurung, <code>&amp;</code> dikerjakan lebih dulu dan menghasilkan error.' },
      { q: 'Kamu ingin total penjualan per kota. Kode yang tepat adalah:',
        options: ['<code>df.groupby("kota")</code>', '<code>df.groupby("kota")["total"].sum()</code>', '<code>df["kota"].sum("total")</code>', '<code>df.sum("kota")</code>'], answer: 1,
        why: 'Kelompokkan berdasarkan kota, pilih kolom <code>total</code>, lalu agregasi dengan <code>sum()</code>. Pilihan A belum menghitung apa pun.' },
      { q: 'Setelah menjalankan <code>df.sort_values("harga")</code> (tanpa menyimpan hasilnya), apa yang terjadi pada <code>df</code>?',
        options: ['<code>df</code> terurut', '<code>df</code> tidak berubah, karena metode mengembalikan DataFrame baru', 'Error', 'Kolom harga dihapus'], answer: 1,
        why: 'Sebagian besar metode pandas tidak mengubah data asli. Simpan hasilnya: <code>df = df.sort_values("harga")</code>.' },
      { q: 'Kolom <code>umur</code> punya beberapa NaN dan beberapa outlier ekstrem. Cara mengisi yang paling aman?',
        options: ['Isi dengan 0', 'Isi dengan median kolom', 'Isi dengan nilai maksimum', 'Hapus seluruh kolom tanpa memeriksa'], answer: 1,
        why: 'Median tahan terhadap outlier. Mengisi umur dengan 0 merusak rata-rata dan sebaran.' },
      { q: '<code>pd.Series([10, 20, None, 40]).mean()</code> menghasilkan?',
        options: ['NaN', '23.33 (NaN diabaikan)', '17.5 (NaN dihitung 0)', 'Error'], answer: 1,
        why: 'pandas mengabaikan NaN saat menghitung rata-rata: (10+20+40)/3. NumPy akan menghasilkan nan.' },
      { q: 'Data dibaca dari CSV, kolom <code>harga</code> bertipe <code>object</code> (teks) padahal isinya angka. Langkah yang tepat?',
        options: ['Abaikan', '<code>pd.to_numeric(df["harga"])</code> atau <code>.astype(float)</code>', 'Hapus kolom', '<code>df["harga"].str()</code>'], answer: 1,
        why: 'Angka bertipe teks tidak bisa dijumlahkan dengan benar. Ubah tipenya, dan periksa dulu apakah ada nilai aneh seperti "-" atau "N/A".' },
    ]
  });

  // ------------------------------------------------------------ Visualisasi
  C[3].lessons.push({
    id: 'viz-ujian', title: '📝 Ujian modul Visualisasi',
    html: intro(), starter: scratch, solution: scratch, test: '',
    quiz: [
      { q: 'Grafik apa yang paling cocok untuk melihat SEBARAN satu variabel numerik, misalnya tinggi badan 500 orang?',
        options: ['Grafik garis', 'Histogram', 'Grafik batang', 'Grafik lingkaran'], answer: 1,
        why: 'Histogram membagi nilai ke dalam bin dan menunjukkan bentuk, pusat, dan sebaran data.' },
      { q: 'Untuk melihat apakah dua variabel numerik berhubungan, kamu memakai:',
        options: ['<code>plt.hist</code>', '<code>plt.scatter</code>', '<code>plt.pie</code>', '<code>plt.bar</code>'], answer: 1,
        why: 'Scatter plot menampilkan setiap pengamatan sebagai titik berdasarkan dua nilai.' },
      { q: 'Mengapa sumbu Y grafik batang sebaiknya dimulai dari 0?',
        options: ['Aturan teknis matplotlib', 'Agar selisih tinggi batang mencerminkan selisih sebenarnya dan tidak menyesatkan', 'Agar grafik berwarna', 'Agar file lebih kecil'], answer: 1,
        why: 'Memotong sumbu membuat selisih kecil tampak sangat besar sehingga menyesatkan pembaca.' },
      { q: 'Hasil <code>plt.plot(x, y)</code> error "x and y must have same first dimension". Penyebabnya?',
        options: ['Lupa <code>plt.show()</code>', 'Panjang x dan y berbeda', 'Warna salah', 'Matplotlib belum diimpor'], answer: 1,
        why: 'Setiap nilai x harus punya pasangan nilai y, jadi jumlah elemennya harus sama.' },
      { q: 'Ada dua garis dalam satu grafik. Agar pembaca tahu mana yang mana, kamu perlu:',
        options: ['Memberi <code>label=...</code> pada tiap garis lalu memanggil <code>plt.legend()</code>', 'Menambah <code>plt.grid()</code>', 'Memperbesar figur', 'Tidak perlu apa-apa'], answer: 0,
        why: 'Legenda dibuat dari argumen <code>label</code> dan ditampilkan oleh <code>plt.legend()</code>.' },
      { q: 'Histogram gaji tampak sangat miring ke kanan dengan ekor panjang. Pernyataan yang paling tepat?',
        options: ['Mean cenderung lebih besar dari median', 'Mean pasti sama dengan median', 'Median pasti lebih besar dari mean', 'Data pasti salah'], answer: 0,
        why: 'Nilai-nilai besar yang jarang menarik mean ke kanan, sedangkan median tetap di tengah data.' },
    ]
  });

  // -------------------------------------------------------------- Statistik
  C[4].lessons.push({
    id: 'st-ujian', title: '📝 Ujian modul Statistik',
    html: intro(), starter: scratch, solution: scratch, test: '',
    quiz: [
      { q: 'Data: 2, 3, 3, 4, 100. Ukuran mana yang paling tahan terhadap nilai 100?',
        options: ['Mean', 'Median', 'Rentang (max - min)', 'Standar deviasi'], answer: 1,
        why: 'Median = 3 tidak berubah banyak walau ada nilai ekstrem. Mean, rentang, dan std semuanya terpengaruh kuat oleh 100.' },
      { q: 'Jika Q1 = 10 dan Q3 = 20, nilai di atas berapa dianggap outlier menurut aturan 1.5 x IQR?',
        options: ['20', '30', '35', '50'], answer: 2,
        why: 'IQR = 10. Batas atas = Q3 + 1.5 x IQR = 20 + 15 = 35. Nilai di atas 35 dianggap outlier.' },
      { q: 'Korelasi Pearson r = -0.85 antara jarak dari pusat kota dan harga rumah berarti:',
        options: ['Jarak menyebabkan harga turun', 'Hubungan linear negatif yang kuat: makin jauh, harga cenderung makin rendah', 'Tidak ada hubungan', 'Hubungan positif kuat'], answer: 1,
        why: 'Tanda negatif berarti arah berlawanan, besar 0.85 berarti kuat. Korelasi sendiri tidak membuktikan sebab-akibat.' },
      { q: 'Dua variabel punya hubungan jelas berbentuk kurva U, tetapi <code>r</code> mendekati 0. Penjelasannya?',
        options: ['Datanya pasti salah', 'Pearson hanya mengukur hubungan linear', 'Sampel terlalu besar', 'Python bermasalah'], answer: 1,
        why: 'Karena itu scatter plot harus selalu dilihat, bukan hanya angka <code>r</code>.' },
      { q: 'Penjualan es krim berkorelasi tinggi dengan jumlah kasus tenggelam. Penjelasan paling masuk akal?',
        options: ['Es krim menyebabkan tenggelam', 'Faktor ketiga (cuaca panas) mempengaruhi keduanya', 'Orang tenggelam membeli es krim', 'Kebetulan pasti'], answer: 1,
        why: 'Ini contoh confounder. Cuaca panas meningkatkan penjualan es krim dan kegiatan berenang.' },
      { q: 'Hasil t-test memberi p-value = 0.03. Tafsir yang benar pada alpha 0.05?',
        options: ['Peluang H0 benar adalah 3%', 'Jika tidak ada perbedaan sebenarnya, peluang melihat selisih sebesar ini atau lebih ekstrem hanya sekitar 3%, sehingga H0 ditolak', 'Perbedaannya pasti penting secara praktis', 'Hasil pasti benar 97%'], answer: 1,
        why: 'p-value adalah peluang data seekstrem itu JIKA H0 benar. Ia bukan peluang H0 benar, dan tidak menyatakan seberapa penting selisihnya.' },
      { q: 'p-value = 0.20. Kesimpulan yang tepat?',
        options: ['Kedua kelompok pasti sama', 'Bukti belum cukup untuk menyatakan ada perbedaan (bukan bukti bahwa tidak ada)', 'H0 terbukti benar', 'Uji harus diulang sampai signifikan'], answer: 1,
        why: 'Gagal menolak H0 tidak sama dengan membuktikannya. Bisa jadi sampel terlalu kecil. Mengulang uji sampai signifikan adalah p-hacking.' },
    ]
  });

  // ------------------------------------------------------------------- ML
  C[5].lessons.push({
    id: 'ml-ujian', title: '📝 Ujian modul Machine Learning',
    html: intro(), starter: scratch, solution: scratch, test: '',
    quiz: [
      { q: 'Memprediksi harga rumah (angka) dari luas dan jumlah kamar termasuk jenis tugas:',
        options: ['Klasifikasi', 'Regresi', 'Clustering', 'Pengurangan dimensi'], answer: 1,
        why: 'Target berupa angka kontinu adalah regresi. Jika targetnya kategori, itu klasifikasi.' },
      { q: 'Mengapa data dibagi menjadi data latih dan data uji?',
        options: ['Agar pelatihan lebih cepat', 'Agar kinerja diukur pada data yang belum pernah dilihat model, sehingga estimasinya jujur', 'Agar data menjadi lebih bersih', 'Karena scikit-learn mewajibkannya'], answer: 1,
        why: 'Menguji pada data latih seperti memberi soal ujian yang sama dengan soal latihan; tidak membuktikan model benar-benar paham.' },
      { q: 'Model punya akurasi 99% di data latih tetapi 70% di data uji. Ini menandakan:',
        options: ['Underfitting', 'Overfitting', 'Model sempurna', 'Data uji salah'], answer: 1,
        why: 'Selisih besar antara skor latih dan uji menandakan model menghafal data latih, termasuk noise-nya.' },
      { q: 'Dataset penipuan: 99% transaksi sah. Model yang selalu menjawab "sah" punya akurasi 99%. Kesimpulannya?',
        options: ['Model itu sangat bagus', 'Akurasi menyesatkan pada data tidak seimbang; periksa recall dan precision kelas penipuan', 'Data harus dihapus', 'Perlu lebih banyak fitur'], answer: 1,
        why: 'Model itu tidak mendeteksi satu penipuan pun (recall 0). Pilih metrik sesuai biaya kesalahan.' },
      { q: 'Apa keunggulan 5-fold cross-validation dibanding satu kali train_test_split?',
        options: ['Lebih cepat', 'Menghasilkan beberapa skor sehingga estimasi kinerja lebih stabil dan seluruh data terpakai sebagai data uji bergiliran', 'Menghilangkan kebutuhan data uji akhir', 'Otomatis menaikkan akurasi'], answer: 1,
        why: 'Setiap sampel menjadi data uji tepat satu kali. Rata-rata dan std skor menunjukkan kinerja dan kestabilannya.' },
      { q: 'Manakah contoh data leakage?',
        options: ['Memakai random_state', 'Menghitung rata-rata untuk normalisasi dari SELURUH data sebelum dipisah latih/uji', 'Memakai cross-validation', 'Membuat baseline'], answer: 1,
        why: 'Informasi dari data uji bocor ke proses latih. Gunakan Pipeline agar praproses dipelajari hanya dari data latih.' },
      { q: 'Untuk memasukkan satu fitur ke scikit-learn, array <code>X</code> harus berbentuk:',
        options: ['1D, misalnya (100,)', '2D, misalnya (100, 1)', '3D', 'Bebas'], answer: 1,
        why: 'X harus 2D (sampel, fitur). Ubah dengan <code>.reshape(-1, 1)</code> atau <code>df[["kolom"]]</code>.' },
    ]
  });
})();
