// Penyimpanan data belajar: SQLite di server (lewat /api/state), menggantikan localStorage.
//
// Kode lain tetap memakai get/set yang SINKRON. Caranya:
//   * saat start, seluruh data dibaca dari server ke memori (init, dipanggil boot.js sebelum skrip aplikasi dimuat);
//   * set() memperbarui memori seketika, lalu hanya entri yang BERUBAH dikirim ke server (ditunda sebentar dan
//     digabung supaya mengetik di editor tidak mengirim satu permintaan per ketukan);
//   * gagal menyimpan? Perubahan tetap di antrean, dicoba lagi otomatis dengan jeda bertahap, dan lencana
//     "Belum tersimpan" tampil di header sampai berhasil.
//
// Data lama di localStorage (kunci berawalan "ds-") diimpor SEKALI per browser, tanpa menimpa data yang sudah ada di
// SQLite. localStorage-nya sendiri TIDAK dihapus (jadi cadangan).
(() => {
  'use strict';
  // Kunci yang berisi peta {idPelajaran/idButir: nilai}: tiap entri menjadi satu baris di SQLite.
  const COLLECTIONS = new Set(['done', 'progress', 'code', 'notes', 'quiz', 'chat']);
  const MIGRATED_FLAG = 'ds-sqlite-migrated';
  const FLUSH_DELAY = 350;          // ms menunggu perubahan beruntun
  const FLUSH_MAX_WAIT = 2000;      // ms: paling lama sebuah perubahan menunggu sebelum dikirim
  const CHUNK = 200;                // operasi per permintaan (server menerima maksimal 500)
  const RETRY_START = 1000, RETRY_MAX = 15000;
  const KEEPALIVE_LIMIT = 60000;    // fetch keepalive dibatasi ~64 KB oleh browser

  const data = {};                  // ns -> { k: stringJSON }
  const queue = new Map();          // "ns\u0000k" -> { ns, k, v } | { ns, k, del: true }
  let timer = null, retryTimer = null, firstAt = 0, retryMs = 0, flushing = null, initPromise = null, status = 'ok';
  const listeners = new Set();

  const nsOf = (key) => (COLLECTIONS.has(key) ? key : 'kv');
  const bucket = (n) => data[n] || (data[n] = {});

  function emit(s, detail) {
    status = s;
    listeners.forEach((f) => { try { f(s, detail); } catch { /* pendengar tidak boleh merusak penyimpanan */ } });
    const el = typeof document !== 'undefined' && document.getElementById('saveStatus');
    if (el) {
      el.hidden = s !== 'error';
      if (s === 'error') { el.textContent = 'Belum tersimpan'; el.title = detail || 'Server penyimpanan tidak terjangkau. Mencoba lagi otomatis.'; }
    }
  }

  function load(state) {
    Object.keys(data).forEach((k) => delete data[k]);
    for (const [n, entries] of Object.entries(state || {})) {
      const b = bucket(n);
      for (const [k, v] of Object.entries(entries || {})) b[k] = JSON.stringify(v);
    }
  }

  // ---------- baca / tulis (sinkron, dari memori) ----------
  function get(key, def) {
    const n = nsOf(key);
    if (n !== 'kv') {
      const b = data[n];
      if (!b || !Object.keys(b).length) return def;
      const out = {};
      for (const [k, s] of Object.entries(b)) out[k] = JSON.parse(s);
      return out;
    }
    const s = (data.kv || {})[key];
    if (s === undefined) return def;
    const v = JSON.parse(s);
    return v === null || v === undefined ? def : v;
  }

  function enqueue(op) {
    queue.set(op.ns + '\u0000' + op.k, op);
    if (!firstAt) firstAt = Date.now();
    schedule();
  }

  function set(key, value) {
    const n = nsOf(key);
    if (n === 'kv') {
      if (value === undefined || value === null) return remove(key);
      const s = JSON.stringify(value), b = bucket('kv');
      if (b[key] === s) return;
      b[key] = s;
      enqueue({ ns: 'kv', k: key, v: JSON.parse(s) });          // salinan: perubahan objek setelah ini tidak ikut terkirim
      return;
    }
    const obj = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    const b = bucket(n), seen = new Set();
    for (const [k, v] of Object.entries(obj)) {
      if (v === undefined) continue;
      seen.add(k);
      const s = JSON.stringify(v);
      if (b[k] !== s) { b[k] = s; enqueue({ ns: n, k, v: JSON.parse(s) }); }
    }
    for (const k of Object.keys(b)) {
      if (!seen.has(k)) { delete b[k]; enqueue({ ns: n, k, del: true }); }
    }
  }

  function remove(key) {
    const n = nsOf(key);
    if (n === 'kv') {
      const b = bucket('kv');
      if (key in b) { delete b[key]; enqueue({ ns: 'kv', k: key, del: true }); }
    } else {
      set(key, {});
    }
  }

  // ---------- kirim ke server ----------
  function schedule() {
    clearTimeout(timer);
    const wait = Math.max(0, Math.min(FLUSH_DELAY, FLUSH_MAX_WAIT - (Date.now() - firstAt)));
    timer = setTimeout(() => { flush().catch(() => {}); }, wait);
  }

  function scheduleRetry() {
    retryMs = Math.min(RETRY_MAX, retryMs ? retryMs * 2 : RETRY_START);
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => { flush().catch(() => {}); }, retryMs);
  }

  async function send(ops, opts) {
    const body = JSON.stringify({ ops });
    try {
      const r = await fetch('/api/state', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body,
        keepalive: !!(opts && opts.keepalive) && body.length < KEEPALIVE_LIMIT,
      });
      if (r.ok) return 'ok';
      let msg = '';
      try { msg = (await r.json()).error || ''; } catch { /* tubuh bukan JSON */ }
      if (r.status >= 400 && r.status < 500 && r.status !== 408 && r.status !== 429) {
        console.error('[penyimpanan] ditolak server:', r.status, msg);      // permanen: mengulang tidak akan membantu
        emit('error', 'Server menolak data: ' + msg);
        return 'drop';
      }
      emit('error', `Server penyimpanan bermasalah (${r.status}). Mencoba lagi otomatis.`);
      return 'retry';
    } catch {
      emit('error', 'Server penyimpanan tidak terjangkau. Mencoba lagi otomatis.');
      return 'retry';
    }
  }

  // Kirim semua perubahan yang tertunda. Resolve true bila semuanya tersimpan.
  function flush(opts) {
    clearTimeout(timer); timer = null;
    if (flushing) return flushing.then(() => (queue.size ? flush(opts) : true));
    flushing = (async () => {
      let allOk = true, last = '';
      while (queue.size) {
        const entries = [...queue.entries()].slice(0, CHUNK);
        entries.forEach(([id]) => queue.delete(id));
        const res = last = await send(entries.map(([, op]) => op), opts);
        if (res === 'ok') { retryMs = 0; continue; }
        allOk = false;
        if (res === 'drop') continue;
        for (const [id, op] of entries) if (!queue.has(id)) queue.set(id, op);   // kembalikan, tanpa menimpa perubahan yang lebih baru
        scheduleRetry();
        break;
      }
      if (!queue.size) firstAt = 0;
      if (last === 'ok') emit('ok');
      return allOk;
    })().finally(() => { flushing = null; });
    return flushing;
  }

  // ---------- inisialisasi + migrasi dari localStorage ----------
  async function migrateLegacy() {
    let ls;
    try { ls = window.localStorage; } catch { return; }
    if (!ls || ls.getItem(MIGRATED_FLAG)) return;
    const legacy = {};
    let count = 0;
    for (let i = 0; i < ls.length; i++) {
      const full = ls.key(i);
      if (!full || !full.startsWith('ds-') || full === MIGRATED_FLAG) continue;
      let val;
      try { val = JSON.parse(ls.getItem(full)); } catch { continue; }          // bukan JSON: lewati
      if (val === null || val === undefined) continue;
      const name = full.slice(3), n = nsOf(name);
      if (n === 'kv') { (legacy.kv || (legacy.kv = {}))[name] = val; count++; }
      else if (val && typeof val === 'object' && !Array.isArray(val)) {
        for (const [k, v] of Object.entries(val)) { (legacy[n] || (legacy[n] = {}))[k] = v; count++; }
      }
    }
    if (count) {
      try {
        const r = await fetch('/api/state/import', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data: legacy }) });
        const j = r.ok ? await r.json() : null;
        if (!j || !j.ok) { console.warn('[penyimpanan] impor data lama ditunda (server menjawab ' + r.status + ')'); return; }
        load(j.state);                                                          // gabungan data server + data lama yang belum ada
        console.info(`[penyimpanan] data lama diimpor ke SQLite: ${j.imported} entri baru, ${j.skipped} sudah ada.`);
      } catch (e) { console.warn('[penyimpanan] impor data lama ditunda:', e && e.message); return; }
    }
    try { ls.setItem(MIGRATED_FLAG, '1'); } catch { /* penyimpanan browser penuh/terkunci: impor akan diulang aman (INSERT OR IGNORE) */ }
  }

  async function doInit() {
    const r = await fetch('/api/state', { headers: { Accept: 'application/json' }, cache: 'no-store' });
    if (!r.ok) throw new Error('Server penyimpanan menjawab ' + r.status);
    const j = await r.json();
    if (!j || j.ok !== true || typeof j.state !== 'object') throw new Error('Balasan server penyimpanan tidak dikenali');
    load(j.state);
    await migrateLegacy();
  }
  const init = () => initPromise || (initPromise = doInit());

  // Simpan perubahan yang tersisa saat tab ditutup/disembunyikan.
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('pagehide', () => { if (queue.size) flush({ keepalive: true }).catch(() => {}); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && queue.size) flush({ keepalive: true }).catch(() => {}); });
  }

  window.DSStore = {
    init, get, set, remove, flush,
    pending: () => queue.size,
    status: () => status,
    onStatus: (f) => { listeners.add(f); return () => listeners.delete(f); },
    snapshot: () => { const o = {}; for (const [n, b] of Object.entries(data)) { o[n] = {}; for (const [k, s] of Object.entries(b)) o[n][k] = JSON.parse(s); } return o; },
  };
})();
