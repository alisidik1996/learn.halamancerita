// Kelas 3 Python, Modul 8: Subprogram.
// Urutan: fungsi dasar -> jenis argumen -> scope -> lambda, fungsi tingkat tinggi, rekursi -> (py-4 lama) -> ujian.
Object.assign(window.MATERI, {
  'k3-m8-b1': A({
    judul: 'Fungsi: def, Parameter, return, dan Docstring',
    tujuan: 'Kamu bisa membuat fungsi dengan parameter dan nilai kembali, serta mendokumentasikannya dengan docstring.',
    isi: `<h3>Kenapa fungsi</h3>
<p>Fungsi (subprogram) membungkus langkah yang dipakai berulang menjadi satu nama. Manfaatnya: tidak menulis ulang kode (DRY), program terbagi menjadi bagian kecil yang mudah diuji, dan perbaikan cukup di satu tempat.</p>
<pre><code>def nama_fungsi(parameter1, parameter2):
    """Penjelasan singkat apa yang dilakukan fungsi."""
    ...
    return hasil</code></pre>
<ul><li><b>Parameter</b> adalah nama di definisi; <b>argumen</b> adalah nilai yang dikirim saat memanggil.</li>
<li><code>return</code> mengakhiri fungsi dan mengirim nilai ke pemanggil. Fungsi tanpa return menghasilkan None.</li>
<li><b>Docstring</b> di baris pertama dibaca oleh <code>help()</code> dan editor.</li>
<li>Prosedur adalah fungsi yang tidak mengembalikan nilai (misalnya hanya mencetak).</li></ul>
<pre class="run"><code>def harga_akhir(harga, diskon_persen):
    """Mengembalikan harga setelah diskon, dibulatkan ke rupiah."""
    return round(harga * (1 - diskon_persen / 100))

print(harga_akhir(25000, 20))
print(harga_akhir(18000, 0))
print(harga_akhir.__doc__)</code></pre>`,
    ringkasan: ['Fungsi membungkus langkah berulang menjadi satu nama yang mudah diuji.', 'Parameter di definisi, argumen saat memanggil; return mengirim hasil.', 'Docstring menjelaskan fungsi dan dibaca oleh help().'],
    tugas: '<p>Tulis fungsi <code>luas_persegi_panjang(panjang, lebar)</code> dengan docstring, yang mengembalikan luas, atau <code>None</code> bila salah satu ukuran tidak positif.</p>',
    starter: 'def luas_persegi_panjang(panjang, lebar):\n    pass\n\nprint(luas_persegi_panjang(3, 4))\n',
    solution: 'def luas_persegi_panjang(panjang, lebar):\n    """Mengembalikan luas, atau None bila ukuran tidak positif."""\n    if panjang <= 0 or lebar <= 0:\n        return None\n    return panjang * lebar\n\nprint(luas_persegi_panjang(3, 4))\n',
    test: 'assert luas_persegi_panjang(3, 4) == 12\nassert luas_persegi_panjang(0, 4) is None\nassert luas_persegi_panjang.__doc__',
  }),

  'k3-m8-b2': A({
    judul: 'Argumen Posisi, Keyword, Default, *args, dan **kwargs',
    tujuan: 'Kamu bisa memakai berbagai jenis argumen dan menghindari jebakan nilai default yang mutable.',
    isi: `<h3>Jenis argumen</h3>
<table><thead><tr><th>Jenis</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Posisi</td><td><code>ongkir(2, "Bandung")</code></td></tr>
<tr><td>Keyword</td><td><code>ongkir(kota="Bandung", berat=2)</code>; urutan bebas, lebih jelas</td></tr>
<tr><td>Default</td><td><code>def ongkir(berat, kota="Jakarta")</code></td></tr>
<tr><td><code>*args</code></td><td>menampung argumen posisi tambahan sebagai tuple</td></tr>
<tr><td><code>**kwargs</code></td><td>menampung argumen keyword tambahan sebagai dictionary</td></tr></tbody></table>
<h3>Jebakan default mutable</h3>
<p><code>def tambah(x, daftar=[])</code> memakai list yang <b>sama</b> di setiap panggilan, sehingga isinya menumpuk. Pakai <code>daftar=None</code> lalu buat list baru di dalam fungsi.</p>
<pre class="run"><code>def total(*angka, pajak=0):
    return sum(angka) * (1 + pajak)

def profil(nama, **info):
    return nama + ": " + ", ".join(f"{k}={v}" for k, v in info.items())

print(total(10, 20, 30), total(10, 20, pajak=0.1))
print(profil("Ani", kota="Bandung", umur=25))

def tambah(x, daftar=None):
    if daftar is None:
        daftar = []
    daftar.append(x)
    return daftar
print(tambah(1), tambah(2))</code></pre>`,
    ringkasan: ['Argumen posisi mengikuti urutan, keyword menyebut nama parameter.', '*args menampung tuple, **kwargs menampung dictionary.', 'Jangan memakai list atau dict sebagai nilai default; gunakan None.'],
    tugas: '<p>Tulis fungsi <code>rata_rata(*nilai, desimal=2)</code> yang mengembalikan rata-rata semua argumen dibulatkan sesuai <code>desimal</code>, atau 0 bila tidak ada argumen.</p>',
    starter: 'def rata_rata(*nilai, desimal=2):\n    return 0\n\nprint(rata_rata(1, 2, 4))\n',
    solution: 'def rata_rata(*nilai, desimal=2):\n    if not nilai:\n        return 0\n    return round(sum(nilai) / len(nilai), desimal)\n\nprint(rata_rata(1, 2, 4))\n',
    test: 'assert rata_rata(1, 2, 4) == 2.33\nassert rata_rata(1, 2, 4, desimal=0) == 2\nassert rata_rata() == 0',
  }),

  'k3-m8-b3': A({
    judul: 'Scope Variabel: Lokal, Global, dan Fungsi Murni',
    tujuan: 'Kamu memahami di mana variabel berlaku dan kenapa fungsi sebaiknya tidak mengubah variabel global.',
    isi: `<h3>Aturan LEGB</h3>
<p>Python mencari nama berurutan: <b>L</b>ocal (dalam fungsi), <b>E</b>nclosing (fungsi pembungkus), <b>G</b>lobal (tingkat modul), <b>B</b>uilt-in. Variabel yang dibuat di dalam fungsi hanya hidup di fungsi itu.</p>
<p>Menugaskan nama di dalam fungsi membuat variabel <b>lokal</b> baru, walau ada global bernama sama. <code>global x</code> mengizinkan fungsi mengubah global, tetapi sebaiknya dihindari.</p>
<h3>Fungsi murni</h3>
<p>Fungsi murni hasilnya hanya bergantung pada argumennya dan tidak mengubah apa pun di luar. Fungsi seperti ini mudah diuji dan dipakai ulang. Hati-hati: mengubah list yang dikirim sebagai argumen juga mengubah list pemanggil.</p>
<pre class="run"><code>pajak = 0.11
def total(harga):
    pajak_lokal = harga * pajak      # membaca global boleh
    return harga + pajak_lokal
print(total(10000))

hitungan = 0
def tambah_salah():
    hitungan = 1                     # lokal baru, global tidak berubah
tambah_salah()
print(hitungan)

def bersihkan_tidak_murni(data):
    data.clear()
d = [1, 2]
bersihkan_tidak_murni(d)
print(d)                             # list pemanggil ikut kosong</code></pre>`,
    ringkasan: ['Python mencari nama dengan urutan Local, Enclosing, Global, Built-in.', 'Penugasan di dalam fungsi membuat variabel lokal.', 'Fungsi murni tidak mengubah global maupun argumen mutable, sehingga mudah diuji.'],
    tugas: '<p>Tulis fungsi murni <code>tambah_item(keranjang, item)</code> yang mengembalikan list <b>baru</b> berisi keranjang ditambah item, tanpa mengubah list aslinya.</p>',
    starter: 'def tambah_item(keranjang, item):\n    keranjang.append(item)\n    return keranjang\n\nprint(tambah_item(["Kopi"], "Teh"))\n',
    solution: 'def tambah_item(keranjang, item):\n    return keranjang + [item]\n\nprint(tambah_item(["Kopi"], "Teh"))\n',
    test: 'k = ["Kopi"]\nassert tambah_item(k, "Teh") == ["Kopi", "Teh"]\nassert k == ["Kopi"]',
  }),

  'k3-m8-b4': A({
    judul: 'Lambda, Fungsi sebagai Argumen, dan Rekursi',
    tujuan: 'Kamu bisa memakai lambda, mengirim fungsi sebagai argumen (map, filter, sorted), dan menulis fungsi rekursif.',
    isi: `<h3>Fungsi adalah nilai</h3>
<p>Fungsi bisa disimpan di variabel dan dikirim ke fungsi lain. <b>Lambda</b> adalah fungsi kecil satu ekspresi: <code>lambda x: x * 2</code>. Dipakai bersama <code>sorted(key=...)</code>, <code>map</code>, dan <code>filter</code>.</p>
<h3>Rekursi</h3>
<p>Fungsi rekursif memanggil dirinya sendiri untuk versi masalah yang lebih kecil. Wajib punya <b>kasus dasar</b> agar berhenti. Cocok untuk struktur bertingkat (folder, kategori bersarang). Python membatasi kedalaman rekursi sekitar 1000 panggilan.</p>
<pre class="run"><code>harga = [18000, 15000, 20000]
print(list(map(lambda h: h * 1.1, harga)))
print(list(filter(lambda h: h > 16000, harga)))

def terapkan(fungsi, data):
    return [fungsi(x) for x in data]
print(terapkan(str, harga))

def faktorial(n):
    if n <= 1:                # kasus dasar
        return 1
    return n * faktorial(n - 1)
print(faktorial(5))

def total_bersarang(data):
    return sum(total_bersarang(x) if isinstance(x, list) else x for x in data)
print(total_bersarang([1, [2, 3], [4, [5]]]))</code></pre>`,
    ringkasan: ['Lambda membuat fungsi kecil satu ekspresi.', 'Fungsi bisa dikirim ke map, filter, sorted, atau fungsi buatan sendiri.', 'Rekursi butuh kasus dasar dan cocok untuk data bertingkat.'],
    tugas: '<p>Tulis fungsi rekursif <code>pangkat(a, n)</code> yang menghitung a pangkat n (n bilangan bulat tidak negatif) tanpa operator <code>**</code>.</p>',
    starter: 'def pangkat(a, n):\n    return a\n\nprint(pangkat(2, 10))\n',
    solution: 'def pangkat(a, n):\n    if n == 0:\n        return 1\n    return a * pangkat(a, n - 1)\n\nprint(pangkat(2, 10))\n',
    test: 'assert pangkat(2, 10) == 1024 and pangkat(5, 0) == 1 and pangkat(3, 3) == 27',
  }),

  'k3-m8-b6': UJI('Subprogram', [
    ['Fungsi tanpa pernyataan return menghasilkan...', ['0', 'None', '""', 'Error'], 1, 'Python otomatis mengembalikan None.'],
    ['Pada def f(x, y=5), pemanggilan f(1) membuat y bernilai...', ['1', '5', 'None', 'Error'], 1, 'y memakai nilai default.'],
    ['*args di dalam fungsi berupa...', ['list', 'tuple', 'dict', 'set'], 1, 'Argumen posisi tambahan dikumpulkan menjadi tuple.'],
    ['Kenapa def f(x, daftar=[]) berbahaya?', ['Lambat', 'List default dipakai bersama di semua panggilan', 'Tidak bisa dipanggil', 'Error sintaks'], 1, 'Objek default dibuat sekali saat definisi.'],
    ['Variabel yang dibuat di dalam fungsi bersifat...', ['Global', 'Lokal untuk fungsi itu', 'Built-in', 'Konstanta'], 1, 'Variabel lokal hilang setelah fungsi selesai.'],
    ['Hasil sorted(["bb", "a", "ccc"], key=len) adalah...', ['["a", "bb", "ccc"]', '["ccc", "bb", "a"]', '["bb", "a", "ccc"]', 'Error'], 0, 'Diurutkan berdasarkan panjang string.'],
    ['Syarat wajib fungsi rekursif adalah...', ['Memakai loop', 'Punya kasus dasar', 'Memakai lambda', 'Memakai global'], 1, 'Tanpa kasus dasar, rekursi tidak pernah berhenti.'],
  ]),
});
