// Tes lapisan penyimpanan (storage.js) terhadap server SUNGGUHAN + SQLite sementara. Jalankan: node storage.test.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const { JSDOM } = require('jsdom');
const { startServer, sleep, Loader, waitFor } = require('./helpers');

const fails = [];
let passed = 0;
const ok = (c, m) => { if (c) { passed++; console.log('ok  -', m); } else { fails.push(m); console.log('GAGAL -', m); } };
const section = (t) => console.log('\n## ' + t);
const J = (o) => JSON.stringify(o);

// Jendela tanpa boot aplikasi: hanya storage.js. net = { mode: 'ok' | 'down' | 503 | 400 }, log = permintaan POST /api/state.
async function win(base, { seed = {}, net = { mode: 'ok' } } = {}) {
  const log = [], errs = [];
  const dom = await JSDOM.fromURL(base + '/index.html', {
    runScripts: 'dangerously', resources: new Loader(), pretendToBeVisual: true,
    beforeParse(w) {
      w.__NO_AUTOBOOT__ = true;
      for (const [k, v] of Object.entries(seed)) w.localStorage.setItem(k, v);
      w.console.error = (...a) => errs.push(a.join(' '));
      w.console.info = () => {}; w.console.warn = () => {};
      w.fetch = async (url, init = {}) => {
        const u = new URL(url, w.location.href);
        if (u.pathname === '/api/state' && init.method === 'POST') {
          log.push({ body: JSON.parse(init.body), keepalive: !!init.keepalive, t: Date.now() });
          if (net.mode === 'down') throw new TypeError('fetch failed');
          if (typeof net.mode === 'number') return { ok: false, status: net.mode, json: async () => ({ error: 'uji' }) };
        } else if (net.mode === 'down' || net.mode === 'initfail') throw new TypeError('fetch failed');
        return fetch(u, init);
      };
    },
  });
  await waitFor(() => dom.window.DSStore, 5000);
  const w = dom.window;
  const server = async (b) => (await (await fetch(b + '/api/state')).json()).state;
  return { w, S: w.DSStore, log, errs, net, d: w.document, server };
}
const opsOf = (log) => log.flatMap((l) => l.body.ops);

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-st-'));
  const dbPath = path.join(dir, 'b.db');
  let srv = await startServer(dbPath);
  const B = () => srv.base;

  section('Dasar: baca/tulis, diff per entri, penggabungan');
  let a = await win(B());
  await a.S.init();
  ok(J(a.S.get('done', {})) === '{}' && a.S.get('current', 'x') === 'x' && a.S.get('days', []).length === 0, 'DB kosong: get mengembalikan nilai bawaan');
  a.S.set('done', { 'py-1': true });
  a.S.set('done', { 'py-1': true, 'py-2': true });
  a.S.set('code', { 'py-1': 'print(1)' });
  a.S.set('current', 'py-2');
  ok(a.S.pending() === 4, 'perubahan digabung per entri di antrean (py-1 ditulis dua kali = 1 op)');
  ok(a.log.length === 0, 'belum ada permintaan sebelum jeda debounce');
  await waitFor(() => a.log.length === 1, 3000);
  ok(a.log.length === 1 && a.log[0].body.ops.length === 4, 'satu permintaan berisi 4 op setelah jeda');
  ok(a.S.pending() === 0, 'antrean kosong setelah berhasil');
  a.S.set('done', { 'py-1': true, 'py-2': true });
  ok(a.S.pending() === 0, 'set nilai sama tidak menambah op');
  a.S.set('done', { 'py-1': true, 'py-2': true, 'py-3': true });
  ok(a.S.pending() === 1 && opsOf([{ body: { ops: [] } }]).length === 0, 'hanya entri yang berubah masuk antrean (1 op)');
  await a.S.flush();
  ok(a.log[1].body.ops.length === 1 && a.log[1].body.ops[0].k === 'py-3', 'yang terkirim hanya py-3');
  a.S.set('done', { 'py-1': true });
  await a.S.flush();
  const dels = opsOf(a.log.slice(2));
  ok(dels.length === 2 && dels.every((o) => o.del === true), 'entri yang hilang dari peta dikirim sebagai hapus');
  let s = await a.server(B());
  ok(J(s.done) === J({ 'py-1': true }) && s.code['py-1'] === 'print(1)' && s.kv.current === 'py-2', 'isi SQLite sesuai (done, code, kv)');
  // salinan
  const obj = { x: { n: 1 } };
  a.S.set('quiz', obj); obj.x.n = 99;
  ok(a.S.get('quiz', {}).x.n === 1, 'set menyimpan salinan (mengubah objek asal tidak berpengaruh)');
  const g1 = a.S.get('quiz', {}); g1.x.n = 5;
  ok(a.S.get('quiz', {}).x.n === 1, 'get mengembalikan salinan independen');
  a.S.set('current', null);
  ok(a.S.get('current', 'bawaan') === 'bawaan', 'set null = hapus, get memberi bawaan');
  await a.S.flush();
  s = await a.server(B());
  ok(!('current' in (s.kv || {})), 'hapus kv sampai ke SQLite');
  a.S.set('pomo', { a: [1, 2, { b: 'ÃƒÆ’Ã‚Â©' }] });
  await a.S.flush();
  ok(J((await a.server(B())).kv.pomo) === J({ a: [1, 2, { b: 'ÃƒÆ’Ã‚Â©' }] }), 'nilai kv bersarang + Unicode utuh');

  section('Bertahan lintas jendela dan restart server');
  const b = await win(B());
  await b.S.init();
  ok(J(b.S.get('done', {})) === '{"py-1":true}' && b.S.get('code', {})['py-1'] === 'print(1)', 'jendela baru membaca data dari SQLite');
  await srv.stop(); srv = await startServer(dbPath);
  const c = await win(B());
  await c.S.init();
  ok(c.S.get('done', {})['py-1'] === true && c.S.get('pomo', null).a.length === 3, 'setelah server dimulai ulang data tetap ada');

  section('Kegagalan dan percobaan ulang');
  const f = await win(B(), { net: { mode: 'ok' } });
  await f.S.init();
  f.net.mode = 'down';
  f.S.set('notes', { 'py-1': 'catatan A' });
  const r1 = await f.S.flush();
  ok(r1 === false && f.S.pending() === 1, 'server mati: flush gagal, perubahan tetap di antrean');
  ok(f.d.getElementById('saveStatus').hidden === false && /Belum tersimpan/.test(f.d.getElementById('saveStatus').textContent), 'lencana "Belum tersimpan" tampil');
  f.S.set('notes', { 'py-1': 'catatan B' });
  f.net.mode = 'ok';
  const sBefore = f.log.length;
  await waitFor(() => f.S.pending() === 0, 5000);
  ok(f.S.pending() === 0 && f.log.length > sBefore, 'server pulih: percobaan ulang otomatis berhasil');
  ok((await f.server(B())).notes['py-1'] === 'catatan B', 'nilai TERBARU yang tersimpan (bukan yang lama di antrean)');
  ok(f.d.getElementById('saveStatus').hidden === true, 'lencana hilang setelah tersimpan');
  f.net.mode = 503;
  f.S.set('uji503', { q1: 1 });
  ok((await f.S.flush()) === false && f.S.pending() === 1, 'HTTP 503: tetap di antrean untuk dicoba lagi');
  f.net.mode = 400;
  f.S.flush().catch(() => {});
  await waitFor(() => f.S.pending() === 0, 5000);
    ok(f.S.pending() === 0 && f.S.status() === 'error', 'HTTP 400 (ditolak): dibuang, tidak diulang selamanya, lencana tetap tampil');
  f.net.mode = 'ok';
  f.S.set('kv-uji', 1);
  const fr = await f.S.flush();   ok(fr === true && f.S.status() === 'ok', 'setelah itu penyimpanan normal lagi');

  const i = await win(B(), { net: { mode: 'ok' } });
  i.net.mode = 'initfail';
  let rejected = false;
  try { await i.S.init(); } catch { rejected = true; }
  ok(rejected, 'init gagal bila server tidak terjangkau (tidak diam-diam memakai data kosong)');

  section('Migrasi localStorage -> SQLite');
  const legacy = {
    'ds-done': J({ 'np-1': true, 'py-1': false }), 'ds-progress': J({ 'k1-m0-b1': true }), 'ds-code': J({ 'np-1': 'x=1' }),
    'ds-notes': J({ 'np-1': 'catatan lama' }), 'ds-quiz': J({ 'py-ujian': { s: 3 } }), 'ds-chat': J({ 'np-1': [{ r: 'u', t: 'hai' }] }),
    'ds-current': J('np-1'), 'ds-days': J(['2024-01-01']), 'ds-pomo': J({ m: 'fokus' }), 'ds-chat-share': '1',
    'ds-rusak': '{bukan json', 'lain': 'abaikan',
  };
  const m = await win(B(), { seed: legacy });
  await m.S.init();
  s = await m.server(B());
  ok(s.done['np-1'] === true && s.done['py-1'] === true, 'done: np-1 diimpor; py-1 yang SUDAH ada di DB tidak ditimpa (tetap true)');
  ok(s.progress['k1-m0-b1'] === true && s.code['np-1'] === 'x=1' && s.notes['np-1'] === 'catatan lama' && s.quiz['py-ujian'].s === 3 && s.chat['np-1'][0].t === 'hai', 'progress, code, notes, quiz, chat diimpor');
  ok(s.kv.current === 'np-1' && s.kv.days[0] === '2024-01-01' && Array.isArray(s.kv.pomo.a) && s.kv['chat-share'] === 1, 'kv (current, days, chat-share) diimpor; pomo yang sudah ada di DB tidak ditimpa');
  ok(!Object.values(s).some((x) => 'rusak' in x) && !('lain' in (s.kv || {})), 'JSON rusak dan kunci non-ds- dilewati');
  ok(m.w.localStorage.getItem('ds-sqlite-migrated') === '1', 'flag migrasi diset');
  ok(m.w.localStorage.getItem('ds-done') === legacy['ds-done'] && m.w.localStorage.getItem('ds-code') === legacy['ds-code'], 'localStorage lama TIDAK dihapus (cadangan)');
  ok(m.S.get('done', {})['np-1'] === true, 'memori klien langsung berisi data gabungan');
  const m2 = await win(B(), { seed: { ...legacy, 'ds-sqlite-migrated': '1', 'ds-done': J({ 'zzz': true }) } });
  const imports = [];
  await m2.S.init();
  ok(!(await m2.server(B())).done.zzz, 'flag sudah ada: tidak diimpor lagi');
  // impor gagal tidak memblokir boot dan diulang di muat berikutnya
  const m3 = await win(B(), { seed: { 'ds-done': J({ 'baru-1': true }) } });
  const origFetch = m3.w.fetch;
  m3.w.fetch = async (u, init) => (String(u).includes('/api/state/import') ? { ok: false, status: 500, json: async () => ({}) } : origFetch(u, init));
  await m3.S.init();
  ok(m3.w.localStorage.getItem('ds-sqlite-migrated') === null && !(await m3.server(B())).done['baru-1'], 'impor gagal: init tetap selesai, flag tidak diset (diulang nanti)');
  const m4 = await win(B(), { seed: { 'ds-done': J({ 'baru-1': true }) } });
  await m4.S.init();
  ok((await m4.server(B())).done['baru-1'] === true && m4.w.localStorage.getItem('ds-sqlite-migrated') === '1', 'muat berikutnya: impor berhasil');

  section('Simpan saat tab ditutup');
  const p = await win(B());
  await p.S.init();
  p.S.set('notes', { 'tutup': 'jangan hilang' });
  p.w.dispatchEvent(new p.w.Event('pagehide'));
  await waitFor(() => p.log.some((l) => l.keepalive), 3000);
  ok(p.log.some((l) => l.keepalive), 'pagehide mengirim dengan keepalive');
  await sleep(200);
  ok((await p.server(B())).notes.tutup === 'jangan hilang', 'data tersimpan walau belum lewat jeda debounce');

  section('Banyak data: dipecah per 200 op');
  const q = await win(B());
  await q.S.init();
  const big = {}; for (let n = 0; n < 450; n++) big['id' + n] = { n };
  q.S.set('quiz', big);
  await q.S.flush();
  ok(q.log.length >= 3 && q.log.every((l) => l.body.ops.length <= 200), '450 entri dikirim dalam >=3 permintaan, masing-masing <=200 op');
  ok(Object.keys((await q.server(B())).quiz).length >= 450, 'semua 450 entri tersimpan');

  await srv.stop();
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`\n${fails.length ? 'GAGAL' : 'SEMUA LOLOS'}: ${passed} lolos, ${fails.length} gagal`);
  if (fails.length) { console.log(fails.map((x) => ' - ' + x).join('\n')); process.exit(1); }
  process.exit(0);
})().catch((e) => { console.error('TES BERHENTI:', e); process.exit(2); });