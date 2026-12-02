// Tes data silabus. Membaca tests/ui/silabus.txt dengan parser SENDIRI lalu membandingkannya dengan data/kelas.js.
// Jalankan:  node tests/ui/data.test.js   (tanpa dependensi)
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const APP = path.resolve(__dirname, '..', '..');
global.window = {};
for (const f of fs.readdirSync(path.join(APP, 'lessons')).sort()) require(path.join(APP, 'lessons', f));
require(path.join(APP, 'data', 'kelas.js'));
const { KELAS, MATERI_LEPAS, CURRICULUM } = window;

let n = 0;
const ok = (cond, msg) => { assert.ok(cond, 'GAGAL: ' + msg); n++; console.log('ok  -', msg); };

// ---- parser silabus independen
const expected = [];
for (const line of fs.readFileSync(path.join(__dirname, 'silabus.txt'), 'utf8').split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
  const [head, rest] = line.split(' — ');
  if (/^Kelas/.test(head)) {
    const p = rest.match(/^(.*) \((\w+), (\d+) jam, (\d+) modul\):$/);
    expected.push({ no: +head.split(' ')[1], nama: p[1], level: p[2], jam: +p[3], nModul: +p[4], modul: [] });
  } else {
    const nomor = +head.split(' ')[1];
    const judul = head.replace(/^Modul \d+ /, '');
    const parts = rest.split(', ');
    const menit = +parts.pop().replace(' menit', '').replace(/\./g, '');
    const c = { artikel: 0, 'kuis coding': 0, ujian: 0, submission: 0 };
    parts.forEach((x) => { const [num, ...nm] = x.split(' '); c[nm.join(' ')] += +num; });
    expected[expected.length - 1].modul.push({ nomor, judul, menit, c });
  }
}

ok(expected.length === 7 && KELAS.length === 7, '7 kelas');
ok(expected.reduce((a, k) => a + k.modul.length, 0) === 69, 'silabus berisi 69 modul (8+6+14+11+10+9+11)');

KELAS.forEach((k, i) => {
  const e = expected[i];
  assert.strictEqual(k.id, 'k' + e.no); assert.strictEqual(k.nama, e.nama); assert.strictEqual(k.level, e.level);
  assert.strictEqual(k.jam, e.jam); assert.strictEqual(k.modul.length, e.nModul); assert.strictEqual(e.modul.length, e.nModul);
  k.modul.forEach((m, j) => {
    const em = e.modul[j];
    const tag = `${k.id} modul ${em.nomor}`;
    assert.strictEqual(m.nomor, em.nomor, tag + ' nomor'); assert.strictEqual(m.judul, em.judul, tag + ' judul');
    assert.strictEqual(m.menit, em.menit, tag + ' menit');
    const cnt = { artikel: 0, 'kuis coding': 0, ujian: 0, submission: 0 };
    m.butir.forEach((b) => { cnt[b.jenis]++; });
    assert.deepStrictEqual(cnt, em.c, tag + ' jumlah butir per jenis');
    assert.strictEqual(m.butir.reduce((a, b) => a + b.menit, 0), m.menit, tag + ' jumlah durasi butir == total modul');
    const order = m.butir.map((b) => ['artikel', 'kuis coding', 'ujian', 'submission'].indexOf(b.jenis));
    assert.deepStrictEqual(order, [...order].sort((a, b) => a - b), tag + ' urutan jenis');
    m.butir.forEach((b, x) => {
      assert.strictEqual(b.id, `${k.id}-m${m.nomor}-b${x + 1}`, tag + ' id butir');
      assert.ok(Number.isInteger(b.menit) && b.menit >= 1, tag + ' durasi bulat >= 1');
      assert.ok(typeof b.judul === 'string' && b.judul.length > 0, tag + ' judul');
    });
  });
});
ok(true, 'setiap kelas: nama, level, jam, urutan dan judul modul, nomor, menit modul sama dengan silabus');
ok(true, 'setiap modul: jumlah butir per jenis sesuai silabus, durasi butir berjumlah TEPAT total modul, urutan artikel > kuis > ujian');

KELAS.forEach((k) => assert.strictEqual(k.menit, k.modul.reduce((a, m) => a + m.menit, 0)));
ok(KELAS.every((k) => k.id === 'k7' || k.menit === k.jam * 60), 'total menit kelas 1-6 == jam x 60');
ok(KELAS[6].menit === 6575 && KELAS[6].jam === 110, 'Kelas 7: menit dihitung dari modul (6.575), label jam tetap 110');

const all = KELAS.flatMap((k) => k.modul.flatMap((m) => m.butir));
ok(all.length === 522, 'total 522 butir');
ok(new Set(all.map((b) => b.id)).size === 522, 'id butir unik');
const byJenis = (j) => all.filter((b) => b.jenis === j).length;
ok(byJenis('artikel') === 451 && byJenis('kuis coding') === 9 && byJenis('ujian') === 57 && byJenis('submission') === 5, 'komposisi: 451 artikel, 9 kuis coding, 57 ujian, 5 submission');

// ---- pemetaan pelajaran lama
const lessons = CURRICULUM.flatMap((m) => m.lessons);
ok(lessons.length === 32, '32 pelajaran lama tidak berkurang');
const mapped = all.filter((b) => b.pelajaran);
ok(mapped.length === 4, '4 butir berisi pelajaran lama');
const want = { 'py-1': 'k3-m2-b7', 'py-2': 'k3-m6-b6', 'py-3': 'k3-m5-b5', 'py-4': 'k3-m8-b5' };
ok(mapped.every((b) => want[b.pelajaran] === b.id && b.jenis === 'kuis coding'), 'py-1->M2, py-2->M6, py-3->M5, py-4->M8 pada slot kuis coding');
ok(mapped.every((b) => lessons.some((l) => l.id === b.pelajaran)), 'semua id pelajaran yang dipetakan ada di lessons/*.js');
ok(mapped.every((b) => b.judul === lessons.find((l) => l.id === b.pelajaran).title), 'judul butir = judul pelajaran asli');
ok(all.filter((b) => !b.pelajaran).every((b) => b.perkiraan === true), 'butir placeholder ditandai perkiraan');

ok(MATERI_LEPAS.length === 28 && new Set(MATERI_LEPAS).size === 28, '28 materi lepas, tanpa duplikat');
ok(MATERI_LEPAS.every((id) => !mapped.some((b) => b.pelajaran === id)), 'materi lepas tidak tumpang tindih dengan yang dipetakan');
const union = new Set([...MATERI_LEPAS, ...mapped.map((b) => b.pelajaran)]);
ok(union.size === 32 && lessons.every((l) => union.has(l.id)), 'dipetakan + lepas = 32 pelajaran, tak ada yang hilang');

console.log(`\nSEMUA LOLOS (${n} pemeriksaan)`);
