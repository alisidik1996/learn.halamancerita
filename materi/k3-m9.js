// Kelas 3 (Python), Modul 9: Object-Oriented Programming (4 artikel + 1 kuis coding + 1 ujian).
Object.assign(window.MATERI, {
  'k3-m9-b1': MATERI_ART({
    tujuan: 'Kamu memahami gagasan class dan objek, bisa membuat class dengan atribut dan method, dan tahu kapan OOP bermanfaat.',
    isi: `
<h3>Dari data yang tercerai-berai ke satu kesatuan</h3>
<p>Misalkan kita mengelola produk toko. Dengan yang sudah kamu pelajari, satu produk bisa berupa dictionary. Tetapi data dan perilakunya terpisah: ada dictionary di satu tempat dan fungsi yang mengolahnya di tempat lain. <b>Pemrograman berorientasi objek (OOP)</b> menyatukan keduanya dalam satu bungkus.</p>
<ul>
<li><b>Class</b>: cetak biru yang menjelaskan seperti apa suatu jenis benda: data apa yang dimilikinya (atribut) dan apa yang bisa dilakukannya (method).</li>
<li><b>Objek (instance)</b>: benda nyata yang dibuat dari cetak biru itu. Satu class bisa melahirkan banyak objek.</li>
</ul>
<p>Analogi: class adalah denah rumah, objek adalah rumah-rumah yang dibangun dari denah itu. Tiap rumah punya alamat dan warna cat sendiri, tetapi strukturnya mengikuti denah yang sama.</p>
<h3>Membuat class pertama</h3>
<pre class="run"><code>class Produk:
    def __init__(self, nama, harga, stok):
        self.nama = nama          # atribut: data milik objek
        self.harga = harga
        self.stok = stok

    def nilai_stok(self):         # method: perilaku objek
        return self.harga * self.stok

kopi = Produk("Kopi Susu", 18000, 50)
teh = Produk("Teh Tarik", 15000, 0)

print(kopi.nama, kopi.harga)
print(kopi.nilai_stok(), teh.nilai_stok())</code></pre>
<p>Beberapa hal penting:</p>
<ul>
<li><code>__init__</code> adalah <b>konstruktor</b>: dijalankan otomatis saat objek dibuat dengan <code>Produk(...)</code>. Tugasnya menyiapkan atribut awal.</li>
<li><code>self</code> adalah objek itu sendiri. Setiap method menerimanya sebagai parameter pertama, dan lewat <code>self.nama</code> sebuah method mengakses atribut objeknya. Saat memanggil <code>kopi.nilai_stok()</code>, Python mengisi <code>self</code> dengan <code>kopi</code> secara otomatis.</li>
<li>Nama class lazimnya memakai <b>PascalCase</b> (<code>Produk</code>, <code>RekeningBank</code>), berbeda dari fungsi dan variabel yang snake_case.</li>
</ul>
<h3>Objek menyimpan keadaannya sendiri</h3>
<p>Dua objek dari class yang sama punya atribut masing-masing. Mengubah satu tidak memengaruhi yang lain. Method bisa mengubah keadaan objek.</p>
<pre class="run"><code>class Produk:
    def __init__(self, nama, harga, stok):
        self.nama = nama
        self.harga = harga
        self.stok = stok

    def jual(self, jumlah):
        if jumlah &gt; self.stok:
            return False
        self.stok -= jumlah
        return True

kopi = Produk("Kopi Susu", 18000, 10)
teh = Produk("Teh Tarik", 15000, 10)

print(kopi.jual(4), kopi.stok)
print(kopi.jual(20), kopi.stok)
print(teh.stok)                # tidak terpengaruh</code></pre>
<h3>Nilai bawaan dan atribut turunan</h3>
<p><code>__init__</code> boleh punya parameter ber-default, dan atribut boleh dihitung dari parameter lain.</p>
<pre class="run"><code>class Siswa:
    def __init__(self, nama, nilai=None):
        self.nama = nama
        self.nilai = nilai if nilai is not None else []     # jangan pakai [] sebagai default

    def tambah_nilai(self, n):
        self.nilai.append(n)

    def rata(self):
        return sum(self.nilai) / len(self.nilai) if self.nilai else 0.0

ani = Siswa("Ani")
ani.tambah_nilai(80)
ani.tambah_nilai(90)
print(ani.nama, ani.rata())</code></pre>
<h3>Kapan memakai OOP?</h3>
<p>OOP berguna ketika kamu punya banyak "benda" yang punya data dan perilaku terkait: pelanggan, pesanan, rekening, karakter game, model machine learning. Banyak pustaka yang kamu pakai (pandas, scikit-learn) berbentuk class: <code>DataFrame</code>, <code>LinearRegression</code>. Memahami OOP membuatmu mengerti cara memakai pustaka itu. Namun tidak semua hal harus dibuat class: skrip analisis sederhana sering cukup dengan fungsi.</p>
<h3>Studi kasus kecil: keranjang belanja</h3>
<p>Keranjang menyimpan daftar item dan bisa menambah item serta menghitung total. Dengan class, data (daftar item) dan perilaku (tambah, total) hidup bersama.</p>
<pre class="run"><code>class Keranjang:
    def __init__(self):
        self.item = []

    def tambah(self, nama, harga, jumlah=1):
        self.item.append((nama, harga, jumlah))

    def total(self):
        return sum(h * j for _, h, j in self.item)

k = Keranjang()
k.tambah("Kopi", 18000, 2)
k.tambah("Roti", 20000)
print(k.total())</code></pre>`,
    ringkasan: [
      'Class adalah cetak biru, dan objek (instance) adalah benda nyata yang dibuat darinya.',
      '__init__ menyiapkan atribut saat objek dibuat, dan self menunjuk ke objek itu sendiri di dalam method.',
      'Tiap objek menyimpan keadaannya sendiri, dan method dapat membaca serta mengubah keadaan itu.',
    ],
    tugas: `<p>Buat class <code>Produk</code> dengan <code>__init__(self, nama, harga, stok)</code> dan dua method: <code>nilai_stok()</code> yang mengembalikan <code>harga * stok</code>, dan <code>jual(jumlah)</code> yang mengurangi stok dan mengembalikan <code>True</code> bila stok cukup, atau <code>False</code> (tanpa mengubah stok) bila tidak cukup.</p>`,
    starter: `class Produk:
    pass

p = Produk("Kopi", 18000, 10)
print(p)
`,
    solution: `class Produk:
    def __init__(self, nama, harga, stok):
        self.nama = nama
        self.harga = harga
        self.stok = stok

    def nilai_stok(self):
        return self.harga * self.stok

    def jual(self, jumlah):
        if jumlah > self.stok:
            return False
        self.stok -= jumlah
        return True

p = Produk("Kopi", 18000, 10)
print(p.nilai_stok())
`,
    test: `a = Produk("Kopi", 18000, 10)
b = Produk("Teh", 15000, 3)
assert (a.nama, a.harga, a.stok) == ("Kopi", 18000, 10)
assert a.nilai_stok() == 180000
assert a.jual(4) is True and a.stok == 6
assert a.jual(7) is False and a.stok == 6, "stok tidak cukup: tidak berubah"
assert b.stok == 3, "objek lain tidak terpengaruh"`,
  }),

  'k3-m9-b2': MATERI_ART({
    tujuan: 'Kamu bisa memakai atribut kelas, method khusus (dunder) seperti __str__, __eq__, __lt__, dan __add__, supaya objek buatanmu berperilaku wajar di Python.',
    isi: `
<h3>Atribut instance dan atribut kelas</h3>
<p>Atribut yang dibuat lewat <code>self.x</code> milik tiap objek. Atribut yang ditulis langsung di dalam class (di luar method) <b>dimiliki bersama</b> oleh semua objek. Cocok untuk konstanta atau penghitung.</p>
<pre class="run"><code>class Pelanggan:
    jumlah = 0                      # atribut kelas: dimiliki bersama
    DISKON_MEMBER = 0.1

    def __init__(self, nama, member=False):
        self.nama = nama            # atribut instance
        self.member = member
        Pelanggan.jumlah += 1

    def diskon(self):
        return self.DISKON_MEMBER if self.member else 0

a = Pelanggan("Ani", True)
b = Pelanggan("Budi")
print(Pelanggan.jumlah, a.diskon(), b.diskon())</code></pre>
<h3>Mencetak objek: __str__ dan __repr__</h3>
<p>Mencetak objek biasa menghasilkan teks tak berguna seperti <code>&lt;__main__.Produk object at 0x...&gt;</code>. Dengan <code>__str__</code>, kamu menentukan tampilan yang ramah manusia (dipakai <code>print</code>). Dengan <code>__repr__</code>, kamu menentukan tampilan untuk programmer, ideal bila menyerupai cara membuat objeknya.</p>
<pre class="run"><code>class Produk:
    def __init__(self, nama, harga):
        self.nama = nama
        self.harga = harga

    def __str__(self):
        return f"{self.nama} (Rp {self.harga:,})"

    def __repr__(self):
        return f"Produk({self.nama!r}, {self.harga})"

p = Produk("Kopi Susu", 18000)
print(p)
print(repr(p))
print([p, Produk("Teh", 15000)])</code></pre>
<h3>Method khusus: membuat objek berperilaku seperti tipe bawaan</h3>
<p>Method dengan nama diapit dua garis bawah (disebut <b>dunder</b>, dari "double underscore") memberi tahu Python cara memperlakukan objekmu pada operator dan fungsi bawaan.</p>
<table>
<tr><th>Method</th><th>Dipanggil saat</th></tr>
<tr><td><code>__eq__</code></td><td><code>a == b</code></td></tr>
<tr><td><code>__lt__</code></td><td><code>a &lt; b</code> (dan dipakai <code>sorted</code>)</td></tr>
<tr><td><code>__add__</code></td><td><code>a + b</code></td></tr>
<tr><td><code>__len__</code></td><td><code>len(a)</code></td></tr>
<tr><td><code>__getitem__</code></td><td><code>a[i]</code></td></tr>
</table>
<pre class="run"><code>class Uang:
    def __init__(self, rupiah):
        self.rupiah = rupiah

    def __add__(self, lain):
        return Uang(self.rupiah + lain.rupiah)

    def __eq__(self, lain):
        return self.rupiah == lain.rupiah

    def __lt__(self, lain):
        return self.rupiah &lt; lain.rupiah

    def __str__(self):
        return f"Rp {self.rupiah:,}"

a, b = Uang(50000), Uang(25000)
print(a + b)
print(a == Uang(50000), a &lt; b)
print([str(u) for u in sorted([a, b, Uang(10000)])])</code></pre>
<p>Berkat <code>__lt__</code>, objek <code>Uang</code> bisa langsung diurutkan dengan <code>sorted</code>. Ini yang membuat objek terasa "alami" dipakai.</p>
<h3>__len__ dan akses seperti list</h3>
<pre class="run"><code>class Playlist:
    def __init__(self, lagu):
        self.lagu = list(lagu)

    def __len__(self):
        return len(self.lagu)

    def __getitem__(self, i):
        return self.lagu[i]

p = Playlist(["A", "B", "C"])
print(len(p), p[0], p[-1])
for judul in p:                  # for bekerja karena __getitem__
    print(judul)</code></pre>
<h3>Aturan praktis</h3>
<ul>
<li>Selalu buat <code>__str__</code> atau <code>__repr__</code> agar debugging mudah.</li>
<li>Jika kamu mendefinisikan <code>__eq__</code>, pikirkan juga apa arti "sama" untuk objek itu (sama nilainya, bukan sama alamat memorinya).</li>
<li>Jangan berlebihan: tambahkan method dunder hanya bila membuat kode lebih jelas.</li>
</ul>
<h3>Studi kasus kecil: titik pada peta</h3>
<p>Titik koordinat sering dijumlahkan (untuk menggeser posisi) dan dibandingkan. Dengan <code>__add__</code> dan <code>__eq__</code>, kodenya terbaca seperti matematika: <code>posisi + langkah == tujuan</code>.</p>`,
    ringkasan: [
      'Atribut yang ditulis di dalam class dimiliki bersama semua objek, sedangkan self.x milik tiap objek.',
      '__str__ menentukan tampilan untuk print, dan __repr__ menentukan tampilan untuk programmer.',
      'Method dunder seperti __eq__, __lt__, __add__, dan __len__ membuat objek bekerja dengan operator dan fungsi bawaan.',
    ],
    tugas: `<p>Buat class <code>Titik</code> dengan <code>__init__(self, x, y)</code>, <code>__add__</code> (menjumlahkan koordinat dan mengembalikan <code>Titik</code> baru), <code>__eq__</code> (sama bila x dan y sama), dan <code>__str__</code> yang menghasilkan teks <code>"(x, y)"</code>, misalnya <code>"(3, 4)"</code>.</p>`,
    starter: `class Titik:
    pass

a = Titik(1, 2)
print(a)
`,
    solution: `class Titik:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __add__(self, lain):
        return Titik(self.x + lain.x, self.y + lain.y)

    def __eq__(self, lain):
        return self.x == lain.x and self.y == lain.y

    def __str__(self):
        return f"({self.x}, {self.y})"

a = Titik(1, 2)
print(a + Titik(2, 2))
`,
    test: `a, b = Titik(1, 2), Titik(3, 4)
c = a + b
assert isinstance(c, Titik) and (c.x, c.y) == (4, 6)
assert a == Titik(1, 2)
assert not (a == b)
assert str(Titik(3, 4)) == "(3, 4)"
assert (a.x, a.y) == (1, 2), "penjumlahan tidak mengubah objek asal"`,
  }),

  'k3-m9-b3': MATERI_ART({
    tujuan: 'Kamu bisa memakai pewarisan (inheritance) dan polimorfisme untuk berbagi kode antar class, memanggil class induk dengan super(), dan menulis kode yang bekerja pada banyak jenis objek.',
    isi: `
<h3>Pewarisan: class yang menurunkan sifat</h3>
<p>Seringkali beberapa jenis benda punya banyak kesamaan. Karyawan tetap dan karyawan magang sama-sama punya nama dan gaji, tetapi cara menghitung gajinya berbeda. Daripada menyalin kode, kita buat class <b>induk</b> (superclass) yang memuat kesamaan, lalu class <b>anak</b> (subclass) yang mewarisinya dan menambahkan yang khusus.</p>
<pre class="run"><code>class Karyawan:
    def __init__(self, nama, gaji_pokok):
        self.nama = nama
        self.gaji_pokok = gaji_pokok

    def gaji(self):
        return self.gaji_pokok

    def __str__(self):
        return f"{self.nama}: Rp {self.gaji():,}"

class Manajer(Karyawan):                    # Manajer mewarisi Karyawan
    def __init__(self, nama, gaji_pokok, tunjangan):
        super().__init__(nama, gaji_pokok)  # panggil konstruktor induk
        self.tunjangan = tunjangan

    def gaji(self):                         # menimpa (override) method induk
        return self.gaji_pokok + self.tunjangan

staf = Karyawan("Ani", 6000000)
bos = Manajer("Budi", 10000000, 3000000)
print(staf)
print(bos)</code></pre>
<p>Bagian penting: <code>class Manajer(Karyawan)</code> menyatakan pewarisan. <code>super()</code> memberi akses ke class induk, biasanya untuk menjalankan <code>__init__</code> induk agar atribut dasar tetap disiapkan. Method <code>gaji</code> di anak <b>menimpa</b> (override) milik induk. Method <code>__str__</code> tidak ditulis ulang tetapi tetap bisa dipakai, bahkan memanggil <code>gaji</code> milik Manajer.</p>
<h3>Polimorfisme: satu pemanggilan, banyak perilaku</h3>
<p>Polimorfisme berarti objek berbeda dapat merespons pemanggilan method yang sama dengan caranya masing-masing. Kode pemanggil tidak perlu tahu jenis persisnya.</p>
<pre class="run"><code>class Karyawan:
    def __init__(self, nama, gaji_pokok):
        self.nama, self.gaji_pokok = nama, gaji_pokok
    def gaji(self):
        return self.gaji_pokok

class Manajer(Karyawan):
    def __init__(self, nama, gaji_pokok, tunjangan):
        super().__init__(nama, gaji_pokok)
        self.tunjangan = tunjangan
    def gaji(self):
        return self.gaji_pokok + self.tunjangan

class Magang(Karyawan):
    def gaji(self):
        return self.gaji_pokok * 0.5

tim = [Karyawan("Ani", 6000000), Manajer("Budi", 10000000, 3000000), Magang("Citra", 4000000)]
for orang in tim:
    print(orang.nama, orang.gaji())          # method yang sama, hasil berbeda
print("Total:", sum(o.gaji() for o in tim))</code></pre>
<p>Perulangan di bawah tidak peduli apakah objeknya Karyawan, Manajer, atau Magang. Selama punya method <code>gaji()</code>, semuanya bekerja. Menambah jenis karyawan baru tidak mengubah kode penjumlahan total.</p>
<h3>isinstance dan issubclass</h3>
<pre class="run"><code>class Hewan: pass
class Kucing(Hewan): pass

k = Kucing()
print(isinstance(k, Kucing), isinstance(k, Hewan))
print(issubclass(Kucing, Hewan))
print(Kucing.__mro__)</code></pre>
<p>Objek dari subclass juga termasuk jenis induknya. <code>__mro__</code> menunjukkan urutan class yang dicari Python saat mencari method.</p>
<h3>Duck typing</h3>
<p>Python tidak mewajibkan hubungan pewarisan agar polimorfisme bekerja. Prinsipnya: <i>"jika berjalan seperti bebek dan bersuara seperti bebek, maka perlakukan sebagai bebek"</i>. Selama objek punya method yang dibutuhkan, ia dapat dipakai, apa pun class-nya.</p>
<h3>Class abstrak (sekilas)</h3>
<p>Kadang induk hanya menetapkan "kontrak" dan tidak boleh dipakai langsung. Method yang wajib ditimpa dapat memunculkan <code>NotImplementedError</code>, atau memakai modul <code>abc</code> agar Python menolak pembuatan objek bila kontrak belum dipenuhi.</p>
<pre class="run"><code>from abc import ABC, abstractmethod

class Bentuk(ABC):
    @abstractmethod
    def luas(self):
        ...

class Persegi(Bentuk):
    def __init__(self, sisi):
        self.sisi = sisi
    def luas(self):
        return self.sisi ** 2

print(Persegi(4).luas())
try:
    Bentuk()
except TypeError as e:
    print("Error:", e)</code></pre>
<h3>Kapan memakai pewarisan?</h3>
<p>Pewarisan cocok untuk hubungan "adalah sebuah" (Manajer adalah sebuah Karyawan). Untuk hubungan "memiliki" (Mobil memiliki Mesin), lebih tepat menyimpan objek lain sebagai atribut (komposisi). Pewarisan yang berlapis-lapis cepat menjadi sulit dipahami, jadi dahulukan struktur sederhana.</p>
<h3>Studi kasus kecil: metode pembayaran</h3>
<p>Aplikasi kasir mendukung tunai, kartu kredit (biaya 2 persen), dan e-wallet (biaya 1 persen). Semuanya punya method <code>biaya(jumlah)</code> dan <code>total(jumlah)</code>. Class induk <code>Pembayaran</code> menyimpan perilaku umum, tiap anak hanya menimpa cara menghitung biaya. Kode kasir cukup memanggil <code>pembayaran.total(jumlah)</code> tanpa <code>if</code> berlapis.</p>`,
    ringkasan: [
      'Subclass mewarisi atribut dan method induk, dapat menimpa method (override), dan memanggil induk dengan super().',
      'Polimorfisme memungkinkan objek berbeda merespons method yang sama dengan caranya masing-masing, sehingga kode pemanggil tidak perlu bercabang.',
      'Pakai pewarisan untuk hubungan "adalah sebuah", dan komposisi untuk hubungan "memiliki".',
    ],
    tugas: `<p>Buat class induk <code>Pembayaran</code> dengan method <code>biaya(jumlah)</code> yang mengembalikan 0 dan <code>total(jumlah)</code> yang mengembalikan <code>jumlah + biaya(jumlah)</code>. Buat subclass <code>Kartu</code> (biaya 2 persen) dan <code>EWallet</code> (biaya 1 persen) yang hanya menimpa <code>biaya</code>.</p>`,
    starter: `class Pembayaran:
    pass

class Kartu(Pembayaran):
    pass

class EWallet(Pembayaran):
    pass

print(Kartu().total(100000))
`,
    solution: `class Pembayaran:
    def biaya(self, jumlah):
        return 0

    def total(self, jumlah):
        return jumlah + self.biaya(jumlah)

class Kartu(Pembayaran):
    def biaya(self, jumlah):
        return jumlah * 0.02

class EWallet(Pembayaran):
    def biaya(self, jumlah):
        return jumlah * 0.01

print(Kartu().total(100000))
`,
    test: `assert Pembayaran().total(100000) == 100000
assert Kartu().total(100000) == 102000
assert EWallet().total(100000) == 101000
assert issubclass(Kartu, Pembayaran) and issubclass(EWallet, Pembayaran)
metode = [Pembayaran(), Kartu(), EWallet()]
assert [m.total(50000) for m in metode] == [50000, 51000, 50500]`,
  }),

  'k3-m9-b4': MATERI_ART({
    tujuan: 'Kamu memahami enkapsulasi dan bisa memakai property, classmethod, staticmethod, dan dataclass untuk menulis class yang aman dan ringkas.',
    isi: `
<h3>Enkapsulasi: menjaga isi dalam</h3>
<p><b>Enkapsulasi</b> berarti menyembunyikan detail internal sebuah objek dan hanya membuka cara yang aman untuk berinteraksi. Contoh nyata: kamu menyetor uang lewat mesin ATM, bukan dengan membuka brankas dan mengubah catatan saldo langsung.</p>
<p>Python tidak benar-benar melarang akses, tetapi mempunyai konvensi:</p>
<ul>
<li><code>nama</code>: atribut publik, bebas diakses.</li>
<li><code>_nama</code>: satu garis bawah, artinya "internal, jangan disentuh dari luar".</li>
<li><code>__nama</code>: dua garis bawah, nama diacak otomatis (name mangling) agar sulit terakses tak sengaja.</li>
</ul>
<h3>property: atribut dengan penjagaan</h3>
<p>Decorator <code>@property</code> membuat method terlihat seperti atribut. Kita bisa menambahkan validasi saat nilai diisi, tanpa mengubah cara pemakaian.</p>
<pre class="run"><code>class Suhu:
    def __init__(self, celsius):
        self.celsius = celsius                 # memicu setter di bawah

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, nilai):
        if nilai &lt; -273.15:
            raise ValueError("di bawah nol mutlak")
        self._celsius = nilai

    @property
    def fahrenheit(self):                      # dihitung otomatis, hanya baca
        return self._celsius * 9 / 5 + 32

s = Suhu(25)
print(s.celsius, s.fahrenheit)
s.celsius = 100
print(s.fahrenheit)
try:
    s.celsius = -300
except ValueError as e:
    print("Ditolak:", e)</code></pre>
<p>Pemakai menulis <code>s.celsius = 100</code> seperti atribut biasa, tetapi di belakang layar validasi berjalan. Dan <code>fahrenheit</code> selalu konsisten karena dihitung dari <code>celsius</code>, bukan disimpan terpisah.</p>
<h3>classmethod dan staticmethod</h3>
<ul>
<li><b>@classmethod</b> menerima class itu sendiri (<code>cls</code>) sebagai parameter pertama. Sering dipakai sebagai pabrik alternatif untuk membuat objek.</li>
<li><b>@staticmethod</b> tidak menerima <code>self</code> maupun <code>cls</code>. Ia hanya fungsi biasa yang disimpan di dalam class karena berkaitan dengan topiknya.</li>
</ul>
<pre class="run"><code>class Produk:
    def __init__(self, nama, harga):
        self.nama = nama
        self.harga = harga

    @classmethod
    def dari_teks(cls, teks):                  # pabrik: "Kopi:18000"
        nama, harga = teks.split(":")
        return cls(nama, int(harga))

    @staticmethod
    def harga_valid(harga):
        return harga &gt; 0

p = Produk.dari_teks("Kopi:18000")
print(p.nama, p.harga, Produk.harga_valid(-5))</code></pre>
<h3>dataclass: class data tanpa kode berulang</h3>
<p>Untuk class yang terutama menyimpan data, menulis <code>__init__</code>, <code>__repr__</code>, dan <code>__eq__</code> berulang kali itu membosankan. Dekorator <code>@dataclass</code> membuatnya otomatis dari daftar atribut bertipe.</p>
<pre class="run"><code>from dataclasses import dataclass, field

@dataclass
class Produk:
    nama: str
    harga: int
    stok: int = 0
    tag: list = field(default_factory=list)      # default list yang aman

    def nilai_stok(self):
        return self.harga * self.stok

a = Produk("Kopi", 18000, 10)
print(a)
print(a == Produk("Kopi", 18000, 10))
print(a.nilai_stok())</code></pre>
<p>Hasil cetak otomatis mudah dibaca, perbandingan <code>==</code> membandingkan isi, dan kamu hanya menulis atribut. Gunakan <code>field(default_factory=list)</code> untuk default berupa list atau dictionary (ingat jebakan default yang bisa diubah).</p>
<h3>Komposisi: objek memiliki objek lain</h3>
<pre class="run"><code>class Alamat:
    def __init__(self, kota):
        self.kota = kota

class Pelanggan:
    def __init__(self, nama, alamat):
        self.nama = nama
        self.alamat = alamat              # Pelanggan memiliki Alamat

p = Pelanggan("Rina", Alamat("Bandung"))
print(p.alamat.kota)</code></pre>
<h3>Studi kasus kecil: akun dengan batas</h3>
<p>Sebuah akun pengguna menyimpan jumlah percobaan masuk yang gagal. Atribut <code>percobaan</code> tidak boleh diubah sembarangan dari luar (supaya penyerang tidak mengatur ulangnya). Method <code>gagal()</code> menambah hitungan, dan property <code>terkunci</code> menjadi benar setelah tiga kali gagal. Pemakai hanya melihat antarmuka yang aman.</p>`,
    ringkasan: [
      'Enkapsulasi menyembunyikan detail internal, dan Python memakai konvensi garis bawah (_nama) sebagai penanda internal.',
      '@property membuat method terlihat seperti atribut dengan validasi, sedangkan @classmethod dan @staticmethod menyimpan fungsi terkait di dalam class.',
      '@dataclass membuat __init__, __repr__, dan __eq__ otomatis, dan komposisi berarti objek menyimpan objek lain sebagai atribut.',
    ],
    tugas: `<p>Buat class <code>Suhu</code> dengan <code>__init__(self, celsius)</code>, property <code>celsius</code> (dengan setter yang memunculkan <code>ValueError</code> bila nilai di bawah -273.15), dan property baca-saja <code>fahrenheit</code> (<code>celsius * 9 / 5 + 32</code>).</p>`,
    starter: `class Suhu:
    pass

s = Suhu(25)
print(s)
`,
    solution: `class Suhu:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, nilai):
        if nilai < -273.15:
            raise ValueError("di bawah nol mutlak")
        self._celsius = nilai

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

s = Suhu(25)
print(s.celsius, s.fahrenheit)
`,
    test: `s = Suhu(100)
assert s.celsius == 100 and s.fahrenheit == 212
s.celsius = 0
assert s.fahrenheit == 32, "fahrenheit mengikuti celsius"
try:
    s.celsius = -300
    assert False, "harus ValueError"
except ValueError:
    pass
assert s.celsius == 0, "nilai tidak berubah setelah ditolak"
try:
    Suhu(-500)
    assert False, "konstruktor juga harus memvalidasi"
except ValueError:
    pass
try:
    s.fahrenheit = 50
    assert False, "fahrenheit hanya baca"
except AttributeError:
    pass`,
  }),

  'k3-m9-b5': MATERI_KUIS({
    ringkas: 'Membangun class RekeningBank dengan saldo yang terlindungi, riwayat transaksi, dan validasi, untuk melatih OOP secara menyeluruh.',
    tugas: `<p>Buat class <code>RekeningBank</code> dengan ketentuan:</p>
<ul>
<li><code>__init__(self, pemilik, saldo_awal=0)</code>. Saldo awal negatif memunculkan <code>ValueError</code>.</li>
<li>Property baca-saja <code>saldo</code> (atribut saldo tidak boleh diisi langsung dari luar) dan atribut <code>pemilik</code>.</li>
<li><code>setor(jumlah)</code>: menambah saldo. <code>jumlah</code> harus lebih dari 0, bila tidak munculkan <code>ValueError</code>.</li>
<li><code>tarik(jumlah)</code>: mengurangi saldo. <code>jumlah</code> harus lebih dari 0 dan tidak boleh melebihi saldo, bila tidak munculkan <code>ValueError</code>.</li>
<li><code>riwayat</code>: property yang mengembalikan <b>salinan</b> list transaksi berbentuk tuple <code>("setor", jumlah)</code> atau <code>("tarik", jumlah)</code> menurut urutan terjadinya (saldo awal tidak dicatat).</li>
<li><code>__str__</code> menghasilkan teks <code>"Rekening Ani: Rp 150,000"</code> (pemisah ribuan koma).</li>
</ul>`,
    contoh: `<pre><code>r = RekeningBank("Ani", 100000)
r.setor(75000)
r.tarik(25000)
r.saldo      -> 150000
r.riwayat    -> [("setor", 75000), ("tarik", 25000)]
str(r)       -> "Rekening Ani: Rp 150,000"
r.tarik(999999)   -> ValueError
r.saldo = 5       -> AttributeError   (saldo hanya baca)</code></pre>`,
    kriteria: [
      'Class RekeningBank dengan semua method dan property di atas.',
      'Semua pelanggaran aturan memunculkan ValueError tanpa mengubah saldo dan riwayat.',
      'saldo tidak bisa diisi langsung, dan riwayat mengembalikan salinan (mengubah hasilnya tidak memengaruhi rekening).',
    ],
    penjelasan: `<p>Simpan saldo di atribut internal <code>_saldo</code> dan riwayat di <code>_riwayat</code>, lalu buka <code>saldo</code> dan <code>riwayat</code> lewat <code>@property</code> tanpa setter, sehingga pengisian langsung menimbulkan <code>AttributeError</code>. Property <code>riwayat</code> mengembalikan <code>list(self._riwayat)</code> agar pemanggil tidak bisa merusak data internal. Setiap method memvalidasi lebih dulu: periksa aturan di awal dan munculkan <code>ValueError</code> sebelum mengubah apa pun, sehingga saldo dan riwayat tidak pernah setengah berubah. Setelah lolos validasi, ubah saldo dan catat transaksi.</p>`,
    starter: `class RekeningBank:
    def __init__(self, pemilik, saldo_awal=0):
        pass

    # tambahkan property saldo dan riwayat, method setor dan tarik, serta __str__

r = RekeningBank("Ani", 100000)
print(r)
`,
    solution: `class RekeningBank:
    def __init__(self, pemilik, saldo_awal=0):
        if saldo_awal < 0:
            raise ValueError("saldo awal tidak boleh negatif")
        self.pemilik = pemilik
        self._saldo = saldo_awal
        self._riwayat = []

    @property
    def saldo(self):
        return self._saldo

    @property
    def riwayat(self):
        return list(self._riwayat)

    def setor(self, jumlah):
        if jumlah <= 0:
            raise ValueError("jumlah setor harus lebih dari 0")
        self._saldo += jumlah
        self._riwayat.append(("setor", jumlah))

    def tarik(self, jumlah):
        if jumlah <= 0:
            raise ValueError("jumlah tarik harus lebih dari 0")
        if jumlah > self._saldo:
            raise ValueError("saldo tidak cukup")
        self._saldo -= jumlah
        self._riwayat.append(("tarik", jumlah))

    def __str__(self):
        return f"Rekening {self.pemilik}: Rp {self._saldo:,}"

r = RekeningBank("Ani", 100000)
r.setor(75000)
r.tarik(25000)
print(r)
`,
    test: `r = RekeningBank("Ani", 100000)
r.setor(75000)
r.tarik(25000)
assert r.saldo == 150000
assert r.riwayat == [("setor", 75000), ("tarik", 25000)]
assert str(r) == "Rekening Ani: Rp 150,000"
assert r.pemilik == "Ani"

def harus_gagal(f, *a):
    try:
        f(*a)
    except ValueError:
        return True
    return False

assert harus_gagal(r.tarik, 999999), "saldo tidak cukup"
assert harus_gagal(r.setor, 0) and harus_gagal(r.setor, -5)
assert harus_gagal(r.tarik, 0)
assert harus_gagal(RekeningBank, "X", -1)
assert r.saldo == 150000 and len(r.riwayat) == 2, "pelanggaran tidak boleh mengubah data"
try:
    r.saldo = 5
    assert False, "saldo harus hanya baca"
except AttributeError:
    pass
salinan = r.riwayat
salinan.append(("palsu", 1))
assert len(r.riwayat) == 2, "riwayat harus berupa salinan"
assert RekeningBank("Budi").saldo == 0`,
  }),

  'k3-m9-b6': MATERI_UJIAN([
    { q: 'Dalam OOP, hubungan antara class dan objek adalah...',
      options: ['Class adalah benda nyata, objek adalah cetak birunya', 'Class adalah cetak biru, objek adalah benda yang dibuat darinya', 'Keduanya sama', 'Objek adalah fungsi di dalam class'], answer: 1,
      why: 'Class menjelaskan struktur dan perilaku, sedangkan objek (instance) adalah wujud nyata yang dibuat dari class itu.' },
    { q: 'Fungsi method __init__ adalah...',
      options: ['Menghapus objek', 'Dijalankan otomatis saat objek dibuat untuk menyiapkan atribut awal', 'Mencetak objek', 'Membandingkan dua objek'], answer: 1,
      why: '__init__ adalah konstruktor yang dipanggil otomatis ketika objek dibuat.' },
    { q: 'Parameter self pada method menunjuk ke...',
      options: ['Class', 'Objek yang sedang memanggil method itu', 'Modul', 'Fungsi induk'], answer: 1,
      why: 'self adalah objek itu sendiri, sehingga method dapat mengakses atribut milik objek tersebut.' },
    { q: 'Method yang menentukan tampilan objek saat di-print adalah...',
      options: ['__init__', '__str__', '__eq__', '__len__'], answer: 1,
      why: '__str__ menentukan teks yang dihasilkan print dan str(). __repr__ dipakai untuk tampilan programmer.' },
    { q: 'Method dunder yang dipanggil oleh operator a + b adalah...',
      options: ['__plus__', '__add__', '__sum__', '__append__'], answer: 1,
      why: 'Operator + memanggil __add__ pada objek di sisi kiri.' },
    { q: 'Pada class Manajer(Karyawan), apa fungsi super().__init__(nama, gaji)?',
      options: ['Membuat class baru', 'Memanggil konstruktor class induk agar atribut dasar disiapkan', 'Menghapus class induk', 'Mengubah nama class'], answer: 1,
      why: 'super() memberi akses ke class induk, biasanya untuk menjalankan __init__-nya.' },
    { q: 'Polimorfisme berarti...',
      options: ['Satu class hanya bisa punya satu objek', 'Objek berbeda dapat merespons pemanggilan method yang sama dengan cara masing-masing', 'Semua class harus identik', 'Atribut tidak boleh diubah'], answer: 1,
      why: 'Dengan polimorfisme, kode pemanggil cukup memanggil method yang sama dan setiap objek menjalankan versinya sendiri.' },
    { q: 'Manfaat utama @property adalah...',
      options: ['Membuat program lebih cepat', 'Mengakses method seperti atribut dan menambahkan validasi saat nilai diisi', 'Menghapus atribut', 'Membuat class abstrak'], answer: 1,
      why: '@property memungkinkan atribut yang terlihat biasa tetapi di belakangnya ada logika, misalnya validasi.' },
    { q: 'Apa kegunaan @dataclass?',
      options: ['Membuat program berjalan paralel', 'Membuat __init__, __repr__, dan __eq__ otomatis dari daftar atribut', 'Menyimpan data ke basis data', 'Menghubungkan ke internet'], answer: 1,
      why: '@dataclass menghemat kode berulang untuk class yang terutama berisi data.' },
    { q: 'Hubungan "Mobil memiliki Mesin" paling tepat dimodelkan dengan...',
      options: ['Pewarisan: Mobil mewarisi Mesin', 'Komposisi: Mobil menyimpan objek Mesin sebagai atribut', 'Variabel global', 'Lambda'], answer: 1,
      why: 'Pewarisan untuk hubungan "adalah sebuah", sedangkan hubungan "memiliki" lebih tepat memakai komposisi.' },
  ], 'Object-Oriented Programming'),
});
