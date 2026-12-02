window.CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM.push({
  title: 'Machine Learning',
  lessons: [
  // ------------------------------------------------------------------
  {
    id: 'ml-1', title: 'Regresi linear',
    html: `
<h3>Apa itu machine learning?</h3>
<p>Pada pemrograman biasa, kamu menulis aturan lalu program menghasilkan jawaban. Pada <b>machine learning</b> (ML), kamu memberi <b>data berisi contoh jawaban</b>, lalu algoritma <b>menemukan aturannya sendiri</b>. Aturan yang ditemukan disebut <b>model</b>, dan proses menemukannya disebut <b>pelatihan</b> (training).</p>
<p>Dua jenis tugas utama pada <i>supervised learning</i> (belajar dari contoh berlabel):</p>
<ul>
<li><b>Regresi</b>: memprediksi angka (harga rumah, suhu, penjualan).</li>
<li><b>Klasifikasi</b>: memprediksi kategori (spam atau bukan, jenis bunga, pelanggan akan berhenti atau tidak).</li>
</ul>
<p>Istilah penting: <b>fitur</b> (X) adalah masukan yang dipakai untuk memprediksi, misalnya luas rumah. <b>Target</b> (y) adalah yang ingin diprediksi, misalnya harga. Baris data adalah <b>sampel</b>.</p>

<h3>Regresi linear</h3>
<p>Model paling dasar: menarik <b>garis lurus</b> yang paling cocok dengan data. Untuk satu fitur, rumusnya <code>y = a + b * x</code>, dengan <code>b</code> (koefisien/kemiringan) menyatakan berapa y berubah ketika x naik satu satuan, dan <code>a</code> (intersep) adalah nilai y saat x = 0.</p>
<p>"Paling cocok" diartikan sebagai garis yang meminimalkan jumlah kuadrat selisih antara titik data dan garis (<i>least squares</i>). Lihat sendiri:</p>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(0)
luas = rng.uniform(30, 200, 100).reshape(-1, 1)          # fitur harus 2D
harga = 50 + 8 * luas.ravel() + rng.normal(0, 80, 100)   # target 1D

model = LinearRegression().fit(luas, harga)
print("intersep:", model.intercept_.round(1))
print("koefisien:", model.coef_.round(2), "-&gt; tiap +1 m2, harga naik sekitar segini")

garis = model.predict(np.array([[30], [200]]))
plt.scatter(luas, harga, alpha=0.6, label="data")
plt.plot([30, 200], garis, color="red", label="garis regresi")
plt.title("Luas vs Harga Rumah")
plt.xlabel("Luas (m2)")
plt.ylabel("Harga (juta Rp)")
plt.legend()
plt.show()</code></pre>
<p>Perhatikan: data sengaja dibuat dengan rumus <code>50 + 8*luas + noise</code>, dan model berhasil memulihkan angka yang mendekati 8 dan 50 hanya dari data. Itulah inti "belajar dari data".</p>

<div class="vis" data-vis="reg-line" data-title="Mencari garis terbaik: geser garis dan perkecil jumlah kuadrat residual"></div>

<h3>Bentuk data untuk scikit-learn</h3>
<ul>
<li><b>X</b>: array 2 dimensi dengan bentuk <code>(jumlah_sampel, jumlah_fitur)</code>. Untuk satu fitur, ubah dengan <code>.reshape(-1, 1)</code>.</li>
<li><b>y</b>: array 1 dimensi, satu angka per sampel.</li>
</ul>
<p>Pola API scikit-learn konsisten untuk hampir semua model: <code>model = Model(...)</code>, <code>model.fit(X, y)</code>, <code>model.predict(X_baru)</code>, <code>model.score(X, y)</code>.</p>

<div class="vis" data-vis="ml-flow" data-title="Alur kerja machine learning. Klik tiap langkah"></div>

<h3>Mengapa data harus dipisah: train dan test</h3>
<p>Jika kamu menguji model pada data yang sama dengan data latihnya, itu seperti memberi murid soal ujian yang sama persis dengan soal latihan. Nilainya bagus tetapi tidak membuktikan ia benar-benar paham. Tujuan model adalah bekerja pada <b>data baru yang belum pernah dilihat</b>.</p>
<p>Solusinya: simpan sebagian data (misalnya 20%) sebagai <b>data uji</b> yang tidak boleh disentuh saat melatih. Skor pada data uji adalah perkiraan jujur kinerja di dunia nyata.</p>
<pre class="run"><code>import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(0)
luas = rng.uniform(30, 200, 200).reshape(-1, 1)
harga = 5 + 0.8 * luas.ravel() + rng.normal(0, 8, 200)

X_tr, X_te, y_tr, y_te = train_test_split(luas, harga, test_size=0.2, random_state=0)
print("data latih:", X_tr.shape, " data uji:", X_te.shape)

model = LinearRegression().fit(X_tr, y_tr)    # belajar HANYA dari data latih
print("R2 latih:", round(model.score(X_tr, y_tr), 3))
print("R2 uji  :", round(model.score(X_te, y_te), 3))</code></pre>
<p><code>random_state</code> mengunci pengacakan agar hasilnya bisa diulang.</p>

<div class="vis" data-vis="train-test" data-title="Memisahkan data latih dan data uji"></div>

<h3>Mengukur kualitas: R2, MAE, RMSE</h3>
<ul>
<li><b>R&sup2;</b> (<code>model.score</code>): proporsi variasi target yang dijelaskan model. 1 sempurna, 0 sama buruknya dengan selalu menebak rata-rata, bisa negatif bila lebih buruk dari itu.</li>
<li><b>MAE</b> (mean absolute error): rata-rata besar kesalahan, dalam satuan target. Mudah dipahami: "rata-rata meleset 7 juta".</li>
<li><b>RMSE</b>: akar rata-rata kesalahan kuadrat. Menghukum kesalahan besar lebih berat.</li>
</ul>
<pre class="run"><code>import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

rng = np.random.default_rng(0)
luas = rng.uniform(30, 200, 200).reshape(-1, 1)
harga = 5 + 0.8 * luas.ravel() + rng.normal(0, 8, 200)
X_tr, X_te, y_tr, y_te = train_test_split(luas, harga, test_size=0.2, random_state=0)

model = LinearRegression().fit(X_tr, y_tr)
pred = model.predict(X_te)

print("R2  :", round(r2_score(y_te, pred), 3))
print("MAE :", round(mean_absolute_error(y_te, pred), 2))
print("RMSE:", round(np.sqrt(mean_squared_error(y_te, pred)), 2))
print("Prediksi rumah 100 m2:", model.predict([[100]]).round(1))</code></pre>

<h3>Beberapa fitur sekaligus</h3>
<p>Regresi linear bisa memakai banyak fitur: <code>y = a + b1*x1 + b2*x2 + ...</code>. Setiap koefisien menyatakan pengaruh fitur itu <i>dengan fitur lain tetap</i>.</p>
<pre class="run"><code>import numpy as np
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(1)
n = 300
luas = rng.uniform(30, 200, n)
kamar = rng.integers(1, 6, n)
jarak = rng.uniform(1, 30, n)
harga = 20 + 1.2 * luas + 15 * kamar - 4 * jarak + rng.normal(0, 10, n)

X = np.column_stack([luas, kamar, jarak])   # bentuk (300, 3)
model = LinearRegression().fit(X, harga)
for nama, b in zip(["luas", "kamar", "jarak"], model.coef_):
    print(f"{nama:6s}: {b:+.2f}")</code></pre>

<h3>Kapan regresi linear tidak cocok?</h3>
<ul>
<li>Hubungan bukan garis lurus (lihat scatter plot dulu).</li>
<li>Ada outlier ekstrem yang menarik garis.</li>
<li>Fitur-fitur saling sangat berkorelasi, membuat koefisien tidak stabil.</li>
<li><b>Ekstrapolasi</b>: memprediksi jauh di luar rentang data latih (misalnya rumah 5000 m2) tidak bisa dipercaya.</li>
</ul>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li><code>Expected 2D array, got 1D array</code>: fitur X harus 2D. Pakai <code>.reshape(-1, 1)</code> atau <code>df[["kolom"]]</code> (kurung ganda).</li>
<li>Mengevaluasi pada data latih lalu melaporkannya sebagai kinerja model.</li>
<li>Skor latih sangat tinggi tetapi skor uji jauh lebih rendah menandakan <b>overfitting</b>: model menghafal data latih.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>ML mencari aturan dari data. Regresi memprediksi angka, klasifikasi memprediksi kategori.</li>
<li>Pola: <code>train_test_split</code> &rarr; <code>fit</code> pada data latih &rarr; <code>predict/score</code> pada data uji.</li>
<li>X harus 2D <code>(sampel, fitur)</code>, y 1D.</li>
<li>Nilai R&sup2;, MAE, RMSE pada <b>data uji</b> adalah kinerja yang jujur.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Latih <code>model</code> (<code>LinearRegression().fit(...)</code>) pada <b>data latih</b> (<code>X_tr</code>, <code>y_tr</code>), lalu hitung <code>r2</code> pada <b>data uji</b> (<code>X_te</code>, <code>y_te</code>) dengan <code>model.score</code>.</div>`,
    starter: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(0)
luas = rng.uniform(30, 200, 200).reshape(-1, 1)
harga = 5 + 0.8 * luas.ravel() + rng.normal(0, 8, 200)   # harga rumah (juta)

X_tr, X_te, y_tr, y_te = train_test_split(luas, harga, test_size=0.2, random_state=0)

model = None
r2 = None
print("R2:", r2)
`,
    solution: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(0)
luas = rng.uniform(30, 200, 200).reshape(-1, 1)
harga = 5 + 0.8 * luas.ravel() + rng.normal(0, 8, 200)

X_tr, X_te, y_tr, y_te = train_test_split(luas, harga, test_size=0.2, random_state=0)

model = LinearRegression().fit(X_tr, y_tr)
r2 = model.score(X_te, y_te)
print("R2:", r2)
`,
    test: `assert hasattr(model, "coef_"), "model belum di-fit"
assert r2 > 0.85, "r2 harus dihitung pada data uji (model.score(X_te, y_te)) dan > 0.85"
assert abs(r2 - model.score(X_te, y_te)) < 1e-9, "r2 harus dari data uji"`
  },
  // ------------------------------------------------------------------
  {
    id: 'ml-2', title: 'Klasifikasi',
    html: `
<p>Pada klasifikasi, targetnya adalah <b>kategori</b> (kelas), bukan angka. Contoh: email spam atau bukan, pasien sakit atau sehat, jenis bunga. Bila hanya dua kelas disebut klasifikasi <b>biner</b>; lebih dari dua disebut <b>multikelas</b>.</p>

<h3>Dataset Iris</h3>
<p>Dataset klasik: 150 bunga iris dari 3 spesies, dengan 4 ukuran (panjang dan lebar sepal dan petal, dalam cm). Tugas: menebak spesies dari ukuran bunga.</p>
<pre class="run"><code>import pandas as pd
from sklearn.datasets import load_iris

iris = load_iris(as_frame=True)
df = iris.frame
df["spesies"] = df["target"].map(dict(enumerate(iris.target_names)))
print(df.head())
print(df["spesies"].value_counts())
print(df.groupby("spesies")[iris.feature_names].mean().round(2))</code></pre>
<p>Dari rata-rata per spesies terlihat bahwa ukuran petal sangat berbeda antar spesies, jadi masuk akal bila model bisa membedakannya.</p>

<h3>Pohon keputusan (decision tree)</h3>
<p>Model yang mudah dipahami: serangkaian pertanyaan ya/tidak, mirip diagram alir. Contoh: "apakah panjang petal &lt; 2.5? jika ya, spesies setosa. Jika tidak, apakah lebar petal &lt; 1.8? ...". Algoritma memilih pertanyaan yang paling baik memisahkan kelas pada setiap langkah.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text

iris = load_iris()
clf = DecisionTreeClassifier(max_depth=3, random_state=0).fit(iris.data, iris.target)
print(export_text(clf, feature_names=iris.feature_names))</code></pre>
<p><code>max_depth</code> membatasi kedalaman pohon. Pohon yang dibiarkan tumbuh tanpa batas akan menghafal data latih (overfitting).</p>

<h3>Alur lengkap: latih, prediksi, evaluasi</h3>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.3, random_state=0, stratify=y)

clf = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_tr, y_tr)
pred = clf.predict(X_te)

print("Prediksi :", pred[:10])
print("Sebenarnya:", y_te[:10])
print("Akurasi  :", accuracy_score(y_te, pred))</code></pre>
<p><code>stratify=y</code> menjaga proporsi tiap kelas tetap sama di data latih dan uji. Ini penting terutama bila kelasnya tidak seimbang.</p>

<h3>Akurasi dan batasannya</h3>
<p><b>Akurasi</b> = proporsi prediksi yang benar. Mudah dipahami, tetapi bisa menipu pada data tidak seimbang. Misalnya 99 dari 100 transaksi sah dan hanya 1 penipuan: model yang selalu menjawab "sah" punya akurasi 99% tetapi tidak berguna sama sekali.</p>

<h3>Confusion matrix, precision, recall</h3>
<p>Confusion matrix menunjukkan jenis kesalahan: baris adalah kelas sebenarnya, kolom adalah prediksi.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import confusion_matrix, classification_report

iris = load_iris()
X_tr, X_te, y_tr, y_te = train_test_split(
    iris.data, iris.target, test_size=0.3, random_state=0, stratify=iris.target)
pred = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_tr, y_tr).predict(X_te)

print(confusion_matrix(y_te, pred))
print(classification_report(y_te, pred, target_names=iris.target_names))</code></pre>
<p>Untuk kasus biner (positif/negatif):</p>
<ul>
<li><b>Precision</b>: dari yang diprediksi positif, berapa yang benar-benar positif? Penting bila salah menandai positif itu mahal (misalnya menuduh penipuan pada pelanggan jujur).</li>
<li><b>Recall</b>: dari yang sebenarnya positif, berapa yang berhasil terdeteksi? Penting bila terlewat itu mahal (misalnya penyakit serius tidak terdeteksi).</li>
<li><b>F1</b>: rata-rata harmonik precision dan recall.</li>
</ul>
<div class="vis" data-vis="confusion" data-title="Confusion matrix: ubah angkanya, lihat akurasi, precision, recall"></div>
<p>Pilih metrik sesuai biaya kesalahan di dunia nyata, bukan sekadar yang angkanya paling bagus.</p>

<h3>Regresi logistik</h3>
<p>Meskipun namanya "regresi", ini model klasifikasi. Ia menghitung <b>probabilitas</b> tiap kelas, lalu memilih yang tertinggi. Cepat, stabil, dan mudah ditafsirkan, sehingga sering menjadi model pembanding (baseline) pertama.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

clf = LogisticRegression(max_iter=500).fit(X_tr, y_tr)
print("Akurasi:", round(clf.score(X_te, y_te), 3))
print("Probabilitas 3 sampel pertama:")
print(clf.predict_proba(X_te[:3]).round(3))</code></pre>
<p>Setiap baris <code>predict_proba</code> berjumlah 1, dan kolomnya mengikuti urutan kelas. Probabilitas berguna untuk menentukan ambang keputusan sendiri.</p>

<h3>Selalu buat baseline</h3>
<p>Bandingkan model dengan tebakan sederhana, misalnya selalu memprediksi kelas terbanyak. Jika model canggihmu tidak jauh lebih baik dari baseline, ada yang salah atau masalahnya memang sulit.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.dummy import DummyClassifier

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)
dummy = DummyClassifier(strategy="most_frequent").fit(X_tr, y_tr)
print("Akurasi baseline:", round(dummy.score(X_te, y_te), 3))</code></pre>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Hanya melihat akurasi pada data tidak seimbang.</li>
<li>Mengevaluasi pada data latih. Pohon tanpa batas kedalaman akan memberi akurasi 100% di data latih namun lebih buruk di data uji.</li>
<li>Tidak menetapkan <code>random_state</code>, sehingga hasil berubah setiap dijalankan.</li>
<li>Data uji yang terlalu kecil membuat skor tidak stabil.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Klasifikasi memprediksi kelas. Contoh model: decision tree, regresi logistik.</li>
<li>Pola yang sama: <code>fit</code> pada data latih, <code>predict</code> pada data uji, hitung metrik.</li>
<li>Akurasi tidak cukup pada data tidak seimbang. Lihat confusion matrix, precision, recall.</li>
<li>Bandingkan dengan baseline sederhana.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Latih <code>clf</code> (decision tree atau model klasifikasi lain) pada data latih, hasilkan prediksi data uji ke <code>pred</code>, lalu hitung <code>akurasi</code> dengan <code>accuracy_score(y_te, pred)</code>.</div>`,
    starter: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

clf = None
pred = None
akurasi = None
print("Akurasi:", akurasi)
`,
    solution: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

clf = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_tr, y_tr)
pred = clf.predict(X_te)
akurasi = accuracy_score(y_te, pred)
print("Akurasi:", akurasi)
`,
    test: `import numpy as np
assert len(pred) == len(y_te), "pred harus prediksi untuk X_te"
assert abs(akurasi - np.mean(np.asarray(pred) == y_te)) < 1e-9, "akurasi harus cocok dengan pred vs y_te"
assert akurasi > 0.85, "akurasi masih rendah, coba model/parameter lain"`
  },
  // ------------------------------------------------------------------
  {
    id: 'ml-3', title: 'Cross-validation & overfitting',
    html: `
<h3>Masalah dengan satu kali pemisahan</h3>
<p>Skor pada data uji bergantung pada <b>baris mana yang kebetulan masuk</b> ke data uji. Dengan <code>random_state</code> berbeda, skor bisa naik turun. Jadi satu angka tidak menunjukkan kinerja yang stabil. Lihat sendiri:</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_iris(return_X_y=True)
for seed in range(8):
    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=seed)
    skor = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_tr, y_tr).score(X_te, y_te)
    print(f"random_state={seed}: akurasi {skor:.3f}")</code></pre>

<h3>Cross-validation (CV)</h3>
<p>Solusinya adalah <b>k-fold cross-validation</b>:</p>
<ol>
<li>Bagi data menjadi <i>k</i> bagian (lipatan/fold), misalnya 5.</li>
<li>Untuk setiap bagian: jadikan bagian itu data uji, dan 4 bagian lain data latih. Latih, lalu catat skornya.</li>
<li>Hasilnya <i>k</i> skor. Ambil <b>rata-rata</b> sebagai perkiraan kinerja, dan <b>std</b> sebagai ukuran kestabilan.</li>
</ol>
<p>Setiap sampel menjadi data uji tepat satu kali, sehingga seluruh data dimanfaatkan.</p>
<pre class="run"><code>from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=500)

skor = cross_val_score(model, X, y, cv=5)
print("Skor tiap lipatan:", skor.round(3))
print(f"Rata-rata: {skor.mean():.3f} +/- {skor.std():.3f}")</code></pre>
<p><code>cross_val_score</code> melatih model baru untuk setiap lipatan, jadi kamu tidak perlu memanggil <code>fit</code> sendiri.</p>

<div class="vis" data-vis="kfold" data-title="K-fold cross-validation: setiap lipatan bergiliran menjadi data uji"></div>

<h3>Overfitting dan underfitting</h3>
<ul>
<li><b>Underfitting</b>: model terlalu sederhana sehingga gagal menangkap pola. Skor latih dan uji sama-sama rendah.</li>
<li><b>Overfitting</b>: model terlalu rumit sehingga ikut menghafal noise di data latih. Skor latih tinggi tetapi skor uji jauh lebih rendah.</li>
</ul>
<div class="vis" data-vis="overfit" data-title="Underfitting vs overfitting. Naikkan kompleksitas dan bandingkan error latih dan uji"></div>
<p>Tujuannya adalah titik tengah. Cara melihatnya: ubah kompleksitas model (misalnya kedalaman pohon), lalu bandingkan skor latih dan skor CV.</p>
<pre class="run"><code>import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_moons
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import cross_val_score

X, y = make_moons(n_samples=300, noise=0.35, random_state=0)

kedalaman = range(1, 16)
latih, uji = [], []
for d in kedalaman:
    m = DecisionTreeClassifier(max_depth=d, random_state=0)
    latih.append(m.fit(X, y).score(X, y))
    uji.append(cross_val_score(m, X, y, cv=5).mean())

plt.plot(kedalaman, latih, marker="o", label="skor latih")
plt.plot(kedalaman, uji, marker="o", label="skor cross-validation")
plt.title("Overfitting: latih naik terus, uji turun")
plt.xlabel("Kedalaman pohon (kompleksitas)")
plt.ylabel("Akurasi")
plt.legend()
plt.grid(alpha=0.3)
plt.show()

terbaik = kedalaman[int(np.argmax(uji))]
print("Kedalaman terbaik menurut CV:", terbaik)</code></pre>
<p>Garis latih terus naik mendekati 1.0 karena pohon dalam bisa menghafal. Garis CV naik lalu turun: di kedalaman berlebihan, model mulai menghafal noise. Kedalaman terbaik adalah puncak garis CV, bukan garis latih.</p>

<h3>Memilih hyperparameter dengan GridSearchCV</h3>
<p><b>Hyperparameter</b> adalah pengaturan model yang kamu tentukan sendiri sebelum latihan (misalnya <code>max_depth</code>). Dibanding mencoba satu per satu, <code>GridSearchCV</code> mencoba semua kombinasi dengan cross-validation.</p>
<pre class="run"><code>from sklearn.datasets import make_moons
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_moons(n_samples=300, noise=0.35, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0)

grid = GridSearchCV(
    DecisionTreeClassifier(random_state=0),
    param_grid={"max_depth": [2, 3, 4, 6, 10], "min_samples_leaf": [1, 5, 10]},
    cv=5,
)
grid.fit(X_tr, y_tr)               # mencari HANYA di data latih
print("Terbaik :", grid.best_params_)
print("Skor CV :", round(grid.best_score_, 3))
print("Skor uji:", round(grid.score(X_te, y_te), 3))   # data uji disentuh sekali di akhir</code></pre>
<p>Data uji hanya dipakai <b>sekali, di akhir</b>, untuk laporan akhir. Jika kamu terus menyetel model berdasarkan skor data uji, data uji itu secara tidak langsung ikut "dilatih".</p>

<h3>Data leakage (kebocoran data)</h3>
<p>Kebocoran terjadi ketika informasi dari data uji masuk ke proses latih, membuat skor tampak bagus tetapi gagal di dunia nyata. Contohnya: menghitung rata-rata untuk normalisasi dari <b>seluruh</b> data sebelum dipisah. Solusinya adalah <b>Pipeline</b>, yang memastikan langkah praproses dipelajari hanya dari data latih di setiap lipatan.</p>
<pre class="run"><code>from sklearn.datasets import load_breast_cancer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

X, y = load_breast_cancer(return_X_y=True)

pipa = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
skor = cross_val_score(pipa, X, y, cv=5)
print(f"Akurasi CV: {skor.mean():.3f} +/- {skor.std():.3f}")</code></pre>
<p><code>StandardScaler</code> mengubah tiap fitur menjadi rata-rata 0 dan std 1, agar fitur berskala besar tidak mendominasi. Di dalam pipeline, ia dilatih ulang pada setiap lipatan hanya dengan data latih lipatan itu.</p>

<h3>Alur kerja proyek ML yang sehat</h3>
<ol>
<li>Pahami masalah dan tentukan metrik yang sesuai biaya kesalahan.</li>
<li>Eksplorasi dan bersihkan data.</li>
<li>Pisahkan data uji dan <b>jangan sentuh</b>.</li>
<li>Buat baseline sederhana.</li>
<li>Coba model dan hyperparameter dengan cross-validation pada data latih.</li>
<li>Evaluasi sekali pada data uji. Laporkan hasil dengan jujur, termasuk ketidakpastiannya.</li>
</ol>

<h3>Kesalahan yang sering terjadi</h3>
<div class="warn"><b>Perhatikan</b>
<ul>
<li>Melaporkan skor latih sebagai kinerja model.</li>
<li>Menyetel model berulang kali berdasarkan skor data uji.</li>
<li>Melakukan praproses (scaling, imputasi) pada seluruh data sebelum pemisahan.</li>
<li>Membandingkan model hanya dari selisih skor yang lebih kecil dari std CV. Selisih sekecil itu mungkin hanya kebetulan.</li>
</ul></div>

<div class="summary"><b>Ringkasan</b>
<ul>
<li>Satu pemisahan latih/uji tidak stabil. Cross-validation memberi rata-rata dan std dari beberapa lipatan.</li>
<li>Overfitting: latih tinggi, uji rendah. Atasi dengan model lebih sederhana, lebih banyak data, atau regularisasi.</li>
<li><code>GridSearchCV</code> menyetel hyperparameter; data uji disentuh sekali di akhir.</li>
<li><code>Pipeline</code> mencegah kebocoran data pada praproses.</li>
</ul></div>

<div class="task"><b>Tugas:</b> Hitung <code>skor</code> dengan <code>cross_val_score(model, X, y, cv=5)</code>, lalu simpan rata-ratanya di <code>rata_skor</code>.</div>`,
    starter: `from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=500)

skor = None
rata_skor = None
print(skor, rata_skor)
`,
    solution: `from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

X, y = load_iris(return_X_y=True)
model = LogisticRegression(max_iter=500)

skor = cross_val_score(model, X, y, cv=5)
rata_skor = skor.mean()
print(skor, rata_skor)
`,
    test: `assert len(skor) == 5, "gunakan cv=5"
assert abs(rata_skor - skor.mean()) < 1e-9, "rata_skor = skor.mean()"
assert rata_skor > 0.9`
  },
  ]
});
