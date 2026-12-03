// Audit tingkat kesulitan latihan per kelas: berapa yang meminta menulis fungsi, memakai pandas/sklearn, atau hanya menulis kueri SQL.
const fs = require('fs');
const path = require('path');
global.window = global;
const root = path.join(__dirname, '..');
require(path.join(root, 'data/kelas.js'));
require(path.join(root, 'materi/helper.js'));
require(path.join(root, 'materi/sql.js'));
for (const f of fs.readdirSync(path.join(root, 'materi')).sort()) if (/^k\d-m\d+\.js$/.test(f)) require(path.join(root, 'materi', f));
const kelas = process.argv[2];
for (const k of KELAS) {
  if (kelas && k.id !== kelas) continue;
  const n = { total: 0, def: 0, sql: 0, pandas: 0, sklearn: 0, kelas: 0 };
  const contoh = [];
  for (const m of k.modul) for (const b of m.butir) {
    const c = MATERI[b.id];
    if (!c || !['artikel', 'kuis coding'].includes(b.jenis)) continue;
    n.total++;
    const s = c.solution || '';
    if (/^query = /m.test(s)) n.sql++;
    else if (/\bdef \w+\(/.test(s)) n.def++;
    if (/pandas|pd\./.test(s)) n.pandas++;
    if (/sklearn/.test(s)) n.sklearn++;
    if (/\bclass \w+/.test(s)) n.kelas++;
    if (kelas) contoh.push(`${b.id} | ${b.judul} | ${(c.html.match(/<h3>Coba sendiri<\/h3>\s*([\s\S]*)$/) || [])[1]?.replace(/<[^>]+>/g, '').slice(0, 110)}`);
  }
  console.log(`${k.id} ${k.nama}: ${n.total} latihan | tulis fungsi ${n.def} | kueri SQL ${n.sql} | pakai pandas ${n.pandas} | sklearn ${n.sklearn} | class ${n.kelas}`);
  if (kelas) console.log(contoh.join('\n'));
}
