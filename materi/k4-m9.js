// Kelas 4 (ML), Modul 9: Penutup dan Modul 10: Proyek Akhir.
Object.assign(window.MATERI, {
  'k4-m9-b1': ART(
    'Kamu bisa merangkai seluruh alur ML (data, prapemrosesan, model, tuning, evaluasi) dalam satu proyek dan merencanakan langkah berikutnya.',
    `<h3>Merangkum perjalananmu</h3>
<p>Di kelas ini kamu melewati: konsep dan alur kerja ML, klasifikasi (k-NN, logistic regression, pohon, random forest, Naive Bayes, SVM), regresi (linear, polinomial, regularisasi), clustering (k-means, hierarchical, DBSCAN, PCA), feature engineering, overfitting dan underfitting, serta hyperparameter tuning. Semuanya terhubung dalam satu alur yang sama:</p>
<ol><li>Rumuskan masalah dan ukuran keberhasilan.</li><li>Pahami dan bersihkan data.</li><li>Bagi data (data uji disimpan sampai akhir).</li><li>Bangun pipeline: prapemrosesan dan model.</li><li>Setel hyperparameter dengan validasi silang.</li><li>Evaluasi sekali di data uji dengan metrik yang tepat.</li><li>Dokumentasikan dan pantau.</li></ol>
<h3>Contoh alur lengkap</h3>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = load_breast_cancer(return_X_y=True)
Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
pipa = make_pipeline(StandardScaler(), SVC())
cari = GridSearchCV(pipa, {"svc__C": [0.1, 1, 10], "svc__kernel": ["linear", "rbf"]}, cv=5).fit(Xl, yl)
print(cari.best_params_)
print(round(cari.score(Xu, yu), 3))</code></pre>
<p>Perhatikan: tuning memakai data latih saja, dan data uji baru disentuh satu kali di akhir.</p>
<h3>Langkah berikutnya</h3>
<ul><li><b>Kelas Analisis Data</b>: pandas dan visualisasi mendalam untuk data nyata yang kotor.</li><li><b>Matematika untuk Data Science</b>: probabilitas, statistik inferensial, dan aljabar linear di balik model.</li><li><b>Deep learning</b> (TensorFlow atau PyTorch) untuk gambar, suara, dan teks.</li><li><b>MLOps</b>: pelacakan eksperimen, deployment, dan pemantauan model.</li><li><b>Proyek portofolio</b> dengan data yang kamu minati.</li></ul>`,
    ['Alur ML: rumuskan masalah, bersihkan data, bagi, pipeline, tuning, evaluasi, dokumentasi.', 'Data uji disentuh sekali di akhir; tuning memakai data latih saja.', 'Lanjutkan ke analisis data, matematika, deep learning, MLOps, dan proyek portofolio.'],
    '<p>Tulis <code>alur_lengkap()</code> yang mengerjakan alur contoh (breast cancer, <code>test_size=0.25, random_state=0, stratify=y</code>, pipeline scaler dan SVC, grid <code>svc__C</code> [0.1, 1, 10], <code>cv=5</code>) dan mengembalikan skor pada data uji (float).</p>',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import GridSearchCV, train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\ndef alur_lengkap():\n    return 0.0\n\nprint(alur_lengkap())\n',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import GridSearchCV, train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\ndef alur_lengkap():\n    X, y = load_breast_cancer(return_X_y=True)\n    Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    pipa = make_pipeline(StandardScaler(), SVC())\n    cari = GridSearchCV(pipa, {"svc__C": [0.1, 1, 10]}, cv=5).fit(Xl, yl)\n    return float(cari.score(Xu, yu))\n\nprint(alur_lengkap())\n',
    'a = alur_lengkap()\nassert 0.93 < a <= 1.0 and isinstance(a, float)'),

  'k4-m9-b2': UJI('akhir Belajar Machine Learning untuk Pemula', [
    ['Urutan alur kerja ML yang paling tepat adalah...', ['Latih, rumuskan masalah, kumpulkan data', 'Rumuskan masalah, siapkan data, bagi, bangun dan setel model, evaluasi', 'Evaluasi, latih, bersihkan', 'Deploy, latih, kumpulkan'], 1, 'Mulai dari masalah, siapkan data, pisahkan data uji, bangun dan setel model, lalu evaluasi akhir.'],
    ['Tugas memprediksi apakah pelanggan akan berhenti berlangganan adalah...', ['Regresi', 'Klasifikasi', 'Clustering', 'Reduksi dimensi'], 1, 'Jawabannya kategori (berhenti atau tidak), jadi klasifikasi.'],
    ['Mengapa data uji tidak boleh dipakai untuk memilih hyperparameter?', ['Karena terlalu kecil', 'Karena skor uji menjadi terlalu optimistis (kebocoran)', 'Karena tidak punya label', 'Tidak ada alasan'], 1, 'Memakai data uji untuk memilih membuatnya ikut memengaruhi model sehingga tidak lagi mencerminkan data baru.'],
    ['Pada data tidak seimbang, ukuran yang lebih tepat daripada akurasi adalah...', ['Jumlah baris', 'Recall, presisi, atau F1', 'Waktu latih', 'Jumlah fitur'], 1, 'Akurasi menyesatkan bila satu kelas jauh lebih dominan.'],
    ['Skor latih tinggi dan skor uji jauh lebih rendah menandakan...', ['Underfitting', 'Overfitting', 'Model ideal', 'Kebocoran saja'], 1, 'Model menghafal data latih dan tidak menggeneralisasi.'],
    ['Metode yang cocok untuk mengelompokkan pelanggan tanpa label adalah...', ['Logistic regression', 'K-means', 'Linear regression', 'Naive Bayes'], 1, 'K-means adalah algoritma clustering yang tidak butuh label.'],
    ['Pipeline berguna karena...', ['Mempercepat internet', 'Mencegah kebocoran dan menjaga prapemrosesan konsisten', 'Menghapus data uji', 'Menambah fitur otomatis'], 1, 'Semua transformasi dipelajari hanya dari data latih dan diterapkan sama pada data baru.'],
    ['Ridge regression mengurangi overfitting dengan...', ['Menambah fitur', 'Memberi penalti pada besar koefisien', 'Menghapus baris', 'Mengubah label'], 1, 'Penalti L2 menahan koefisien agar tidak terlalu besar.'],
    ['GridSearchCV dengan cv=5 melakukan...', ['Satu kali latih', 'Latih dan validasi pada lima pembagian untuk tiap kombinasi', 'Hanya menghitung akurasi', 'Mengacak label'], 1, 'Tiap kombinasi dinilai dengan validasi silang lima lipatan.'],
    ['Data drift setelah model dipakai menuntut kita untuk...', ['Mengabaikannya', 'Memantau performa dan melatih ulang bila perlu', 'Menghapus model', 'Menambah k'], 1, 'Distribusi data yang berubah menurunkan performa sehingga perlu dipantau dan model diperbarui.'],
  ]),

  'k4-m10-b1': PROYEK({
    ringkas: 'Membangun solusi machine learning utuh pada dataset pilihanmu, dari rumusan masalah sampai laporan.',
    tugas: `<p>Pilih satu dataset tabular yang kamu minati (misalnya dari Kaggle, data.go.id, atau UCI) dan bangun proyek ML <b>supervised</b> (klasifikasi atau regresi) yang utuh. Dataset harus punya minimal 500 baris dan 5 fitur. Hasil akhirnya berupa notebook (atau skrip) yang bisa dijalankan ulang, README, dan ringkasan temuan.</p>`,
    langkah: [
      'Rumuskan masalah: keputusan apa yang dibantu, apa targetnya, dan apa ukuran keberhasilan (pilih metrik dan alasannya).',
      'Lakukan eksplorasi data: bentuk, tipe, nilai kosong, distribusi, pencilan, dan hubungan fitur dengan target. Sertakan minimal tiga visualisasi.',
      'Bersihkan data dan lakukan feature engineering. Catat setiap keputusan dan alasannya.',
      'Bagi data (stratifikasi bila klasifikasi) dan buat model baseline sederhana.',
      'Bangun minimal dua model berbeda dalam Pipeline, setel hyperparameter dengan cross-validation (GridSearchCV atau RandomizedSearchCV).',
      'Evaluasi model terbaik satu kali pada data uji dengan metrik yang tepat. Sertakan confusion matrix atau analisis residual dan analisis kesalahan.',
      'Tulis laporan: temuan utama, keterbatasan, risiko etika (bias, privasi), dan saran langkah berikutnya.',
      'Unggah ke GitHub dengan README (tujuan, data, cara menjalankan, hasil) dan requirements.txt.',
    ],
    kriteria: [
      'Rumusan masalah dan metrik jelas serta masuk akal bagi kebutuhan (lulus bila ada alasan memilih metrik).',
      'Eksplorasi dan pembersihan data terdokumentasi, termasuk keputusan penanganan nilai kosong dan pencilan.',
      'Tidak ada kebocoran data: pembagian dilakukan sebelum prapemrosesan yang dipelajari, atau memakai Pipeline.',
      'Ada baseline dan minimal dua model, serta tuning dengan validasi silang; model terbaik mengalahkan baseline.',
      'Evaluasi akhir pada data uji dilakukan sekali, dengan metrik dan analisis kesalahan yang sesuai.',
      'Proyek dapat dijalankan ulang (seed dikunci, requirements ada) dan README menjelaskan hasil serta keterbatasan.',
    ],
    contoh: `<p>Bentuk keluaran yang diharapkan (bukan jawaban jadi):</p>
<ul><li><b>README.md</b>: judul, pertanyaan yang dijawab, sumber dan ukuran data, ringkasan hasil (misalnya "F1 = 0.84 pada data uji, baseline 0.62"), dan cara menjalankan.</li><li><b>notebook.ipynb</b>: bagian EDA, pembersihan, pemodelan, tuning, evaluasi, dan kesimpulan.</li><li><b>requirements.txt</b>: daftar pustaka beserta versi.</li><li><b>Tabel perbandingan model</b> berisi skor validasi dan skor uji.</li></ul>`,
  }),
});
