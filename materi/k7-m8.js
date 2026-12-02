// Kelas 7 (Penerapan Data Science), Modul 8: Implementasi Proyek Data Science dalam Environment Cloud (11 artikel + 1 ujian).
// Catatan: layanan cloud tidak dapat diakses dari editor browser; latihan meniru logika inti (parsing, kebijakan, konfigurasi) dengan Python murni.
Object.assign(window.MATERI, {
  'k7-m8-b1': ART(
    'Kamu bisa membedakan model layanan cloud IaaS, PaaS, dan SaaS serta memilih yang sesuai.',
    `<h3>Model layanan cloud</h3>
<ul><li><b>IaaS</b> (Infrastructure as a Service): kamu menyewa mesin virtual, jaringan, dan disk, lalu mengelola sistem operasi dan aplikasi sendiri. Contoh: Amazon EC2, Google Compute Engine.</li>
<li><b>PaaS</b> (Platform as a Service): penyedia mengelola infrastruktur dan runtime, kamu menaruh kode. Contoh: Heroku, Google App Engine, Cloud Run.</li>
<li><b>SaaS</b> (Software as a Service): aplikasi jadi yang tinggal dipakai. Contoh: Gmail, Google Sheets.</li></ul>
<p>Makin ke SaaS, makin sedikit yang harus kamu kelola, tetapi makin sedikit pula kontrolnya. Untuk menjalankan model data science, PaaS atau layanan terkelola (managed) sering menjadi titik awal yang efisien.</p>
<pre class="run"><code>print({"EC2": "IaaS", "Gmail": "SaaS"}["EC2"])</code></pre>`,
    ['IaaS memberi kontrol penuh, PaaS mengelola infrastruktur, SaaS berupa aplikasi jadi.', 'Makin ke SaaS makin sedikit tugas pengelolaan tetapi makin sedikit kontrol.', 'Layanan terkelola mempercepat pemasangan model.'],
    '<p>Tulis <code>model_layanan(nama)</code> yang mengembalikan <code>"IaaS"</code> untuk <code>"EC2"</code> atau <code>"Compute Engine"</code>, <code>"PaaS"</code> untuk <code>"Heroku"</code> atau <code>"Cloud Run"</code>, <code>"SaaS"</code> untuk <code>"Gmail"</code> atau <code>"Google Sheets"</code>, dan <code>"Tidak diketahui"</code> untuk lainnya. Abaikan huruf besar-kecil.</p>',
    'def model_layanan(nama):\n    return ""\n\nprint(model_layanan("EC2"))\n',
    'def model_layanan(nama):\n    peta = {\n        "ec2": "IaaS", "compute engine": "IaaS",\n        "heroku": "PaaS", "cloud run": "PaaS",\n        "gmail": "SaaS", "google sheets": "SaaS",\n    }\n    return peta.get(nama.strip().lower(), "Tidak diketahui")\n\nprint(model_layanan("EC2"))\n',
    'assert model_layanan("EC2") == "IaaS"\nassert model_layanan("Cloud Run") == "PaaS"\nassert model_layanan("GMAIL") == "SaaS"\nassert model_layanan("Spreadsheet lokal") == "Tidak diketahui"'),

  'k7-m8-b2': ART(
    'Kamu memahami object storage dan bisa membaca URI bucket seperti s3:// atau gs://.',
    `<h3>Object storage</h3>
<p>Data besar di cloud biasanya disimpan di <b>object storage</b> (Amazon S3, Google Cloud Storage, Azure Blob). Bukan sistem file biasa: data berupa objek yang dialamatkan dengan <b>bucket</b> (wadah) dan <b>key</b> (nama objek, mirip path). Murah, tahan lama, dan dapat dibaca banyak layanan sekaligus, sehingga menjadi "danau data" (data lake) tempat data mentah dan hasil olahan disimpan.</p>
<p>Alamat objek berbentuk <code>skema://bucket/key</code>, misalnya <code>s3://toko-data/mentah/2024/01/trx.parquet</code>.</p>
<pre class="run"><code>uri = "s3://toko-data/mentah/trx.parquet"
print(uri.split("://"))</code></pre>`,
    ['Object storage menyimpan objek dengan alamat bucket dan key.', 'Cocok sebagai data lake yang murah dan tahan lama.', 'URI berbentuk skema://bucket/key.'],
    '<p>Tulis <code>parse_uri(uri)</code> yang mengembalikan tuple <code>(skema, bucket, key)</code>. Misalnya <code>"gs://data/x/y.csv"</code> menjadi <code>("gs", "data", "x/y.csv")</code>. Bila tidak berformat benar, kembalikan <code>None</code>.</p>',
    'def parse_uri(uri):\n    return None\n\nprint(parse_uri("s3://bucket/path/file.parquet"))\n',
    'def parse_uri(uri):\n    if "://" not in uri:\n        return None\n    skema, sisa = uri.split("://", 1)\n    if "/" not in sisa:\n        return None\n    bucket, key = sisa.split("/", 1)\n    if not skema or not bucket or not key:\n        return None\n    return (skema, bucket, key)\n\nprint(parse_uri("s3://bucket/path/file.parquet"))\n',
    'assert parse_uri("s3://bucket/path/to/file.parquet") == ("s3", "bucket", "path/to/file.parquet")\nassert parse_uri("gs://data/x.csv") == ("gs", "data", "x.csv")\nassert parse_uri("bukan-uri") is None\nassert parse_uri("s3://bucket") is None'),

  'k7-m8-b3': ART(
    'Kamu memahami prinsip hak akses minimum (least privilege) dan bisa mengevaluasi kebijakan sederhana.',
    `<h3>IAM dan least privilege</h3>
<p>IAM (Identity and Access Management) mengatur siapa boleh melakukan apa pada sumber daya mana. Prinsip dasarnya <b>least privilege</b>: beri hak sekecil mungkin yang masih cukup. Aturan evaluasi yang umum: (1) bawaan adalah <b>tolak</b>, (2) izin (<code>Allow</code>) harus dinyatakan eksplisit, (3) larangan (<code>Deny</code>) selalu menang atas izin. Layanan model hanya perlu membaca bucket model, bukan menghapus seluruh data.</p>
<pre class="run"><code>kebijakan = [{"efek": "Allow", "aksi": ["baca"], "sumber": "s3://model/"}]
print(kebijakan[0]["aksi"])</code></pre>`,
    ['Beri hak akses sekecil mungkin yang masih cukup.', 'Bawaan adalah tolak, izin harus eksplisit.', 'Deny selalu mengalahkan Allow.'],
    '<p>Tulis <code>boleh(kebijakan, aksi, sumber)</code>. Tiap kebijakan berupa dict <code>{"efek": "Allow"/"Deny", "aksi": [...], "sumber": awalan}</code>; sebuah kebijakan berlaku bila <code>aksi</code> ada di list aksinya dan <code>sumber</code> diawali dengan <code>awalan</code> kebijakan. Kembalikan <code>True</code> hanya bila ada kebijakan Allow yang berlaku dan tidak ada kebijakan Deny yang berlaku.</p>',
    'def boleh(kebijakan, aksi, sumber):\n    return True\n\nprint(boleh([], "baca", "s3://model/a"))\n',
    'def boleh(kebijakan, aksi, sumber):\n    berlaku = [k for k in kebijakan if aksi in k["aksi"] and sumber.startswith(k["sumber"])]\n    if any(k["efek"] == "Deny" for k in berlaku):\n        return False\n    return any(k["efek"] == "Allow" for k in berlaku)\n\nprint(boleh([], "baca", "s3://model/a"))\n',
    'k = [\n    {"efek": "Allow", "aksi": ["baca", "tulis"], "sumber": "s3://model/"},\n    {"efek": "Deny", "aksi": ["tulis"], "sumber": "s3://model/produksi/"},\n]\nassert boleh(k, "baca", "s3://model/v1/m.pkl") is True\nassert boleh(k, "tulis", "s3://model/v1/m.pkl") is True\nassert boleh(k, "tulis", "s3://model/produksi/m.pkl") is False\nassert boleh(k, "hapus", "s3://model/v1/m.pkl") is False\nassert boleh(k, "baca", "s3://data/x") is False\nassert boleh([], "baca", "s3://model/a") is False'),

  'k7-m8-b4': A({
    judul: 'Docker dan Deploy ke Google Cloud Run',
    tujuan: 'Kamu bisa membungkus aplikasi Python dalam image Docker dan memahami langkah deploy ke Cloud Run.',
    isi: `<h3>Docker</h3>
<p>Docker membungkus kode, Python, dan library dalam image yang berjalan sama di mana pun. Salin requirements.txt dan pasang dulu, baru salin kode, agar lapisan library di-cache.</p>
<pre><code>FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]</code></pre>
<h3>Cloud Run</h3>
<p>Cloud Run (GCP) menjalankan container tanpa mengelola server: otomatis menambah instance saat ramai dan turun ke nol saat sepi, bayar sesuai pemakaian. Container harus mendengarkan port dari variabel <code>PORT</code> (bawaan 8080).</p>
<pre><code>gcloud builds submit --tag asia-southeast2-docker.pkg.dev/PROYEK/ml/model-churn:v1
gcloud run deploy model-churn --image asia-southeast2-docker.pkg.dev/PROYEK/ml/model-churn:v1 \
  --region asia-southeast2 --memory 1Gi --no-allow-unauthenticated</code></pre>
<p>Region <code>asia-southeast2</code> adalah Jakarta. Gunakan service account dengan hak minimum dan Secret Manager untuk rahasia.</p>
<pre class="run"><code>import json
def dockerfile(versi, perintah):
    return "\\n".join([f"FROM python:{versi}-slim", "WORKDIR /app", "COPY requirements.txt .",
                      "RUN pip install --no-cache-dir -r requirements.txt", "COPY . .", "CMD " + json.dumps(perintah)])
print(dockerfile("3.11", ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]))</code></pre>`,
    ringkasan: ['Docker image menjalankan aplikasi dengan lingkungan yang sama di mana pun.', 'Cloud Run menjalankan container serverless yang menyesuaikan skala otomatis.', 'Container mendengarkan PORT, memakai service account minimum, dan Secret Manager.'],
    tugas: '<p>Tulis fungsi <code>perintah_deploy(layanan, image, region="asia-southeast2")</code> yang mengembalikan string <code>"gcloud run deploy LAYANAN --image IMAGE --region REGION --no-allow-unauthenticated"</code>.</p>',
    starter: 'def perintah_deploy(layanan, image, region="asia-southeast2"):\n    return ""\n',
    solution: 'def perintah_deploy(layanan, image, region="asia-southeast2"):\n    return f"gcloud run deploy {layanan} --image {image} --region {region} --no-allow-unauthenticated"\n',
    test: 'assert perintah_deploy("churn", "img:v1") == "gcloud run deploy churn --image img:v1 --region asia-southeast2 --no-allow-unauthenticated"',
  }),

  'k7-m8-b5': ART(
    'Kamu memahami model serving lewat API dan bisa menulis handler prediksi yang memvalidasi masukan.',
    `<h3>Menyajikan model lewat API</h3>
<p>Model yang hanya ada di notebook tidak memberi nilai. Pasang di belakang API (misalnya FastAPI atau Flask): aplikasi lain mengirim fitur lewat HTTP dan menerima prediksi dalam JSON. Aturan penting: <b>validasi masukan</b> (jangan percaya klien), kembalikan kode status yang tepat (200 sukses, 400 permintaan salah), muat model sekali saat startup (bukan tiap permintaan), dan catat setiap permintaan untuk pemantauan.</p>
<pre><code># Referensi (FastAPI)
from fastapi import FastAPI
app = FastAPI()

@app.post("/prediksi")
def prediksi(body: dict):
    return {"prediksi": model.predict([body["fitur"]]).tolist()}</code></pre>
<pre class="run"><code>print({"prediksi": 1})</code></pre>`,
    ['API memungkinkan aplikasi lain memakai model lewat HTTP dan JSON.', 'Validasi masukan dan kembalikan kode status yang tepat.', 'Muat model sekali saat startup, bukan tiap permintaan.'],
    '<p>Tulis <code>handler_prediksi(permintaan, model)</code>. Bila <code>permintaan</code> (dict) tidak punya kunci <code>"fitur"</code> atau nilainya bukan list angka (<code>int</code>/<code>float</code>), kembalikan <code>(400, {"error": "fitur wajib berupa list angka"})</code>. Selain itu kembalikan <code>(200, {"prediksi": model(fitur)})</code>.</p>',
    'def handler_prediksi(permintaan, model):\n    return (200, {})\n\nprint(handler_prediksi({"fitur": [1, 2]}, sum))\n',
    'def handler_prediksi(permintaan, model):\n    fitur = permintaan.get("fitur")\n    if not isinstance(fitur, list) or not all(isinstance(v, (int, float)) and not isinstance(v, bool) for v in fitur):\n        return (400, {"error": "fitur wajib berupa list angka"})\n    return (200, {"prediksi": model(fitur)})\n\nprint(handler_prediksi({"fitur": [1, 2]}, sum))\n',
    'assert handler_prediksi({"fitur": [1, 2, 3]}, sum) == (200, {"prediksi": 6})\nassert handler_prediksi({}, sum) == (400, {"error": "fitur wajib berupa list angka"})\nassert handler_prediksi({"fitur": "abc"}, sum)[0] == 400\nassert handler_prediksi({"fitur": [1, "x"]}, sum)[0] == 400'),

  'k7-m8-b6': ART(
    'Kamu memahami CI/CD dan bisa meniru pipeline yang berhenti saat satu tahap gagal.',
    `<h3>CI/CD</h3>
<p><b>Continuous Integration</b> menjalankan pemeriksaan otomatis (lint, uji, bangun image) tiap kali kode diubah. <b>Continuous Delivery/Deployment</b> memasang hasil yang lolos ke lingkungan target. Pipeline berjalan berurutan: bila satu tahap gagal, tahap berikutnya tidak dijalankan, sehingga kode rusak tidak sampai ke produksi. Contoh di GitHub Actions: file YAML di <code>.github/workflows/</code> dengan tahap lint, test, build, deploy. Untuk proyek data, tambahkan uji kualitas data dan evaluasi model sebagai tahap.</p>
<pre class="run"><code>tahap = [("lint", lambda: True), ("test", lambda: False)]
for nama, fn in tahap:
    print(nama, fn())</code></pre>`,
    ['CI menjalankan pemeriksaan otomatis tiap perubahan kode.', 'Pipeline berhenti pada tahap pertama yang gagal.', 'Proyek data perlu tahap uji kualitas data dan evaluasi model.'],
    '<p>Tulis <code>jalankan_pipeline(tahap)</code>. <code>tahap</code> adalah list tuple <code>(nama, fungsi)</code>; fungsi mengembalikan <code>True</code> bila lolos. Jalankan berurutan dan berhenti di tahap gagal pertama. Kembalikan tuple <code>(status, nama_sukses, nama_gagal)</code> dengan status <code>"sukses"</code> (nama_gagal <code>None</code>) atau <code>"gagal"</code>.</p>',
    'def jalankan_pipeline(tahap):\n    return ("sukses", [], None)\n\nprint(jalankan_pipeline([("lint", lambda: False)]))\n',
    'def jalankan_pipeline(tahap):\n    sukses = []\n    for nama, fn in tahap:\n        if not fn():\n            return ("gagal", sukses, nama)\n        sukses.append(nama)\n    return ("sukses", sukses, None)\n\nprint(jalankan_pipeline([("lint", lambda: False)]))\n',
    'jejak = []\ndef a():\n    jejak.append("a"); return True\ndef b():\n    jejak.append("b"); return False\ndef c():\n    jejak.append("c"); return True\nassert jalankan_pipeline([("lint", a), ("test", b), ("deploy", c)]) == ("gagal", ["lint"], "test")\nassert jejak == ["a", "b"]\nassert jalankan_pipeline([("lint", a), ("deploy", c)]) == ("sukses", ["lint", "deploy"], None)\nassert jalankan_pipeline([]) == ("sukses", [], None)'),

  'k7-m8-b7': ART(
    'Kamu bisa mengelola konfigurasi dan rahasia lewat environment variable, bukan menulisnya di kode.',
    `<h3>Konfigurasi dan rahasia</h3>
<p>Kunci API dan kata sandi tidak boleh ada di kode atau repositori. Praktik umum (<i>twelve-factor app</i>): simpan konfigurasi di <b>environment variable</b>, berbeda untuk tiap lingkungan (lokal, staging, produksi). Di lokal gunakan file <code>.env</code> yang masuk <code>.gitignore</code>; di cloud gunakan layanan pengelola rahasia (Secret Manager, AWS Secrets Manager). Aplikasi sebaiknya <b>gagal cepat</b> saat startup bila konfigurasi wajib hilang, dengan pesan yang jelas, dan tidak pernah mencetak nilai rahasia.</p>
<pre class="run"><code>import os
print(os.environ.get("TIDAK_ADA", "bawaan"))</code></pre>`,
    ['Konfigurasi dan rahasia disimpan di environment variable, bukan di kode.', 'File .env harus masuk .gitignore, produksi memakai pengelola rahasia.', 'Gagal cepat dengan pesan jelas bila konfigurasi wajib hilang, tanpa mencetak nilai rahasia.'],
    '<p>Tulis <code>muat_konfigurasi(env)</code> untuk dict <code>env</code>. Kunci wajib: <code>DB_URL</code> dan <code>API_KEY</code>; bila ada yang hilang, lempar <code>ValueError("Konfigurasi hilang: " + nama dipisah koma dan spasi, terurut abjad)</code>. Kembalikan dict dengan kunci <code>db_url</code>, <code>api_key</code>, <code>port</code> (int, bawaan 8000 dari <code>PORT</code>), dan <code>debug</code> (bool, <code>True</code> hanya bila <code>DEBUG</code> bernilai <code>"true"</code> tanpa memandang huruf besar).</p>',
    'def muat_konfigurasi(env):\n    return {}\n\nprint(muat_konfigurasi({"DB_URL": "x", "API_KEY": "y"}))\n',
    'def muat_konfigurasi(env):\n    hilang = sorted(k for k in ["DB_URL", "API_KEY"] if k not in env)\n    if hilang:\n        raise ValueError("Konfigurasi hilang: " + ", ".join(hilang))\n    return {\n        "db_url": env["DB_URL"],\n        "api_key": env["API_KEY"],\n        "port": int(env.get("PORT", 8000)),\n        "debug": env.get("DEBUG", "false").lower() == "true",\n    }\n\nprint(muat_konfigurasi({"DB_URL": "x", "API_KEY": "y"}))\n',
    'h = muat_konfigurasi({"DB_URL": "x", "API_KEY": "y"})\nassert h == {"db_url": "x", "api_key": "y", "port": 8000, "debug": False}\nh2 = muat_konfigurasi({"DB_URL": "x", "API_KEY": "y", "PORT": "9000", "DEBUG": "TRUE"})\nassert h2["port"] == 9000 and h2["debug"] is True\ntry:\n    muat_konfigurasi({"PORT": "1"})\n    ok = False\nexcept ValueError as e:\n    ok = str(e) == "Konfigurasi hilang: API_KEY, DB_URL"\nassert ok'),

  'k7-m8-b8': ART(
    'Kamu bisa membaca ekspresi cron sederhana untuk menjadwalkan pipeline data.',
    `<h3>Penjadwalan</h3>
<p>Pipeline data biasanya berjalan terjadwal (harian, tiap jam). Format <b>cron</b> memakai lima kolom: <code>menit jam hari-bulan bulan hari-pekan</code>. Contoh: <code>30 2 * * *</code> berarti tiap hari pukul 02:30; <code>*/15 * * * *</code> berarti tiap 15 menit. Di cloud, cron dipakai oleh Cloud Scheduler, EventBridge, atau orkestrator seperti Airflow. Rancang pekerjaan agar <b>idempoten</b>: bila dijalankan dua kali, hasilnya sama, sehingga percobaan ulang aman.</p>
<pre class="run"><code>print("30 2 * * *".split())</code></pre>`,
    ['Cron memakai lima kolom: menit, jam, hari-bulan, bulan, hari-pekan.', '* berarti setiap nilai dan */n berarti tiap n satuan.', 'Rancang pekerjaan idempoten agar aman diulang.'],
    '<p>Tulis <code>cocok_cron(ekspresi, menit, jam)</code> yang memeriksa dua kolom pertama (menit dan jam) dari ekspresi cron. Setiap kolom boleh <code>*</code>, angka tertentu, atau <code>*/n</code> (cocok bila nilai habis dibagi n). Kembalikan <code>True</code> bila menit dan jam keduanya cocok.</p>',
    'def cocok_cron(ekspresi, menit, jam):\n    return False\n\nprint(cocok_cron("30 2 * * *", 30, 2))\n',
    'def cocok_cron(ekspresi, menit, jam):\n    def cocok(kolom, nilai):\n        if kolom == "*":\n            return True\n        if kolom.startswith("*/"):\n            return nilai % int(kolom[2:]) == 0\n        return nilai == int(kolom)\n    kolom_menit, kolom_jam = ekspresi.split()[:2]\n    return cocok(kolom_menit, menit) and cocok(kolom_jam, jam)\n\nprint(cocok_cron("30 2 * * *", 30, 2))\n',
    'assert cocok_cron("30 2 * * *", 30, 2) is True\nassert cocok_cron("30 2 * * *", 31, 2) is False\nassert cocok_cron("*/15 * * * *", 45, 9) is True\nassert cocok_cron("*/15 * * * *", 50, 9) is False\nassert cocok_cron("0 */6 * * *", 0, 12) is True\nassert cocok_cron("0 */6 * * *", 0, 13) is False'),

  'k7-m8-b9': ART(
    'Kamu bisa membaca log aplikasi dan meringkasnya untuk pemantauan.',
    `<h3>Logging dan monitoring</h3>
<p>Setelah dipasang, model dan pipeline harus dipantau. Log adalah catatan kejadian dengan <b>level</b>: DEBUG, INFO, WARNING, ERROR, CRITICAL. Praktik baik: format konsisten (waktu, level, pesan), jangan mencatat data pribadi atau rahasia, dan buat peringatan (<i>alert</i>) saat jumlah ERROR melonjak. Selain log teknis, pantau metrik model: jumlah prediksi, latensi, distribusi fitur (drift), dan kinerja saat label sebenarnya tersedia.</p>
<pre class="run"><code>baris = "2024-01-01 10:00:00 ERROR koneksi gagal"
print(baris.split()[2])</code></pre>`,
    ['Log punya level dan format yang konsisten.', 'Jangan mencatat rahasia atau data pribadi.', 'Pantau juga metrik model seperti latensi dan drift, bukan hanya galat teknis.'],
    '<p>Tulis <code>ringkas_log(baris_log)</code> yang menerima list string berformat <code>"tanggal jam LEVEL pesan"</code> dan mengembalikan dict jumlah per level. Baris kosong diabaikan.</p>',
    'def ringkas_log(baris_log):\n    return {}\n\nprint(ringkas_log(["2024-01-01 10:00:00 ERROR gagal"]))\n',
    'def ringkas_log(baris_log):\n    hasil = {}\n    for b in baris_log:\n        bagian = b.split()\n        if len(bagian) < 3:\n            continue\n        hasil[bagian[2]] = hasil.get(bagian[2], 0) + 1\n    return hasil\n\nprint(ringkas_log(["2024-01-01 10:00:00 ERROR gagal"]))\n',
    'log = ["2024-01-01 10:00:00 INFO mulai", "2024-01-01 10:00:05 ERROR koneksi gagal", "", "2024-01-01 10:00:09 INFO selesai", "2024-01-01 10:01:00 WARNING lambat"]\nassert ringkas_log(log) == {"INFO": 2, "ERROR": 1, "WARNING": 1}\nassert ringkas_log([]) == {}'),

  'k7-m8-b10': ART(
    'Kamu bisa memperkirakan biaya bulanan sebuah layanan cloud dan tahu cara menekannya.',
    `<h3>Mengelola biaya cloud</h3>
<p>Cloud memakai model bayar sesuai pemakaian. Komponen biaya utama: <b>komputasi</b> (jam mesin), <b>penyimpanan</b> (GB per bulan), dan <b>transfer keluar</b> (egress, GB yang keluar dari cloud). Sebelum memasang, buat estimasi sederhana, lalu tekan biaya dengan: mematikan mesin yang tidak dipakai, memilih ukuran mesin yang pas, memakai kelas penyimpanan murah untuk data jarang diakses, dan memasang anggaran dengan peringatan. Proyek percobaan yang lupa dimatikan adalah sumber tagihan kejutan paling umum.</p>
<pre class="run"><code>print(720 * 0.05)</code></pre>`,
    ['Biaya utama: komputasi, penyimpanan, dan transfer keluar.', 'Buat estimasi sebelum memasang dan pasang anggaran dengan peringatan.', 'Matikan sumber daya yang tidak dipakai.'],
    '<p>Tulis <code>estimasi_biaya(jam, harga_jam, gb_simpan, harga_gb, gb_keluar, harga_keluar)</code> yang mengembalikan total biaya bulanan dibulatkan 2 desimal.</p>',
    'def estimasi_biaya(jam, harga_jam, gb_simpan, harga_gb, gb_keluar, harga_keluar):\n    return 0.0\n\nprint(estimasi_biaya(720, 0.05, 100, 0.02, 50, 0.09))\n',
    'def estimasi_biaya(jam, harga_jam, gb_simpan, harga_gb, gb_keluar, harga_keluar):\n    return round(jam * harga_jam + gb_simpan * harga_gb + gb_keluar * harga_keluar, 2)\n\nprint(estimasi_biaya(720, 0.05, 100, 0.02, 50, 0.09))\n',
    'assert estimasi_biaya(720, 0.05, 100, 0.02, 50, 0.09) == 42.5\nassert estimasi_biaya(0, 0.05, 0, 0.02, 0, 0.09) == 0.0\nassert estimasi_biaya(10, 1, 0, 0, 0, 0) == 10.0'),

  'k7-m8-b11': A({
    judul: 'Vertex AI: Melatih, Mendaftarkan, dan Menyajikan Model di GCP',
    tujuan: 'Kamu memahami alur MLOps di Vertex AI: pelatihan, Model Registry, endpoint, prediksi batch, versi model, dan pemantauan.',
    isi: `<h3>Komponen Vertex AI</h3>
<table><thead><tr><th>Komponen</th><th>Fungsi</th></tr></thead><tbody>
<tr><td>Workbench</td><td>notebook terkelola</td></tr>
<tr><td>Training (custom job)</td><td>menjalankan skrip pelatihan di mesin cloud, termasuk GPU</td></tr>
<tr><td>Model Registry</td><td>menyimpan model beserta versinya</td></tr>
<tr><td>Endpoint</td><td>prediksi online lewat API</td></tr>
<tr><td>Batch prediction</td><td>skor data besar dari BigQuery atau Cloud Storage</td></tr>
<tr><td>Pipelines</td><td>mengotomatiskan alur data → latih → evaluasi → deploy</td></tr>
<tr><td>Model Monitoring</td><td>memantau drift fitur dan kualitas prediksi</td></tr></tbody></table>
<pre><code>from google.cloud import aiplatform
aiplatform.init(project="PROYEK", location="asia-southeast2")
model = aiplatform.Model.upload(display_name="churn", artifact_uri="gs://bucket/model/v3/",
    serving_container_image_uri="asia-docker.pkg.dev/vertex-ai/prediction/sklearn-cpu.1-3:latest")
endpoint = model.deploy(machine_type="n1-standard-2", traffic_split={"0": 100})
print(endpoint.predict(instances=[[12, 150000, 2]]))</code></pre>
<h3>Versi dan peluncuran aman</h3>
<p>Beri versi pada model (semantic versioning MAJOR.MINOR.PATCH), catat data dan metriknya, luncurkan bertahap dengan <code>traffic_split</code> (misalnya 10% ke versi baru), pantau, lalu naikkan atau rollback.</p>
<pre class="run"><code>def versi_berikut(versi, tingkat):
    a, b, c = (int(x) for x in versi.split("."))
    return {"major": f"{a + 1}.0.0", "minor": f"{a}.{b + 1}.0"}.get(tingkat, f"{a}.{b}.{c + 1}")
print(versi_berikut("1.2.3", "minor"), versi_berikut("1.2.3", "patch"))
lalu_lintas = {"v1": 90, "v2": 10}
print("canary:", lalu_lintas, "jumlah 100:", sum(lalu_lintas.values()) == 100)</code></pre>`,
    ringkasan: ['Vertex AI menyediakan pelatihan, Model Registry, endpoint, batch prediction, pipeline, dan monitoring.', 'Model diberi versi dan diluncurkan bertahap dengan traffic split.', 'Pemantauan drift menentukan kapan model dilatih ulang atau di-rollback.'],
    tugas: '<p>Tulis fungsi <code>naikkan_canary(split, versi_baru, langkah)</code> yang menambah persen trafik versi baru sebesar langkah (maksimal 100) dan mengurangi versi lain secara proporsional agar total tetap 100, dibulatkan ke bilangan bulat. Untuk dua versi cukup: versi lain = 100 - versi baru.</p>',
    starter: 'def naikkan_canary(split, versi_baru, langkah):\n    return split\n',
    solution: 'def naikkan_canary(split, versi_baru, langkah):\n    baru = min(100, split[versi_baru] + langkah)\n    lain = [k for k in split if k != versi_baru]\n    sisa_lama = sum(split[k] for k in lain)\n    hasil = {versi_baru: baru}\n    for k in lain:\n        hasil[k] = round((100 - baru) * split[k] / sisa_lama) if sisa_lama else 0\n    return hasil\n',
    test: 'assert naikkan_canary({"v1": 90, "v2": 10}, "v2", 40) == {"v2": 50, "v1": 50} and naikkan_canary({"v1": 10, "v2": 90}, "v2", 40) == {"v2": 100, "v1": 0}',
  }),

  'k7-m8-b12': UJI('Implementasi di Environment Cloud', [
    ['Layanan yang menyewakan mesin virtual dan jaringan, tempat kamu mengelola OS sendiri, disebut...', ['SaaS', 'PaaS', 'IaaS', 'DaaS'], 2, 'IaaS memberi infrastruktur dasar, sedangkan sistem operasi dan aplikasi menjadi tanggung jawab pengguna.'],
    ['Alamat objek di object storage terdiri dari...', ['Hanya nama file', 'Bucket dan key', 'Nomor port', 'Nama tabel'], 1, 'Objek dialamatkan dengan bucket (wadah) dan key (nama objek).'],
    ['Prinsip least privilege berarti...', ['Semua pengguna admin', 'Memberi hak sekecil mungkin yang masih cukup', 'Menolak semua akses selamanya', 'Memakai satu akun bersama'], 1, 'Hak berlebih memperbesar dampak bila akun disalahgunakan atau terjadi kesalahan.'],
    ['Pada evaluasi kebijakan akses, bila ada Allow dan Deny yang sama-sama berlaku...', ['Allow menang', 'Deny menang', 'Dipilih acak', 'Keduanya dibatalkan'], 1, 'Larangan eksplisit selalu mengalahkan izin.'],
    ['Pada Dockerfile, requirements.txt disalin dan dipasang sebelum menyalin seluruh kode agar...', ['Image lebih besar', 'Lapisan dependensi di-cache bila hanya kode yang berubah', 'Python lebih cepat', 'Tidak perlu pip'], 1, 'Lapisan sebelumnya yang tidak berubah dipakai ulang sehingga build lebih cepat.'],
    ['Handler API model sebaiknya...', ['Mempercayai semua masukan', 'Memvalidasi masukan dan mengembalikan kode status yang tepat', 'Memuat model di setiap permintaan', 'Mencetak kunci API'], 1, 'Validasi mencegah galat dan penyalahgunaan; model dimuat sekali saat startup.'],
    ['Kunci API sebaiknya disimpan di...', ['Kode sumber', 'Repositori publik', 'Environment variable atau pengelola rahasia', 'Judul notebook'], 2, 'Rahasia di kode mudah bocor lewat riwayat repositori.'],
    ['Ekspresi cron "*/15 * * * *" berarti...', ['Tiap 15 jam', 'Tiap 15 menit', 'Sekali sehari', 'Tiap 15 hari'], 1, 'Kolom pertama menunjukkan menit dan */15 berarti setiap kelipatan 15 menit.'],
    ['Komponen biaya cloud yang sering terlupa adalah...', ['Transfer keluar (egress)', 'Warna konsol', 'Nama proyek', 'Jumlah komentar kode'], 0, 'Data yang keluar dari cloud dikenai biaya per GB selain komputasi dan penyimpanan.'],
    ['Perubahan antarmuka model yang tidak kompatibel sebaiknya menaikkan versi...', ['PATCH', 'MINOR', 'MAJOR', 'Tidak perlu versi'], 2, 'Semantic versioning menaikkan MAJOR untuk perubahan yang merusak kompatibilitas.'],
  ]),
});
