// Panel "Tanya tutor". Semua guardrail ada di server (chat_server.py); file ini hanya antarmuka.
(() => {
  const $ = (id) => document.getElementById(id);
  const MAX = 800;
  const KEEP = 20;                       // jumlah pesan terakhir per materi yang disimpan
  const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  let hist = {};                         // riwayat yang dikirim ke server: { idMateri: [{role, content}] }
  hist = window.DSStore.get('chat', {});                       // disimpan di SQLite lewat storage.js
  const saveHist = () => window.DSStore.set('chat', hist);
  const view = {};                       // tampilan per materi (termasuk penolakan & error yang tidak disimpan)
  let status = null;                     // {configured, model, ...} | {configured:false, offline:true}
  let busy = false;

  // ---------- DOM ----------
  const fab = document.createElement('button');
  fab.id = 'chatFab';
  fab.innerHTML = `${ic('chat')} Tanya tutor`;
  fab.setAttribute('aria-label', 'Buka bantuan tutor');

  const panel = document.createElement('aside');
  panel.id = 'chatPanel';
  panel.setAttribute('aria-label', 'Tanya tutor');
  panel.innerHTML = `
    <div class="cp-head"><b>${ic('chat')} Tanya tutor</b>
      <button id="chatClose" class="icon-btn" title="Tutup (Esc)" aria-label="Tutup">${ic('x')}</button></div>
    <div class="cp-ctx">Membahas: <b id="chatCtx"></b></div>
    <div class="cp-scope">Tutor hanya menjawab hal yang ada di materi aplikasi ini. Jawabannya bisa keliru, jadi cek lagi di materi.</div>
    <div class="cp-msgs" id="chatMsgs" role="log" aria-live="polite"></div>
    <div class="cp-chips" id="chatChips"></div>
    <label class="cp-share"><input type="checkbox" id="chatShare"> Sertakan kode dan output saya <small>(dikirim ke penyedia LLM)</small></label>
    <form class="cp-form" id="chatForm">
      <textarea id="chatInput" rows="2" maxlength="${MAX}" placeholder="Tanyakan bagian yang belum kamu pahami…" aria-label="Pertanyaan"></textarea>
      <button type="submit" id="chatSend" class="btn-check small">${ic('send')} Kirim</button>
    </form>
    <div class="cp-foot"><span id="chatCount">0/${MAX}</span><button id="chatClear" class="btn-text" type="button">Hapus percakapan</button></div>`;
  document.body.append(fab, panel);

  // ---------- konteks materi dari halaman ----------
  // Pelajaran aktif ditandai app.js di #lessonContent. Halaman daftar kelas dan butir "Materi segera hadir" tidak punya
  // atribut ini, sehingga tutor tidak tersedia di sana (server hanya mengenal pelajaran yang punya isi).
  const lcEl = () => $('lessonContent');
  const lessonId = () => (lcEl() && lcEl().dataset.lessonId) || null;
  const lessonTitle = () => (lcEl() && lcEl().dataset.lessonTitle) || '';
  function syncFab() {
    const on = !!lessonId();
    fab.style.display = on ? '' : 'none';
    if (!on) closeChat();
  }
  const isQuiz = () => /-ujian$/.test(lessonId() || '');
  const editorCode = () => { const el = document.querySelector('.CodeMirror'); return el && el.CodeMirror ? el.CodeMirror.getValue() : ''; };
  const outputText = () => { const o = $('output'); return !o || o.querySelector('.empty') ? '' : o.textContent.trim(); };
  const hasError = () => /Traceback|Error|Belum tepat/.test(outputText());

  // ---------- markdown ringan (aman: semua di-escape dulu) ----------
  function inline(s) {
    return s.replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?]|$)/g, '$1<i>$2</i>');
  }
  function md(src) {
    const blocks = [];
    const s = esc(src).replace(/```[\w-]*\n?([\s\S]*?)```/g, (_, c) => { blocks.push(`<pre><code>${c.replace(/\n$/, '')}</code></pre>`); return `\u0000${blocks.length - 1}\u0000`; });
    let out = '', inList = false;
    for (const ln of s.split('\n')) {
      const li = ln.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
      if (li) { if (!inList) { out += '<ul>'; inList = true; } out += `<li>${inline(li[1])}</li>`; continue; }
      if (inList) { out += '</ul>'; inList = false; }
      if (!ln.trim()) continue;
      out += /^\u0000\d+\u0000$/.test(ln.trim()) ? ln.trim() : `<p>${inline(ln)}</p>`;
    }
    if (inList) out += '</ul>';
    return out.replace(/\u0000(\d+)\u0000/g, (_, i) => blocks[+i]);
  }

  // ---------- tampilan ----------
  function items() {
    const id = lessonId();
    if (!id) return [];
    if (!view[id]) view[id] = (hist[id] || []).map((m) => ({ role: m.role === 'user' ? 'user' : 'bot', text: m.content }));
    return view[id];
  }
  function setupCard() {
    if (status && status.offline) {
      return `<div class="cp-setup"><b>Tidak terhubung ke server aplikasi</b><p>Jalankan aplikasi lewat <code>start.bat</code> (jangan membuka <code>index.html</code> langsung) agar fitur tutor tersedia.</p></div>`;
    }
    return `<div class="cp-setup"><b>Tutor AI belum aktif</b>
      <ol><li>Di folder aplikasi, salin <code>.env.example</code> menjadi <code>.env</code>.</li>
      <li>Isi <code>VERBOO_API_KEY=</code> dengan key dari dasbor Verboo Code. Model dipilih otomatis; untuk melihat pilihannya jalankan <code>python list_models.py</code>.</li>
      <li>Tutup lalu jalankan ulang <code>start.bat</code>.</li></ol>
      <p>Key hanya dibaca server di komputermu dan tidak pernah dikirim ke browser.</p></div>`;
  }
  function render() {
    const box = $('chatMsgs'), list = items();
    $('chatCtx').textContent = lessonTitle();
    let h = '';
    if (status && !status.configured) h += setupCard();
    else if (!list.length) {
      h += `<div class="cp-hello"><b>Ada yang belum jelas?</b><p>Tanyakan apa saja tentang <i>${esc(lessonTitle())}</i>: konsep, arti istilah, cara kerja kode, atau pesan error. Untuk tugas dan ujian, aku memberi petunjuk, bukan jawaban langsung.</p></div>`;
    }
    for (const m of list) {
      if (m.role === 'user') h += `<div class="cp-msg user"><p>${esc(m.text).replace(/\n/g, '<br>')}</p></div>`;
      else h += `<div class="cp-msg ${m.role}">${m.role === 'bot' ? md(m.text) : `<p>${esc(m.text)}</p>`}</div>`;
    }
    if (busy) h += `<div class="cp-msg bot typing" aria-label="Tutor sedang mengetik"><span></span><span></span><span></span></div>`;
    box.innerHTML = h;
    box.scrollTop = box.scrollHeight;
    renderChips();
    syncControls();
  }
  function renderChips() {
    const ready = status && status.configured && !busy;
    const chips = isQuiz()
      ? ['Konsep apa yang perlu kuulang?', 'Jelaskan istilah yang sering keliru di modul ini']
      : ['Jelaskan dengan cara lain', 'Beri contoh sederhana', 'Beri petunjuk tugas (tanpa jawaban)'];
    if (hasError()) chips.unshift('Kenapa kode saya error?');
    $('chatChips').innerHTML = ready ? chips.map((c) => `<button type="button" class="chip-q">${esc(c)}</button>`).join('') : '';
    $('chatChips').querySelectorAll('.chip-q').forEach((b) => { b.onclick = () => send(b.textContent); });
  }
  function syncControls() {
    const ok = status && status.configured;
    const v = $('chatInput').value;
    $('chatInput').disabled = !ok || busy;
    $('chatSend').disabled = !ok || busy || !v.trim();
    $('chatCount').textContent = `${v.length}/${MAX}`;
  }

  // ---------- kirim ----------
  async function refreshStatus() {
    try {
      const r = await fetch('/api/chat/status', { headers: { Accept: 'application/json' } });
      status = r.ok ? await r.json() : { configured: false, offline: true };
    } catch { status = { configured: false, offline: true }; }
    render();
  }

  async function send(text) {
    text = (text || '').trim();
    const id = lessonId();
    if (!text || busy || !id || !(status && status.configured)) return;
    const list = items();
    list.push({ role: 'user', text });
    busy = true; $('chatInput').value = '';
    render();
    const share = $('chatShare').checked;
    const body = {
      lessonId: id, message: text.slice(0, MAX), history: (hist[id] || []).slice(-6),
      context: share ? { code: editorCode(), output: outputText() } : null,
    };
    let res = null, fail = null;
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      let data = null;
      try { data = await r.json(); } catch { /* bukan JSON */ }
      if (data && data.ok) res = data;
      else fail = (data && data.error) || `Server menjawab dengan kode ${r.status}.`;
    } catch { fail = 'Tidak bisa menghubungi server aplikasi. Pastikan start.bat masih berjalan.'; }
    busy = false;
    if (fail) {
      list.push({ role: 'error', text: fail });
      $('chatInput').value = text;      // kembalikan agar bisa dikirim ulang
    } else if (!res.in_scope) {
      list.push({ role: 'refused', text: res.answer });   // tidak disimpan di riwayat agar tidak mempengaruhi giliran berikutnya
    } else {
      list.push({ role: 'bot', text: res.answer });
      hist[id] = ((hist[id] || []).concat([{ role: 'user', content: text }, { role: 'assistant', content: res.answer }])).slice(-KEEP);
      saveHist();
    }
    render();
    $('chatInput').focus();
  }

  // ---------- buka / tutup ----------
  const notesPanel = () => $('notesPanel');
  function openChat() {
    if (notesPanel()) notesPanel().classList.remove('open');
    panel.classList.add('open'); document.body.classList.add('chat-open');
    render();
    if (!status || !status.configured) refreshStatus();
    setTimeout(() => $('chatInput').focus(), 0);
  }
  function closeChat() { panel.classList.remove('open'); document.body.classList.remove('chat-open'); }

  fab.onclick = openChat;
  $('chatClose').onclick = closeChat;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeChat(); });
  $('chatForm').onsubmit = (e) => { e.preventDefault(); send($('chatInput').value); };
  $('chatInput').oninput = syncControls;
  $('chatInput').onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send($('chatInput').value); } };
  $('chatClear').onclick = () => {
    const id = lessonId();
    if (!id || !confirm('Hapus percakapan untuk materi ini?')) return;
    delete hist[id]; delete view[id]; saveHist(); render();
  };
  const shareSaved = window.DSStore.get('chat-share', 1);       // 1 = ya (bawaan), 0 = tidak; data lama berupa "0"/"1" ikut terbaca
  $('chatShare').checked = !(shareSaved === 0 || shareSaved === '0' || shareSaved === false);
  $('chatShare').onchange = () => window.DSStore.set('chat-share', $('chatShare').checked ? 1 : 0);

  // ganti materi -> perbarui; buka panel Catatan -> tutup tutor (tidak boleh bertumpuk)
  const lc = $('lessonContent');
  if (lc) new MutationObserver(() => { syncFab(); if (panel.classList.contains('open')) render(); })
    .observe(lc, { childList: true, attributes: true, attributeFilter: ['data-lesson-id'] });
  syncFab();
  if (notesPanel()) new MutationObserver(() => { if (notesPanel().classList.contains('open')) closeChat(); }).observe(notesPanel(), { attributes: true, attributeFilter: ['class'] });
})();
