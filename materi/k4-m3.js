// Kelas 4 (ML), Modul 3: Supervised Learning - Klasifikasi (15 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k4-m3-b1': ART(
    'Kamu memahami klasifikasi biner dan multikelas serta cara mengubah skor atau probabilitas menjadi label.',
    `<h3>Memprediksi kategori</h3>
<p>Klasifikasi memprediksi <b>kategori</b>: spam atau bukan (biner), jenis bunga (multikelas). Banyak model menghasilkan <b>probabilitas</b> lebih dulu, lalu label ditentukan dengan <b>ambang (threshold)</b>, biasanya 0.5.</p>
<pre class="run"><code>probabilitas = [0.92, 0.35, 0.51, 0.08]
print(["spam" if p &gt;= 0.5 else "bukan" for p in probabilitas])</code></pre>`,
    ['Klasifikasi memprediksi kategori, biner atau multikelas.', 'Banyak model menghasilkan probabilitas yang diubah menjadi label dengan ambang.', 'Ambang bawaan 0.5 dapat disesuaikan menurut kebutuhan.'],
    '<p>Tulis <code>ke_label(prob, ambang=0.5)</code> yang mengembalikan list 1 (bila prob &gt;= ambang) atau 0.</p>',
    'def ke_label(prob, ambang=0.5):\n    return []\n\nprint(ke_label([0.9, 0.2]))\n',
    'def ke_label(prob, ambang=0.5):\n    return [1 if p >= ambang else 0 for p in prob]\n\nprint(ke_label([0.9, 0.2]))\n',
    'assert ke_label([0.92, 0.35, 0.5, 0.08]) == [1, 0, 1, 0]\nassert ke_label([0.6, 0.7], 0.65) == [0, 1]'),

  'k4-m3-b2': ART(
    'Kamu bisa menyempurnakan k-NN dengan voting k tetangga dan memahami peran k.',
    `<h3>k-NN dengan banyak tetangga</h3>
<p>Dengan k &gt; 1, ambil <b>k tetangga terdekat</b> lalu ambil kelas terbanyak (voting). k kecil membuat batas keputusan rumit dan peka derau (overfitting). k besar membuat model terlalu halus (underfitting). Pilih k lewat validasi, dan skalakan fitur.</p>
<pre class="run"><code>import numpy as np
from collections import Counter

X = np.array([[1, 1], [2, 2], [3, 3], [8, 8], [9, 9]])
y = ["a", "a", "a", "b", "b"]
jarak = np.linalg.norm(X - np.array([4, 4]), axis=1)
terdekat = np.argsort(jarak)[:3]
print(Counter(y[i] for i in terdekat).most_common(1)[0][0])</code></pre>`,
    ['k-NN memberi suara dari k tetangga terdekat.', 'k kecil rawan overfitting, k besar rawan underfitting.', 'Skalakan fitur karena k-NN berbasis jarak.'],
    '<p>Tulis <code>knn_prediksi(X, y, titik, k)</code> yang mengembalikan kelas terbanyak di antara <code>k</code> tetangga terdekat (jarak Euclid). Bila seri, pilih kelas yang tetangganya paling dekat lebih dulu muncul.</p>',
    'def knn_prediksi(X, y, titik, k):\n    return None\n\nprint(knn_prediksi([[0], [1]], ["a", "b"], [0.2], 1))\n',
    'import numpy as np\nfrom collections import Counter\n\ndef knn_prediksi(X, y, titik, k):\n    jarak = np.linalg.norm(np.array(X, dtype=float) - np.array(titik, dtype=float), axis=1)\n    urut = np.argsort(jarak, kind="stable")[:k]\n    suara = Counter(y[i] for i in urut)\n    return max(suara, key=lambda c: (suara[c], -[y[i] for i in urut].index(c)))\n\nprint(knn_prediksi([[0], [1]], ["a", "b"], [0.2], 1))\n',
    'X = [[1, 1], [2, 2], [3, 3], [8, 8], [9, 9]]\ny = ["a", "a", "a", "b", "b"]\nassert knn_prediksi(X, y, [4, 4], 3) == "a"\nassert knn_prediksi(X, y, [8.5, 8.5], 3) == "b"\nassert knn_prediksi(X, y, [8.5, 8.5], 1) == "b"\nassert knn_prediksi([[0], [10], [11]], ["a", "b", "b"], [5], 1) == "a"'),

  'k4-m3-b3': ART(
    'Kamu memahami logistic regression dan fungsi sigmoid yang mengubah skor menjadi probabilitas.',
    `<h3>Garis yang menghasilkan probabilitas</h3>
<p>Logistic regression menghitung skor linear <code>z = w1 x1 + ... + b</code>, lalu <b>sigmoid</b> mengubahnya menjadi probabilitas antara 0 dan 1: <code>1 / (1 + e^(-z))</code>. Meski bernama regresi, ia dipakai untuk klasifikasi. Koefisiennya mudah ditafsirkan, sehingga cocok sebagai model dasar.</p>
<pre class="run"><code>import numpy as np
def sigmoid(z):
    return 1 / (1 + np.exp(-z))
print(sigmoid(0), round(sigmoid(2), 3), round(sigmoid(-2), 3))</code></pre>`,
    ['Sigmoid mengubah skor linear menjadi probabilitas 0 sampai 1.', 'Logistic regression dipakai untuk klasifikasi walau bernama regresi.', 'Koefisien mudah ditafsirkan sehingga cocok sebagai model dasar.'],
    '<p>Tulis <code>prob_logistik(w, b, x)</code> yang menghitung <code>sigmoid(w . x + b)</code> dan mengembalikannya dibulatkan 4 desimal.</p>',
    'import numpy as np\n\ndef prob_logistik(w, b, x):\n    return 0.0\n\nprint(prob_logistik([1, 1], 0, [0, 0]))\n',
    'import numpy as np\n\ndef prob_logistik(w, b, x):\n    z = float(np.dot(w, x)) + b\n    return round(float(1 / (1 + np.exp(-z))), 4)\n\nprint(prob_logistik([1, 1], 0, [0, 0]))\n',
    'assert prob_logistik([1, 1], 0, [0, 0]) == 0.5\nassert prob_logistik([2], 0, [1]) == 0.8808\nassert prob_logistik([1, -1], 1, [1, 1]) == 0.7311'),

  'k4-m3-b4': ART(
    'Kamu memahami cara decision tree memilih pemisahan memakai impuritas Gini.',
    `<h3>Pohon keputusan</h3>
<p>Pohon keputusan mengajukan pertanyaan berurutan ("umur &gt; 30?") untuk memisahkan kelas. Pemisahan terbaik membuat kelompok hasil sebersih mungkin. Ukuran kemurnian: <b>Gini</b> = 1 - jumlah(p_kelas²). Gini 0 berarti murni, 0.5 berarti campuran seimbang dua kelas. Pohon mudah dijelaskan tetapi rawan overfitting.</p>
<pre class="run"><code>from collections import Counter
def gini(label):
    n = len(label)
    return 1 - sum((c / n) ** 2 for c in Counter(label).values())
print(gini(["a", "a", "a"]), gini(["a", "a", "b", "b"]))</code></pre>`,
    ['Pohon keputusan memisahkan data lewat pertanyaan berurutan.', 'Gini mengukur ketidakmurnian: 0 murni, makin besar makin campur.', 'Pohon mudah dijelaskan tetapi rawan overfitting.'],
    '<p>Tulis <code>gini(label)</code> dan <code>gini_split(kiri, kanan)</code> yang mengembalikan Gini berbobot dua kelompok (bobot sesuai ukuran kelompok). Bulatkan <code>gini_split</code> ke 4 desimal.</p>',
    'def gini(label):\n    return 0.0\n\ndef gini_split(kiri, kanan):\n    return 0.0\n\nprint(gini(["a", "b"]))\n',
    'from collections import Counter\n\ndef gini(label):\n    n = len(label)\n    return 1 - sum((c / n) ** 2 for c in Counter(label).values())\n\ndef gini_split(kiri, kanan):\n    n = len(kiri) + len(kanan)\n    return round(len(kiri) / n * gini(kiri) + len(kanan) / n * gini(kanan), 4)\n\nprint(gini(["a", "b"]))\n',
    'assert gini(["a", "a", "a"]) == 0.0\nassert gini(["a", "a", "b", "b"]) == 0.5\nassert gini_split(["a", "a"], ["b", "b"]) == 0.0\nassert gini_split(["a", "a", "b"], ["b", "b", "a"]) == 0.4444'),

  'k4-m3-b5': ART(
    'Kamu bisa mengendalikan kompleksitas pohon dengan max_depth dan melihat dampaknya pada skor latih dan uji.',
    `<h3>Pohon yang terlalu dalam menghafal</h3>
<p>Tanpa batas kedalaman, pohon terus memisahkan sampai tiap daun murni, artinya menghafal data latih (skor latih 1.0 tetapi skor uji lebih rendah). Parameter <code>max_depth</code>, <code>min_samples_leaf</code> membatasinya.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.3, random_state=0)
for d in [1, 3, None]:
    m = DecisionTreeClassifier(max_depth=d, random_state=0).fit(Xl, yl)
    print(d, round(m.score(Xl, yl), 3), round(m.score(Xu, yu), 3))</code></pre>`,
    ['Pohon tanpa batas menghafal data latih.', 'max_depth dan min_samples_leaf membatasi kompleksitas.', 'Bandingkan skor latih dan uji untuk menemukan kedalaman yang pas.'],
    '<p>Tulis <code>skor_kedalaman(d)</code> yang melatih <code>DecisionTreeClassifier(max_depth=d, random_state=0)</code> pada breast cancer (<code>test_size=0.3, random_state=0</code>) dan mengembalikan <code>(skor_latih, skor_uji)</code>.</p>',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef skor_kedalaman(d):\n    return 0.0, 0.0\n\nprint(skor_kedalaman(3))\n',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\ndef skor_kedalaman(d):\n    X, y = load_breast_cancer(return_X_y=True)\n    Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.3, random_state=0)\n    m = DecisionTreeClassifier(max_depth=d, random_state=0).fit(Xl, yl)\n    return float(m.score(Xl, yl)), float(m.score(Xu, yu))\n\nprint(skor_kedalaman(3))\n',
    'a, b = skor_kedalaman(None)\nassert a == 1.0 and b < 1.0\nc, d = skor_kedalaman(1)\nassert c < a\nassert skor_kedalaman(3)[1] > 0.88'),

  'k4-m3-b6': ART(
    'Kamu memahami random forest sebagai kumpulan pohon yang memberi suara bersama.',
    `<h3>Banyak pohon lebih baik dari satu</h3>
<p>Random forest melatih banyak pohon pada sampel data acak dan subset fitur acak, lalu memakai <b>voting</b> hasilnya. Keberagaman pohon mengurangi overfitting. Biasanya kuat tanpa banyak penyetelan, tetapi kurang mudah dijelaskan dibanding satu pohon.</p>
<pre class="run"><code>from collections import Counter
suara_pohon = ["a", "b", "a", "a", "b"]
print(Counter(suara_pohon).most_common(1)[0][0])</code></pre>`,
    ['Random forest melatih banyak pohon pada data dan fitur acak.', 'Hasil akhir lewat voting mengurangi overfitting.', 'Kuat tanpa banyak penyetelan, tetapi kurang mudah dijelaskan.'],
    '<p>Tulis <code>voting(prediksi_pohon)</code>: <code>prediksi_pohon</code> adalah list prediksi per pohon, tiap prediksi list label untuk semua sampel. Kembalikan list label terbanyak per sampel (seri: label yang muncul lebih dulu di urutan pohon).</p>',
    'def voting(prediksi_pohon):\n    return []\n\nprint(voting([[0, 1], [0, 0], [1, 1]]))\n',
    'from collections import Counter\n\ndef voting(prediksi_pohon):\n    hasil = []\n    for suara in zip(*prediksi_pohon):\n        hitung = Counter(suara)\n        hasil.append(max(hitung, key=lambda c: (hitung[c], -suara.index(c))))\n    return hasil\n\nprint(voting([[0, 1], [0, 0], [1, 1]]))\n',
    'assert voting([[0, 1], [0, 0], [1, 1]]) == [0, 1]\nassert voting([["a"], ["b"]]) == ["a"]\nassert voting([[1, 1, 0], [1, 0, 0], [0, 0, 0]]) == [1, 0, 0]'),

  'k4-m3-b7': ART(
    'Kamu memahami Naive Bayes dan teorema Bayes untuk menghitung peluang kelas.',
    `<h3>Teorema Bayes</h3>
<p>Naive Bayes memakai <code>P(kelas | fitur) = P(fitur | kelas) x P(kelas) / P(fitur)</code> dengan asumsi "naif" bahwa fitur saling bebas. Cepat, bekerja baik pada teks (klasifikasi spam), dan butuh sedikit data.</p>
<pre class="run"><code>p_spam = 0.3
p_kata_spam = 0.6      # kata "gratis" muncul di 60% spam
p_kata_bukan = 0.05    # dan di 5% bukan spam
p_kata = p_kata_spam * p_spam + p_kata_bukan * (1 - p_spam)
print(round(p_kata_spam * p_spam / p_kata, 3))</code></pre>`,
    ['Naive Bayes menerapkan teorema Bayes dengan asumsi fitur saling bebas.', 'Cepat, butuh sedikit data, dan sering dipakai untuk klasifikasi teks.', 'Probabilitas posterior = likelihood x prior dibagi evidence.'],
    '<p>Tulis <code>posterior(prior, p_fitur_kelas, p_fitur_lain)</code> yang menghitung <code>P(kelas | fitur)</code>: <code>prior</code> = P(kelas), <code>p_fitur_kelas</code> = P(fitur|kelas), <code>p_fitur_lain</code> = P(fitur|bukan kelas). Bulatkan 4 desimal.</p>',
    'def posterior(prior, p_fitur_kelas, p_fitur_lain):\n    return 0.0\n\nprint(posterior(0.3, 0.6, 0.05))\n',
    'def posterior(prior, p_fitur_kelas, p_fitur_lain):\n    evidence = p_fitur_kelas * prior + p_fitur_lain * (1 - prior)\n    return round(p_fitur_kelas * prior / evidence, 4)\n\nprint(posterior(0.3, 0.6, 0.05))\n',
    'assert posterior(0.3, 0.6, 0.05) == 0.8372\nassert posterior(0.5, 0.5, 0.5) == 0.5\nassert posterior(0.01, 0.99, 0.05) == 0.1667'),

  'k4-m3-b8': ART(
    'Kamu memahami gagasan support vector machine (SVM): memisahkan kelas dengan margin selebar mungkin.',
    `<h3>Margin terlebar</h3>
<p>SVM mencari batas pemisah (hyperplane) yang memberi <b>margin</b> terbesar antara dua kelas. Titik terdekat yang menentukan batas disebut <i>support vector</i>. Dengan fungsi kernel, SVM bisa memisahkan data yang tidak linear. Fitur harus diskalakan, dan SVM kurang cocok untuk data sangat besar.</p>
<pre class="run"><code>import numpy as np
w = np.array([3.0, 4.0])
print(2 / np.linalg.norm(w))     # lebar margin = 2 / ||w||</code></pre>`,
    ['SVM mencari batas pemisah dengan margin terbesar.', 'Support vector adalah titik terdekat yang menentukan batas.', 'Kernel memungkinkan pemisahan non-linear, dan fitur perlu diskalakan.'],
    '<p>Tulis <code>lebar_margin(w)</code> yang mengembalikan <code>2 / ||w||</code> (norma Euclid) dibulatkan 4 desimal.</p>',
    'import numpy as np\n\ndef lebar_margin(w):\n    return 0.0\n\nprint(lebar_margin([3, 4]))\n',
    'import numpy as np\n\ndef lebar_margin(w):\n    return round(float(2 / np.linalg.norm(w)), 4)\n\nprint(lebar_margin([3, 4]))\n',
    'assert lebar_margin([3, 4]) == 0.4\nassert lebar_margin([1, 0]) == 2.0\nassert lebar_margin([1, 1]) == 1.4142'),

  'k4-m3-b9': ART(
    'Kamu bisa menyusun confusion matrix untuk melihat jenis kesalahan klasifikasi.',
    `<h3>Matriks yang menunjukkan kesalahan</h3>
<p>Confusion matrix menghitung berapa sampel dari kelas <i>aktual</i> A yang diprediksi sebagai kelas B. Diagonalnya prediksi benar, di luar diagonal adalah kesalahan. Dari sini terlihat kelas mana yang sering tertukar.</p>
<pre class="run"><code>from sklearn.metrics import confusion_matrix
print(confusion_matrix([0, 0, 1, 1, 1], [0, 1, 1, 1, 0]))</code></pre>
<p>Baris = kelas aktual, kolom = kelas prediksi.</p>`,
    ['Confusion matrix menghitung pasangan kelas aktual dan prediksi.', 'Diagonal berisi prediksi benar, selain itu kesalahan.', 'Menunjukkan kelas mana yang sering tertukar.'],
    '<p>Tulis <code>matriks_konfusi(aktual, prediksi, kelas)</code> yang mengembalikan list bersarang: baris mengikuti urutan <code>kelas</code> (aktual), kolom mengikuti urutan <code>kelas</code> (prediksi).</p>',
    'def matriks_konfusi(aktual, prediksi, kelas):\n    return []\n\nprint(matriks_konfusi([0, 1], [0, 1], [0, 1]))\n',
    'def matriks_konfusi(aktual, prediksi, kelas):\n    idx = {c: i for i, c in enumerate(kelas)}\n    m = [[0] * len(kelas) for _ in kelas]\n    for a, p in zip(aktual, prediksi):\n        m[idx[a]][idx[p]] += 1\n    return m\n\nprint(matriks_konfusi([0, 1], [0, 1], [0, 1]))\n',
    'assert matriks_konfusi([0, 0, 1, 1, 1], [0, 1, 1, 1, 0], [0, 1]) == [[1, 1], [1, 2]]\nassert matriks_konfusi(["a", "b", "c"], ["a", "c", "c"], ["a", "b", "c"]) == [[1, 0, 0], [0, 0, 1], [0, 0, 1]]'),

  'k4-m3-b10': ART(
    'Kamu bisa menghitung metrik per kelas dan rata-rata makro untuk klasifikasi multikelas.',
    `<h3>Metrik multikelas</h3>
<p>Pada banyak kelas, presisi, recall, dan F1 dihitung <b>per kelas</b> (kelas itu dianggap positif, sisanya negatif). <b>Macro average</b> merata-ratakan tiap kelas sama rata sehingga kelas kecil tetap diperhitungkan.</p>
<pre class="run"><code>from sklearn.metrics import classification_report
print(classification_report([0, 1, 2, 2, 1], [0, 2, 2, 2, 1]))</code></pre>`,
    ['Metrik multikelas dihitung per kelas dengan kelas itu sebagai positif.', 'Macro average merata-ratakan semua kelas sama rata.', 'classification_report meringkas semuanya.'],
    '<p>Tulis <code>f1_makro(aktual, prediksi)</code> yang menghitung F1 tiap kelas (kelas dari gabungan aktual dan prediksi; F1 = 0 bila penyebut 0) lalu rata-ratanya, dibulatkan 3 desimal.</p>',
    'def f1_makro(aktual, prediksi):\n    return 0.0\n\nprint(f1_makro([0, 1], [0, 1]))\n',
    'def f1_makro(aktual, prediksi):\n    kelas = sorted(set(aktual) | set(prediksi))\n    skor = []\n    for c in kelas:\n        tp = sum(a == c and p == c for a, p in zip(aktual, prediksi))\n        fp = sum(a != c and p == c for a, p in zip(aktual, prediksi))\n        fn = sum(a == c and p != c for a, p in zip(aktual, prediksi))\n        d = 2 * tp + fp + fn\n        skor.append(2 * tp / d if d else 0.0)\n    return round(sum(skor) / len(skor), 3)\n\nprint(f1_makro([0, 1], [0, 1]))\n',
    'assert f1_makro([0, 1, 2, 2, 1], [0, 2, 2, 2, 1]) == 0.822\nassert f1_makro([0, 1], [0, 1]) == 1.0\nassert f1_makro([0, 0], [1, 1]) == 0.0'),

  'k4-m3-b11': ART(
    'Kamu memahami kurva ROC dan AUC serta bisa menghitung TPR dan FPR pada suatu ambang.',
    `<h3>ROC: performa di semua ambang</h3>
<p>Mengubah ambang mengubah keseimbangan antara <b>TPR</b> (recall = TP / (TP + FN)) dan <b>FPR</b> (FP / (FP + TN)). Kurva ROC memplot TPR terhadap FPR untuk semua ambang. <b>AUC</b> (luas di bawah kurva) merangkumnya: 0.5 setara tebakan acak, 1.0 sempurna.</p>
<pre class="run"><code>from sklearn.metrics import roc_auc_score
print(roc_auc_score([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]))</code></pre>`,
    ['TPR dan FPR berubah mengikuti ambang.', 'Kurva ROC menunjukkan trade-off TPR dan FPR di semua ambang.', 'AUC 0.5 setara tebakan acak dan 1.0 sempurna.'],
    '<p>Tulis <code>tpr_fpr(aktual, skor, ambang)</code> yang memprediksi 1 bila <code>skor &gt;= ambang</code> dan mengembalikan <code>(tpr, fpr)</code> dibulatkan 3 desimal.</p>',
    'def tpr_fpr(aktual, skor, ambang):\n    return 0.0, 0.0\n\nprint(tpr_fpr([0, 1], [0.2, 0.8], 0.5))\n',
    'def tpr_fpr(aktual, skor, ambang):\n    pred = [1 if s >= ambang else 0 for s in skor]\n    tp = sum(a == 1 and p == 1 for a, p in zip(aktual, pred))\n    fn = sum(a == 1 and p == 0 for a, p in zip(aktual, pred))\n    fp = sum(a == 0 and p == 1 for a, p in zip(aktual, pred))\n    tn = sum(a == 0 and p == 0 for a, p in zip(aktual, pred))\n    return round(tp / (tp + fn), 3), round(fp / (fp + tn), 3)\n\nprint(tpr_fpr([0, 1], [0.2, 0.8], 0.5))\n',
    'a = [0, 0, 1, 1]\ns = [0.1, 0.4, 0.35, 0.8]\nassert tpr_fpr(a, s, 0.5) == (0.5, 0.0)\nassert tpr_fpr(a, s, 0.3) == (1.0, 0.5)\nassert tpr_fpr(a, s, 0.9) == (0.0, 0.0)'),

  'k4-m3-b12': ART(
    'Kamu bisa menangani data tidak seimbang dengan bobot kelas.',
    `<h3>Data tidak seimbang</h3>
<p>Bila satu kelas jauh lebih jarang (misalnya penipuan), model cenderung mengabaikannya. Pendekatan: gunakan metrik yang tepat (recall, F1, PR-AUC), beri <b>bobot kelas</b> agar kesalahan pada kelas minoritas lebih mahal (<code>class_weight="balanced"</code>), atau lakukan resampling (oversampling minoritas, undersampling mayoritas). Resampling dilakukan hanya pada data latih.</p>
<pre class="run"><code>from collections import Counter
y = [0] * 90 + [1] * 10
n, k = len(y), 2
print({c: round(n / (k * j), 2) for c, j in Counter(y).items()})</code></pre>`,
    ['Data tidak seimbang membuat model mengabaikan kelas minoritas.', 'Pakai metrik yang tepat dan bobot kelas atau resampling.', 'Resampling hanya pada data latih.'],
    '<p>Tulis <code>bobot_kelas(label)</code> yang mengembalikan dictionary bobot "balanced": <code>n_sampel / (n_kelas x jumlah_kelas_itu)</code>, dibulatkan 3 desimal.</p>',
    'def bobot_kelas(label):\n    return {}\n\nprint(bobot_kelas([0, 0, 1]))\n',
    'from collections import Counter\n\ndef bobot_kelas(label):\n    n, k = len(label), len(set(label))\n    return {c: round(n / (k * j), 3) for c, j in Counter(label).items()}\n\nprint(bobot_kelas([0, 0, 1]))\n',
    'assert bobot_kelas([0] * 90 + [1] * 10) == {0: 0.556, 1: 5.0}\nassert bobot_kelas([0, 1]) == {0: 1.0, 1: 1.0}'),

  'k4-m3-b13': ART(
    'Kamu bisa memilih ambang keputusan sesuai kebutuhan bisnis.',
    `<h3>Ambang bukan hanya 0.5</h3>
<p>Menurunkan ambang menangkap lebih banyak positif (recall naik) tetapi lebih banyak alarm palsu (presisi turun). Pilih ambang berdasarkan biaya kesalahan: sistem deteksi penipuan memakai ambang rendah, sedangkan tanda "email penting" memakai ambang tinggi. Evaluasi kandidat ambang pada data validasi, bukan data uji.</p>
<pre class="run"><code>skor = [0.1, 0.4, 0.35, 0.8]
aktual = [0, 0, 1, 1]
for a in [0.3, 0.5]:
    pred = [1 if s &gt;= a else 0 for s in skor]
    print(a, sum(p == t for p, t in zip(pred, aktual)) / 4)</code></pre>`,
    ['Menurunkan ambang menaikkan recall dan menurunkan presisi.', 'Pilih ambang menurut biaya kesalahan bisnis.', 'Evaluasi kandidat ambang pada data validasi.'],
    '<p>Tulis <code>ambang_terbaik(aktual, skor, kandidat)</code> yang mengembalikan ambang dengan akurasi tertinggi (bila seri, ambang yang muncul lebih dulu).</p>',
    'def ambang_terbaik(aktual, skor, kandidat):\n    return None\n\nprint(ambang_terbaik([0, 1], [0.2, 0.8], [0.5]))\n',
    'def ambang_terbaik(aktual, skor, kandidat):\n    def akurasi(a):\n        return sum((1 if s >= a else 0) == t for s, t in zip(skor, aktual)) / len(aktual)\n    return max(kandidat, key=lambda a: (akurasi(a), -kandidat.index(a)))\n\nprint(ambang_terbaik([0, 1], [0.2, 0.8], [0.5]))\n',
    'aktual = [0, 0, 1, 1]\nskor = [0.1, 0.4, 0.35, 0.8]\nassert ambang_terbaik(aktual, skor, [0.3, 0.5, 0.9]) == 0.3\nassert ambang_terbaik(aktual, skor, [0.9, 0.5]) == 0.5\nassert ambang_terbaik(aktual, skor, [0.5, 0.45]) == 0.5'),

  'k4-m3-b14': ART(
    'Kamu bisa membaca feature importance untuk memahami fitur mana yang paling memengaruhi model.',
    `<h3>Fitur mana yang penting?</h3>
<p>Model berbasis pohon menyediakan <code>feature_importances_</code>: seberapa besar tiap fitur mengurangi ketidakmurnian. Ini membantu menjelaskan model, menyeleksi fitur, dan menemukan kebocoran data (fitur yang terlalu "sempurna"). Hati-hati: fitur yang saling berkorelasi membagi kepentingannya.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.ensemble import RandomForestClassifier
iris = load_iris()
m = RandomForestClassifier(n_estimators=50, random_state=0).fit(iris.data, iris.target)
for n, v in sorted(zip(iris.feature_names, m.feature_importances_), key=lambda p: -p[1]):
    print(f"{n:20} {v:.2f}")</code></pre>`,
    ['feature_importances_ menunjukkan kontribusi tiap fitur pada model berbasis pohon.', 'Membantu menjelaskan model dan menyeleksi fitur.', 'Fitur berkorelasi membagi kepentingannya.'],
    '<p>Tulis <code>urutkan_pentingnya(nama, nilai)</code> yang mengembalikan list nama fitur dari yang paling penting (nilai terbesar) ke terkecil.</p>',
    'def urutkan_pentingnya(nama, nilai):\n    return []\n\nprint(urutkan_pentingnya(["a", "b"], [0.2, 0.8]))\n',
    'def urutkan_pentingnya(nama, nilai):\n    return [n for n, _ in sorted(zip(nama, nilai), key=lambda p: -p[1])]\n\nprint(urutkan_pentingnya(["a", "b"], [0.2, 0.8]))\n',
    'assert urutkan_pentingnya(["a", "b", "c"], [0.2, 0.5, 0.3]) == ["b", "c", "a"]\nassert urutkan_pentingnya([], []) == []'),

  'k4-m3-b15': ART(
    'Kamu bisa menjalankan studi kasus klasifikasi utuh pada data diagnosis kanker payudara.',
    `<h3>Dari data ke evaluasi</h3>
<p>Dataset <i>breast cancer</i> berisi 569 sampel dengan 30 fitur hasil pengukuran sel. Tugas: memprediksi tumor jinak atau ganas. Kita pakai pipeline (scaling dan model), bagi data terstratifikasi, lalu evaluasi dengan akurasi dan recall (karena melewatkan kasus ganas berbahaya).</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score

X, y = load_breast_cancer(return_X_y=True)
Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
m = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500)).fit(Xl, yl)
print(round(m.score(Xu, yu), 3), round(recall_score(yu, m.predict(Xu)), 3))</code></pre>`,
    ['Studi kasus utuh: muat data, bagi terstratifikasi, pipeline, evaluasi.', 'Pilih metrik sesuai biaya kesalahan, di sini recall untuk kasus penting.', 'Pipeline menjaga prapemrosesan konsisten antara latih dan uji.'],
    '<p>Tulis <code>evaluasi_kanker()</code> yang mengerjakan alur di contoh dan mengembalikan <code>(akurasi, recall)</code> sebagai float.</p>',
    'def evaluasi_kanker():\n    return 0.0, 0.0\n\nprint(evaluasi_kanker())\n',
    'from sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import recall_score\n\ndef evaluasi_kanker():\n    X, y = load_breast_cancer(return_X_y=True)\n    Xl, Xu, yl, yu = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\n    m = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500)).fit(Xl, yl)\n    return float(m.score(Xu, yu)), float(recall_score(yu, m.predict(Xu)))\n\nprint(evaluasi_kanker())\n',
    'a, r = evaluasi_kanker()\nassert a > 0.93 and r > 0.93 and a <= 1.0'),

  'k4-m3-b16': UJI('Klasifikasi', [
    ['Klasifikasi memprediksi...', ['Angka kontinu', 'Kategori atau kelas', 'Kelompok tanpa label', 'Hadiah'], 1, 'Klasifikasi memprediksi label kategorikal, biner atau multikelas.'],
    ['Pada k-NN, k yang terlalu kecil cenderung menyebabkan...', ['Underfitting', 'Overfitting karena peka derau', 'Model lebih cepat', 'Tidak ada pengaruh'], 1, 'k=1 mengikuti setiap titik, termasuk derau, sehingga model rawan overfitting.'],
    ['Fungsi sigmoid mengubah skor linear menjadi...', ['Bilangan negatif', 'Probabilitas antara 0 dan 1', 'Kelas langsung', 'Jarak'], 1, 'Sigmoid 1/(1+e^-z) menghasilkan nilai antara 0 dan 1.'],
    ['Gini 0 pada sebuah kelompok berarti...', ['Kelompok murni satu kelas', 'Campuran seimbang', 'Kelompok kosong', 'Salah hitung'], 0, 'Gini 0 berarti semua sampel berkelas sama (murni).'],
    ['Cara membatasi overfitting pada decision tree adalah...', ['Menambah kedalaman tanpa batas', 'Membatasi max_depth atau min_samples_leaf', 'Menghapus label', 'Mengurangi data latih'], 1, 'Membatasi kompleksitas pohon mencegahnya menghafal data latih.'],
    ['Random forest memperoleh prediksi akhir dengan...', ['Satu pohon terbaik', 'Voting dari banyak pohon', 'Rata-rata fitur', 'Mengurutkan label'], 1, 'Hasil banyak pohon digabung lewat voting (klasifikasi) sehingga lebih stabil.'],
    ['Pada confusion matrix, diagonal utama berisi...', ['Kesalahan', 'Prediksi yang benar', 'Probabilitas', 'Jumlah fitur'], 1, 'Diagonal menghitung sampel yang aktual dan prediksinya sama.'],
    ['AUC 0.5 berarti model...', ['Sempurna', 'Setara tebakan acak', 'Selalu salah', 'Terlalu rumit'], 1, 'AUC 0.5 menandakan kemampuan membedakan kelas sama seperti menebak acak.'],
    ['Untuk data dengan 5 persen kelas minoritas, langkah yang tepat adalah...', ['Hanya melihat akurasi', 'Memakai recall atau F1 dan bobot kelas', 'Menghapus kelas minoritas', 'Memperbesar ambang saja'], 1, 'Akurasi menyesatkan pada data tidak seimbang; gunakan metrik yang tepat dan bobot kelas.'],
    ['Menurunkan ambang keputusan umumnya...', ['Menaikkan recall dan menurunkan presisi', 'Menaikkan presisi dan menurunkan recall', 'Tidak berpengaruh', 'Menghapus false positive'], 0, 'Ambang rendah menangkap lebih banyak positif tetapi menambah alarm palsu.'],
  ]),
});
