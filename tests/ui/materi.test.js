// Tes tampilan materi kelas (materi/*.js) di aplikasi sungguhan lewat jsdom: server + SQLite asli, hanya Pyodide/CodeMirror yang dipalsukan.
// Jalankan: node materi.test.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const { startServer, openApp, sleep } = require('./helpers');

const fails = [];
let passed = 0;
const ok = (c, m) => { if (c) { passed++; console.log('ok  -', m); } else { fails.push(m); console.log('GAGAL -', m); } };
const section = (t) => console.log('\n## ' + t);
const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-mat-'));
  const srv = await startServer(path.join(dir, 'b.db'));
  const A = await openApp(srv.base);
  const { w, d, $, nav } = A;
  const K1 = w.KELAS[0];
  const all = w.KELAS.flatMap((k) => k.modul.flatMap((m) => m.butir.map((b) => ({ m, b })))).filter((x) => !/^py-/.test(x.b.pelajaran));

  section('Kelas 1 sampai 7: semua butir baru berisi');
  ok(all.length === 518 && all.every((x) => x.b.pelajaran === x.b.id), 'ke-518 butir baru Kelas 1-7 terhubung ke isi materi (pelajaran = id butir)');
    ok(w.KELAS.flatMap((k) => k.modul.flatMap((m) => m.butir)).every((b) => b.pelajaran), 'seluruh 522 butir Kelas 1-7 punya isi (tidak ada placeholder)');
  const lama = w.KELAS[2].modul.flatMap((m) => m.butir).filter((b) => /^py-/.test(b.pelajaran));
  ok(lama.length === 4, 'Kelas 3: 4 butir pelajaran lama (py-1..py-4) tetap terhubung ke pelajaran lama');
  ok(all.every((x) => x.b.judul === (x.b.jenis === 'ujian' ? x.b.judul : x.b.judul)) && w.DS.LESSONS.filter((l) => /^k[1-7]-/.test(l.id)).every((l) => l.title === all.find((x) => x.b.id === l.id).b.judul), 'judul butir tidak diubah');
  const card = d.querySelector('.kc[data-kelas="k1"]');
  ok(/0\/50 materi tersedia selesai/.test(text(card)) && card.querySelector('.bar i').style.width === '0%', 'kartu Kelas 1: 0/50 selesai, bar 0%');
  ok(/7 kelas, 522 materi tersedia/.test(text($('totalProgress'))), 'ringkasan: 7 kelas, 522 materi tersedia (518 baru + 4 lama)');
  const card2 = d.querySelector('.kc[data-kelas="k2"]');
  ok(/0\/44 materi tersedia selesai/.test(text(card2)), 'kartu Kelas 2: 0/44 selesai');
  ok(/0\/91 materi tersedia selesai/.test(text(d.querySelector('.kc[data-kelas="k3"]'))), 'kartu Kelas 3: 0/91 selesai');

  section('Setiap butir bisa dibuka dan lengkap');
  const problems = [];
  for (const { b } of all) {
    await nav('#/butir/' + b.id);
    const lc = $('lessonContent');
    const body = text(lc);
    if (lc.dataset.lessonId !== b.id) problems.push(b.id + ': lessonId');
    if (/Materi segera hadir/.test(body)) problems.push(b.id + ': masih placeholder');
    if (text(lc.querySelector('h2')) !== b.judul) problems.push(b.id + ': judul');
    if (d.body.classList.contains('no-code')) problems.push(b.id + ': panel kode tersembunyi');
    if (b.jenis === 'artikel') {
      if (!/Tujuan belajar/.test(body) || !lc.querySelector('.note') || !/Ringkasan/.test(body) || !/Coba sendiri/.test(body)) problems.push(b.id + ': format artikel');
      if (!lc.querySelector('pre.run .run-example')) problems.push(b.id + ': tombol contoh kode tidak terpasang');
      if (!$('checkBtn') || $('checkBtn').style.display === 'none') problems.push(b.id + ': tombol Periksa Jawaban');
    } else if (b.jenis === 'kuis coding') {
      if (!/Deskripsi tugas/.test(body) || !/Contoh input dan output/.test(body) || !/Kriteria lolos/.test(body) || !lc.querySelector('details')) problems.push(b.id + ': format kuis coding');
      if (!$('checkBtn') || $('checkBtn').style.display === 'none' || !$('hintBtn')) problems.push(b.id + ': tombol kuis coding');
    } else if (b.jenis === 'submission') {
      if (!/Deskripsi tugas/.test(body) || !/Langkah pengerjaan/.test(body) || !/Kriteria penilaian/.test(body) || !/Contoh hasil yang diharapkan/.test(body)) problems.push(b.id + ': format submission');
      if (!$('checkBtn') || $('checkBtn').style.display === 'none') problems.push(b.id + ': tombol Periksa Jawaban submission');
    } else {
      const n = w.DS.LESSONS.find((l) => l.id === b.id).quiz.length;
      if (lc.querySelectorAll('.quiz-q').length !== n) problems.push(b.id + ': jumlah soal');
      if ([...lc.querySelectorAll('.quiz-q')].some((q) => q.querySelectorAll('.quiz-opt').length !== 4)) problems.push(b.id + ': opsi bukan 4');
    }
  }
  ok(problems.length === 0, 'ke-518 butir terbuka: judul, format, tombol contoh kode, dan soal ujian benar' + (problems.length ? ' :: ' + problems.slice(0, 4).join(' | ') : ''));

  section('Kode tersimpan dari versi materi lama tidak dimuat');
  {
    const Lb = w.DS.LESSONS.find((l) => l.id === 'k1-m0-b2');
    await fetch(srv.base + '/api/state', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ops: [
      { ns: 'code', k: 'k1-m0-b1', v: 'print("kode versi lama")' },
      { ns: 'code', k: 'k1-m0-b2', v: { s: 'sidik-lama', c: 'print("starter lama")' } },
    ] }) });
    const B = await openApp(srv.base);
    await B.nav('#/butir/k1-m0-b1');
    ok(B.t.cm === B.w.DS.LESSONS.find((l) => l.id === 'k1-m0-b1').starter, 'kode lama tanpa sidik diganti kode awal materi terbaru');
    await B.nav('#/butir/k1-m0-b2');
    ok(B.t.cm === Lb.starter, 'kode dengan sidik starter lama diganti kode awal materi terbaru');
    ok(B.w.DS.kodeTersimpan('k1-m0-b2') === Lb.starter, 'DS.kodeTersimpan mengembalikan starter terbaru');
    B.dom.window.close();
  }
  section('Latihan dan penyimpanan');
  await nav('#/butir/k1-m0-b1');
  const L = w.DS.LESSONS.find((l) => l.id === 'k1-m0-b1');
  ok(A.t.cm === L.starter, 'editor berisi kode awal latihan');
  A.t.failTest = true; $('checkBtn').click(); await sleep(60);
  ok(/Belum tepat/.test(text($('output'))) && !(await A.state()).done, 'Periksa Jawaban salah: tidak ditandai selesai');
  A.t.failTest = false; $('checkBtn').click(); await sleep(60);
  ok(/Benar! Tugas selesai\. \+10 XP/.test(text($('output'))), 'Periksa Jawaban benar: pesan sukses + 10 XP');
  ok(((await A.state()).done || {})['k1-m0-b1'] === true, 'selesai tersimpan di SQLite');
  await nav('#/kelas');
  const c2 = d.querySelector('.kc[data-kelas="k1"]');
  ok(/1\/50 materi tersedia selesai/.test(text(c2)) && c2.querySelector('.bar i').style.width === '2%' && text(c2.querySelector('.kc-row .pill')) === 'Sedang berjalan', 'kartu Kelas 1: 1/50, bar 2%, sedang berjalan');
  ok(/1\/522/.test(text(d.querySelector('#totalProgress .kv-total-n'))), 'total 1/522 (hanya materi kelas)');

  section('Ujian');
  await nav('#/butir/k1-m1-b8');
  ok($('checkBtn').style.display === 'none' && $('lessonContent').querySelectorAll('.quiz-q').length === 10, 'ujian Modul 1: 10 soal, tombol Periksa disembunyikan');
  ok(w.DS.kindOf(w.DS.LESSONS.find((l) => l.id === 'k1-m1-b8')) === 'quiz', 'dikenali sebagai ujian (20 XP)');

  section('Navigasi dalam Kelas 1');
  await nav('#/butir/k1-m0-b1');
  ok($('prevBtn').disabled && !$('nextBtn').disabled, 'butir pertama: sebelumnya nonaktif');
  $('nextBtn').click(); await sleep(60);
  ok(w.location.hash === '#/butir/k1-m0-b2', 'berikutnya membuka butir 2');
  await nav('#/butir/k1-m7-b2');
  ok(!$('prevBtn').disabled && $('nextBtn').disabled, 'butir terakhir Kelas 1: berikutnya nonaktif');
  await nav('#/kelas/k1');
  const mods = [...d.querySelectorAll('.mod')];
  ok(mods.length === 8 && !d.querySelector('.mod-p.soon') && !d.querySelector('.it .pill.soon'), 'detail Kelas 1: 8 modul, tidak ada label "Segera hadir"');

  ok(A.errors.length === 0, 'tidak ada error JavaScript' + (A.errors.length ? ' :: ' + A.errors.slice(0, 3).join(' | ') : ''));
  await srv.stop();
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`\n${fails.length ? 'GAGAL' : 'SEMUA LOLOS'}: ${passed} lolos, ${fails.length} gagal`);
  if (fails.length) { console.log(fails.map((x) => ' - ' + x).join('\n')); process.exit(1); }
  process.exit(0);
})().catch((e) => { console.error('TES BERHENTI:', e); process.exit(2); });
