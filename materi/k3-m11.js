// Kelas 3 Python, Modul 11: Unit Testing.
// Urutan: konsep pengujian & assert -> unittest -> pytest & praktik baik -> ujian.
Object.assign(window.MATERI, {
  'k3-m11-b1': A({
    judul: 'Konsep Unit Testing dan assert',
    tujuan: 'Kamu memahami tujuan unit testing, menulis tes dengan assert, dan merancang kasus uji normal serta tepi.',
    isi: `<h3>Kenapa menguji</h3>
<p>"Kodenya sudah jalan" belum berarti benar. <b>Unit test</b> adalah kode kecil yang memeriksa satu unit (biasanya satu fungsi) secara otomatis. Manfaatnya: menemukan bug lebih awal, berani mengubah kode karena tes akan memberi tahu bila ada yang rusak, dan tes menjadi dokumentasi perilaku fungsi.</p>
<h3>assert</h3>
<p><code>assert kondisi, "pesan"</code> diam bila kondisi benar dan melempar <code>AssertionError</code> bila salah. Latihan di platform ini dinilai dengan assert.</p>
<h3>Merancang kasus uji</h3>
<ul><li><b>Kasus normal</b>: masukan biasa.</li><li><b>Kasus tepi</b>: list kosong, nol, batas persis, nilai negatif.</li><li><b>Kasus error</b>: masukan tidak valid harus menghasilkan error yang tepat.</li></ul>
<pre class="run"><code>def diskon(harga, persen):
    if not 0 <= persen <= 100:
        raise ValueError("persen harus 0 sampai 100")
    return harga * (100 - persen) // 100

assert diskon(20000, 10) == 18000          # normal
assert diskon(20000, 0) == 20000           # tepi
assert diskon(20000, 100) == 0             # tepi
try:
    diskon(20000, 120)
    assert False, "seharusnya error"
except ValueError:
    pass
print("semua tes lolos")</code></pre>`,
    ringkasan: ['Unit test memeriksa satu fungsi secara otomatis.', 'assert melempar AssertionError bila kondisi salah.', 'Uji kasus normal, kasus tepi, dan kasus error.'],
    tugas: '<p>Fungsi <code>rata_rata</code> di editor gagal pada list kosong. Perbaiki agar mengembalikan 0 untuk list kosong, lalu pastikan tiga assert di bawahnya lolos.</p>',
    starter: 'def rata_rata(data):\n    return sum(data) / len(data)\n\nassert rata_rata([2, 4]) == 3\nassert rata_rata([5]) == 5\nassert rata_rata([]) == 0\n',
    solution: 'def rata_rata(data):\n    if not data:\n        return 0\n    return sum(data) / len(data)\n\nassert rata_rata([2, 4]) == 3\nassert rata_rata([5]) == 5\nassert rata_rata([]) == 0\n',
    test: 'assert rata_rata([]) == 0 and rata_rata([1, 2, 3]) == 2',
  }),

  'k3-m11-b2': A({
    judul: 'Kerangka Uji unittest',
    tujuan: 'Kamu bisa menulis kelas tes dengan unittest, memakai method assert, setUp, dan menjalankan tes.',
    isi: `<h3>Struktur unittest</h3>
<ul><li>Buat class turunan <code>unittest.TestCase</code>.</li>
<li>Setiap method yang namanya diawali <code>test_</code> adalah satu tes.</li>
<li>Method assert: <code>assertEqual, assertTrue, assertIn, assertAlmostEqual, assertRaises</code>.</li>
<li><code>setUp</code> dijalankan sebelum setiap tes untuk menyiapkan data.</li>
<li>Jalankan dengan <code>python -m unittest</code> di terminal; semua berkas <code>test_*.py</code> akan dicari.</li></ul>
<pre class="run"><code>import unittest

class Keranjang:
    def __init__(self):
        self.item = {}
    def tambah(self, nama, harga):
        if harga <= 0:
            raise ValueError("harga harus positif")
        self.item[nama] = harga
    def total(self):
        return sum(self.item.values())

class TesKeranjang(unittest.TestCase):
    def setUp(self):
        self.k = Keranjang()
        self.k.tambah("Kopi", 18000)

    def test_total(self):
        self.k.tambah("Roti", 20000)
        self.assertEqual(self.k.total(), 38000)

    def test_harga_negatif(self):
        with self.assertRaises(ValueError):
            self.k.tambah("Gratis", 0)

hasil = unittest.TextTestRunner(verbosity=0).run(unittest.TestLoader().loadTestsFromTestCase(TesKeranjang))
print("jumlah tes:", hasil.testsRun, "gagal:", len(hasil.failures), "error:", len(hasil.errors))</code></pre>`,
    ringkasan: ['Tes ditulis sebagai method test_ di class turunan TestCase.', 'assertEqual, assertRaises, dan lainnya memberi pesan gagal yang jelas.', 'setUp menyiapkan data sebelum setiap tes; jalankan dengan python -m unittest.'],
    tugas: '<p>Lengkapi class <code>TesKuadrat</code> dengan minimal dua method tes (nama diawali <code>test_</code>) untuk fungsi <code>kuadrat</code>, salah satunya memakai <code>assertEqual(kuadrat(-3), 9)</code>.</p>',
    starter: 'import unittest\n\ndef kuadrat(x):\n    return x * x\n\nclass TesKuadrat(unittest.TestCase):\n    pass\n',
    solution: 'import unittest\n\ndef kuadrat(x):\n    return x * x\n\nclass TesKuadrat(unittest.TestCase):\n    def test_positif(self):\n        self.assertEqual(kuadrat(4), 16)\n\n    def test_negatif(self):\n        self.assertEqual(kuadrat(-3), 9)\n',
    test: 'import unittest\nr = unittest.TextTestRunner(verbosity=0).run(unittest.TestLoader().loadTestsFromTestCase(TesKuadrat))\nassert r.testsRun >= 2 and r.wasSuccessful()',
  }),

  'k3-m11-b3': A({
    judul: 'pytest dan Praktik Baik Pengujian',
    tujuan: 'Kamu bisa menulis tes ringkas gaya pytest, memakai parametrisasi, dan menerapkan praktik baik pengujian.',
    isi: `<h3>pytest</h3>
<p>pytest adalah kerangka uji paling populer. Tes cukup berupa fungsi <code>test_...</code> dengan <code>assert</code> biasa; pytest menampilkan detail nilai saat gagal. Fitur penting:</p>
<ul><li><code>pytest.raises(ValueError)</code> untuk menguji error.</li>
<li><code>@pytest.mark.parametrize</code> menjalankan satu tes dengan banyak pasangan masukan dan keluaran.</li>
<li><b>Fixture</b> untuk menyiapkan data bersama.</li></ul>
<pre><code>import pytest
from harga import diskon

@pytest.mark.parametrize("harga, persen, hasil", [
    (20000, 10, 18000), (20000, 0, 20000), (20000, 100, 0),
])
def test_diskon(harga, persen, hasil):
    assert diskon(harga, persen) == hasil

def test_persen_tidak_valid():
    with pytest.raises(ValueError):
        diskon(20000, 120)</code></pre>
<h3>Praktik baik</h3>
<ul><li>Satu tes menguji satu perilaku, dengan nama yang menjelaskannya.</li><li>Pola Arrange, Act, Assert: siapkan, jalankan, periksa.</li><li>Tes harus cepat dan tidak bergantung pada urutan atau internet.</li><li>Jalankan tes otomatis di setiap commit (CI).</li></ul>
<pre class="run"><code>kasus = [(20000, 10, 18000), (20000, 0, 20000), (20000, 100, 0)]
def diskon(harga, persen):
    return harga * (100 - persen) // 100
gagal = [k for k in kasus if diskon(k[0], k[1]) != k[2]]
print("semua lolos" if not gagal else gagal)</code></pre>`,
    ringkasan: ['pytest memakai fungsi test_ dengan assert biasa.', 'parametrize menguji banyak pasangan masukan-keluaran sekaligus.', 'Tes yang baik kecil, cepat, independen, dan berpola Arrange-Act-Assert.'],
    tugas: '<p>Tulis fungsi <code>jalankan_kasus(fungsi, kasus)</code> yang menerima fungsi dan list tuple <code>(argumen_tuple, hasil_harapan)</code>, lalu mengembalikan list indeks kasus yang gagal (meniru parametrize).</p>',
    starter: 'def jalankan_kasus(fungsi, kasus):\n    return None\n',
    solution: 'def jalankan_kasus(fungsi, kasus):\n    return [i for i, (args, harapan) in enumerate(kasus) if fungsi(*args) != harapan]\n',
    test: 'assert jalankan_kasus(lambda a, b: a + b, [((1, 2), 3), ((2, 2), 5), ((0, 0), 0)]) == [1]\nassert jalankan_kasus(abs, [((-3,), 3)]) == []',
  }),

  'k3-m11-b4': UJI('Unit Testing', [
    ['Unit test bertujuan...', ['Mempercantik kode', 'Memeriksa satu unit kode secara otomatis', 'Mempercepat program', 'Mengganti dokumentasi sepenuhnya'], 1, 'Tes kecil otomatis mendeteksi bug lebih awal.'],
    ['assert 2 + 2 == 5 akan...', ['Diam', 'Melempar AssertionError', 'Mencetak False', 'Mengembalikan 5'], 1, 'Kondisi salah memicu AssertionError.'],
    ['Contoh kasus tepi untuk fungsi rata-rata adalah...', ['[1, 2, 3]', 'List kosong', '[10, 20]', '[5, 5]'], 1, 'List kosong sering memicu pembagian dengan nol.'],
    ['Pada unittest, method tes harus diawali...', ['check_', 'test_', 'uji_', 'run_'], 1, 'Test runner mencari method berawalan test_.'],
    ['Method unittest untuk memastikan error dilempar adalah...', ['assertEqual', 'assertRaises', 'assertTrue', 'assertIn'], 1, 'assertRaises dipakai sebagai context manager.'],
    ['Fitur pytest untuk menjalankan satu tes dengan banyak data adalah...', ['fixture', 'parametrize', 'raises', 'mock'], 1, '@pytest.mark.parametrize mengulang tes untuk tiap pasangan data.'],
    ['Pola struktur tes yang dianjurkan adalah...', ['Act, Assert, Arrange', 'Arrange, Act, Assert', 'Assert saja', 'Print, lihat, kira-kira'], 1, 'Siapkan data, jalankan, lalu periksa hasil.'],
  ]),
});
