// Memeriksa isi materi kelas (materi/*.js) tanpa browser:
//  - setiap butir yang terisi cocok dengan data/kelas.js (id ada, jenis sesuai, tidak ada yang yatim);
//  - artikel: format lengkap, solusi LULUS tes, kode awal GAGAL tes (latihan tidak otomatis lulus), contoh kode berjalan;
//  - ujian: 5-10 soal, 4 opsi, kunci valid, ada penjelasan, kunci tidak selalu di posisi yang sama;
//  - tidak ada karakter rusak atau sisa kata "Materi segera hadir".
// Jalankan: node tests/materi_check.js [kN]   (tanpa argumen = semua kelas)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const APP = path.resolve(__dirname, '..');
const only = process.argv[2];
global.window = global;
require(path.join(APP, 'data', 'kelas.js'));
require(path.join(APP, 'materi', 'helper.js'));
require(path.join(APP, 'materi', 'sql.js'));
for (const f of fs.readdirSync(path.join(APP, 'materi')).sort()) if (/^k\d-m\d+\.js$/.test(f) && (!only || f.startsWith(only + '-') || f.startsWith(only + '.'))) require(path.join(APP, 'materi', f));

const items = new Map();
KELAS.forEach((k) => k.modul.forEach((m) => m.butir.forEach((b) => items.set(b.id, { k, m, b }))));
let fails = 0, checked = 0;
const bad = (id, msg) => { fails++; console.log('GAGAL', id, '-', msg); };
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'materi-'));
const py = (code) => {
  const f = path.join(tmp, 'x.py');
  fs.writeFileSync(f, code, 'utf8');
  const r = spawnSync('python', [f], { encoding: 'utf8', timeout: 20000, cwd: tmp, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
  return { ok: r.status === 0, err: (r.stderr || '').trim().split('\n').slice(-2).join(' | ') };
};

for (const [id, c] of Object.entries(MATERI)) {
  if (only && !id.startsWith(only + '-')) continue;
  const it = items.get(id);
  checked++;
  if (!it) { bad(id, 'id tidak ada di data/kelas.js'); continue; }
  if (it.b.pelajaran) bad(id, 'butir ini sudah punya pelajaran lama; isi baru tidak boleh menimpa');
  const html = c.html || '';
  if (/Materi segera hadir/i.test(html)) bad(id, 'masih bertuliskan "Materi segera hadir"');
  if (/Ã|â€|ðŸ|�/.test(html + (c.starter || '') + (c.solution || ''))) bad(id, 'karakter rusak (mojibake)');
  if (!/<(p|ul|ol)\b/.test(html) || html.replace(/<[^>]+>/g, '').length < 200) bad(id, 'isi terlalu pendek');
  if (it.b.jenis === 'artikel') {
    if (!/Tujuan belajar/.test(html) || !/<h3>Ringkasan<\/h3>/.test(html) || !/<h3>Coba sendiri<\/h3>/.test(html)) bad(id, 'format artikel tidak lengkap (tujuan/ringkasan/coba sendiri)');
    const ring = (html.match(/<h3>Ringkasan<\/h3>\s*<ul>([\s\S]*?)<\/ul>/) || [])[1] || '';
    if ((ring.match(/<li>/g) || []).length !== 3) bad(id, 'ringkasan harus 3 poin');
    if (!/<pre class="run"><code>/.test(html) && !/```|<pre><code class="sql"/.test(html) && !/<pre/.test(html)) bad(id, 'butuh minimal satu contoh (blok kode)');
    if (!c.starter || !c.solution || !c.test) { bad(id, 'latihan (starter/solution/test) tidak lengkap'); continue; }
    const ok = py(c.solution + '\n' + c.test + '\n');
    if (!ok.ok) bad(id, 'SOLUSI tidak lulus tes: ' + ok.err);
    const ng = py(c.starter + '\n' + c.test + '\n');
    if (ng.ok) bad(id, 'kode awal sudah lulus tes (latihan tidak bermakna)');
    let n = 0;
    for (const m of html.matchAll(/<pre class="run"><code>([\s\S]*?)<\/code><\/pre>/g)) {
      n++;
      const r = py(unesc(m[1]));
      if (!r.ok) bad(id, `contoh kode #${n} error: ` + r.err);
    }
  } else if (it.b.jenis === 'ujian') {
    const q = c.quiz;
    if (!Array.isArray(q) || q.length < 5 || q.length > 10) { bad(id, 'ujian harus 5-10 soal'); continue; }
    const pos = new Set();
    q.forEach((s, i) => {
      if (!s.q || !Array.isArray(s.options) || s.options.length !== 4) bad(id, `soal ${i + 1}: harus 4 opsi`);
      else if (new Set(s.options).size !== 4) bad(id, `soal ${i + 1}: ada opsi kembar`);
      if (!(s.answer >= 0 && s.answer <= 3)) bad(id, `soal ${i + 1}: kunci tidak valid`);
      if (!s.why || s.why.length < 20) bad(id, `soal ${i + 1}: penjelasan kurang`);
      pos.add(s.answer);
    });
    if (pos.size < 3) bad(id, 'posisi kunci terlalu seragam');
    if (c.test !== '') bad(id, 'ujian tidak boleh punya tes kode');
  } else if (it.b.jenis === 'submission') {
    for (const kata of ['Deskripsi tugas', 'Langkah pengerjaan', 'Kriteria penilaian', 'Contoh hasil yang diharapkan']) if (!html.includes(kata)) bad(id, 'submission: bagian "' + kata + '" tidak ada');
    if (html.replace(/<[^>]+>/g, '').length < 800) bad(id, 'submission: terlalu pendek');
  } else if (it.b.jenis === 'kuis coding') {
    for (const kata of ['Deskripsi tugas', 'Contoh input dan output', 'Kriteria lolos', 'Penjelasan solusi']) if (!html.includes(kata)) bad(id, 'kuis coding: bagian "' + kata + '" tidak ada');
    let nk = 0;
    for (const m of html.matchAll(/<pre class="run"><code>([\s\S]*?)<\/code><\/pre>/g)) { nk++; const r = py(unesc(m[1])); if (!r.ok) bad(id, `contoh kode #${nk} error: ` + r.err); }
    if (!c.starter || !c.solution || !c.test) { bad(id, 'kuis coding: starter/solution/test wajib'); continue; }
    if (!py(c.solution + '\n' + c.test + '\n').ok) bad(id, 'SOLUSI tidak lulus tes');
    if (py(c.starter + '\n' + c.test + '\n').ok) bad(id, 'kode awal sudah lulus tes');
  }
}

// Kelas yang diperiksa: laporan butir kosong
const scope = [...items.values()].filter((x) => !only || x.k.id === only);
const kosong = scope.filter((x) => !MATERI[x.b.id] && !x.b.pelajaran);
console.log(`\nDiperiksa ${checked} butir berisi. Butir tanpa isi di ${only || 'semua kelas'}: ${kosong.length}/${scope.length}.`);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(fails ? `GAGAL: ${fails} masalah` : 'SEMUA LOLOS');
process.exit(fails ? 1 : 0);
