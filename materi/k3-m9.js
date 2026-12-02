// Kelas 3 Python, Modul 9: Object-Oriented Programming (OOP).
// Urutan: class & objek -> atribut instance/kelas & method -> pewarisan & polimorfisme -> enkapsulasi & property -> kuis -> ujian.
Object.assign(window.MATERI, {
  'k3-m9-b1': A({
    judul: 'Class dan Objek: Konstruktor __init__ dan self',
    tujuan: 'Kamu bisa mendefinisikan class, membuat objek, dan memahami peran __init__ serta self.',
    isi: `<h3>Kenapa OOP</h3>
<p>Data yang saling berkaitan (nama, saldo, riwayat transaksi) dan tindakan atasnya (setor, tarik) dibungkus menjadi satu kesatuan bernama <b>objek</b>. <b>Class</b> adalah cetak birunya; objek adalah hasil cetaknya. Banyak library yang kamu pakai bersifat objek: DataFrame pandas, model scikit-learn.</p>
<ul><li><code>__init__</code> adalah <b>konstruktor</b>, dijalankan otomatis saat objek dibuat.</li>
<li><code>self</code> menunjuk objek itu sendiri; atribut disimpan sebagai <code>self.nama</code>.</li>
<li><b>Method</b> adalah fungsi di dalam class, parameter pertamanya <code>self</code>.</li></ul>
<pre class="run"><code>class Rekening:
    def __init__(self, pemilik, saldo=0):
        self.pemilik = pemilik
        self.saldo = saldo

    def setor(self, jumlah):
        self.saldo += jumlah
        return self.saldo

    def __repr__(self):
        return f"Rekening({self.pemilik!r}, saldo={self.saldo})"

ani = Rekening("Ani", 100000)
budi = Rekening("Budi")
ani.setor(50000)
print(ani, budi)
print(type(ani).__name__, isinstance(ani, Rekening))</code></pre>`,
    ringkasan: ['Class adalah cetak biru, objek adalah wujudnya.', '__init__ mengisi atribut awal; self menunjuk objek itu sendiri.', 'Method adalah fungsi di dalam class dengan parameter pertama self.'],
    tugas: '<p>Buat class <code>Produk</code> dengan atribut <code>nama</code>, <code>harga</code>, <code>stok</code>, dan method <code>nilai_stok()</code> yang mengembalikan harga dikali stok.</p>',
    starter: 'class Produk:\n    pass\n',
    solution: 'class Produk:\n    def __init__(self, nama, harga, stok):\n        self.nama = nama\n        self.harga = harga\n        self.stok = stok\n\n    def nilai_stok(self):\n        return self.harga * self.stok\n\nprint(Produk("Kopi", 18000, 10).nilai_stok())\n',
    test: 'p = Produk("Kopi", 18000, 10)\nassert p.nama == "Kopi" and p.nilai_stok() == 180000',
  }),

  'k3-m9-b2': A({
    judul: 'Atribut Instance, Atribut Class, dan Method Khusus',
    tujuan: 'Kamu bisa membedakan atribut milik objek dan milik class, serta memakai method khusus seperti __str__ dan __eq__.',
    isi: `<h3>Atribut instance dan atribut class</h3>
<ul><li><b>Atribut instance</b> (<code>self.saldo</code>) berbeda untuk setiap objek.</li>
<li><b>Atribut class</b> ditulis langsung di badan class dan dipakai bersama semua objek, cocok untuk konstanta (suku bunga) atau penghitung jumlah objek.</li></ul>
<h3>Method khusus (dunder)</h3>
<table><thead><tr><th>Method</th><th>Dipanggil oleh</th></tr></thead><tbody>
<tr><td><code>__str__</code></td><td><code>print(obj)</code>, <code>str(obj)</code></td></tr>
<tr><td><code>__repr__</code></td><td>tampilan untuk pengembang</td></tr>
<tr><td><code>__eq__</code></td><td><code>a == b</code></td></tr>
<tr><td><code>__len__</code></td><td><code>len(obj)</code></td></tr>
<tr><td><code>__lt__</code></td><td><code>a &lt; b</code>, sehingga bisa di-<code>sorted</code></td></tr></tbody></table>
<pre class="run"><code>class Keranjang:
    PAJAK = 0.11                 # atribut class
    jumlah_keranjang = 0

    def __init__(self):
        self.item = []           # atribut instance
        Keranjang.jumlah_keranjang += 1

    def tambah(self, nama, harga):
        self.item.append((nama, harga))

    def total(self):
        return round(sum(h for _, h in self.item) * (1 + self.PAJAK))

    def __len__(self):
        return len(self.item)

    def __str__(self):
        return f"Keranjang berisi {len(self)} item, total Rp{self.total():,}"

k = Keranjang(); k.tambah("Kopi", 18000); k.tambah("Roti", 20000)
Keranjang()
print(k, Keranjang.jumlah_keranjang)</code></pre>`,
    ringkasan: ['Atribut instance milik tiap objek; atribut class dipakai bersama.', 'Method khusus seperti __str__, __len__, __eq__ menghubungkan objek dengan fungsi bawaan.', '__lt__ membuat objek bisa diurutkan.'],
    tugas: '<p>Lengkapi class <code>Titik</code> (atribut x, y) dengan <code>__eq__</code> yang membandingkan x dan y, serta <code>__str__</code> yang mengembalikan <code>"(x, y)"</code>.</p>',
    starter: 'class Titik:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n',
    solution: 'class Titik:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, lain):\n        return isinstance(lain, Titik) and (self.x, self.y) == (lain.x, lain.y)\n\n    def __str__(self):\n        return f"({self.x}, {self.y})"\n\nprint(Titik(1, 2))\n',
    test: 'assert Titik(1, 2) == Titik(1, 2) and Titik(1, 2) != Titik(2, 1)\nassert str(Titik(3, 4)) == "(3, 4)"',
  }),

  'k3-m9-b3': A({
    judul: 'Pewarisan dan Polimorfisme',
    tujuan: 'Kamu bisa membuat class turunan, memakai super(), menimpa method, dan memanfaatkan polimorfisme.',
    isi: `<h3>Pewarisan</h3>
<p>Class turunan mewarisi atribut dan method class induk, lalu menambah atau menimpa sebagian. <code>class Tabungan(Rekening):</code>. Panggil konstruktor induk dengan <code>super().__init__(...)</code>.</p>
<h3>Polimorfisme</h3>
<p>Objek dari class berbeda bisa punya method bernama sama dengan perilaku berbeda. Kode pemanggil cukup memanggil <code>obj.biaya_bulanan()</code> tanpa peduli jenisnya. Contoh di scikit-learn: semua model punya <code>fit</code> dan <code>predict</code>, sehingga model bisa ditukar dengan mudah.</p>
<pre class="run"><code>class Rekening:
    def __init__(self, pemilik, saldo):
        self.pemilik, self.saldo = pemilik, saldo
    def biaya_bulanan(self):
        return 10000

class Tabungan(Rekening):
    def __init__(self, pemilik, saldo, bunga):
        super().__init__(pemilik, saldo)
        self.bunga = bunga
    def biaya_bulanan(self):              # menimpa
        return 0 if self.saldo >= 1_000_000 else 5000

class Giro(Rekening):
    def biaya_bulanan(self):
        return 25000

semua = [Rekening("Ani", 500000), Tabungan("Budi", 2_000_000, 0.02), Giro("PT Kopi", 9_000_000)]
for r in semua:
    print(type(r).__name__, r.pemilik, r.biaya_bulanan())
print(isinstance(semua[1], Rekening))</code></pre>`,
    ringkasan: ['Class turunan mewarisi dan bisa menimpa method induk.', 'super() memanggil method induk, terutama di __init__.', 'Polimorfisme: method bernama sama berperilaku sesuai jenis objek.'],
    tugas: '<p>Buat class <code>Bentuk</code> dengan method <code>luas()</code> yang mengembalikan 0, lalu class turunan <code>Persegi(sisi)</code> dan <code>Lingkaran(r)</code> yang menimpa <code>luas()</code>. Luas lingkaran memakai <code>math.pi</code> dan dibulatkan 2 desimal.</p>',
    starter: 'import math\n\nclass Bentuk:\n    def luas(self):\n        return 0\n',
    solution: 'import math\n\nclass Bentuk:\n    def luas(self):\n        return 0\n\nclass Persegi(Bentuk):\n    def __init__(self, sisi):\n        self.sisi = sisi\n    def luas(self):\n        return self.sisi ** 2\n\nclass Lingkaran(Bentuk):\n    def __init__(self, r):\n        self.r = r\n    def luas(self):\n        return round(math.pi * self.r ** 2, 2)\n\nprint([b.luas() for b in [Persegi(3), Lingkaran(1)]])\n',
    test: 'assert Persegi(3).luas() == 9 and Lingkaran(1).luas() == 3.14\nassert isinstance(Persegi(1), Bentuk) and Bentuk().luas() == 0',
  }),

  'k3-m9-b4': A({
    judul: 'Enkapsulasi: Atribut Privat dan Property',
    tujuan: 'Kamu bisa melindungi data objek dengan konvensi atribut privat dan validasi lewat property.',
    isi: `<h3>Enkapsulasi</h3>
<p>Enkapsulasi menyembunyikan detail internal dan hanya membuka cara yang aman untuk mengubah data. Saldo rekening tidak boleh diubah sembarangan menjadi negatif; perubahan harus lewat method <code>tarik</code> yang memeriksa saldo.</p>
<ul><li><code>_saldo</code> (satu garis bawah): konvensi "internal, jangan diakses langsung".</li>
<li><code>__saldo</code> (dua garis bawah): Python mengganti namanya (name mangling) sehingga sulit diakses dari luar.</li>
<li><code>@property</code> membuat method dibaca seperti atribut; <code>@nama.setter</code> memvalidasi saat diubah.</li></ul>
<pre class="run"><code>class Rekening:
    def __init__(self, saldo=0):
        self._saldo = saldo

    @property
    def saldo(self):
        return self._saldo

    def tarik(self, jumlah):
        if jumlah > self._saldo:
            raise ValueError("saldo tidak cukup")
        self._saldo -= jumlah

r = Rekening(100000)
r.tarik(30000)
print(r.saldo)
try:
    r.tarik(500000)
except ValueError as e:
    print("Ditolak:", e)
try:
    r.saldo = 10**9
except AttributeError:
    print("saldo tidak bisa diubah langsung")</code></pre>`,
    ringkasan: ['Enkapsulasi membuka cara aman mengubah data dan menyembunyikan detail.', '_nama adalah konvensi internal; __nama memicu name mangling.', '@property dan setter memvalidasi akses atribut.'],
    tugas: '<p>Buat class <code>Suhu</code> dengan property <code>celsius</code>. Setter menolak nilai di bawah -273.15 dengan <code>ValueError</code>. Tambahkan property baca-saja <code>fahrenheit</code> = celsius × 9/5 + 32.</p>',
    starter: 'class Suhu:\n    def __init__(self, celsius):\n        self.celsius = celsius\n',
    solution: 'class Suhu:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    @property\n    def celsius(self):\n        return self._c\n\n    @celsius.setter\n    def celsius(self, nilai):\n        if nilai < -273.15:\n            raise ValueError("di bawah nol mutlak")\n        self._c = nilai\n\n    @property\n    def fahrenheit(self):\n        return self._c * 9 / 5 + 32\n\nprint(Suhu(100).fahrenheit)\n',
    test: 's = Suhu(100)\nassert s.fahrenheit == 212\ns.celsius = 0\nassert s.fahrenheit == 32\ntry:\n    s.celsius = -300\n    ok = False\nexcept ValueError:\n    ok = True\nassert ok',
  }),

  'k3-m9-b5': K({
    judul: 'Kuis Coding: Class Inventaris Toko',
    ringkas: 'Rancang class dengan konstruktor, method, dan validasi untuk mengelola stok barang.',
    tugas: '<p>Buat class <code>Inventaris</code>:</p><ul><li><code>__init__(self)</code> menyiapkan dictionary stok kosong.</li><li><code>tambah(nama, jumlah)</code> menambah stok; jumlah harus positif, bila tidak lempar <code>ValueError</code>.</li><li><code>ambil(nama, jumlah)</code> mengurangi stok; bila barang tidak ada atau stok kurang, lempar <code>ValueError</code>.</li><li><code>stok(nama)</code> mengembalikan stok barang (0 bila tidak ada).</li><li><code>habis()</code> mengembalikan list nama barang yang stoknya 0, terurut abjad.</li></ul>',
    contoh: '<pre><code>inv = Inventaris()\ninv.tambah("Kopi", 10)\ninv.ambil("Kopi", 10)\ninv.stok("Kopi")   # 0\ninv.habis()        # ["Kopi"]</code></pre>',
    kriteria: ['Semua method bekerja sesuai deskripsi.', 'Validasi melempar ValueError pada kasus yang salah.', 'Data stok disimpan di atribut objek, bukan variabel global.'],
    penjelasan: '<p>Simpan stok di <code>self._stok</code> berupa dictionary. Lakukan validasi di awal method (guard clause), lalu ubah data. Method <code>habis</code> cukup list comprehension dengan <code>sorted</code>.</p>',
    starter: 'class Inventaris:\n    pass\n',
    solution: 'class Inventaris:\n    def __init__(self):\n        self._stok = {}\n\n    def tambah(self, nama, jumlah):\n        if jumlah <= 0:\n            raise ValueError("jumlah harus positif")\n        self._stok[nama] = self._stok.get(nama, 0) + jumlah\n\n    def ambil(self, nama, jumlah):\n        if self._stok.get(nama, 0) < jumlah:\n            raise ValueError("stok tidak cukup")\n        self._stok[nama] -= jumlah\n\n    def stok(self, nama):\n        return self._stok.get(nama, 0)\n\n    def habis(self):\n        return sorted(n for n, s in self._stok.items() if s == 0)\n',
    test: 'inv = Inventaris()\ninv.tambah("Kopi", 10); inv.tambah("Teh", 5)\ninv.ambil("Kopi", 10)\nassert inv.stok("Kopi") == 0 and inv.stok("Teh") == 5 and inv.stok("Susu") == 0\nassert inv.habis() == ["Kopi"]\nfor aksi in [lambda: inv.tambah("A", 0), lambda: inv.ambil("Teh", 6), lambda: inv.ambil("Susu", 1)]:\n    try:\n        aksi(); ok = False\n    except ValueError:\n        ok = True\n    assert ok',
  }),

  'k3-m9-b6': UJI('Object-Oriented Programming', [
    ['Method yang dijalankan otomatis saat objek dibuat adalah...', ['__str__', '__init__', '__new_obj__', 'create'], 1, '__init__ adalah konstruktor.'],
    ['Parameter self pada method berarti...', ['Class induk', 'Objek yang sedang memanggil method', 'Variabel global', 'Modul'], 1, 'self menunjuk objek itu sendiri.'],
    ['Atribut yang dipakai bersama semua objek ditulis sebagai...', ['self.x di __init__', 'Atribut class di badan class', 'Variabel lokal method', 'Parameter'], 1, 'Atribut class dimiliki class, bukan tiap objek.'],
    ['Method yang dipanggil oleh print(obj) adalah...', ['__len__', '__str__', '__eq__', '__init__'], 1, '__str__ menghasilkan teks yang mudah dibaca.'],
    ['super().__init__(...) dipakai untuk...', ['Menghapus objek', 'Memanggil konstruktor class induk', 'Membuat class baru', 'Mengimpor modul'], 1, 'Atribut induk tetap diinisialisasi pada class turunan.'],
    ['Polimorfisme berarti...', ['Satu class hanya punya satu objek', 'Method bernama sama berperilaku berbeda sesuai jenis objek', 'Atribut tidak bisa diubah', 'Tidak ada pewarisan'], 1, 'Pemanggil cukup memanggil method yang sama.'],
    ['Konvensi atribut internal di Python adalah...', ['Huruf besar semua', 'Diawali satu garis bawah', 'Diakhiri angka', 'Memakai tanda $'], 1, '_nama menandakan atribut tidak untuk diakses langsung dari luar.'],
    ['@property dipakai untuk...', ['Membuat method dibaca seperti atribut dan bisa divalidasi', 'Membuat class statis', 'Mempercepat loop', 'Mengimpor library'], 0, 'Setter property bisa menolak nilai yang tidak valid.'],
  ]),
});
