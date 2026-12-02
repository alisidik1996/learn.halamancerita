// Kelas 5 (Analisis Data), Modul 7: Pengembangan Dashboard (7 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k5-m7-b1': ART(
    'Kamu memahami tujuan dashboard dan bisa menyesuaikan isinya dengan kebutuhan audiens.',
    `<h3>Dashboard: jendela pemantauan</h3>
<p>Dashboard menampilkan metrik dan grafik kunci pada satu layar agar orang dapat memantau kondisi dan mengambil keputusan cepat. Jenisnya: <b>operasional</b> (pantau harian dan real-time), <b>strategis</b> (tren jangka panjang untuk manajemen), dan <b>analitik</b> (eksplorasi mendalam oleh analis). Pertanyaan pertama: <i>siapa pemakainya dan keputusan apa yang mereka ambil?</i></p>
<pre class="run"><code>AUDIENS = {"kasir": ["transaksi hari ini", "stok menipis"], "manajer": ["omzet bulanan", "pertumbuhan"], "direktur": ["laba", "tren tahunan"]}
print(AUDIENS["manajer"])</code></pre>`,
    ['Dashboard menampilkan metrik kunci untuk pemantauan dan keputusan cepat.', 'Jenis: operasional, strategis, dan analitik.', 'Mulai dari siapa pemakainya dan keputusan apa yang diambil.'],
    '<p>Tulis <code>metrik_audiens(peran)</code> yang mengembalikan list metrik: <code>"kasir"</code> menjadi <code>["transaksi hari ini", "stok menipis"]</code>, <code>"manajer"</code> menjadi <code>["omzet bulanan", "pertumbuhan"]</code>, <code>"direktur"</code> menjadi <code>["laba", "tren tahunan"]</code>, selain itu list kosong.</p>',
    'def metrik_audiens(peran):\n    return None\n\nprint(metrik_audiens("kasir"))\n',
    'def metrik_audiens(peran):\n    return {"kasir": ["transaksi hari ini", "stok menipis"], "manajer": ["omzet bulanan", "pertumbuhan"], "direktur": ["laba", "tren tahunan"]}.get(peran, [])\n\nprint(metrik_audiens("kasir"))\n',
    'assert metrik_audiens("kasir") == ["transaksi hari ini", "stok menipis"]\nassert metrik_audiens("direktur") == ["laba", "tren tahunan"]\nassert metrik_audiens("tamu") == []'),

  'k5-m7-b2': ART(
    'Kamu bisa merancang kartu KPI yang menampilkan nilai saat ini dan perubahannya dari periode sebelumnya.',
    `<h3>KPI card</h3>
<p>Kartu KPI menampilkan satu angka besar, satuannya, dan <b>perbandingan</b> (persen perubahan dari periode lalu atau target) dengan penanda arah. Angka tanpa pembanding sulit ditafsirkan. Pilih sedikit KPI yang benar-benar terkait tujuan (lima sampai tujuh) dan definisikan jelas.</p>
<pre class="run"><code>def kpi(sekarang, lalu):
    perubahan = (sekarang - lalu) / lalu * 100
    return {"nilai": sekarang, "perubahan": round(perubahan, 1), "arah": "naik" if perubahan &gt;= 0 else "turun"}
print(kpi(120, 100), kpi(80, 100))</code></pre>`,
    ['Kartu KPI menampilkan nilai, satuan, dan perbandingan dengan periode lalu atau target.', 'Pilih sedikit KPI yang terkait tujuan dan definisikan dengan jelas.', 'Penanda arah memudahkan pembacaan sekilas.'],
    '<p>Tulis <code>kartu_kpi(sekarang, lalu)</code> seperti contoh: dictionary <code>nilai</code>, <code>perubahan</code> (persen, 1 desimal), dan <code>arah</code> (<code>"naik"</code> bila perubahan &gt;= 0).</p>',
    'def kartu_kpi(sekarang, lalu):\n    return {}\n\nprint(kartu_kpi(120, 100))\n',
    'def kartu_kpi(sekarang, lalu):\n    p = (sekarang - lalu) / lalu * 100\n    return {"nilai": sekarang, "perubahan": round(p, 1), "arah": "naik" if p >= 0 else "turun"}\n\nprint(kartu_kpi(120, 100))\n',
    'assert kartu_kpi(120, 100) == {"nilai": 120, "perubahan": 20.0, "arah": "naik"}\nassert kartu_kpi(80, 100) == {"nilai": 80, "perubahan": -20.0, "arah": "turun"}\nassert kartu_kpi(100, 100)["arah"] == "naik"'),

  'k5-m7-b3': ART(
    'Kamu bisa menata dashboard dengan hierarki visual: yang terpenting di atas dan kiri, dikelompokkan dalam grid.',
    `<h3>Tata letak</h3>
<p>Mata membaca dari kiri atas ke kanan bawah (pola Z atau F). Letakkan <b>KPI utama di baris atas</b>, grafik tren di tengah, dan detail atau tabel di bawah. Kelompokkan yang berkaitan, beri jarak yang cukup, konsisten dalam warna dan format angka, dan batasi jumlah grafik per layar. Rancang untuk layar yang akan dipakai (ponsel atau monitor besar).</p>
<pre class="run"><code>item = ["KPI1", "KPI2", "KPI3", "Tren", "Per kota"]
per_baris = 3
print([item[i:i + per_baris] for i in range(0, len(item), per_baris)])</code></pre>`,
    ['Letakkan yang terpenting di kiri atas dan kelompokkan elemen yang berkaitan.', 'KPI utama di atas, tren di tengah, detail di bawah.', 'Konsisten dalam warna dan format, dan batasi jumlah grafik.'],
    '<p>Tulis <code>susun_grid(item, per_baris)</code> yang mengembalikan list baris (list berisi paling banyak <code>per_baris</code> item) mengikuti urutan <code>item</code>.</p>',
    'def susun_grid(item, per_baris):\n    return []\n\nprint(susun_grid([1, 2, 3], 2))\n',
    'def susun_grid(item, per_baris):\n    return [item[i:i + per_baris] for i in range(0, len(item), per_baris)]\n\nprint(susun_grid([1, 2, 3], 2))\n',
    'assert susun_grid(["a", "b", "c", "d", "e"], 3) == [["a", "b", "c"], ["d", "e"]]\nassert susun_grid([], 3) == []\nassert susun_grid([1, 2], 5) == [[1, 2]]'),

  'k5-m7-b4': ART(
    'Kamu memahami interaktivitas dashboard (filter) dan bisa menerapkan filter ganda pada data.',
    `<h3>Filter dan drill-down</h3>
<p>Interaktivitas membuat satu dashboard melayani banyak pertanyaan: filter periode, wilayah, dan produk; <i>drill-down</i> dari ringkasan ke detail; serta tooltip. Di balik layar, filter adalah penyaringan data lalu penghitungan ulang metrik dan grafik. Pilih nilai bawaan yang masuk akal (misalnya bulan terakhir) dan tampilkan filter yang sedang aktif.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"kota": ["A", "B", "A"], "produk": ["x", "x", "y"], "omzet": [10, 20, 5]})
f = {"kota": "A"}
for k, v in f.items():
    df = df[df[k] == v]
print(df["omzet"].sum())</code></pre>`,
    ['Filter dan drill-down membuat satu dashboard melayani banyak pertanyaan.', 'Filter menyaring data lalu menghitung ulang metrik dan grafik.', 'Beri nilai bawaan yang masuk akal dan tampilkan filter yang aktif.'],
    '<p>Tulis <code>terapkan_filter(df, filter)</code> yang menyaring baris yang cocok dengan <b>semua</b> pasangan kolom dan nilai di dictionary <code>filter</code> (kosong berarti tanpa penyaringan) dan mengembalikan DataFrame dengan indeks direset.</p>',
    'import pandas as pd\n\ndef terapkan_filter(df, filter):\n    return df\n\nprint(terapkan_filter(pd.DataFrame({"a": [1]}), {}))\n',
    'import pandas as pd\n\ndef terapkan_filter(df, filter):\n    for k, v in filter.items():\n        df = df[df[k] == v]\n    return df.reset_index(drop=True)\n\nprint(terapkan_filter(pd.DataFrame({"a": [1]}), {}))\n',
    'import pandas as pd\ndf = pd.DataFrame({"kota": ["A", "B", "A"], "produk": ["x", "x", "y"], "omzet": [10, 20, 5]})\nassert terapkan_filter(df, {"kota": "A"})["omzet"].tolist() == [10, 5]\nassert terapkan_filter(df, {"kota": "A", "produk": "y"})["omzet"].tolist() == [5]\nassert len(terapkan_filter(df, {})) == 3\nassert len(terapkan_filter(df, {"kota": "Z"})) == 0'),

  'k5-m7-b5': ART(
    'Kamu mengenal alat pengembangan dashboard (Streamlit, Looker Studio, Power BI, Tableau) dan bisa memilih sesuai kebutuhan.',
    `<h3>Memilih alat</h3>
<ul><li><b>Streamlit / Dash</b> (Python): fleksibel, kode penuh, cocok untuk analis yang suka Python.</li><li><b>Looker Studio</b>: gratis, berbasis web, mudah terhubung ke Google Sheets dan BigQuery.</li><li><b>Power BI</b> dan <b>Tableau</b>: alat BI komersial yang kuat, banyak dipakai perusahaan, dengan antarmuka seret-dan-lepas.</li></ul>
<p>Pertimbangkan: sumber data, kemampuan tim, anggaran, kebutuhan kustomisasi, dan siapa yang akan memelihara.</p>
<pre class="run"><code>def pilih_alat(python_mahir, anggaran_nol):
    if python_mahir:
        return "Streamlit"
    return "Looker Studio" if anggaran_nol else "Power BI"
print(pilih_alat(True, False), pilih_alat(False, True), pilih_alat(False, False))</code></pre>`,
    ['Streamlit atau Dash untuk dashboard berbasis kode Python.', 'Looker Studio gratis, Power BI dan Tableau adalah alat BI komersial.', 'Pilih menurut sumber data, kemampuan tim, anggaran, dan pemeliharaan.'],
    '<p>Lengkapi <code>pilih_alat(python_mahir, anggaran_nol)</code> seperti contoh.</p>',
    'def pilih_alat(python_mahir, anggaran_nol):\n    return None\n\nprint(pilih_alat(True, False))\n',
    'def pilih_alat(python_mahir, anggaran_nol):\n    if python_mahir:\n        return "Streamlit"\n    return "Looker Studio" if anggaran_nol else "Power BI"\n\nprint(pilih_alat(True, False))\n',
    'assert pilih_alat(True, False) == "Streamlit"\nassert pilih_alat(False, True) == "Looker Studio"\nassert pilih_alat(False, False) == "Power BI"'),

  'k5-m7-b6': ART(
    'Kamu mengenal kerangka dasar aplikasi dashboard Streamlit dan bisa membangkitkan kodenya.',
    `<h3>Streamlit dasar</h3>
<p>Streamlit mengubah skrip Python menjadi aplikasi web. Contoh kerangka (dijalankan di komputermu dengan <code>streamlit run app.py</code>; tidak tersedia di editor web ini):</p>
<pre><code>import streamlit as st
import pandas as pd

st.title("Dashboard Penjualan")
df = pd.read_csv("penjualan.csv")
kota = st.selectbox("Kota", df["kota"].unique())
data = df[df["kota"] == kota]
st.metric("Omzet", f"Rp {data['omzet'].sum():,}")
st.line_chart(data.set_index("tanggal")["omzet"])
st.dataframe(data)</code></pre>
<p>Setiap kali pengguna mengubah widget, skrip berjalan ulang dari atas. Gunakan <code>@st.cache_data</code> agar pemuatan data tidak diulang. Kita bisa membangkitkan kerangka seperti itu dengan kode biasa:</p>
<pre class="run"><code>def kerangka(judul, kolom_filter):
    return "\\n".join([
        "import streamlit as st",
        f'st.title("{judul}")',
        f'pilihan = st.selectbox("{kolom_filter}", options)',
    ])
print(kerangka("Penjualan", "Kota"))</code></pre>`,
    ['Streamlit mengubah skrip Python menjadi aplikasi web interaktif.', 'Skrip berjalan ulang dari atas setiap kali widget berubah.', 'Gunakan cache agar pemuatan data tidak diulang.'],
    '<p>Tulis <code>kerangka(judul, kolom_filter)</code> yang mengembalikan teks tiga baris (dipisah baris baru): <code>import streamlit as st</code>, <code>st.title("JUDUL")</code>, dan <code>pilihan = st.selectbox("KOLOM", options)</code>.</p>',
    'def kerangka(judul, kolom_filter):\n    return ""\n\nprint(kerangka("A", "B"))\n',
    'def kerangka(judul, kolom_filter):\n    return "\\n".join(["import streamlit as st", f\'st.title("{judul}")\', f\'pilihan = st.selectbox("{kolom_filter}", options)\'])\n\nprint(kerangka("A", "B"))\n',
    'assert kerangka("Penjualan", "Kota") == \'import streamlit as st\\nst.title("Penjualan")\\npilihan = st.selectbox("Kota", options)\''),

  'k5-m7-b7': ART(
    'Kamu memahami performa, pembaruan data, dan pemeliharaan dashboard, termasuk caching sederhana.',
    `<h3>Menjaga dashboard tetap hidup</h3>
<ul><li><b>Performa</b>: agregasi di sumber data (SQL), cache hasil yang mahal, batasi baris yang digambar.</li><li><b>Pembaruan</b>: jadwalkan segarkan data (harian, per jam) dan tampilkan "terakhir diperbarui".</li><li><b>Kualitas</b>: periksa otomatis (data kosong, nilai mustahil) agar dashboard tidak menampilkan angka salah.</li><li><b>Pemeliharaan</b>: dokumentasikan definisi metrik, pantau pemakaian, dan buang dashboard yang tak dipakai.</li></ul>
<p>Cache sederhana: simpan hasil per masukan agar perhitungan mahal tidak diulang.</p>
<pre class="run"><code>def cache_sederhana(f):
    simpan = {}
    def bungkus(x):
        if x not in simpan:
            simpan[x] = f(x)
        return simpan[x]
    return bungkus

@cache_sederhana
def mahal(x):
    print("menghitung", x)
    return x * x
print(mahal(4), mahal(4))</code></pre>`,
    ['Percepat dengan agregasi di sumber, cache, dan membatasi data yang digambar.', 'Jadwalkan pembaruan dan tampilkan waktu pembaruan terakhir.', 'Periksa kualitas otomatis dan dokumentasikan definisi metrik.'],
    '<p>Tulis dekorator <code>cache_sederhana(f)</code> yang menyimpan hasil <code>f(x)</code> untuk setiap argumen <code>x</code> sehingga pemanggilan berulang dengan argumen sama tidak memanggil <code>f</code> lagi.</p>',
    'def cache_sederhana(f):\n    return f\n\n@cache_sederhana\ndef kuadrat(x):\n    return x * x\n\nprint(kuadrat(3))\n',
    'def cache_sederhana(f):\n    simpan = {}\n    def bungkus(x):\n        if x not in simpan:\n            simpan[x] = f(x)\n        return simpan[x]\n    return bungkus\n\n@cache_sederhana\ndef kuadrat(x):\n    return x * x\n\nprint(kuadrat(3))\n',
    'panggilan = []\n@cache_sederhana\ndef f(x):\n    panggilan.append(x)\n    return x + 1\nassert f(1) == 2 and f(1) == 2 and f(2) == 3\nassert panggilan == [1, 2]'),

  'k5-m7-b8': UJI('Pengembangan Dashboard', [
    ['Pertanyaan pertama saat merancang dashboard adalah...', ['Warna apa yang dipakai', 'Siapa pemakainya dan keputusan apa yang diambil', 'Berapa banyak grafik', 'Alat apa yang paling mahal'], 1, 'Dashboard harus dirancang sesuai audiens dan keputusan mereka.'],
    ['Kartu KPI yang baik menampilkan...', ['Hanya angka tanpa konteks', 'Nilai dan perbandingan dengan periode lalu atau target', 'Hanya warna', 'Banyak teks'], 1, 'Perbandingan memberi konteks pada angka.'],
    ['Elemen terpenting sebaiknya diletakkan...', ['Di kanan bawah', 'Di kiri atas', 'Di tengah tersembunyi', 'Tidak ada aturan'], 1, 'Mata membaca dari kiri atas.'],
    ['Filter pada dashboard bekerja dengan...', ['Menghapus data selamanya', 'Menyaring data lalu menghitung ulang metrik dan grafik', 'Mengubah tipe data', 'Mengacak data'], 1, 'Penyaringan bersifat sementara dan memengaruhi tampilan.'],
    ['Streamlit adalah...', ['Alat BI drag-and-drop', 'Kerangka Python untuk membuat aplikasi web data', 'Basis data', 'Pustaka statistik'], 1, 'Streamlit mengubah skrip Python menjadi aplikasi web interaktif.'],
    ['Alat dashboard gratis berbasis web dari Google adalah...', ['Tableau', 'Looker Studio', 'Power BI Premium', 'Excel'], 1, 'Looker Studio gratis dan terhubung baik dengan produk Google.'],
    ['Caching berguna untuk...', ['Menambah data', 'Menghindari perhitungan mahal yang berulang', 'Mengubah warna', 'Menghapus filter'], 1, 'Hasil yang sudah dihitung disimpan sehingga dashboard lebih cepat.'],
    ['Mengapa menampilkan "terakhir diperbarui" penting?', ['Hiasan', 'Agar pembaca tahu seberapa segar datanya', 'Mempercepat dashboard', 'Tidak penting'], 1, 'Kesegaran data memengaruhi kepercayaan pada angka.'],
    ['Jumlah KPI utama yang disarankan pada satu dashboard adalah...', ['Sebanyak mungkin', 'Sedikit, sekitar lima sampai tujuh yang terkait tujuan', 'Tepat satu', 'Tidak ada'], 1, 'Terlalu banyak KPI mengaburkan pesan utama.'],
    ['Pemeliharaan dashboard mencakup...', ['Membiarkannya tanpa dokumentasi', 'Dokumentasi definisi metrik, pemantauan pemakaian, dan pemeriksaan kualitas data', 'Menghapus semua filter', 'Menambah grafik tanpa henti'], 1, 'Dashboard yang tidak dirawat cepat kehilangan kepercayaan.'],
  ]),
});
