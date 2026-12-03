// Mengganti bagian latihan (tugas sampai test) beberapa butir di materi/*.js tanpa menyentuh isi artikel.
// Pemakaian: node tests/ganti_latihan.js <berkas-spesifikasi.js>
// Berkas spesifikasi mengekspor { 'id-butir': 'teks sumber pengganti mulai dari "    tugas:" sampai sebelum "\n  })," }.
const fs = require('fs');
const path = require('path');
const spec = require(path.resolve(process.argv[2]));
const dir = path.join(__dirname, '..', 'materi');
let n = 0;
// Penanda di spesifikasi: @BT@ = backtick, @TOKO@ / @PESANAN@ = sisipan dataset bersama.
const isi = (s) => s.replace(/@BT@/g, '`').replace(/@TOKO@/g, '${DATA_PY.toko}').replace(/@PESANAN@/g, '${DATA_PY.pesanan}');
for (const [id, mentah] of Object.entries(spec)) {
  const baru = isi(mentah);
  const berkas = path.join(dir, id.split('-').slice(0, 2).join('-') + '.js');
  let t = fs.readFileSync(berkas, 'utf8');
  const awal = t.indexOf(`  '${id}': `);
  if (awal < 0) throw new Error('id tidak ditemukan: ' + id);
  const akhirBlok = t.indexOf('\n  }),', awal);
  const mulai = t.indexOf('\n    tugas:', awal);
  if (mulai < 0 || mulai > akhirBlok) throw new Error('bagian tugas tidak ditemukan: ' + id);
  t = t.slice(0, mulai + 1) + baru.replace(/^\n+|\s+$/g, '') + t.slice(akhirBlok);
  fs.writeFileSync(berkas, t);
  n++;
}
console.log('latihan diganti:', n);
