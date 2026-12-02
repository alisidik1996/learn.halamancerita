// Proyek latihan di akhir setiap modul. Disisipkan SEBELUM ujian modul.
(function () {
  const C = window.CURRICULUM;
  const add = (mi, lesson) => {
    const L = C[mi].lessons;
    L.splice(L.length - 1, 0, lesson); // sebelum ujian (item terakhir)
  };
  const petunjuk = `<div class="note"><b>Cara mengerjakan proyek</b>
Proyek menggabungkan semua yang kamu pelajari di modul ini, seperti pekerjaan nyata: kamu mendapat data dan beberapa pertanyaan, lalu menjawabnya dengan kode. Kerjakan <b>bertahap dari atas ke bawah</b>, jalankan setiap kali selesai satu langkah, dan baca outputnya. Setiap langkah punya nama variabel yang harus dipakai persis agar tes otomatis bisa memeriksanya. Buka solusi hanya setelah benar-benar mencoba.</div>`;

  // ================================================================ PYTHON
  add(0, {
    id: 'py-proyek', title: '🚀 Proyek: Rapor kelas',
    html: `
${petunjuk}
<h3>Latar belakang</h3>
<p>Seorang guru menyimpan nilai tiga ujian setiap siswa dalam sebuah list berisi dictionary. Dia ingin program kecil yang membuat <b>rapor ringkas kelas</b>: rata-rata tiap siswa, grade, siapa yang terbaik, dan berapa orang yang lulus.</p>
<h3>Aturan</h3>
<table>
<tr><th>Rata-rata siswa</th><th>Grade</th></tr>
<tr><td>85 ke atas</td><td>A</td></tr>
<tr><td>70 sampai kurang dari 85</td><td>B</td></tr>
<tr><td>55 sampai kurang dari 70</td><td>C</td></tr>
<tr><td>di bawah 55</td><td>D</td></tr>
</table>
<p>Seorang siswa <b>lulus</b> bila rata-ratanya minimal 60.</p>
<h3>Langkah</h3>
<ol>
<li>Lengkapi <code>rata(nilai)</code>: mengembalikan rata-rata sebuah list angka.</li>
<li>Lengkapi <code>grade(skor)</code>: mengembalikan huruf "A", "B", "C", atau "D" sesuai tabel.</li>
<li>Lengkapi <code>ringkasan(data)</code> yang mengembalikan sebuah dictionary dengan kunci:
<ul>
<li><code>"grade"</code>: dict <code>{nama: grade}</code></li>
<li><code>"terbaik"</code>: nama siswa dengan rata-rata tertinggi</li>
<li><code>"jumlah_lulus"</code>: banyak siswa dengan rata-rata &gt;= 60</li>
<li><code>"rata_kelas"</code>: rata-rata dari rata-rata semua siswa</li>
</ul></li>
</ol>
<div class="tip"><b>Petunjuk</b> Gunakan fungsi yang sudah kamu buat di langkah sebelumnya di dalam <code>ringkasan</code>. Loop atas <code>data</code>, hitung rata-rata tiap siswa, lalu kumpulkan. Untuk mencari siswa terbaik kamu bisa menyimpan dict <code>{nama: rata}</code> lalu memakai <code>max(d, key=d.get)</code>.</div>
<div class="task"><b>Tugas:</b> Lengkapi tiga fungsi hingga <code>print(ringkasan(siswa))</code> menampilkan hasil yang benar, lalu tekan <b>Periksa Jawaban</b>.</div>`,
    starter: `siswa = [
    {"nama": "Ani",  "nilai": [85, 90, 78]},
    {"nama": "Budi", "nilai": [60, 55, 70]},
    {"nama": "Cici", "nilai": [95, 92, 98]},
    {"nama": "Dedi", "nilai": [45, 50, 40]},
    {"nama": "Eka",  "nilai": [75, 80, 70]},
]


def rata(nilai):
    """Rata-rata sebuah list angka."""
    pass


def grade(skor):
    """Huruf mutu dari rata-rata."""
    pass


def ringkasan(data):
    """Kembalikan dict: grade, terbaik, jumlah_lulus, rata_kelas."""
    pass


hasil = ringkasan(siswa)
print(hasil)
`,
    solution: `siswa = [
    {"nama": "Ani",  "nilai": [85, 90, 78]},
    {"nama": "Budi", "nilai": [60, 55, 70]},
    {"nama": "Cici", "nilai": [95, 92, 98]},
    {"nama": "Dedi", "nilai": [45, 50, 40]},
    {"nama": "Eka",  "nilai": [75, 80, 70]},
]


def rata(nilai):
    return sum(nilai) / len(nilai)


def grade(skor):
    if skor >= 85:
        return "A"
    elif skor >= 70:
        return "B"
    elif skor >= 55:
        return "C"
    return "D"


def ringkasan(data):
    rata_siswa = {s["nama"]: rata(s["nilai"]) for s in data}
    return {
        "grade": {n: grade(r) for n, r in rata_siswa.items()},
        "terbaik": max(rata_siswa, key=rata_siswa.get),
        "jumlah_lulus": sum(1 for r in rata_siswa.values() if r >= 60),
        "rata_kelas": sum(rata_siswa.values()) / len(rata_siswa),
    }


hasil = ringkasan(siswa)
print(hasil)
`,
    test: `assert rata([80, 90]) == 85, "rata([80, 90]) harus 85"
assert [grade(x) for x in (100, 85, 84.9, 70, 69.9, 55, 54.9, 0)] == ["A", "A", "B", "B", "C", "C", "D", "D"], "batas grade salah (85, 70, 55)"
h = ringkasan(siswa)
assert isinstance(h, dict) and {"grade", "terbaik", "jumlah_lulus", "rata_kelas"} <= set(h), "dict harus punya kunci grade, terbaik, jumlah_lulus, rata_kelas"
assert h["grade"] == {"Ani": "B", "Budi": "C", "Cici": "A", "Dedi": "D", "Eka": "B"}, "grade per siswa salah"
assert h["terbaik"] == "Cici", "siswa terbaik salah"
assert h["jumlah_lulus"] == 4, "jumlah_lulus seharusnya 4"
assert abs(h["rata_kelas"] - 72.2) < 1e-9, "rata_kelas seharusnya 72.2"
# data lain, agar tidak sekadar menghafal jawaban
h2 = ringkasan([{"nama": "X", "nilai": [100, 100]}, {"nama": "Y", "nilai": [10, 20]}])
assert h2["terbaik"] == "X" and h2["jumlah_lulus"] == 1 and h2["grade"] == {"X": "A", "Y": "D"}, "fungsi harus bekerja untuk data apa pun"`
  });

  // ================================================================= NUMPY
  add(1, {
    id: 'np-proyek', title: '🚀 Proyek: Analisis suhu kota',
    html: `
${petunjuk}
<h3>Latar belakang</h3>
<p>Sebuah stasiun cuaca mencatat suhu harian selama 30 hari di tiga kota. Datanya berupa array <code>suhu</code> berbentuk <b>(30, 3)</b>: setiap baris adalah satu hari dan setiap kolom satu kota (Jakarta, Bandung, Surabaya). Jawab pertanyaan berikut <b>tanpa loop</b>, hanya dengan operasi NumPy.</p>
<h3>Langkah</h3>
<ol>
<li><code>rata_kota</code>: rata-rata suhu setiap kota (array berisi 3 angka).</li>
<li><code>hari_terpanas</code>: untuk setiap kota, hari ke berapa suhunya tertinggi. Hari dinomori mulai dari 1 (bukan 0). Gunakan <code>argmax</code>.</li>
<li><code>hari_panas</code>: untuk setiap kota, banyaknya hari bersuhu lebih dari 33 derajat.</li>
<li><code>kota_terpanas</code>: nama kota dengan rata-rata suhu tertinggi (teks, dari list <code>kota</code>).</li>
<li><code>z</code>: standarisasi suhu per kota, yaitu <code>(suhu - rata) / std</code> dihitung per kolom. Setiap kolom hasilnya harus punya rata-rata 0 dan std 1. Manfaatkan broadcasting.</li>
</ol>
<div class="tip"><b>Petunjuk</b> Untuk per kota (per kolom), gunakan <code>axis=0</code>. <code>(suhu &gt; 33).sum(axis=0)</code> menghitung jumlah <code>True</code> per kolom.</div>
<div class="task"><b>Tugas:</b> Isi kelima variabel di atas dengan nama persis seperti ditulis, lalu tekan <b>Periksa Jawaban</b>.</div>`,
    starter: `import numpy as np

kota = ["Jakarta", "Bandung", "Surabaya"]
rng = np.random.default_rng(10)
suhu = rng.normal([31, 27, 33], [2, 1.5, 3], size=(30, 3)).round(1)   # 30 hari x 3 kota

print("bentuk data:", suhu.shape)
print(suhu[:3])

rata_kota = None
hari_terpanas = None
hari_panas = None
kota_terpanas = None
z = None

print(rata_kota, hari_terpanas, hari_panas, kota_terpanas)
`,
    solution: `import numpy as np

kota = ["Jakarta", "Bandung", "Surabaya"]
rng = np.random.default_rng(10)
suhu = rng.normal([31, 27, 33], [2, 1.5, 3], size=(30, 3)).round(1)

rata_kota = suhu.mean(axis=0)
hari_terpanas = suhu.argmax(axis=0) + 1
hari_panas = (suhu > 33).sum(axis=0)
kota_terpanas = kota[int(rata_kota.argmax())]
z = (suhu - suhu.mean(axis=0)) / suhu.std(axis=0)

print(rata_kota, hari_terpanas, hari_panas, kota_terpanas)
`,
    test: `import numpy as np
assert np.allclose(rata_kota, suhu.mean(axis=0)), "rata_kota: pakai suhu.mean(axis=0)"
assert list(hari_terpanas) == list(suhu.argmax(axis=0) + 1), "hari_terpanas: argmax per kolom, lalu +1 karena hari mulai dari 1"
assert list(hari_panas) == list((suhu > 33).sum(axis=0)), "hari_panas: hitung suhu > 33 per kolom"
assert kota_terpanas == kota[int(suhu.mean(axis=0).argmax())], "kota_terpanas harus berupa nama kota"
assert z.shape == suhu.shape, "z harus berbentuk sama dengan suhu"
assert np.allclose(z.mean(axis=0), 0, atol=1e-9) and np.allclose(z.std(axis=0), 1), "setiap kolom z harus punya mean 0 dan std 1"`
  });

  // ================================================================ PANDAS
  add(2, {
    id: 'pd-proyek', title: '🚀 Proyek: Analisis penjualan toko',
    html: `
${petunjuk}
<h3>Latar belakang</h3>
<p>Kamu analis di sebuah toko dengan cabang di tiga kota. Manajer meminta laporan dari 120 transaksi. Kolom data: <code>kota</code>, <code>kategori</code>, <code>harga</code> (per unit), dan <code>qty</code>. Sayangnya kolom <code>qty</code> punya beberapa nilai kosong. Salinan data asli disimpan di <code>df_asli</code> untuk pembanding dan <b>jangan diubah</b>.</p>
<h3>Langkah</h3>
<ol>
<li><b>Bersihkan</b>: periksa jumlah NaN per kolom, lalu isi <code>qty</code> yang kosong dengan <b>median</b> kolom itu (simpan di <code>df["qty"]</code>).</li>
<li><b>Hitung omzet</b>: buat kolom <code>total = harga * qty</code>.</li>
<li><code>omzet_kota</code>: total omzet setiap kota sebagai Series, <b>terurut dari terbesar</b>.</li>
<li><code>kategori_terlaris</code>: <b>nama</b> kategori (teks) dengan omzet terbesar.</li>
<li><code>top5</code>: DataFrame berisi 5 transaksi dengan <code>total</code> terbesar.</li>
</ol>
<div class="tip"><b>Petunjuk</b> Untuk langkah 4, gabungkan <code>groupby("kategori")["total"].sum()</code> dengan <code>.idxmax()</code>. Untuk langkah 5, <code>df.nlargest(5, "total")</code>.</div>
<div class="task"><b>Tugas:</b> Selesaikan kelima langkah, lalu tekan <b>Periksa Jawaban</b>. Setelah itu, coba sendiri: kota mana yang paling banyak transaksi? Apa kesimpulan untuk manajer?</div>`,
    starter: `import numpy as np
import pandas as pd

rng = np.random.default_rng(5)
n = 120
df = pd.DataFrame({
    "kota": rng.choice(["Jakarta", "Bandung", "Surabaya"], n),
    "kategori": rng.choice(["ATK", "Fashion", "Elektronik"], n, p=[0.5, 0.3, 0.2]),
    "harga": rng.choice([5000, 15000, 120000, 250000, 900000], n),
    "qty": rng.integers(1, 6, n).astype(float),
})
df.loc[rng.choice(n, 10, replace=False), "qty"] = np.nan
df_asli = df.copy()          # jangan diubah

print(df.head())
print(df.isna().sum())

# 1. isi qty kosong dengan median

# 2. kolom total

omzet_kota = None
kategori_terlaris = None
top5 = None

print(omzet_kota)
print(kategori_terlaris)
print(top5)
`,
    solution: `import numpy as np
import pandas as pd

rng = np.random.default_rng(5)
n = 120
df = pd.DataFrame({
    "kota": rng.choice(["Jakarta", "Bandung", "Surabaya"], n),
    "kategori": rng.choice(["ATK", "Fashion", "Elektronik"], n, p=[0.5, 0.3, 0.2]),
    "harga": rng.choice([5000, 15000, 120000, 250000, 900000], n),
    "qty": rng.integers(1, 6, n).astype(float),
})
df.loc[rng.choice(n, 10, replace=False), "qty"] = np.nan
df_asli = df.copy()

df["qty"] = df["qty"].fillna(df["qty"].median())
df["total"] = df["harga"] * df["qty"]

omzet_kota = df.groupby("kota")["total"].sum().sort_values(ascending=False)
kategori_terlaris = df.groupby("kategori")["total"].sum().idxmax()
top5 = df.nlargest(5, "total")

print(omzet_kota)
print(kategori_terlaris)
print(top5)
`,
    test: `import numpy as np
import pandas as pd
assert df["qty"].isna().sum() == 0, "langkah 1: qty masih ada yang kosong"
ref = df_asli.copy()
ref["qty"] = ref["qty"].fillna(ref["qty"].median())
ref["total"] = ref["harga"] * ref["qty"]
assert "total" in df.columns and np.allclose(df["total"], ref["total"]), "langkah 2: total = harga * qty (setelah qty diisi median)"
exp_kota = ref.groupby("kota")["total"].sum().sort_values(ascending=False)
assert isinstance(omzet_kota, pd.Series) and np.allclose(omzet_kota.values, exp_kota.values) and list(omzet_kota.index) == list(exp_kota.index), "langkah 3: omzet_kota harus Series terurut menurun"
assert kategori_terlaris == ref.groupby("kategori")["total"].sum().idxmax(), "langkah 4: kategori_terlaris harus nama kategori (teks)"
assert len(top5) == 5 and np.allclose(sorted(top5["total"]), sorted(ref["total"].nlargest(5))), "langkah 5: top5 harus 5 transaksi dengan total terbesar"`
  });

  // ============================================================ VISUALISASI
  add(3, {
    id: 'viz-proyek', title: '🚀 Proyek: Dashboard penjualan',
    html: `
${petunjuk}
<h3>Latar belakang</h3>
<p>Direktur ingin satu gambar ringkas untuk rapat bulanan yang menjawab dua pertanyaan: <b>(1)</b> bagaimana tren penjualan dua produk selama setengah tahun, dan <b>(2)</b> kota mana yang menyumbang omzet terbesar?</p>
<h3>Spesifikasi dashboard</h3>
<p>Buat <b>satu figur dengan dua panel berdampingan</b> (<code>fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4))</code>):</p>
<ul>
<li><b>Panel kiri (ax1)</b>: grafik <b>garis</b> penjualan Produk A dan Produk B per bulan, dengan marker, <b>legenda</b>, judul, label sumbu X dan Y.</li>
<li><b>Panel kanan (ax2)</b>: grafik <b>batang</b> omzet per kota, diurutkan dari terbesar ke terkecil, dengan judul dan label sumbu Y.</li>
<li>Panggil <code>fig.tight_layout()</code> agar teks tidak bertumpuk, lalu <code>plt.show()</code>.</li>
</ul>
<div class="tip"><b>Petunjuk</b> Gambar lewat objek <code>ax</code>: <code>ax1.plot(...)</code>, <code>ax1.set_title(...)</code>, <code>ax1.set_xlabel(...)</code>, <code>ax1.legend()</code>, <code>ax2.bar(...)</code>. Untuk mengurutkan kota, pakai <code>sorted(omzet.items(), key=lambda p: p[1], reverse=True)</code>.</div>
<div class="task"><b>Tugas:</b> Buat dashboard sesuai spesifikasi, lalu tekan <b>Periksa Jawaban</b>. Pikirkan: apakah judulmu menyampaikan temuan, bukan sekadar menyebut jenis grafik?</div>`,
    starter: `import matplotlib.pyplot as plt

bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"]
produk_a = [120, 135, 150, 145, 180, 195]
produk_b = [100, 110, 95, 130, 125, 160]
omzet = {"Jakarta": 320, "Bandung": 180, "Surabaya": 210, "Medan": 90}

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4))

# panel kiri: garis

# panel kanan: batang

fig.tight_layout()
plt.show()
`,
    solution: `import matplotlib.pyplot as plt

bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"]
produk_a = [120, 135, 150, 145, 180, 195]
produk_b = [100, 110, 95, 130, 125, 160]
omzet = {"Jakarta": 320, "Bandung": 180, "Surabaya": 210, "Medan": 90}

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4))

ax1.plot(bulan, produk_a, marker="o", label="Produk A")
ax1.plot(bulan, produk_b, marker="s", linestyle="--", label="Produk B")
ax1.set_title("Produk A tumbuh lebih stabil daripada B")
ax1.set_xlabel("Bulan")
ax1.set_ylabel("Penjualan (juta Rp)")
ax1.legend()

urut = sorted(omzet.items(), key=lambda p: p[1], reverse=True)
ax2.bar([k for k, _ in urut], [v for _, v in urut], color="steelblue")
ax2.set_title("Jakarta menyumbang omzet terbesar")
ax2.set_ylabel("Omzet (juta Rp)")

fig.tight_layout()
plt.show()
`,
    test: `import matplotlib.pyplot as plt
fig = plt.gcf()
assert len(fig.axes) == 2, "figur harus punya dua panel (plt.subplots(1, 2))"
a1, a2 = fig.axes
assert len(a1.lines) >= 2, "panel kiri harus punya 2 garis (Produk A dan B)"
assert a1.get_legend() is not None, "panel kiri butuh legenda (label=... dan ax1.legend())"
assert a1.get_title() and a1.get_xlabel() and a1.get_ylabel(), "panel kiri butuh judul, label X, dan label Y"
assert len(a2.patches) >= 4, "panel kanan harus grafik batang dengan 4 batang (ax2.bar)"
assert a2.get_title() and a2.get_ylabel(), "panel kanan butuh judul dan label Y"
tinggi = [p.get_height() for p in a2.patches]
assert tinggi == sorted(tinggi, reverse=True), "batang harus diurutkan dari terbesar ke terkecil"`
  });

  // ============================================================== STATISTIK
  add(4, {
    id: 'st-proyek', title: '🚀 Proyek: Uji A/B halaman toko',
    html: `
${petunjuk}
<h3>Latar belakang</h3>
<p>Tim produk mengubah desain halaman checkout (<b>varian</b>) dan membandingkannya dengan desain lama (<b>kontrol</b>). Masing-masing dicoba pada 200 pelanggan acak, dan yang dicatat adalah nilai belanja per pelanggan (rupiah). Apakah desain baru benar-benar meningkatkan nilai belanja, atau selisihnya hanya kebetulan?</p>
<h3>Langkah</h3>
<ol>
<li><code>selisih</code>: rata-rata varian dikurangi rata-rata kontrol.</li>
<li><code>p_value</code>: p-value dari t-test dua sampel (<code>stats.ttest_ind(varian, kontrol)</code>).</li>
<li><code>d</code>: ukuran efek Cohen's d = <code>selisih / std_gabungan</code>, dengan <code>std_gabungan = sqrt((var_varian + var_kontrol) / 2)</code> dan varians dihitung dengan <code>ddof=1</code>.</li>
<li><code>outlier_kontrol</code>: banyaknya outlier pada data kontrol menurut aturan 1.5 x IQR (di bawah Q1 - 1.5 IQR atau di atas Q3 + 1.5 IQR).</li>
<li><code>keputusan</code>: teks <code>"signifikan"</code> bila p-value &lt; 0.05, selain itu <code>"tidak signifikan"</code>.</li>
</ol>
<div class="tip"><b>Petunjuk</b> Bila <code>x</code> adalah array, <code>x.var(ddof=1)</code> menghitung varians sampel. Hitung Q1 dan Q3 dengan <code>np.percentile</code>.</div>
<div class="task"><b>Tugas:</b> Isi kelima variabel, lalu tekan <b>Periksa Jawaban</b>. Setelah lulus, tulis sendiri kesimpulan dalam 2 kalimat untuk manajer: apa yang kamu temukan, seberapa besar efeknya, dan apakah layak diterapkan? Ingat bahwa "signifikan" belum tentu "penting".</div>`,
    starter: `import numpy as np
from scipy import stats

rng = np.random.default_rng(21)
kontrol = rng.normal(50000, 15000, 200)   # nilai belanja desain lama
varian = rng.normal(53500, 15000, 200)    # nilai belanja desain baru

print("rata kontrol:", kontrol.mean().round(0))
print("rata varian :", varian.mean().round(0))

selisih = None
p_value = None
d = None
outlier_kontrol = None
keputusan = None

print(selisih, p_value, d, outlier_kontrol, keputusan)
`,
    solution: `import numpy as np
from scipy import stats

rng = np.random.default_rng(21)
kontrol = rng.normal(50000, 15000, 200)
varian = rng.normal(53500, 15000, 200)

selisih = varian.mean() - kontrol.mean()
p_value = stats.ttest_ind(varian, kontrol).pvalue
std_gabungan = np.sqrt((varian.var(ddof=1) + kontrol.var(ddof=1)) / 2)
d = selisih / std_gabungan
q1, q3 = np.percentile(kontrol, [25, 75])
iqr = q3 - q1
outlier_kontrol = int(((kontrol < q1 - 1.5 * iqr) | (kontrol > q3 + 1.5 * iqr)).sum())
keputusan = "signifikan" if p_value < 0.05 else "tidak signifikan"

print(selisih, p_value, d, outlier_kontrol, keputusan)
`,
    test: `import numpy as np
from scipy import stats
assert abs(selisih - (varian.mean() - kontrol.mean())) < 1e-6, "selisih = rata varian - rata kontrol"
exp_p = stats.ttest_ind(varian, kontrol).pvalue
assert abs(p_value - exp_p) < 1e-12, "p_value salah: stats.ttest_ind(varian, kontrol).pvalue"
sg = np.sqrt((varian.var(ddof=1) + kontrol.var(ddof=1)) / 2)
assert abs(d - (varian.mean() - kontrol.mean()) / sg) < 1e-9, "Cohen's d salah (ingat ddof=1)"
q1, q3 = np.percentile(kontrol, [25, 75]); i = q3 - q1
assert int(outlier_kontrol) == int(((kontrol < q1 - 1.5 * i) | (kontrol > q3 + 1.5 * i)).sum()), "outlier_kontrol salah (aturan 1.5 x IQR)"
assert keputusan == ("signifikan" if exp_p < 0.05 else "tidak signifikan"), "keputusan harus 'signifikan' atau 'tidak signifikan' sesuai p-value"`
  });

  // ================================================================== ML
  add(5, {
    id: 'ml-proyek', title: '🚀 Proyek: Deteksi tumor ganas',
    html: `
${petunjuk}
<h3>Latar belakang</h3>
<p>Dataset <i>Breast Cancer Wisconsin</i> berisi 569 pasien dengan 30 ukuran sel dari hasil biopsi. Target: apakah tumor <b>jinak</b> (1) atau <b>ganas</b> (0). Kamu membuat model prediksi dan mengevaluasinya dengan jujur, sesuai alur proyek ML yang sehat.</p>
<h3>Langkah</h3>
<ol>
<li><code>baseline_akurasi</code>: akurasi <code>DummyClassifier(strategy="most_frequent")</code> pada data uji. Ini tolok ukur "tebakan bodoh".</li>
<li><code>pipa</code>: sebuah <b>pipeline</b> <code>make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))</code> yang sudah di-<code>fit</code> pada <b>data latih</b>. Pipeline menjaga agar scaling dipelajari hanya dari data latih (mencegah kebocoran data).</li>
<li><code>pred</code> dan <code>akurasi_uji</code>: prediksi pipeline pada data uji, dan akurasinya.</li>
<li><code>recall_ganas</code>: recall untuk kelas ganas (label 0), yaitu dari semua tumor yang sebenarnya ganas, berapa yang berhasil terdeteksi. Gunakan <code>recall_score(y_te, pred, pos_label=0)</code>. Mengapa metrik ini lebih penting daripada akurasi di kasus medis?</li>
<li><code>cv_rata</code>: rata-rata <code>cross_val_score(pipa, X_tr, y_tr, cv=5)</code> pada <b>data latih saja</b>. Bandingkan dengan akurasi uji: apakah konsisten?</li>
</ol>
<div class="tip"><b>Petunjuk</b> Data sudah dipisah untuk kamu di kode awal. Jangan memakai <code>X_te</code> dan <code>y_te</code> untuk melatih atau menyetel apa pun.</div>
<div class="task"><b>Tugas:</b> Selesaikan kelima langkah, lalu tekan <b>Periksa Jawaban</b>. Tantangan tambahan setelah lulus: ganti dengan <code>DecisionTreeClassifier</code> dan bandingkan hasilnya. Mana yang lebih baik, dan mengapa?</div>`,
    starter: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.dummy import DummyClassifier
from sklearn.metrics import accuracy_score, recall_score

X, y = load_breast_cancer(return_X_y=True)   # y: 0 = ganas, 1 = jinak
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)
print("latih:", X_tr.shape, " uji:", X_te.shape)

baseline_akurasi = None
pipa = None
pred = None
akurasi_uji = None
recall_ganas = None
cv_rata = None

print("baseline :", baseline_akurasi)
print("akurasi  :", akurasi_uji)
print("recall   :", recall_ganas)
print("cv (latih):", cv_rata)
`,
    solution: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.dummy import DummyClassifier
from sklearn.metrics import accuracy_score, recall_score

X, y = load_breast_cancer(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)

baseline_akurasi = DummyClassifier(strategy="most_frequent").fit(X_tr, y_tr).score(X_te, y_te)
pipa = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(X_tr, y_tr)
pred = pipa.predict(X_te)
akurasi_uji = accuracy_score(y_te, pred)
recall_ganas = recall_score(y_te, pred, pos_label=0)
cv_rata = cross_val_score(pipa, X_tr, y_tr, cv=5).mean()

print("baseline :", baseline_akurasi)
print("akurasi  :", akurasi_uji)
print("recall   :", recall_ganas)
print("cv (latih):", cv_rata)
`,
    test: `import numpy as np
from sklearn.metrics import recall_score
from sklearn.dummy import DummyClassifier
assert abs(baseline_akurasi - DummyClassifier(strategy="most_frequent").fit(X_tr, y_tr).score(X_te, y_te)) < 1e-9, "baseline_akurasi salah (DummyClassifier most_frequent, dinilai di data uji)"
assert hasattr(pipa, "steps") and len(pipa.steps) == 2, "pipa harus pipeline dengan 2 langkah (scaler dan model)"
assert hasattr(pipa[-1], "coef_"), "pipa belum di-fit pada data latih"
assert len(pred) == len(y_te), "pred harus prediksi untuk X_te"
assert abs(akurasi_uji - np.mean(np.asarray(pred) == y_te)) < 1e-9, "akurasi_uji harus cocok dengan pred vs y_te"
assert akurasi_uji > 0.93, "akurasi uji seharusnya di atas 0.93; pastikan memakai StandardScaler dan melatih pada data latih"
assert abs(recall_ganas - recall_score(y_te, pred, pos_label=0)) < 1e-9, "recall_ganas: recall_score(y_te, pred, pos_label=0)"
assert abs(cv_rata - cross_val_score(pipa, X_tr, y_tr, cv=5).mean()) < 1e-9, "cv_rata = cross_val_score(pipa, X_tr, y_tr, cv=5).mean() (data latih saja)"`
  });
})();
