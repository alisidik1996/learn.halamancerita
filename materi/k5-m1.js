// Kelas 5 (Analisis Data), Modul 1: Dasar-Dasar Analisis Data (6 artikel + 1 ujian).
Object.assign(window.MATERI, {
  'k5-m1-b1': ART(
    'Kamu bisa membedakan empat jenis analisis data (deskriptif, diagnostik, prediktif, preskriptif) dan menentukan jenis untuk sebuah pertanyaan.',
    `<h3>Empat jenis analisis</h3>
<ul><li><b>Deskriptif</b>: apa yang terjadi? (omzet bulan lalu)</li><li><b>Diagnostik</b>: mengapa terjadi? (omzet turun karena promo berakhir)</li><li><b>Prediktif</b>: apa yang akan terjadi? (perkiraan omzet bulan depan)</li><li><b>Preskriptif</b>: apa yang sebaiknya dilakukan? (berapa stok optimal)</li></ul>
<p>Mayoritas pekerjaan analis sehari-hari berada di deskriptif dan diagnostik. Kita fokus di sana, dan menyentuh prediktif di kelas ML.</p>
<pre class="run"><code>def jenis(pertanyaan):
    p = pertanyaan.lower()
    for kata, nama in [("sebaiknya", "preskriptif"), ("akan", "prediktif"), ("mengapa", "diagnostik")]:
        if kata in p:
            return nama
    return "deskriptif"
print(jenis("Mengapa penjualan turun?"))</code></pre>`,
    ['Empat jenis analisis: deskriptif, diagnostik, prediktif, preskriptif.', 'Sebagian besar pekerjaan analis berada di deskriptif dan diagnostik.', 'Tentukan jenis analisis dari pertanyaan yang diajukan.'],
    '<p>Tulis <code>jenis(pertanyaan)</code> seperti contoh: mengandung <code>"sebaiknya"</code> adalah preskriptif, <code>"akan"</code> prediktif, <code>"mengapa"</code> diagnostik, selain itu deskriptif (urutan pemeriksaan sesuai).</p>',
    'def jenis(pertanyaan):\n    return None\n\nprint(jenis("Berapa omzet kemarin?"))\n',
    'def jenis(pertanyaan):\n    p = pertanyaan.lower()\n    for kata, nama in [("sebaiknya", "preskriptif"), ("akan", "prediktif"), ("mengapa", "diagnostik")]:\n        if kata in p:\n            return nama\n    return "deskriptif"\n\nprint(jenis("Berapa omzet kemarin?"))\n',
    'assert jenis("Berapa omzet kemarin?") == "deskriptif"\nassert jenis("Mengapa penjualan turun?") == "diagnostik"\nassert jenis("Berapa penjualan akan naik?") == "prediktif"\nassert jenis("Stok sebaiknya berapa?") == "preskriptif"'),

  'k5-m1-b2': ART(
    'Kamu bisa menerjemahkan pertanyaan bisnis menjadi metrik atau KPI yang dapat dihitung.',
    `<h3>Dari pertanyaan ke metrik</h3>
<p>"Apakah tokoku bagus?" terlalu kabur. Ubah menjadi metrik: omzet per hari, rata-rata nilai transaksi, jumlah pelanggan unik, tingkat pembelian ulang. <b>KPI</b> adalah metrik yang terkait langsung dengan tujuan bisnis. Metrik yang baik spesifik, terukur, dan punya definisi tunggal yang disepakati.</p>
<pre class="run"><code>import pandas as pd
df = pd.DataFrame({"pelanggan": ["a", "b", "a", "c", "a"], "nilai": [100, 150, 120, 90, 80]})
print("omzet:", df["nilai"].sum())
print("rata transaksi:", df["nilai"].mean())
print("pelanggan unik:", df["pelanggan"].nunique())</code></pre>`,
    ['Ubah pertanyaan kabur menjadi metrik yang dapat dihitung.', 'KPI adalah metrik yang terkait langsung dengan tujuan bisnis.', 'Definisi metrik harus spesifik dan disepakati bersama.'],
    '<p>Tulis <code>hitung_kpi(df)</code> yang menerima DataFrame berkolom <code>pelanggan</code> dan <code>nilai</code>, dan mengembalikan dictionary <code>omzet</code>, <code>rata_transaksi</code> (2 desimal), <code>pelanggan_unik</code>, dan <code>pembelian_ulang</code> (jumlah pelanggan yang muncul lebih dari satu kali).</p>',
    'import pandas as pd\n\ndef hitung_kpi(df):\n    return {}\n\nprint(hitung_kpi(pd.DataFrame({"pelanggan": ["a"], "nilai": [1]})))\n',
    'import pandas as pd\n\ndef hitung_kpi(df):\n    hitung = df["pelanggan"].value_counts()\n    return {"omzet": int(df["nilai"].sum()), "rata_transaksi": round(float(df["nilai"].mean()), 2), "pelanggan_unik": int(df["pelanggan"].nunique()), "pembelian_ulang": int((hitung > 1).sum())}\n\nprint(hitung_kpi(pd.DataFrame({"pelanggan": ["a"], "nilai": [1]})))\n',
    'import pandas as pd\ndf = pd.DataFrame({"pelanggan": ["a", "b", "a", "c", "a"], "nilai": [100, 150, 120, 90, 80]})\nassert hitung_kpi(df) == {"omzet": 540, "rata_transaksi": 108.0, "pelanggan_unik": 3, "pembelian_ulang": 1}'),

  'k5-m1-b3': ART(
    'Kamu memahami enam tahap proses analisis data: ask, prepare, process, analyze, share, act.',
    `<h3>Kerangka enam tahap</h3>
<ol><li><b>Ask</b>: rumuskan pertanyaan dan tujuan.</li><li><b>Prepare</b>: kumpulkan data dan pahami sumbernya.</li><li><b>Process</b>: bersihkan dan transformasikan data.</li><li><b>Analyze</b>: temukan pola dan jawab pertanyaan.</li><li><b>Share</b>: sampaikan temuan lewat grafik dan cerita.</li><li><b>Act</b>: tindak lanjut keputusan berdasarkan temuan.</li></ol>
<p>Alurnya sering berputar: temuan di tahap analisis bisa mengubah pertanyaan awal.</p>
<pre class="run"><code>tahap = ["ask", "prepare", "process", "analyze", "share", "act"]
for i, t in enumerate(tahap, 1):
    print(i, t)</code></pre>`,
    ['Enam tahap: ask, prepare, process, analyze, share, act.', 'Alurnya sering berputar, tidak selalu lurus.', 'Pembersihan data biasanya memakan waktu paling banyak.'],
    '<p>Tulis <code>tahap_berikutnya(tahap)</code> yang mengembalikan tahap setelah <code>tahap</code> dalam urutan enam tahap, dan <code>"selesai"</code> setelah <code>"act"</code>.</p>',
    'TAHAP = ["ask", "prepare", "process", "analyze", "share", "act"]\n\ndef tahap_berikutnya(tahap):\n    return None\n\nprint(tahap_berikutnya("ask"))\n',
    'TAHAP = ["ask", "prepare", "process", "analyze", "share", "act"]\n\ndef tahap_berikutnya(tahap):\n    i = TAHAP.index(tahap)\n    return TAHAP[i + 1] if i + 1 < len(TAHAP) else "selesai"\n\nprint(tahap_berikutnya("ask"))\n',
    'assert tahap_berikutnya("ask") == "prepare"\nassert tahap_berikutnya("share") == "act"\nassert tahap_berikutnya("act") == "selesai"'),

  'k5-m1-b4': ART(
    'Kamu bisa menentukan skala pengukuran data (nominal, ordinal, interval, rasio) dan operasi yang bermakna untuknya.',
    `<h3>Empat skala pengukuran</h3>
<ul><li><b>Nominal</b>: label tanpa urutan (kota). Hanya hitung frekuensi.</li><li><b>Ordinal</b>: label berurutan (kepuasan rendah, sedang, tinggi). Bisa diurutkan, selisih tak bermakna.</li><li><b>Interval</b>: selisih bermakna tanpa nol mutlak (suhu Celsius).</li><li><b>Rasio</b>: ada nol mutlak sehingga rasio bermakna (harga, berat).</li></ul>
<p>Skala menentukan statistik yang pantas: rata-rata untuk kota tidak bermakna, modus bermakna.</p>
<pre class="run"><code>import pandas as pd
s = pd.Series(["Bandung", "Jakarta", "Bandung"])
print(s.mode()[0], s.value_counts().to_dict())</code></pre>`,
    ['Skala: nominal, ordinal, interval, rasio.', 'Skala menentukan statistik yang pantas dipakai.', 'Rata-rata tidak bermakna untuk data nominal.'],
    '<p>Tulis <code>statistik_pantas(skala)</code> yang mengembalikan list statistik: <code>nominal</code> menjadi <code>["modus"]</code>, <code>ordinal</code> menjadi <code>["modus", "median"]</code>, <code>interval</code> dan <code>rasio</code> menjadi <code>["modus", "median", "rata-rata"]</code>.</p>',
    'def statistik_pantas(skala):\n    return []\n\nprint(statistik_pantas("nominal"))\n',
    'def statistik_pantas(skala):\n    return {"nominal": ["modus"], "ordinal": ["modus", "median"]}.get(skala, ["modus", "median", "rata-rata"])\n\nprint(statistik_pantas("nominal"))\n',
    'assert statistik_pantas("nominal") == ["modus"]\nassert statistik_pantas("ordinal") == ["modus", "median"]\nassert statistik_pantas("rasio") == ["modus", "median", "rata-rata"]\nassert statistik_pantas("interval") == ["modus", "median", "rata-rata"]'),

  'k5-m1-b5': ART(
    'Kamu bisa memuat data dan memeriksa strukturnya dengan head, info, describe, dan shape.',
    `<h3>Kenalan dengan data</h3>
<pre class="run"><code>import io
import pandas as pd
csv = """tanggal,produk,jumlah,harga
2024-05-01,Kopi,3,18000
2024-05-01,Teh,,15000
2024-05-02,Kopi,5,18000
"""
df = pd.read_csv(io.StringIO(csv))
print(df.shape)
print(df.head(2))
df.info()
print(df.describe())
print(df.isna().sum())</code></pre>
<p>Pemeriksaan standar: <code>shape</code> (ukuran), <code>head</code> (cuplikan), <code>info</code> (tipe dan nilai kosong), <code>describe</code> (statistik), dan <code>isna().sum()</code> (nilai kosong per kolom).</p>`,
    ['shape, head, info, describe, dan isna().sum() adalah pemeriksaan standar.', 'info menunjukkan tipe dan jumlah nilai tidak kosong.', 'Pemeriksaan awal sering mengungkap masalah data.'],
    '<p>Tulis <code>ringkas_df(df)</code> yang mengembalikan dictionary <code>baris</code>, <code>kolom</code>, dan <code>kosong</code> (dictionary kolom ke jumlah nilai kosong, hanya kolom yang punya nilai kosong).</p>',
    'import pandas as pd\n\ndef ringkas_df(df):\n    return {}\n\nprint(ringkas_df(pd.DataFrame({"a": [1]})))\n',
    'import pandas as pd\n\ndef ringkas_df(df):\n    kosong = df.isna().sum()\n    return {"baris": int(df.shape[0]), "kolom": int(df.shape[1]), "kosong": {k: int(v) for k, v in kosong.items() if v > 0}}\n\nprint(ringkas_df(pd.DataFrame({"a": [1]})))\n',
    'import pandas as pd, numpy as np\ndf = pd.DataFrame({"a": [1, np.nan, 3], "b": ["x", "y", None], "c": [1, 2, 3]})\nassert ringkas_df(df) == {"baris": 3, "kolom": 3, "kosong": {"a": 1, "b": 1}}'),

  'k5-m1-b6': ART(
    'Kamu memahami peran data analyst dan tanggung jawab etisnya dalam mengolah dan menyampaikan data.',
    `<h3>Peran dan etika</h3>
<p>Data analyst menjembatani data dan keputusan: mengambil, membersihkan, menganalisis, dan mengomunikasikan temuan. Tanggung jawab etisnya: melindungi privasi (anonimkan data pribadi), tidak memilih-milih data agar sesuai kesimpulan (cherry-picking), jujur tentang ketidakpastian, dan tidak menyajikan grafik yang menyesatkan.</p>
<pre class="run"><code>def anonimkan(nama):
    bagian = nama.split()
    return " ".join(b[0] + "." for b in bagian)
print(anonimkan("Rina Wati Putri"))</code></pre>`,
    ['Analyst menjembatani data dan keputusan.', 'Etika: lindungi privasi, jangan cherry-picking, jujur soal ketidakpastian.', 'Hindari grafik yang menyesatkan.'],
    '<p>Tulis <code>anonimkan(nama)</code> yang mengembalikan inisial tiap kata dalam nama diikuti titik dan dipisah spasi, misalnya <code>"Rina Wati"</code> menjadi <code>"R. W."</code>.</p>',
    'def anonimkan(nama):\n    return nama\n\nprint(anonimkan("Rina Wati"))\n',
    'def anonimkan(nama):\n    return " ".join(b[0].upper() + "." for b in nama.split())\n\nprint(anonimkan("Rina Wati"))\n',
    'assert anonimkan("Rina Wati") == "R. W."\nassert anonimkan("budi") == "B."\nassert anonimkan("  Ani   Lestari ") == "A. L."'),

  'k5-m1-b7': UJI('Dasar-Dasar Analisis Data', [
    ['Pertanyaan "Mengapa omzet turun?" termasuk analisis...', ['Deskriptif', 'Diagnostik', 'Prediktif', 'Preskriptif'], 1, 'Pertanyaan mengapa mencari penyebab dari kejadian yang sudah terjadi: diagnostik.'],
    ['Metrik yang baik harus...', ['Kabur dan luas', 'Spesifik, terukur, dan didefinisikan jelas', 'Selalu berupa rata-rata', 'Tidak terkait tujuan'], 1, 'Definisi tunggal yang disepakati mencegah salah tafsir.'],
    ['Urutan tahap analisis yang benar adalah...', ['Analyze, ask, act', 'Ask, prepare, process, analyze, share, act', 'Process, ask, share', 'Share, analyze, ask'], 1, 'Mulai dari pertanyaan, lalu data, pembersihan, analisis, penyampaian, dan tindakan.'],
    ['Data kategori tanpa urutan seperti kota berskala...', ['Rasio', 'Interval', 'Nominal', 'Ordinal'], 2, 'Nominal adalah label tanpa urutan.'],
    ['Statistik yang bermakna untuk data nominal adalah...', ['Rata-rata', 'Median', 'Modus', 'Simpangan baku'], 2, 'Hanya modus (kategori terbanyak) yang masuk akal untuk label tanpa urutan.'],
    ['info() pada DataFrame menampilkan...', ['Grafik', 'Tipe kolom dan jumlah nilai tidak kosong', 'Hanya rata-rata', 'Nama pengguna'], 1, 'info meringkas struktur: kolom, tipe, dan jumlah nilai terisi.'],
    ['Cherry-picking data berarti...', ['Memilih data yang mendukung kesimpulan saja', 'Membersihkan data', 'Membagi data', 'Mengurutkan data'], 0, 'Itu praktik tidak etis karena menyesatkan pembaca.'],
    ['Cara yang tepat melindungi privasi pelanggan dalam laporan adalah...', ['Menampilkan nama lengkap', 'Menganonimkan atau mengagregasi data pribadi', 'Menyalin data ke mana-mana', 'Menghapus kesimpulan'], 1, 'Anonimisasi dan agregasi mengurangi risiko identifikasi individu.'],
    ['Alur analisis sering...', ['Selalu lurus', 'Berputar karena temuan dapat mengubah pertanyaan awal', 'Dimulai dari grafik', 'Tidak memakai data'], 1, 'Temuan baru sering memunculkan pertanyaan yang lebih tajam.'],
    ['Pemeriksaan awal data yang tepat adalah...', ['Langsung membuat model', 'shape, head, info, describe, isna().sum()', 'Menghapus semua kolom', 'Mengacak data'], 1, 'Pemeriksaan ini mengungkap ukuran, tipe, nilai kosong, dan ringkasan statistik.'],
  ]),
});
