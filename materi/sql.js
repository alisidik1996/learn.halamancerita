// Pembantu materi SQL (Kelas 2). SQL dijalankan lewat modul sqlite3 bawaan Python di editor, memakai satu dataset latihan "Kedai".
// Kueri ditaruh di BAGIAN ATAS kode agar mudah diubah; data latihan ada di bawah dan tidak perlu disentuh.
(() => {
  const SETUP = `import sqlite3

def siapkan():
    db = sqlite3.connect(":memory:")
    db.executescript("""
    CREATE TABLE produk (id INTEGER PRIMARY KEY, nama TEXT, kategori TEXT, harga INTEGER, stok INTEGER);
    INSERT INTO produk VALUES
      (1, 'Kopi Susu', 'Minuman', 18000, 50), (2, 'Teh Tarik', 'Minuman', 15000, 40),
      (3, 'Es Jeruk', 'Minuman', 12000, 30), (4, 'Roti Bakar', 'Makanan', 20000, 25),
      (5, 'Nasi Goreng', 'Makanan', 25000, 20), (6, 'Mie Ayam', 'Makanan', 22000, 0),
      (7, 'Pisang Goreng', 'Camilan', 10000, 35), (8, 'Kentang Goreng', 'Camilan', 15000, 15);
    CREATE TABLE pelanggan (id INTEGER PRIMARY KEY, nama TEXT, kota TEXT, email TEXT);
    INSERT INTO pelanggan VALUES
      (1, 'Ani Wijaya', 'Bandung', 'ani@mail.com'), (2, 'Budi Santoso', 'Jakarta', NULL),
      (3, 'Citra Dewi', 'Bandung', 'citra@mail.com'), (4, 'Dodi Pratama', 'Surabaya', NULL),
      (5, 'Eka Putri', 'Jakarta', 'eka@mail.com');
    CREATE TABLE pesanan (id INTEGER PRIMARY KEY, pelanggan_id INTEGER, produk_id INTEGER, jumlah INTEGER, tanggal TEXT);
    INSERT INTO pesanan VALUES
      (1, 1, 1, 2, '2024-05-01'), (2, 1, 4, 1, '2024-05-01'), (3, 2, 2, 3, '2024-05-02'),
      (4, 3, 5, 2, '2024-05-03'), (5, 3, 1, 1, '2024-05-03'), (6, 4, 7, 4, '2024-05-04'),
      (7, 5, 3, 2, '2024-05-04'), (8, 2, 8, 1, '2024-05-05'), (9, 1, 5, 1, '2024-05-06'),
      (10, 5, 1, 3, '2024-05-06');
    """)
    return db

db = siapkan()
`;
  const BATAS = '# ---- data latihan (Kedai): jalankan saja, tidak perlu diubah ----\n';
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const py = (s) => JSON.stringify(s);                       // literal string Python yang aman

  // Contoh yang bisa dijalankan di artikel: daftar kueri, hasil dicetak per kueri.
  window.SQLRUN = (kueri) => {
    const daftar = kueri.map((k) => `    """${k}""",`).join('\n');
    const kode = `kueri = [\n${daftar}\n]\n\n${BATAS}${SETUP}
for k in kueri:
    print(">", " ".join(k.split()))
    kursor = db.execute(k)
    if kursor.description:
        print("  kolom:", [c[0] for c in kursor.description])
        for baris in kursor.fetchall():
            print("  ", baris)
    else:
        print("  selesai")
`;
    return `<pre class="run"><code>${esc(kode)}</code></pre>`;
  };

  const balik = (kode) => kode;
  // Latihan menulis kueri SELECT. ref = kueri acuan; urut = urutan baris dinilai; mulai = isi awal query.
  window.SQL_LAB = (ref, { urut = false, mulai = '' } = {}) => {
    const bawah = `${BATAS}${SETUP}
hasil = db.execute(query).fetchall()
print(hasil)
`;
    const mk = (q) => `query = ${py(q)}   # tulis kueri SQL di sini\n\n${bawah}`;
    const banding = urut ? 'hasil == benar' : 'sorted(hasil, key=repr) == sorted(benar, key=repr)';
    return {
      starter: mk(mulai), solution: mk(ref),
      test: balik(`benar = siapkan().execute(${py(ref)}).fetchall()
assert query.strip() != "", "tulis kuerinya di variabel query"
assert ${banding}, "hasil kueri belum sesuai. Yang diharapkan: " + str(benar)`),
    };
  };

  // Latihan perintah yang mengubah data/struktur (INSERT, UPDATE, DELETE, CREATE, ALTER). cek = SELECT untuk memeriksa hasilnya.
  window.SQL_DML = (ref, cek, { mulai = '', extra = '' } = {}) => {
    const bawah = `${BATAS}${SETUP}
db.executescript(query)
hasil = db.execute(${py(cek)}).fetchall()
print(hasil)
`;
    const mk = (q) => `query = ${py(q)}   # tulis perintah SQL di sini\n\n${bawah}`;
    return {
      starter: mk(mulai), solution: mk(ref),
      test: `acuan = siapkan()
acuan.executescript(${py(ref)})
benar = acuan.execute(${py(cek)}).fetchall()
assert query.strip() != "", "tulis perintahnya di variabel query"
assert sorted(hasil, key=repr) == sorted(benar, key=repr), "hasil belum sesuai. Yang diharapkan: " + str(benar)${extra ? '\n' + extra : ''}`,
    };
  };

  // Sekadar menyediakan pembuka kode untuk latihan Python yang memakai basis data Kedai.
  window.SQL_SETUP = SETUP;
  window.SQL_BATAS = BATAS;
})();
