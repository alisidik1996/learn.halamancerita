// Pembantu tes UI: menjalankan start.py SUNGGUHAN dengan database SQLite sementara, dan memuat aplikasi di jsdom lewat HTTP
// (index.html -> storage.js -> boot.js -> skrip aplikasi). Hanya CDN (CodeMirror, Pyodide, font) yang dipalsukan.
const { JSDOM, ResourceLoader, VirtualConsole } = require('jsdom');
const { spawn } = require('child_process');
const net = require('net');
const path = require('path');

const APP = path.resolve(__dirname, '..', '..');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.on('error', reject);
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
  });
}

async function startServer(dbPath) {
  const port = await freePort();
  const env = { ...process.env, DS_PORT: String(port), DS_NO_BROWSER: '1', DS_DB_PATH: dbPath, PYTHONIOENCODING: 'utf-8',
    OPENAI_API_KEY: '', VERBOO_API_KEY: '' };               // jangan pernah memakai key milik pengguna saat tes
  const proc = spawn('python', ['start.py'], { cwd: APP, env, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  proc.stdout.on('data', (d) => { log += d; });
  proc.stderr.on('data', (d) => { log += d; });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) {
    try { const r = await fetch(base + '/api/state'); if (r.ok) break; } catch { /* belum siap */ }
    await sleep(100);
  }
  return {
    port, base, dbPath, log: () => log,
    stop: () => new Promise((resolve) => { if (proc.exitCode !== null) return resolve(); proc.once('exit', resolve); proc.kill(); }),
  };
}

// Palsu untuk CDN saja. File lokal diambil sungguhan dari server.
const CM_STUB = `window.CodeMirror = { fromTextArea() {
  const el = document.createElement('div'); el.className = 'CodeMirror';
  el.CodeMirror = { getValue: () => window.__t.cm }; document.body.appendChild(el);
  return { on() {}, getValue: () => window.__t.cm, setValue: (v) => { window.__t.cm = v; }, clearHistory() {}, refresh() {} };
} };`;
const PYO_STUB = `window.loadPyodide = async () => ({
  setStdout() {}, setStderr() {},
  runPythonAsync: async (code) => { window.__t.ran.push(code); if (window.__t.failTest && /assert/.test(code)) throw new Error('AssertionError: salah'); return null; },
  loadPackagesFromImports: async () => {}, globals: { get: () => () => ({ destroy() {} }) }, runPython: () => ({ toJs: () => [] }),
});`;

class Loader extends ResourceLoader {
  constructor(blockMateri) { super(); this.blockMateri = blockMateri; }   // blockMateri: regex berkas materi yang dikosongkan (mensimulasikan butir tanpa isi)
  fetch(url, options) {
    if (this.blockMateri && this.blockMateri.test(url)) return Promise.resolve(Buffer.from(''));
    if (/^https:\/\//.test(url)) {
      if (/codemirror\.min\.js/.test(url)) return Promise.resolve(Buffer.from(CM_STUB));
      if (/pyodide\.js/.test(url)) return Promise.resolve(Buffer.from(PYO_STUB));
      return Promise.resolve(Buffer.from(''));              // mode python, placeholder, font, css CDN
    }
    if (/\.css(\?|$)/.test(url)) return Promise.resolve(Buffer.from(''));   // tampilan tidak diuji di jsdom
    return super.fetch(url, options);
  }
}

async function waitFor(fn, ms = 8000, step = 25) {
  const end = Date.now() + ms;
  while (Date.now() < end) { try { if (fn()) return true; } catch { /* belum siap */ } await sleep(step); }
  return false;
}

// Membuka aplikasi seperti browser: dari index.html lewat HTTP. opts: { seed, hash, fetchHook, blockMateri }
async function openApp(base, opts = {}) {
  const errors = [];
  const t = { cm: '', ran: [], failTest: false };
  const calls = [];                                          // semua permintaan /api/state* yang dibuat halaman
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => errors.push('jsdomError: ' + e.message));
  vc.on('error', (...a) => errors.push('console.error: ' + a.map(String).join(' ')));
  const dom = await JSDOM.fromURL(base + '/index.html' + (opts.hash || ''), {
    runScripts: 'dangerously', resources: new Loader(opts.blockMateri), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.__t = t;
      w.confirm = () => true; w.alert = () => {};
      for (const [k, v] of Object.entries(opts.seed || {})) w.localStorage.setItem(k, v);
      w.fetch = async (url, init = {}) => {
        const u = new URL(url, w.location.href);
        if (u.pathname === '/api/chat/status') return { ok: true, status: 200, json: async () => ({ configured: false }) };
        if (u.pathname.startsWith('/api/state')) calls.push({ path: u.pathname, method: init.method || 'GET', body: init.body ? JSON.parse(init.body) : null, keepalive: !!init.keepalive });
        if (opts.fetchHook) { const r = await opts.fetchHook(u, init); if (r) return r; }
        return fetch(u, init);
      };
    },
  });
  const w = dom.window, d = w.document;
  const booted = await waitFor(() => !d.getElementById('bootMsg') && d.body.dataset.view);
  if (!booted && !opts.allowBootFail) errors.push('aplikasi tidak selesai dimuat');
  const state = async () => { await w.DSStore.flush(); const r = await fetch(base + '/api/state'); return (await r.json()).state; };
  const nav = async (hash) => { if (w.location.hash === hash) w.DS.go(hash); else w.location.hash = hash; await sleep(40); };
  return { dom, w, d, $: (id) => d.getElementById(id), t, errors, calls, state, nav, booted, view: () => d.body.dataset.view };
}

module.exports = { Loader, APP, sleep, startServer, openApp, waitFor, freePort };
