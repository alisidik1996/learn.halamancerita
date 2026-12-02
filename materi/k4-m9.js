// Kelas 4 Machine Learning, Modul 9: Penutup (1 artikel + 1 ujian) dan Modul 10: Proyek Akhir (1 submission).
Object.assign(window.MATERI, {
  'k4-m9-b1': A({
    judul: 'Rangkuman Kelas Machine Learning dan Langkah Berikutnya',
    tujuan: 'Kamu bisa merangkum alur dan teknik ML yang sudah dipelajari serta memilih topik lanjutan.',
    isi: `<h3>Peta yang sudah dikuasai</h3>
<table><thead><tr><th>Tahap</th><th>Teknik</th></tr></thead><tbody>
<tr><td>Rumusan</td><td>jenis tugas, target, metrik bisnis dan teknis, baseline</td></tr>
<tr><td>Data</td><td>EDA, missing value, outlier, encoding, scaling, transformasi, fitur baru, kebocoran data</td></tr>
<tr><td>Model</td><td>KNN, logistic regression, decision tree, random forest, Naive Bayes, SVM, regresi linear dan regularisasi, gradient boosting, K-Means, hierarchical, DBSCAN, PCA</td></tr>
<tr><td>Evaluasi</td><td>train-test split, validasi silang, confusion matrix, precision/recall/F1, ROC-AUC, MAE/RMSE/R², silhouette</td></tr>
<tr><td>Optimasi</td><td>bias-varians, learning dan validation curve, regularisasi, GridSearchCV, RandomizedSearchCV</td></tr>
<tr><td>Produksi</td><td>pipeline, joblib, deployment, monitoring drift, model card</td></tr></tbody></table>
<h3>Topik lanjutan</h3>
<ul><li>Gradient boosting modern: XGBoost, LightGBM, CatBoost.</li><li>Deep learning dengan TensorFlow/Keras atau PyTorch.</li><li>Time series forecasting, NLP, computer vision.</li><li>MLOps: MLflow, CI/CD model, pemantauan.</li><li>Interpretasi: SHAP, partial dependence.</li></ul>
<pre class="run"><code>alur = ["rumusan", "data", "praproses", "split", "model", "validasi", "tuning", "uji", "deploy", "monitor"]
print(" -> ".join(alur))</code></pre>`,
    ringkasan: ['Alur ML: rumusan, data, praproses, pemodelan, evaluasi, tuning, produksi.', 'Pipeline dan validasi silang menjaga hasil jujur.', 'Lanjutkan ke boosting modern, deep learning, dan MLOps.'],
    tugas: '<p>Tulis fungsi <code>urutan_benar(langkah)</code> yang mengembalikan <code>True</code> bila list langkah memuat <code>"split"</code> sebelum <code>"tuning"</code> dan <code>"tuning"</code> sebelum <code>"uji"</code>.</p>',
    starter: 'def urutan_benar(langkah):\n    return True\n',
    solution: 'def urutan_benar(langkah):\n    try:\n        return langkah.index("split") < langkah.index("tuning") < langkah.index("uji")\n    except ValueError:\n        return False\n',
    test: 'assert urutan_benar(["data", "split", "tuning", "uji"]) is True and urutan_benar(["data", "tuning", "split", "uji"]) is False and urutan_benar(["split", "uji"]) is False',
  }),

  'k4-m9-b2': UJI('Penutup Kelas Machine Learning untuk Pemula', [
    ['Data uji sebaiknya dipakai...', ['Berulang kali saat tuning', 'Sekali di akhir setelah model dipilih', 'Untuk fit scaler', 'Tidak perlu'], 1, 'Agar estimasi kinerja tetap jujur.'],
    ['Model yang sangat dipengaruhi skala fitur adalah...', ['Random forest', 'KNN', 'Decision tree', 'Gradient boosting'], 1, 'KNN memprediksi berdasarkan jarak antar titik, sehingga fitur berskala besar mendominasi.'],
    ['Untuk segmentasi pelanggan tanpa label dipakai...', ['Regresi linear', 'Clustering seperti K-Means', 'Logistic regression', 'Naive Bayes'], 1, 'Tidak ada label sehingga memakai unsupervised learning.'],
    ['Metrik regresi dalam satuan target yang mudah dijelaskan adalah...', ['R²', 'MAE', 'AUC', 'Silhouette'], 1, 'MAE: rata-rata galat absolut.'],
    ['Scaler di-fit pada seluruh data sebelum split menyebabkan...', ['Hasil lebih jujur', 'Kebocoran data', 'Underfitting', 'Tidak ada efek'], 1, 'Statistik data uji ikut memengaruhi pelatihan.'],
    ['Alat untuk mencari kombinasi hyperparameter dengan validasi silang adalah...', ['joblib', 'GridSearchCV', 'StandardScaler', 'PCA'], 1, 'GridSearchCV mencoba kombinasi dan memilih terbaik.'],
  ]),

  'k4-m10-b1': P({
    judul: 'Proyek Akhir: Membangun Model Machine Learning dari Ujung ke Ujung',
    ringkas: 'Bangun, evaluasi, dan jelaskan sebuah model machine learning untuk masalah nyata, lengkap dengan pipeline yang siap dipakai.',
    tugas: `<p>Pilih satu masalah klasifikasi atau regresi dari dataset publik (misalnya Telco Customer Churn, Bank Marketing, House Prices, atau dataset dari data.go.id dan Kaggle) dengan minimal 1.000 baris dan campuran fitur numerik serta kategori. Bangun model yang menjawab kebutuhan bisnis yang jelas, bandingkan beberapa algoritma, lakukan tuning, dan laporkan hasilnya dengan jujur.</p>`,
    langkah: [
      'Tulis rumusan masalah: keputusan bisnis yang dibantu, target, jenis tugas, metrik teknis dan bisnis, serta baseline.',
      'Lakukan EDA: sebaran target, tipe fitur, nilai kosong, outlier, dan korelasi dengan target. Catat temuan penting.',
      'Sisihkan data uji (stratify untuk klasifikasi). Bangun ColumnTransformer untuk imputasi, encoding, dan scaling.',
      'Bandingkan minimal tiga model (termasuk baseline) dengan validasi silang memakai metrik yang sesuai.',
      'Tuning hyperparameter model terbaik dengan GridSearchCV atau RandomizedSearchCV di dalam pipeline.',
      'Evaluasi sekali di data uji: confusion matrix dan metrik klasifikasi, atau MAE/RMSE/R² dan analisis residual.',
      'Jelaskan model dengan permutation importance dan periksa tanda kebocoran data.',
      'Simpan pipeline final dengan joblib, tulis README dan model card (tujuan, data, metrik, batasan), lalu unggah ke GitHub.',
    ],
    kriteria: [
      'Rumusan masalah, metrik, dan baseline tertulis jelas dan masuk akal.',
      'Praproses dilakukan di dalam pipeline sehingga tidak ada kebocoran data.',
      'Perbandingan model memakai validasi silang dan metrik yang sama.',
      'Tuning terdokumentasi dan model final dievaluasi sekali pada data uji.',
      'Interpretasi fitur penting dan batasan model dijelaskan.',
      'Kode bisa dijalankan ulang (seed, requirements.txt) dan pipeline tersimpan.',
    ],
    contoh: `<p>Contoh ringkasan: "Model random forest memprediksi pelanggan yang berhenti dengan recall 0.78 dan precision 0.61 pada data uji (baseline recall 0.0, regresi logistik 0.71). Tiga fitur terpenting: lama berlangganan, jenis kontrak bulanan, dan tagihan bulanan. Bila promo diberikan pada 20% pelanggan dengan skor tertinggi, sekitar 55% pelanggan yang akan berhenti terjangkau." Angka ini ilustrasi; hasilmu bergantung pada datamu.</p>`,
  }),
});
