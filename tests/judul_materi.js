// Menurunkan judul butir dari isi materi (judul bagian pertama di dalam artikel). Pemakaian:
//   node tests/judul_materi.js          -> cetak daftar judul usulan
//   node tests/judul_materi.js --tulis  -> tulis ke data/kelas.js
const fs = require('fs');
const path = require('path');
global.window = {};
const root = path.join(__dirname, '..');
require(path.join(root, 'data/kelas.js'));
require(path.join(root, 'materi/helper.js'));
require(path.join(root, 'materi/sql.js'));
Object.assign(global, window);
for (const f of fs.readdirSync(path.join(root, 'materi'))) if (/^k\d/.test(f)) require(path.join(root, 'materi', f));

const bersih = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const hasil = {};
const tanpa = [];
for (const k of window.KELAS) for (const m of k.modul) for (const b of m.butir) {
  if (b.pelajaran) continue;
  const c = window.MATERI[b.id];
  if (!c) continue;
  if (c.judul) { hasil[b.id] = c.judul; continue; }
  if (b.jenis === 'ujian') { hasil[b.id] = 'Ujian Modul ' + m.nomor; continue; }
  const isi = c.html.replace(/<div class="note">[\s\S]*?<\/div>/, '');
  if (b.jenis === 'artikel') {
    const h = isi.match(/<h3>([\s\S]*?)<\/h3>/);
    if (h) hasil[b.id] = bersih(h[1]); else tanpa.push(b.id);
  } else if (b.jenis === 'kuis coding') {
    const f = c.starter.match(/def\s+([a-zA-Z_0-9]+)/);
    hasil[b.id] = 'Kuis Coding: ' + (f ? f[1].replace(/^_+|_+$/g, '').replace(/_/g, ' ') : m.judul);
  } else if (b.jenis === 'submission') {
    hasil[b.id] = 'Proyek: ' + m.judul;
  }
}
if (!process.argv.includes('--tulis')) {
  console.log('Tanpa judul:', tanpa.length, tanpa.join(' '));
  const dup = {};
  for (const [id, j] of Object.entries(hasil)) { const mod = id.split('-').slice(0, 2).join('-'); (dup[mod + '|' + j] = dup[mod + '|' + j] || []).push(id); }
  console.log('Duplikat dalam modul:', Object.values(dup).filter((x) => x.length > 1).map((x) => x.join(',')).join(' ; '));
  console.log(Object.entries(hasil).map(([i, j]) => i + '  ' + j).join('\n'));
} else {
  const p = path.join(root, 'data/kelas.js');
  let t = fs.readFileSync(p, 'utf8');
  let n = 0;
  t = t.replace(/\{ id: '(k\d-m\d+-b\d+)', judul: '([^']*)'/g, (all, id, j) => {
    if (!hasil[id]) return all;
    n++;
    return `{ id: '${id}', judul: '${hasil[id].replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  });
  fs.writeFileSync(p, t);
  console.log('judul diganti:', n);
}
