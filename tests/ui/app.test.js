// Tes antarmuka sistem kelas (jsdom). Jalankan:  cd tests/ui && npm install && node app.test.js
// Memuat index.html + skrip lokal dengan urutan yang sama seperti di browser; Python dan CodeMirror dipalsukan.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { startServer, openApp: openApp0, sleep } = require('./helpers');
// Tes antarmuka ini mensimulasikan Kelas 4-7 tanpa isi supaya jalur 'Materi segera hadir' tetap teruji. Isi asli semua kelas diuji di materi.test.js.
const openApp = (base, o = {}) => openApp0(base, { blockMateri: /materi\/k[4-7]-/, ...o });

const fails = [];
let passed = 0;
const ok = (cond, msg) => { if (cond) { passed++; console.log('ok  -', msg); } else { fails.push(msg); console.log('GAGAL -', msg); } };
const section = (t) => console.log('\n## ' + t);

(async () => {
  const SEED = { 'ds-done': JSON.stringify({ 'py-1': true, 'py-3': true, 'np-1': true }), 'ds-current': JSON.stringify('py-3') };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-ui-'));
  const dbPath = path.join(dir, 'belajar.db');
  const srv = await startServer(dbPath);
  const A = await openApp(srv.base, { seed: SEED });
  A.st = A.t; A.ran = A.t.ran;
  const SS = async (ns) => ((await A.state())[ns] || {});
  const { w, d, $, nav, view } = A;
  const KELAS = w.KELAS, DS = w.DS;
  const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

  // =====================================================================
  section('Fase 2: daftar kelas');
  ok(view() === 'kelas', 'halaman awal = daftar kelas');
  const cards = [...d.querySelectorAll('.kc')];
  ok(cards.length === 7, '7 kartu kelas');
  ok(cards.every((c, i) => text(c.querySelector('h2')) === KELAS[i].nama), 'nama kelas sesuai dan berurutan');
  ok(cards.every((c, i) => text(c.querySelector('.pill.lv')) === KELAS[i].level), 'level tiap kelas tampil (Dasar/Pemula/Menengah/Mahir)');
  ok(cards.every((c, i) => text(c.querySelector('.kc-meta')).startsWith(`${KELAS[i].modul.length} modul · ${KELAS[i].jam} jam · `)), 'kartu: jumlah modul dan durasi (jam)');
  ok(/91 butir/.test(text(cards[2])) && /14 modul · 60 jam/.test(text(cards[2])), 'Kelas 3: 14 modul, 60 jam, 91 butir');
  ok(/110 jam/.test(text(cards[6])), 'Kelas 7 menampilkan label 110 jam seperti di silabus');
  ok(cards.every((c) => c.tagName === 'A' && /^#\/kelas\/k\d$/.test(c.getAttribute('href')) && !c.hasAttribute('aria-disabled') && !c.hasAttribute('disabled')), 'semua kelas terbuka (tautan biasa, tidak ada kunci)');
  ok(cards.every((c) => c.querySelector('.bar') && c.querySelector('.pill[class*=st-], .pill.st-belum, .pill')), 'tiap kartu punya progress bar dan status');
  const st = (i) => text(cards[i].querySelector('.kc-row .pill'));
  ok(st(2) === 'Sedang berjalan' && [0, 1, 3, 4, 5, 6].every((i) => st(i) === 'Belum mulai'), 'status: Kelas 3 sedang berjalan (py-1, py-3 selesai), lainnya belum mulai');
  ok(/2\/91 materi tersedia selesai/.test(text(cards[2])) && cards[2].querySelector('.bar i').style.width === '2%', 'Kelas 3: 2 dari 91 materi tersedia selesai, bar 2%');
  ok(/Belum ada materi interaktif/.test(text(cards[3])) && cards[3].querySelector('.bar i').style.width === '0%', 'kelas tanpa materi interaktif: bar kosong, bukan 100% atau palsu');
  ok(/3\/213/.test(text(d.querySelector('#totalProgress .kv-total-n'))), 'progres total di daftar kelas: 3/213 (np-1 ikut terhitung; 50 butir Kelas 1 kini berisi)');
  ok(/522 butir di 7 kelas/.test(text($('totalProgress'))) && /185 butir sudah berisi materi, 28 pelajaran/.test(text($('totalProgress'))), 'ringkasan silabus: 522 butir, 185 berisi materi, 28 lepas');
  ok(/3\/213/.test(text($('progressText'))), 'progres di header: 3/213');
  ok($('resumeBtn') && /#\/butir\/k3-m5-b5$/.test($('resumeBtn').getAttribute('href')) && /Perulangan/.test(text($('resumeBtn'))), '"Lanjutkan" membawa ke pelajaran terakhir (py-3 -> butir Kelas 3 Modul 5)');
  const lepasLink = d.querySelector('.kv-lepas');
  ok(lepasLink && lepasLink.getAttribute('href') === '#/lepas' && /28 pelajaran/.test(text(lepasLink)), 'tautan "Materi lepas" (28 pelajaran)');
  ok(d.getElementById('chatFab').style.display === 'none', 'tombol tutor tersembunyi di daftar kelas');

  // =====================================================================
  section('Fase 2: detail kelas');
  cards[2].click(); await sleep(60);
  ok(view() === 'detail' && w.location.hash === '#/kelas/k3', 'klik kartu membuka detail Kelas 3');
  ok(text(d.querySelector('.kd-info h1')) === 'Memulai Pemrograman dengan Python', 'judul kelas');
  const mods = [...d.querySelectorAll('.mod')];
  const K3 = KELAS[2];
  ok(mods.length === 14 && mods.every((m, i) => text(m.querySelector('.mod-t b')) === K3.modul[i].judul), '14 modul, judul dan urutan sesuai silabus');
  ok(mods.every((m, i) => m.querySelectorAll('.mod-items > li').length === K3.modul[i].butir.length), 'jumlah butir per modul sesuai silabus');
  ok(mods.every((m, i) => text(m.querySelector('.mod-t small')) === `${K3.modul[i].butir.length} butir · ${K3.modul[i].menit >= 60 ? Math.floor(K3.modul[i].menit / 60) + ' j' + (K3.modul[i].menit % 60 ? ' ' + (K3.modul[i].menit % 60) + ' mnt' : '') : K3.modul[i].menit + ' mnt'}`), 'durasi tiap modul tampil');
  const open0 = mods.filter((m) => m.classList.contains('open'));
  ok(open0.length === 1 && open0[0].dataset.m === '5', 'hanya modul butir terakhir dibuka (Modul 5) yang terbuka awalnya');
  const h5 = open0[0].querySelector('.mod-h');
  ok(h5.getAttribute('aria-expanded') === 'true' && !open0[0].querySelector('.mod-items').hidden, 'modul terbuka: aria-expanded dan daftar tampil');
  h5.click();
  ok(!open0[0].classList.contains('open') && open0[0].querySelector('.mod-items').hidden && h5.getAttribute('aria-expanded') === 'false', 'klik header menutup modul');
  h5.click();
  ok(open0[0].classList.contains('open'), 'klik lagi membuka kembali');
  mods[2].querySelector('.mod-h').click();
  const rows2 = [...mods[2].querySelectorAll('a.it')];
  ok(rows2.length === 10 && rows2.slice(0, 6).every((r) => text(r.querySelector('.it-t')).length > 0 && /Artikel/.test(text(r.querySelector('.it-j')))), 'Modul 2: 6 butir artikel dahulu');
  ok(rows2.every((r) => /^~(\d+ j( \d+ mnt)?|\d+ mnt)$/.test(text(r.querySelector('.it-m')))), 'tiap butir menampilkan durasi (~ = perkiraan)');
  const py1Row = mods[2].querySelector('a.it[data-id="k3-m2-b7"]');
  ok(py1Row && /Variabel & tipe data/.test(text(py1Row)) && /Interaktif/.test(text(py1Row)) && /Kuis coding/.test(text(py1Row)) && py1Row.classList.contains('done'), 'butir pelajaran lama: judul asli, jenis kuis coding, label Interaktif, bertanda selesai');
  ok(py1Row.querySelector('.it-i svg use').getAttribute('href') === '#i-check', 'butir selesai memakai ikon centang');
  ok(!/Segera hadir/.test(text(rows2[0])) && /Interaktif/.test(text(rows2[0])) && !rows2[0].classList.contains('done'), 'butir berisi materi baru: tidak lagi "Segera hadir", berlabel Interaktif');
  ok(rows2.slice(-1)[0].querySelector('.it-j').textContent === 'Ujian', 'butir terakhir modul = ujian');
  ok(mods.filter((m) => m.querySelector('a.it.current')).length === 1 && text(d.querySelector('a.it.current .pill.now')) === 'Sedang dibuka', 'butir yang sedang berjalan ditandai (1 butir)');
  ok(d.querySelector('a.it.current').dataset.id === 'k3-m5-b5', 'penanda "Sedang dibuka" = butir terakhir dibuka');
  ok(/2\/91 materi tersedia selesai/.test(text(d.querySelector('.kd-prog'))), 'progres kelas di halaman detail');
  ok(/Lanjutkan/.test(text(d.querySelector('.kd-prog .btn-check'))) && /#\/butir\/k3-m0-b1$/.test(d.querySelector('.kd-prog .btn-check').getAttribute('href')), '"Lanjutkan" menuju materi tersedia berikutnya yang belum selesai (butir pertama yang belum selesai)');
  ok(text(d.querySelector('.crumb')).includes('Semua kelas'), 'breadcrumb ke daftar kelas');
  await nav('#/kelas/k7');
  ok(/110 jam/.test(text(d.querySelector('.kd-info'))) && /Jumlah durasi modul: 109 j 35 mnt/.test(text(d.querySelector('.kd-info'))), 'Kelas 7: label 110 jam + catatan jumlah modul 109 j 35 mnt');
  ok([...d.querySelectorAll('.mod')].length === 11 && d.querySelectorAll('.mod-p.soon').length === 11, 'Kelas 7: 11 modul, semuanya "Segera hadir"');
  await nav('#/kelas/k1');
  ok(!/Jumlah durasi modul/.test(text(d.querySelector('.kd-info'))), 'catatan jumlah modul hanya muncul bila memang berbeda dari label');

  // =====================================================================
  section('Fase 2: halaman butir, editor, dan tombol lama');
  await nav('#/kelas/k3');
  mods[2].querySelector('.mod-h').click();
  d.querySelector('a.it[data-id="k3-m2-b7"]').click(); await sleep(60);
  ok(view() === 'belajar' && w.location.hash === '#/butir/k3-m2-b7', 'klik butir membuka halaman belajar');
  const lc = $('lessonContent');
  ok(lc.dataset.lessonId === 'py-1' && text(lc.querySelector('h2')) === 'Variabel & tipe data', 'pelajaran lama dirender: judul asli');
  ok(/Kelas 3 · Modul 2: Berinteraksi dengan Data/.test(text(lc.querySelector('.module-tag'))) && text(lc.querySelector('.crumb')).includes('Kelas 3'), 'penanda kelas/modul dan breadcrumb');
  ok(!d.body.classList.contains('no-code') && ['runBtn', 'checkBtn', 'hintBtn', 'resetBtn', 'editor', 'output'].every((id) => $(id)), 'editor dan keempat tombol ada (Jalankan, Periksa Jawaban, Solusi, Reset)');
  ok(d.querySelectorAll('#lessonContent pre.run .run-example').length === 6 && d.querySelectorAll('#lessonContent .vis').length === 1, 'isi materi utuh: 6 contoh kode + 1 visual');
  const sb = $('sidebar');
  ok(sb.querySelectorAll('.sb-mod').length === 14 && /Memulai Pemrograman dengan Python/.test(text(sb.querySelector('.sb-class'))), 'sidebar menampilkan 14 modul Kelas 3');
  ok(sb.querySelector('.sb-item.active').dataset.id === 'k3-m2-b7' && sb.querySelectorAll('.sb-mod.open').length >= 1, 'butir aktif ditandai pill, modulnya terbuka');
  ok(sb.querySelectorAll('.sb-item.done').length === 2, 'sidebar: 2 butir selesai bercentang (py-1, py-3)');
  const starter = A.st.cm;
  $('hintBtn').click(); ok(A.st.cm !== starter && /total = harga \* jumlah/.test(A.st.cm), 'Solusi mengisi editor');
  $('resetBtn').click(); ok(A.st.cm === starter, 'Reset mengembalikan kode awal');
  const n0 = A.ran.length; $('runBtn').click(); await sleep(40);
  ok(A.ran.length === n0 + 1 && A.ran[A.ran.length - 1] === starter, 'Jalankan mengirim isi editor ke Python');
  A.st.failTest = true; $('checkBtn').click(); await sleep(40);
  ok(/Belum tepat/.test(text($('output'))), 'Periksa Jawaban (salah): pesan belum tepat');
  A.st.failTest = false;
  ok((await SS('done'))['py-1'] === true, 'progres lama py-1 tetap tersimpan');
  ok($('chatFab').style.display !== 'none', 'tombol tutor muncul di pelajaran yang punya isi');

  // prev / next
  ok(!$('prevBtn').disabled && !$('nextBtn').disabled, 'tombol sebelumnya/berikutnya aktif di tengah kelas');
  $('nextBtn').click(); await sleep(40);
  ok(w.location.hash === '#/butir/k3-m2-b8', 'berikutnya = butir urutan berikutnya di kelas');
  $('prevBtn').click(); await sleep(40);
  ok(w.location.hash === '#/butir/k3-m2-b7', 'sebelumnya kembali');
  await nav('#/butir/k3-m0-b1');
  ok($('prevBtn').disabled && !$('nextBtn').disabled, 'butir pertama kelas: sebelumnya nonaktif');
  await nav('#/butir/k3-m13-b2');
  ok(!$('prevBtn').disabled && $('nextBtn').disabled, 'butir terakhir kelas: berikutnya nonaktif');

  // =====================================================================
  section('Fase 2: butir "Materi segera hadir"');
  await nav('#/butir/k4-m0-b1');
  ok(d.body.classList.contains('no-code'), 'panel kode disembunyikan (class no-code) di butir tanpa isi');
  ok(/Materi segera hadir/.test(text(lc)) && text(lc.querySelector('h2')) === w.KELAS[3].modul[0].butir[0].judul, 'placeholder: "Materi segera hadir" + judul butir');
  ok(/Artikel, sekitar 8 mnt, Kelas 4 Modul 0/.test(text(lc.querySelector('.ph'))), 'placeholder menyebut jenis, durasi perkiraan, kelas dan modul');
  ok(!lc.dataset.lessonId && lc.dataset.itemId === 'k4-m0-b1', 'butir tanpa isi tidak punya lessonId (tutor tidak aktif)');
  ok($('chatFab').style.display === 'none', 'tombol tutor tersembunyi di butir tanpa isi');
  ok(!$('notesPanel').classList.contains('open'), 'panel catatan tertutup di butir tanpa isi');
  ok(d.querySelector('#sidebar .sb-item.active').dataset.id === 'k4-m0-b1' && d.querySelector('#sidebar .sb-item.active').classList.contains('soon'), 'sidebar: butir placeholder aktif');
  d.body.classList.contains('no-code');
  await nav('#/butir/k4-m1-b12');
  ok(/Ujian Modul 1/.test(text(lc.querySelector('h2'))) && /Ujian, sekitar/.test(text(lc.querySelector('.ph'))), 'butir ujian placeholder');

  // =====================================================================
  section('Fase 3: progres');
  const before = JSON.stringify((await SS('done')));
  await nav('#/butir/k4-m0-b2');
  const mb = $('markDone');
  ok(mb && /Tandai selesai/.test(text(mb)), 'tombol "Tandai selesai" di butir tanpa isi');
  mb.click();
  ok((await SS('progress')) && (await SS('progress'))['k4-m0-b2'] === true, 'tanda selesai disimpan di ds-progress');
  ok(JSON.stringify((await SS('done'))) === before, 'ds-done (progres lama) tidak tersentuh oleh tanda di placeholder');
  ok(/Sudah ditandai/.test(text($('markDone'))) && d.querySelector('#sidebar .sb-item[data-id="k4-m0-b2"]').classList.contains('done'), 'tanda selesai tampil di tombol dan sidebar');
  await nav('#/kelas');
  const c3 = d.querySelector('.kc[data-kelas="k4"]');
  ok(/Belum ada materi interaktif/.test(text(c3)) && c3.querySelector('.bar i').style.width === '0%', 'tanda di placeholder TIDAK menaikkan bar kelas (tetap 0%)');
  ok(text(c3.querySelector('.kc-row .pill')) === 'Sedang berjalan', 'status kelas ber-tanda: sedang berjalan');
  await nav('#/butir/k4-m0-b2'); $('markDone').click();
  ok(!(await SS('progress'))['k4-m0-b2'] && /Tandai selesai/.test(text($('markDone'))), 'tanda bisa dibatalkan');
  await nav('#/butir/k4-m0-b3'); $('markDone').click();

  // selesaikan py-2 lewat Periksa Jawaban sungguhan
  await nav('#/butir/k3-m6-b6');
  ok(lc.dataset.lessonId === 'py-2', 'butir Kelas 3 Modul 6 = pelajaran List & dictionary');
  $('checkBtn').click(); await sleep(60);
  ok(/Benar! Tugas selesai\. \+10 XP/.test(text($('output'))), 'Periksa Jawaban (benar): pesan sukses + XP');
  { const dn = await SS('done'); ok(dn['py-2'] === true && ['py-1', 'py-3', 'np-1'].every((k) => dn[k] === true), 'py-2 tersimpan; py-1, py-3, np-1 tetap selesai'); } // { const dn = await SS('done'); return ['py-1', 'py-3', 'np-1'].every((k) => dn[k] === true); })(), 'py-2 tersimpan; py-1, py-3, np-1 tetap selesai');
  ok(/4\/213/.test(text($('progressText'))) && $('xpNum').textContent === '40', 'header: 4/213 dan XP 40');
  ok(d.querySelector('#sidebar .sb-item[data-id="k3-m6-b6"]').classList.contains('done'), 'sidebar: butir baru selesai bercentang');
  await nav('#/kelas');
  const c3b = d.querySelector('.kc[data-kelas="k3"]');
  ok(/3\/91 materi tersedia selesai/.test(text(c3b)) && c3b.querySelector('.bar i').style.width === '3%', 'kartu Kelas 3: 3/91, bar 3%');
  ok(/4\/213/.test(text(d.querySelector('#totalProgress .kv-total-n'))), 'progres total di daftar kelas: 4/213');
  await nav('#/kelas/k3');
  ok(d.querySelector('a.it[data-id="k3-m6-b6"]').classList.contains('done'), 'detail Kelas 3: butir selesai bercentang');
  await nav('#/kelas/k4');
  ok(d.querySelector('a.it[data-id="k4-m0-b3"]').classList.contains('marked'), 'detail Kelas 4: placeholder bertanda terlihat berbeda (marked)');

  // butir lain di kelas lain: status "sedang berjalan" bila ada tanda, tapi bar tetap kosong
  await nav('#/butir/k4-m0-b1'); $('markDone').click();
  await nav('#/kelas');
  const c1 = d.querySelector('.kc[data-kelas="k4"]');
  ok(text(c1.querySelector('.kc-row .pill')) === 'Sedang berjalan' && c1.querySelector('.bar i').style.width === '0%', 'Kelas 4: ada tanda -> sedang berjalan, bar tetap 0% (tidak menyesatkan)');
  ok(!d.querySelector('.kc .pill.st-selesai'), 'tidak ada kelas yang "selesai" selama masih ada butir tanpa isi');

  // =====================================================================
  section('Fase 3: progres bertahan setelah muat ulang');
  await A.w.DSStore.flush();
  const B = await openApp(srv.base);
  ok(B.w.localStorage.getItem('ds-progress') === null && B.w.localStorage.getItem('ds-done') === null, 'muat ulang di jendela baru: tidak ada data belajar di localStorage, semua dari SQLite');
  const cardsB = [...B.d.querySelectorAll('.kc')];
  ok(B.view() === 'kelas' && cardsB.length === 7, 'muat ulang: daftar kelas tampil');
  ok(/3\/91 materi tersedia selesai/.test(cardsB[2].textContent) && /4\/213/.test(B.d.querySelector('#totalProgress .kv-total-n').textContent), 'muat ulang: progres kelas dan total sama (3/91, 4/213)');
  await B.nav('#/kelas/k3');
  const sudah3 = B.d.querySelector('a.it[data-id="k3-m2-b7"]').classList.contains('done');
  await B.nav('#/kelas/k4');
  ok(B.d.querySelector('a.it[data-id="k4-m0-b3"]').classList.contains('marked') && sudah3, 'muat ulang: tanda placeholder dan butir selesai tetap');
  ok(JSON.stringify((await B.state()).done) === JSON.stringify((await SS('done'))), 'muat ulang: ds-done identik');

  // =====================================================================
  section('Materi lepas dan kompatibilitas 32 pelajaran');
  await nav('#/lepas');
  ok(view() === 'lepas' && d.querySelectorAll('.mod-items a.it').length === 28, 'halaman Materi lepas: 28 pelajaran');
  ok([...d.querySelectorAll('.mod')].length === 6 && /Interaktif/.test(text(d.querySelector('.mod-items a.it'))), 'dikelompokkan per modul lama (6 kelompok)');
  ok(d.querySelector('a.it[data-id="np-1"]').classList.contains('done'), 'np-1 tetap bertanda selesai');
  d.querySelector('a.it[data-id="np-2"]').click(); await sleep(60);
  ok(view() === 'belajar' && w.location.hash === '#/pelajaran/np-2' && lc.dataset.lessonId === 'np-2', 'klik pelajaran lepas membuka pelajarannya');
  ok(/Modul 2: NumPy/.test(text(lc.querySelector('.module-tag'))) && text(lc.querySelector('.crumb')).includes('Materi lepas'), 'penanda modul lama + breadcrumb Materi lepas');
  ok($('sidebar').querySelectorAll('.lesson-link').length === 28 && $('sidebar').querySelector('.lesson-link.active').dataset.id === 'np-2', 'sidebar materi lepas: 28 pelajaran, np-2 aktif');
  ok($('sidebar').querySelectorAll('.mod-card').length === 6, 'sidebar materi lepas: kartu modul lama dengan ring progres');
  await nav('#/pelajaran/py-1');
  ok(w.location.hash === '#/butir/k3-m2-b7' && lc.dataset.lessonId === 'py-1', 'tautan lama #/pelajaran/py-1 dialihkan ke butir Kelas 3');
  await nav('#/lepas'); await nav('#/pelajaran/py-5');
  ok($('prevBtn').disabled && !$('nextBtn').disabled, 'materi lepas: pelajaran pertama, sebelumnya nonaktif');
  await nav('#/pelajaran/ml-ujian');
  ok(!$('prevBtn').disabled && $('nextBtn').disabled, 'materi lepas: pelajaran terakhir, berikutnya nonaktif');
  await nav('#/kelas/k99'); ok(view() === 'kelas', 'rute tidak dikenal kembali ke daftar kelas');
  await nav('#/butir/tidak-ada'); ok(view() === 'kelas', 'butir tidak dikenal kembali ke daftar kelas');

  // semua 32 pelajaran bisa dibuka lewat router, isinya utuh, dan widget/contoh kode terpasang
  let opened = 0, problems = [];
  for (const l of DS.LESSONS) {
    await nav(DS.LESSONS && (w.KELAS.some((k) => k.modul.some((m) => m.butir.some((b) => b.pelajaran === l.id))) ? '#/butir/' + w.KELAS.flatMap((k) => k.modul.flatMap((m) => m.butir)).find((b) => b.pelajaran === l.id).id : '#/pelajaran/' + l.id));
    const tmp = d.createElement('div'); tmp.innerHTML = l.html;
    if (lc.dataset.lessonId !== l.id) problems.push(l.id + ': lessonId salah');
    if (lc.querySelectorAll('h3').length !== tmp.querySelectorAll('h3').length) problems.push(l.id + ': jumlah h3 beda');
    if (lc.querySelectorAll('.run-example').length !== tmp.querySelectorAll('pre.run').length) problems.push(l.id + ': tombol contoh kode beda');
    if (lc.querySelectorAll('.quiz-q').length !== (l.quiz ? l.quiz.length : 0)) problems.push(l.id + ': jumlah soal ujian beda');
    for (const v of lc.querySelectorAll('.vis')) {
      const body = v.querySelector('.vis-body');
      if (!body.innerHTML.trim() || /gagal dimuat/.test(body.textContent)) problems.push(l.id + ': visual ' + v.dataset.vis + ' gagal');
    }
    if (A.st.cm !== ((await SS('code'))[l.id] ?? l.starter)) problems.push(l.id + ': isi editor salah');
    if (!d.querySelector('#sidebar .active')) problems.push(l.id + ': tidak ada item aktif di sidebar');
    opened++;
  }
  ok(opened === DS.LESSONS.length && opened === 213 && problems.length === 0, `semua ${opened} pelajaran (32 lama + 181 materi Kelas 1-3) terbuka lewat router, isi utuh, widget terpasang` + (problems.length ? ' :: ' + problems.slice(0, 5).join(' | ') : ''));

  // ujian masih berfungsi di dalam kelas
  await nav('#/pelajaran/py-ujian');
  ok(lc.querySelectorAll('.quiz-q').length === 7 && $('checkBtn').style.display === 'none', 'ujian lama: 7 soal, tombol Periksa disembunyikan');

  // catatan dan tutor di dalam kelas
  await nav('#/butir/k3-m5-b5');
  $('notesBtn').click(); ok($('notesPanel').classList.contains('open') && text($('noteLesson')) === 'Perulangan & kondisi', 'catatan: panel terbuka dan membahas pelajaran aktif');
  $('noteText').value = 'catatan uji'; $('noteText').dispatchEvent(new w.Event('input')); await sleep(450);
  ok(d.querySelector('#sidebar .sb-item[data-id="k3-m5-b5"] .note-dot'), 'catatan: ikon catatan muncul di sidebar kelas');
  await nav('#/kelas'); ok(!$('notesPanel').classList.contains('open'), 'panel catatan tertutup saat keluar dari halaman belajar');

  // riwayat browser
  await nav('#/kelas'); await nav('#/kelas/k2'); await nav('#/butir/k2-m0-b1');
  w.history.back(); await sleep(60);
  ok(w.location.hash === '#/kelas/k2' && view() === 'detail', 'tombol Back kembali ke detail kelas');
  w.history.back(); await sleep(60);
  ok(w.location.hash === '#/kelas' && view() === 'kelas', 'Back lagi kembali ke daftar kelas');
  d.querySelector('.brand').click(); await sleep(40);
  ok(view() === 'kelas', 'klik judul aplikasi di header kembali ke daftar kelas');

  // server dimulai ulang: data tetap ada karena ada di file SQLite
  await srv.stop();
  const srv2 = await startServer(dbPath);
  const C = await openApp(srv2.base);
  ok(C.view() === 'kelas' && /4\/213/.test(C.d.querySelector('#totalProgress .kv-total-n').textContent), 'server dimulai ulang: progres 4/213 tetap ada');
  ok((await C.state()).done['py-2'] === true && (await C.state()).progress['k4-m0-b3'] === true, 'server dimulai ulang: py-2 dan tanda placeholder tetap di DB');

  section('Boot gagal bila penyimpanan tidak terhubung');
  const D = await openApp(srv2.base, { allowBootFail: true, fetchHook: async (u, init) => (u.pathname === '/api/state' && (!init.method || init.method === 'GET') ? { ok: false, status: 500, json: async () => ({ error: 'x' }) } : null) });
  await sleep(300);
  ok(/Penyimpanan belajar tidak terhubung/.test(D.d.body.textContent) && !D.w.DS, 'GET /api/state gagal: overlay error tampil, skrip aplikasi tidak dimuat');
  const errs = [...A.errors, ...B.errors, ...C.errors];
  ok(errs.length === 0, 'tidak ada error JavaScript selama semua skenario' + (errs.length ? ' :: ' + errs.slice(0, 3).join(' | ') : ''));

  console.log(`\n${fails.length ? 'GAGAL' : 'SEMUA LOLOS'}: ${passed} lolos, ${fails.length} gagal`);
  if (fails.length) { console.log(fails.map((f) => ' - ' + f).join('\n')); process.exit(1); }
  await srv2.stop(); fs.rmSync(dir, { recursive: true, force: true });
  process.exit(0);
})().catch((e) => { console.error('TES BERHENTI:', e); process.exit(2); });

