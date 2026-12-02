// Timer Pomodoro: fokus -> istirahat pendek, setiap N sesi fokus -> istirahat panjang.
// State disimpan di SQLite lewat storage.js (waktu berakhir disimpan sebagai timestamp), jadi tetap benar setelah reload.
(function () {
  const BASE_TITLE = document.title;
  const MODES = { focus: 'Fokus', short: 'Istirahat', long: 'Istirahat panjang' };
  const DEFAULTS = { focus: 25, short: 5, long: 15, every: 4, auto: false, sound: true };
  const $ = (id) => document.getElementById(id);
  const today = () => { const d = new Date(Date.now()); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const clamp = (v, a, b, d) => {
    if (v === '' || v == null) return d;            // kolom kosong / teks tidak valid -> default
    v = Math.round(+v);
    return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d;
  };

  let S;
  S = window.DSStore.get('pomo', null);
  S = Object.assign({ mode: 'focus', running: false, endAt: null, remaining: null, cycle: 0, stats: { date: today(), sessions: 0, minutes: 0 } }, S || {});
  S.settings = Object.assign({}, DEFAULTS, S.settings || {});
  const save = () => window.DSStore.set('pomo', S);
  const total = () => S.settings[S.mode] * 60;
  if (S.remaining == null) S.remaining = total();
  if (S.stats.date !== today()) S.stats = { date: today(), sessions: 0, minutes: 0 };

  // ---------- DOM ----------
  const btn = $('pomoBtn');
  const panel = document.createElement('div');
  panel.id = 'pomoPanel';
  panel.innerHTML = `
    <div class="pp-head"><b><svg class="i"><use href="#i-timer"/></svg> Pomodoro</b><button id="pomoClose" class="icon-btn" title="Tutup" aria-label="Tutup"><svg class="i"><use href="#i-x"/></svg></button></div>
    <div class="pp-tabs">${Object.keys(MODES).map((m) => `<button data-mode="${m}">${MODES[m]}</button>`).join('')}</div>
    <div class="pp-ring">
      <svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="52"/><circle class="fg" cx="60" cy="60" r="52" transform="rotate(-90 60 60)"/></svg>
      <div class="pp-center"><div class="pp-time" id="ppTime">25:00</div><div class="pp-label" id="ppLabel">Fokus</div></div>
    </div>
    <div class="pp-ctl"><button id="pomoStart" class="primary">Mulai</button><button id="pomoReset">Reset</button><button id="pomoSkip" title="Lompat ke sesi berikutnya tanpa dihitung">Lewati</button></div>
    <div class="pp-dots" id="ppDots"></div>
    <div class="pp-msg" id="ppMsg"></div>
    <div class="pp-stats">Hari ini: <b id="ppSessions">0</b> sesi fokus · <b id="ppMinutes">0</b> menit</div>
    <details class="pp-set"><summary>Pengaturan</summary>
      <div class="pp-grid">
        <label>Fokus (menit) <input type="number" id="setFocus" min="1" max="180"></label>
        <label>Istirahat (menit) <input type="number" id="setShort" min="1" max="60"></label>
        <label>Istirahat panjang (menit) <input type="number" id="setLong" min="1" max="120"></label>
        <label>Panjang setelah N sesi <input type="number" id="setEvery" min="2" max="10"></label>
      </div>
      <label class="pp-chk"><input type="checkbox" id="setAuto"> Mulai sesi berikutnya otomatis</label>
      <label class="pp-chk"><input type="checkbox" id="setSound"> Bunyi saat sesi selesai</label>
      <button id="ppResetStats" class="pp-link">Reset statistik hari ini</button>
    </details>
    <div class="pp-tip">Teknik Pomodoro: fokus penuh pada satu hal selama satu sesi, lalu istirahat sungguhan. Jauhi ponsel dan tab lain. Kalau ada hal lain yang mengganggu pikiran, catat dulu di panel Catatan dan urus setelah sesi selesai.</div>`;
  document.body.appendChild(panel);

  const R = 52, C = 2 * Math.PI * R;
  const fg = panel.querySelector('.fg');
  fg.style.strokeDasharray = C;

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  // ---------- Bunyi & notifikasi ----------
  let audio = null;
  function beep() {
    if (!S.settings.sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.28, 0.56].forEach((t, i) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = 'sine'; o.frequency.value = i === 2 ? 988 : 784;
        g.gain.setValueAtTime(0.0001, audio.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.25, audio.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + t + 0.24);
        o.connect(g); g.connect(audio.destination);
        o.start(audio.currentTime + t); o.stop(audio.currentTime + t + 0.26);
      });
    } catch (e) { /* bunyi tidak tersedia */ }
  }
  function notify(text) {
    try { if ('Notification' in window && Notification.permission === 'granted') new Notification('Pomodoro', { body: text }); } catch (e) { /* abaikan */ }
  }

  // ---------- Logika ----------
  function left() { return S.running ? Math.max(0, Math.ceil((S.endAt - Date.now()) / 1000)) : S.remaining; }

  function start() {
    if (S.running) return;
    if (S.remaining <= 0) S.remaining = total();
    S.running = true; S.endAt = Date.now() + S.remaining * 1000;
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch (e) { /* abaikan */ }
    try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) { /* abaikan */ }
    setMsg('');
    save(); render();
  }
  function pause() {
    if (!S.running) return;
    S.remaining = left(); S.running = false; S.endAt = null;
    save(); render();
  }
  function reset() { S.running = false; S.endAt = null; S.remaining = total(); setMsg(''); save(); render(); }
  function setMode(m, keepRunning) {
    S.mode = m; S.running = false; S.endAt = null; S.remaining = total();
    if (keepRunning) start(); else { save(); render(); }
  }
  function nextMode() { return S.mode !== 'focus' ? 'focus' : (S.cycle > 0 && S.cycle % S.settings.every === 0 ? 'long' : 'short'); }

  function complete(counted) {
    const wasFocus = S.mode === 'focus';
    if (wasFocus && counted) {
      if (S.stats.date !== today()) S.stats = { date: today(), sessions: 0, minutes: 0 };
      S.stats.sessions++; S.stats.minutes += S.settings.focus; S.cycle++;
    }
    // Fokus yang dilewati (tidak dihitung) selalu diikuti istirahat pendek.
    const nm = wasFocus && !counted ? 'short' : nextMode();
    if (counted) {
      const msg = wasFocus ? `Sesi fokus selesai! Saatnya ${nm === 'long' ? 'istirahat panjang' : 'istirahat'}.` : 'Istirahat selesai. Siap fokus lagi?';
      setMsg(msg); beep(); notify(msg);
      btn.classList.add('flash'); setTimeout(() => btn.classList.remove('flash'), 4000);
    }
    S.mode = nm; S.running = false; S.endAt = null; S.remaining = total();
    if (counted && S.settings.auto) start(); else { save(); render(); }
  }

  function tick() {
    if (S.running && left() <= 0) complete(true);
    else render(true);
  }

  // ---------- Tampilan ----------
  function setMsg(t) { $('ppMsg').textContent = t; }
  function render(light) {
    const rem = left(), tot = total();
    const t = fmt(rem);
    $('ppTime').textContent = t;
    $('ppLabel').textContent = MODES[S.mode];
    $('pomoTime').textContent = t;
    fg.style.strokeDashoffset = C * (1 - rem / tot);
    panel.dataset.mode = S.mode; btn.dataset.mode = S.mode;
    btn.classList.toggle('running', S.running);
    document.title = S.running ? `${t} · ${MODES[S.mode]} · ${BASE_TITLE}` : BASE_TITLE;
    if (light) return;
    $('pomoStart').textContent = S.running ? 'Jeda' : (rem < tot ? 'Lanjut' : 'Mulai');
    panel.querySelectorAll('.pp-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.mode === S.mode));
    const e = S.settings.every;
    const filled = S.mode === 'long' && S.cycle > 0 && S.cycle % e === 0 ? e : S.cycle % e;
    $('ppDots').innerHTML = Array.from({ length: e }, (_, i) => `<span class="${i < filled ? 'on' : ''}"></span>`).join('') + `<small>${filled}/${e} menuju istirahat panjang</small>`;
    $('ppSessions').textContent = S.stats.sessions; $('ppMinutes').textContent = S.stats.minutes;
    $('setFocus').value = S.settings.focus; $('setShort').value = S.settings.short; $('setLong').value = S.settings.long; $('setEvery').value = S.settings.every;
    $('setAuto').checked = S.settings.auto; $('setSound').checked = S.settings.sound;
  }

  // ---------- Event ----------
  btn.onclick = (e) => { e.stopPropagation(); panel.classList.toggle('open'); };
  $('pomoClose').onclick = () => panel.classList.remove('open');
  panel.onclick = (e) => e.stopPropagation();
  document.addEventListener('click', () => panel.classList.remove('open'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') panel.classList.remove('open'); });
  $('pomoStart').onclick = () => (S.running ? pause() : start());
  $('pomoReset').onclick = reset;
  $('pomoSkip').onclick = () => complete(false);
  panel.querySelectorAll('.pp-tabs button').forEach((b) => { b.onclick = () => setMode(b.dataset.mode); });
  $('ppResetStats').onclick = () => { S.stats = { date: today(), sessions: 0, minutes: 0 }; S.cycle = 0; save(); render(); };

  const applySettings = () => {
    const old = total();
    S.settings.focus = clamp($('setFocus').value, 1, 180, 25);
    S.settings.short = clamp($('setShort').value, 1, 60, 5);
    S.settings.long = clamp($('setLong').value, 1, 120, 15);
    S.settings.every = clamp($('setEvery').value, 2, 10, 4);
    S.settings.auto = $('setAuto').checked; S.settings.sound = $('setSound').checked;
    if (!S.running && S.remaining === old) S.remaining = total();   // timer belum berjalan: ikuti durasi baru
    save(); render();
  };
  ['setFocus', 'setShort', 'setLong', 'setEvery', 'setAuto', 'setSound'].forEach((id) => { $(id).onchange = applySettings; });

  // Jika halaman dibuka lagi setelah waktu habis, selesaikan sekali (tidak mengulang berkali-kali).
  if (S.running && left() <= 0) complete(true); else render();
  setInterval(tick, 250);
  document.addEventListener('visibilitychange', tick);
})();
