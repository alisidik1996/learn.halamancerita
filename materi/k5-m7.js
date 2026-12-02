// Kelas 5 Analisis Data, Modul 7: Pengembangan Dashboard.
// Urutan: konsep dashboard & KPI -> desain layout -> Streamlit dasar -> widget & filter -> metric & grafik -> caching & struktur -> deploy -> ujian.
// Streamlit tidak berjalan di editor browser: kode Streamlit ditampilkan sebagai referensi, latihan melatih logika data di baliknya.
Object.assign(window.MATERI, {
  'k5-m7-b1': A({
    judul: 'Konsep Dashboard dan Memilih KPI',
    tujuan: 'Kamu memahami jenis dashboard, siapa penggunanya, dan cara memilih KPI yang ditampilkan.',
    isi: `<h3>Jenis dashboard</h3>
<table><thead><tr><th>Jenis</th><th>Pengguna</th><th>Isi</th></tr></thead><tbody>
<tr><td>Strategis</td><td>pimpinan</td><td>KPI utama, tren bulanan, ringkas</td></tr>
<tr><td>Operasional</td><td>tim harian</td><td>data terbaru, peringatan, detail</td></tr>
<tr><td>Analitis</td><td>analyst</td><td>filter banyak, eksplorasi segmen</td></tr></tbody></table>
<p>Pilih 3-5 KPI yang terkait langsung dengan keputusan pengguna. Setiap KPI ditampilkan dengan <b>pembanding</b> (periode lalu atau target) agar langsung terbaca naik atau turun.</p>
<pre class="run"><code>${DATA_PY.pesanan}
bulan = pesanan["tanggal"].dt.to_period("M")
akhir, lalu = bulan.max(), bulan.max() - 1
def kpi(df):
    return {"omzet": df["total"].sum(), "pesanan": len(df), "aov": df["total"].mean(), "puas": (df["rating"] >= 4).mean()}
ini, sebelum = kpi(pesanan[bulan == akhir]), kpi(pesanan[bulan == lalu])
for k in ini:
    print(f"{k:8} {ini[k]:>14,.2f}  perubahan {100 * (ini[k] - sebelum[k]) / sebelum[k]:+.1f}%")</code></pre>`,
    ringkasan: ['Dashboard strategis, operasional, dan analitis melayani pengguna berbeda.', 'Pilih 3-5 KPI yang terkait keputusan pengguna.', 'Tampilkan KPI bersama pembandingnya.'],
    tugas: '<p>Tulis fungsi <code>perubahan_kpi(ini, lalu)</code> yang menerima dua dictionary KPI dan mengembalikan dictionary perubahan persen setiap KPI (dibulatkan 1 desimal).</p>',
    starter: 'def perubahan_kpi(ini, lalu):\n    return {}\n',
    solution: 'def perubahan_kpi(ini, lalu):\n    return {k: round(100 * (ini[k] - lalu[k]) / lalu[k], 1) for k in ini}\n',
    test: 'assert perubahan_kpi({"omzet": 120, "pesanan": 9}, {"omzet": 100, "pesanan": 10}) == {"omzet": 20.0, "pesanan": -10.0}',
  }),

  'k5-m7-b2': A({
    judul: 'Merancang Tata Letak Dashboard',
    tujuan: 'Kamu bisa merancang tata letak dashboard yang mudah dibaca: KPI di atas, tren di tengah, detail di bawah.',
    isi: `<h3>Pola tata letak</h3>
<ol><li><b>Atas</b>: kartu KPI dengan perubahan terhadap periode lalu.</li>
<li><b>Tengah</b>: tren utama (garis) dan perbandingan segmen (batang).</li>
<li><b>Bawah</b>: tabel detail untuk ditelusuri.</li>
<li><b>Sidebar</b>: filter (periode, kota, kategori) yang memengaruhi semua elemen.</li></ol>
<p>Mata membaca dari kiri atas, jadi letakkan yang terpenting di sana. Batasi satu layar tanpa banyak gulir untuk dashboard strategis. Gunakan warna dan format angka yang konsisten.</p>
<pre><code>+-------------------------------------------+
| Omzet  |  Pesanan  |  AOV   |  % Puas      |
+-------------------------------------------+
|  Tren omzet bulanan       | Omzet per kota |
+-------------------------------------------+
|  Tabel 10 pesanan terbesar                 |
+-------------------------------------------+</code></pre>
<pre class="run"><code>tata_letak = [("atas", ["omzet", "pesanan", "aov", "puas"]), ("tengah", ["tren", "per_kota"]), ("bawah", ["tabel_detail"])]
for posisi, elemen in tata_letak:
    print(f"{posisi:6}: {', '.join(elemen)}")</code></pre>`,
    ringkasan: ['KPI di atas, tren dan perbandingan di tengah, detail di bawah.', 'Filter di sidebar memengaruhi semua elemen.', 'Yang terpenting di kiri atas; konsisten dalam warna dan format.'],
    tugas: '<p>Tulis fungsi <code>urut_tampil(elemen)</code> yang menerima list dictionary <code>{"nama", "jenis"}</code> dengan jenis <code>"kpi"</code>, <code>"grafik"</code>, atau <code>"tabel"</code>, lalu mengembalikan list nama terurut kpi → grafik → tabel dengan urutan asli dipertahankan dalam tiap jenis.</p>',
    starter: 'def urut_tampil(elemen):\n    return [e["nama"] for e in elemen]\n',
    solution: 'def urut_tampil(elemen):\n    urutan = {"kpi": 0, "grafik": 1, "tabel": 2}\n    return [e["nama"] for e in sorted(elemen, key=lambda e: urutan[e["jenis"]])]\n',
    test: 'e = [{"nama": "detail", "jenis": "tabel"}, {"nama": "tren", "jenis": "grafik"}, {"nama": "omzet", "jenis": "kpi"}, {"nama": "aov", "jenis": "kpi"}]\nassert urut_tampil(e) == ["omzet", "aov", "tren", "detail"]',
  }),

  'k5-m7-b3': A({
    judul: 'Streamlit Dasar: Aplikasi Data Pertama',
    tujuan: 'Kamu bisa membuat dan menjalankan aplikasi Streamlit sederhana yang menampilkan teks, tabel, dan grafik.',
    isi: `<h3>Cara kerja</h3>
<p>Streamlit mengubah skrip Python menjadi aplikasi web. Setiap kali pengguna berinteraksi, skrip dijalankan ulang dari atas. Simpan sebagai <code>app.py</code>, lalu jalankan <code>streamlit run app.py</code> di terminal.</p>
<pre><code>import pandas as pd
import streamlit as st

st.set_page_config(page_title="Dashboard Penjualan", layout="wide")
st.title("Dashboard Penjualan Toko Online")
st.caption("Data pesanan Januari-Juni 2024")

df = pd.read_csv("pesanan.csv", parse_dates=["tanggal"])
st.dataframe(df.head(20))

bulanan = df.resample("MS", on="tanggal")["total"].sum()
st.line_chart(bulanan)
st.bar_chart(df.groupby("kota")["total"].sum())</code></pre>
<p>Fungsi utama: <code>st.title</code>, <code>st.header</code>, <code>st.write</code>, <code>st.markdown</code>, <code>st.dataframe</code>, <code>st.line_chart</code>, <code>st.bar_chart</code>, <code>st.pyplot(fig)</code>.</p>
<pre class="run"><code>${DATA_PY.pesanan}
bulanan = pesanan.resample("MS", on="tanggal")["total"].sum()
print(bulanan)      # data yang akan diberikan ke st.line_chart
pesanan.to_csv("pesanan.csv", index=False)
print("pesanan.csv siap dibaca app.py")</code></pre>`,
    ringkasan: ['Streamlit mengubah skrip Python menjadi aplikasi web.', 'Skrip dijalankan ulang dari atas setiap interaksi.', 'Jalankan dengan streamlit run app.py.'],
    tugas: '<p>Tulis fungsi <code>data_grafik_bulanan(df)</code> yang mengembalikan Series omzet per bulan (resample "MS") yang siap diberikan ke <code>st.line_chart</code>.</p>',
    starter: 'def data_grafik_bulanan(df):\n    return df["total"]\n',
    solution: 'def data_grafik_bulanan(df):\n    return df.resample("MS", on="tanggal")["total"].sum()\n',
    test: 'import pandas as pd\ndf = pd.DataFrame({"tanggal": pd.to_datetime(["2024-01-02", "2024-01-20", "2024-02-01"]), "total": [10, 5, 7]})\nassert data_grafik_bulanan(df).tolist() == [15, 7]',
  }),

  'k5-m7-b4': A({
    judul: 'Widget dan Filter Interaktif di Streamlit',
    tujuan: 'Kamu bisa menambahkan filter interaktif (multiselect, date_input, slider) dan menerapkannya ke data.',
    isi: `<h3>Widget umum</h3>
<table><thead><tr><th>Widget</th><th>Kegunaan</th></tr></thead><tbody>
<tr><td><code>st.selectbox</code></td><td>pilih satu</td></tr><tr><td><code>st.multiselect</code></td><td>pilih banyak</td></tr>
<tr><td><code>st.date_input</code></td><td>rentang tanggal</td></tr><tr><td><code>st.slider</code></td><td>rentang angka</td></tr>
<tr><td><code>st.radio</code>, <code>st.checkbox</code></td><td>opsi sederhana</td></tr></tbody></table>
<pre><code>with st.sidebar:
    kota = st.multiselect("Kota", sorted(df["kota"].unique()), default=sorted(df["kota"].unique()))
    awal, akhir = st.date_input("Periode", [df["tanggal"].min(), df["tanggal"].max()])
    rating_min = st.slider("Rating minimal", 1, 5, 1)
data = saring(df, kota, awal, akhir, rating_min)</code></pre>
<p>Pisahkan logika penyaringan ke fungsi biasa (<code>saring</code>) agar bisa diuji tanpa Streamlit.</p>
<pre class="run"><code>${DATA_PY.pesanan}
def saring(df, kota, awal, akhir, rating_min):
    m = df["kota"].isin(kota) & df["tanggal"].between(pd.Timestamp(awal), pd.Timestamp(akhir)) & (df["rating"] >= rating_min)
    return df[m]
h = saring(pesanan, ["Jakarta", "Bandung"], "2024-03-01", "2024-03-31", 4)
print(len(h), h["total"].sum())</code></pre>`,
    ringkasan: ['multiselect, date_input, dan slider adalah filter yang paling sering dipakai.', 'Letakkan filter di sidebar.', 'Pisahkan logika filter ke fungsi biasa agar bisa diuji.'],
    tugas: '<p>Tulis fungsi <code>saring(df, kota, awal, akhir, rating_min)</code> seperti contoh: kota termasuk list, tanggal antara awal dan akhir (inklusif), dan rating minimal.</p>',
    starter: 'import pandas as pd\n\ndef saring(df, kota, awal, akhir, rating_min):\n    return df\n',
    solution: 'import pandas as pd\n\ndef saring(df, kota, awal, akhir, rating_min):\n    m = df["kota"].isin(kota) & df["tanggal"].between(pd.Timestamp(awal), pd.Timestamp(akhir)) & (df["rating"] >= rating_min)\n    return df[m]\n',
    test: `${DATA_PY.pesanan}\nh = saring(pesanan, ["Jakarta"], "2024-02-01", "2024-02-29", 5)\nassert len(h) == len(pesanan[(pesanan.kota == "Jakarta") & (pesanan.tanggal.dt.month == 2) & (pesanan.rating == 5)])\nassert set(h["kota"]) <= {"Jakarta"}`,
  }),

  'k5-m7-b5': A({
    judul: 'Menampilkan KPI dan Grafik: st.metric, Kolom, dan Chart',
    tujuan: 'Kamu bisa menampilkan kartu KPI dengan delta, menyusun kolom, dan menyisipkan grafik matplotlib atau bawaan Streamlit.',
    isi: `<h3>Kartu KPI dan kolom</h3>
<pre><code>c1, c2, c3, c4 = st.columns(4)
c1.metric("Omzet", f"Rp{omzet/1e6:.1f} jt", f"{delta_omzet:+.1f}%")
c2.metric("Pesanan", f"{n:,}", f"{delta_n:+.1f}%")
c3.metric("AOV", f"Rp{aov:,.0f}")
c4.metric("% Puas", f"{puas:.0%}")

kiri, kanan = st.columns([2, 1])
kiri.line_chart(bulanan)
fig, ax = plt.subplots(); ax.barh(per_kota.index, per_kota.values)
kanan.pyplot(fig)

tab1, tab2 = st.tabs(["Ringkasan", "Detail"])
tab2.dataframe(data.sort_values("total", ascending=False).head(10))</code></pre>
<p>Format angka agar mudah dibaca (jt, %, pemisah ribuan) dan gunakan delta untuk arah perubahan.</p>
<pre class="run"><code>${DATA_PY.pesanan}
def format_jt(x):
    return f"Rp{x / 1e6:.1f} jt"
bulan = pesanan["tanggal"].dt.to_period("M")
ini = pesanan[bulan == bulan.max()]["total"].sum()
lalu = pesanan[bulan == bulan.max() - 1]["total"].sum()
print("Omzet", format_jt(ini), f"{100 * (ini - lalu) / lalu:+.1f}%")</code></pre>`,
    ringkasan: ['st.metric menampilkan nilai KPI beserta delta.', 'st.columns dan st.tabs menyusun tata letak.', 'Format angka agar mudah dibaca.'],
    tugas: '<p>Tulis fungsi <code>format_metric(nilai, lalu)</code> yang mengembalikan tuple <code>(teks_nilai, teks_delta)</code>: teks nilai <code>"Rp12.3 jt"</code> (1 desimal), delta <code>"+5.0%"</code> atau <code>"-3.2%"</code> (selalu dengan tanda).</p>',
    starter: 'def format_metric(nilai, lalu):\n    return (str(nilai), "")\n',
    solution: 'def format_metric(nilai, lalu):\n    return (f"Rp{nilai / 1e6:.1f} jt", f"{100 * (nilai - lalu) / lalu:+.1f}%")\n',
    test: 'assert format_metric(12_300_000, 11_714_285.714285) == ("Rp12.3 jt", "+5.0%")\nassert format_metric(9_680_000, 10_000_000) == ("Rp9.7 jt", "-3.2%")',
  }),

  'k5-m7-b6': A({
    judul: 'Caching dan Struktur Kode Aplikasi Streamlit',
    tujuan: 'Kamu bisa mempercepat aplikasi dengan st.cache_data dan menyusun kode dashboard agar rapi dan mudah diuji.',
    isi: `<h3>Caching</h3>
<p>Karena skrip dijalankan ulang setiap interaksi, membaca CSV besar setiap kali akan lambat. <code>@st.cache_data</code> menyimpan hasil fungsi; pemanggilan berikutnya dengan argumen sama langsung memakai hasil tersimpan. Gunakan <code>ttl</code> agar data diperbarui berkala.</p>
<pre><code>@st.cache_data(ttl=3600)
def muat_data(path):
    return pd.read_csv(path, parse_dates=["tanggal"])</code></pre>
<h3>Struktur yang rapi</h3>
<pre><code>dashboard/
  app.py           # hanya tampilan: widget, kolom, grafik
  olah.py          # fungsi murni: muat, saring, hitung_kpi
  tests/test_olah.py
  requirements.txt # pandas, streamlit, matplotlib
  data/pesanan.csv</code></pre>
<p>Dengan begini fungsi pengolahan bisa diuji dengan pytest tanpa menjalankan Streamlit.</p>
<pre class="run"><code>import functools, time
@functools.lru_cache(maxsize=None)        # prinsip yang sama dengan st.cache_data
def muat_data_lambat(nama):
    time.sleep(0.3)
    return f"data dari {nama}"
t = time.time(); muat_data_lambat("pesanan.csv"); pertama = time.time() - t
t = time.time(); muat_data_lambat("pesanan.csv"); kedua = time.time() - t
print("panggilan kedua jauh lebih cepat:", kedua < pertama / 10)</code></pre>`,
    ringkasan: ['st.cache_data menyimpan hasil fungsi agar tidak dihitung ulang.', 'ttl memperbarui cache berkala.', 'Pisahkan tampilan (app.py) dan logika (olah.py) agar mudah diuji.'],
    tugas: '<p>Tulis fungsi <code>hitung_kpi(df)</code> yang murni (tanpa Streamlit) dan mengembalikan dictionary <code>{"omzet": int, "pesanan": int, "aov": int dibulatkan}</code>.</p>',
    starter: 'def hitung_kpi(df):\n    return {}\n',
    solution: 'def hitung_kpi(df):\n    return {"omzet": int(df["total"].sum()), "pesanan": int(len(df)), "aov": int(round(df["total"].mean()))}\n',
    test: 'import pandas as pd\nassert hitung_kpi(pd.DataFrame({"total": [100, 200, 301]})) == {"omzet": 601, "pesanan": 3, "aov": 200}',
  }),

  'k5-m7-b7': A({
    judul: 'Deploy Dashboard ke Streamlit Community Cloud',
    tujuan: 'Kamu bisa menyiapkan repositori dan men-deploy dashboard Streamlit agar bisa diakses orang lain.',
    isi: `<h3>Langkah deploy</h3>
<ol><li>Simpan proyek di repositori GitHub: <code>app.py</code>, <code>requirements.txt</code>, dan data (atau cara mengambilnya).</li>
<li>Pastikan <code>requirements.txt</code> lengkap dengan versi: <code>pandas==2.2.2</code>, <code>streamlit==1.36.0</code>, <code>matplotlib==3.9.0</code>.</li>
<li>Masuk ke share.streamlit.io dengan akun GitHub, pilih repositori, cabang, dan berkas <code>app.py</code>, lalu Deploy.</li>
<li>Rahasia (kunci API, kata sandi basis data) diisi di menu <b>Secrets</b>, dibaca dengan <code>st.secrets["nama"]</code>, bukan ditulis di kode.</li>
<li>Uji tautan publik, lalu cantumkan di README dan portofolio.</li></ol>
<p>Perhatikan: data yang di-deploy publik bisa dilihat siapa pun; jangan sertakan data pribadi.</p>
<pre class="run"><code>req = """pandas==2.2.2
streamlit==1.36.0
matplotlib==3.9.0"""
wajib = {"pandas", "streamlit"}
ada = {b.split("==")[0] for b in req.splitlines()}
print("lengkap:", wajib <= ada, "| semua punya versi:", all("==" in b for b in req.splitlines()))</code></pre>`,
    ringkasan: ['Deploy butuh repositori GitHub berisi app.py dan requirements.txt.', 'Rahasia disimpan di menu Secrets dan dibaca dengan st.secrets.', 'Jangan menyertakan data pribadi pada dashboard publik.'],
    tugas: '<p>Tulis fungsi <code>siap_deploy(berkas, requirements)</code> yang mengembalikan list masalah: <code>"app.py tidak ada"</code> bila tidak ada di list berkas, <code>"requirements.txt tidak ada"</code> bila tidak ada, <code>"streamlit belum dicantumkan"</code> bila teks requirements tidak memuat baris berawalan streamlit, dan <code>".env ikut diunggah"</code> bila ada di list berkas.</p>',
    starter: 'def siap_deploy(berkas, requirements):\n    return []\n',
    solution: 'def siap_deploy(berkas, requirements):\n    masalah = []\n    if "app.py" not in berkas:\n        masalah.append("app.py tidak ada")\n    if "requirements.txt" not in berkas:\n        masalah.append("requirements.txt tidak ada")\n    if not any(b.strip().startswith("streamlit") for b in requirements.splitlines()):\n        masalah.append("streamlit belum dicantumkan")\n    if ".env" in berkas:\n        masalah.append(".env ikut diunggah")\n    return masalah\n',
    test: 'assert siap_deploy(["app.py", "requirements.txt"], "pandas\\nstreamlit==1.36.0") == []\nassert siap_deploy(["app.py", ".env"], "pandas") == ["requirements.txt tidak ada", "streamlit belum dicantumkan", ".env ikut diunggah"]',
  }),

  'k5-m7-b8': UJI('Pengembangan Dashboard', [
    ['Dashboard untuk pimpinan sebaiknya berisi...', ['Ratusan tabel detail', 'Sedikit KPI utama dan tren', 'Kode Python', 'Data mentah'], 1, 'Pimpinan butuh gambaran ringkas untuk keputusan.'],
    ['KPI sebaiknya ditampilkan bersama...', ['Warna acak', 'Pembanding seperti periode lalu atau target', 'Logo', 'Kode SQL'], 1, 'Pembanding menunjukkan naik atau turun.'],
    ['Perintah untuk menjalankan aplikasi Streamlit adalah...', ['python app.py', 'streamlit run app.py', 'pip run app', 'st.start()'], 1, 'Streamlit menjalankan server lokal untuk skrip itu.'],
    ['Setiap kali pengguna mengubah widget, Streamlit...', ['Tidak melakukan apa-apa', 'Menjalankan ulang skrip dari atas', 'Menutup aplikasi', 'Menghapus cache'], 1, 'Model eksekusi Streamlit adalah rerun penuh.'],
    ['Widget untuk memilih beberapa kota sekaligus adalah...', ['st.selectbox', 'st.multiselect', 'st.slider', 'st.metric'], 1, 'multiselect memungkinkan banyak pilihan.'],
    ['Fungsi Streamlit untuk kartu KPI dengan perubahan adalah...', ['st.title', 'st.metric', 'st.write', 'st.columns'], 1, 'st.metric menampilkan nilai dan delta.'],
    ['@st.cache_data berguna untuk...', ['Menyimpan hasil fungsi agar tidak dihitung ulang', 'Mengenkripsi data', 'Mengubah tema', 'Menghapus data'], 0, 'Data besar tidak dibaca ulang setiap interaksi.'],
    ['Kata sandi basis data pada aplikasi Streamlit yang di-deploy sebaiknya disimpan di...', ['app.py', 'README', 'Menu Secrets dan dibaca dengan st.secrets', 'Nama berkas'], 2, 'Rahasia tidak boleh masuk repositori.'],
  ]),
});
