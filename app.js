(() => {
  const $ = (id) => document.getElementById(id);
  const MODULES = window.CURRICULUM;
  const LESSONS = [];
  MODULES.forEach((m, mi) => m.lessons.forEach((l) => LESSONS.push({ ...l, module: m.title, mi })));

  // Penyimpanan: SQLite di server lewat storage.js. get/set tetap sinkron (dari memori); penulisan ke server di latar belakang.
  const store = window.DSStore;
  let done = store.get('done', {});
  let saved = store.get('code', {});
  let notes = store.get('notes', {});   // { idMateri: "teks catatan" }
  let current = store.get('current', LESSONS[0].id);
  if (!LESSONS.some((l) => l.id === current)) current = LESSONS[0].id;

  let pyodide = null;
  let busy = false;

  // Pintu masuk untuk kelas.js (router, sidebar kelas, daftar kelas). Isinya diisi di akhir file ini.
  const DS = (window.DS = window.DS || {});

  // ---------- Tampilan: ikon, warna modul, streak & XP ----------
  const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
  // [warna modul, warna teks di atasnya]. Modul 5 dan 6 tidak ada di spesifikasi, dipilih agar tetap kontras.
  const MOD_COLORS = [['#58CC02', '#1F3D06'], ['#2072CE', '#FFFFFF'], ['#E4572E', '#FFFFFF'], ['#7C5CFF', '#FFFFFF'], ['#007F7F', '#FFFFFF'], ['#BE2F89', '#FFFFFF']];
  const modColor = (mi) => MOD_COLORS[mi % MOD_COLORS.length];
  const plainTitle = (t) => t.replace(/^[^\p{L}\p{N}]+/u, '');   // buang emoji di awal judul (hanya untuk tampilan)
  const kindOf = (l) => (Array.isArray(l.quiz) ? 'quiz' : /proyek/.test(l.id) ? 'project' : 'lesson');
  const xpOf = (l) => ({ quiz: 20, project: 30, lesson: 10 }[kindOf(l)]);
  const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function touchDay() {
    const days = store.get('days', []), k = dayKey();
    if (!days.includes(k)) { days.push(k); store.set('days', days.slice(-400)); }
    updateChips();
  }
  function streak() {
    const days = new Set(store.get('days', []));
    const d = new Date();
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);   // belum belajar hari ini: hitung dari kemarin
    let n = 0;
    while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function updateChips() {
    $('streakNum').textContent = streak();
    $('xpNum').textContent = LESSONS.filter((l) => done[l.id]).reduce((s, l) => s + xpOf(l), 0);
  }
  const emptyOutput = () => {
    $('output').innerHTML = `<div class="empty">${ic('code')}<b>Belum ada output</b><span>Tulis kode di editor, lalu tekan <b>Jalankan</b> untuk melihat hasilnya. Tekan <b>Periksa Jawaban</b> saat kamu merasa siap.</span></div>`;
  };

  // ---------- Editor ----------
  const cm = CodeMirror.fromTextArea($('editor'), {
    mode: 'python', theme: 'dracula', lineNumbers: true, indentUnit: 4,
    placeholder: 'Ketik kode Python di sini, mis. print("Halo!")',
    matchBrackets: true, extraKeys: {
      'Ctrl-Enter': () => run(false),
      'Cmd-Enter': () => run(false),
      Tab: (c) => (c.somethingSelected() ? c.indentSelection('add') : c.replaceSelection('    ', 'end')),
    },
  });
  // Kode tersimpan diberi sidik kode awal (starter). Bila materi diperbarui dan starter berubah, kode lama tidak dimuat lagi.
  const sidik = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36) + ':' + s.length; };
  const kodeTersimpan = (id, l) => { const v = saved[id]; return v && typeof v === 'object' && v.s === sidik(l.starter) ? v.c : l.starter; };
  DS.kodeTersimpan = (id) => { const l = LESSONS.find((x) => x.id === id); return l ? kodeTersimpan(id, l) : ''; };
  cm.on('change', () => {
    const l = LESSONS.find((x) => x.id === current);
    if (!l) return;
    const isi = cm.getValue();
    if (isi === l.starter) { if (!(current in saved)) return; delete saved[current]; }
    else saved[current] = { s: sidik(l.starter), c: isi };
    store.set('code', saved);
  });

  // ---------- Sidebar & ringkasan progres ----------
  // Isi sidebar (modul kelas atau materi lepas) dirender kelas.js lewat DS.renderSidebar.
  // Di sini hanya ringkasan progres di header (jumlah pelajaran interaktif yang selesai) dan XP/streak.
  function refreshChrome() {
    const n = LESSONS.filter((l) => done[l.id]).length;
    $('progressBar').style.width = (100 * n / LESSONS.length) + '%';
    $('progressText').innerHTML = `<b>${n}/${LESSONS.length}</b> selesai`;
    updateChips();
  }
  function renderSidebar() {
    if (DS.renderSidebar) DS.renderSidebar();
    refreshChrome();
  }

  // ---------- Lesson ----------
  // ctx (opsional, dari kelas.js): { tagHtml, color } untuk penanda kelas/modul dan warnanya.
  function openLesson(id, ctx) {
    ctx = ctx || {};
    current = id; store.set('current', id);
    const l = LESSONS.find((x) => x.id === id);
    const [mc, mink] = ctx.color || modColor(l.mi);
    document.documentElement.style.setProperty('--mc', mc);
    document.documentElement.style.setProperty('--mc-ink', mink);
    const tag = ctx.tagHtml || `<div class="module-tag">Modul ${l.mi + 1}: ${l.module}</div>`;
    const lc = $('lessonContent');
    lc.innerHTML = `${tag}<h2>${plainTitle(l.title)}</h2>${l.html}`;
    lc.dataset.lessonId = id;                       // dibaca chat.js (tutor); butir tanpa isi tidak punya atribut ini
    lc.dataset.lessonTitle = plainTitle(l.title);
    delete lc.dataset.itemId;
    document.body.classList.remove('no-code');
    $('lessonPane').scrollTop = 0;
    decorateExamples();
    mountVisuals();
    hideQuoteBtn();
    if ($('notesPanel').classList.contains('open')) renderNoteEditor();
    const isQuiz = Array.isArray(l.quiz);
    $('checkBtn').style.display = isQuiz ? 'none' : '';
    $('hintBtn').style.display = isQuiz ? 'none' : '';
    if (isQuiz) renderQuiz(l);
    cm.setValue(kodeTersimpan(id, l));
    cm.clearHistory();
    cm.refresh();                                   // panel kode mungkin baru tampil lagi setelah halaman butir tanpa editor
    $('resultHeader').textContent = 'Output';
    emptyOutput();
    if (DS.updateNav) DS.updateNav();
    renderSidebar();
  }
  $('prevBtn').onclick = () => { if (DS.step) DS.step(-1); };
  $('nextBtn').onclick = () => { if (DS.step) DS.step(1); };
  $('toggleNav').onclick = () => $('sidebar').classList.toggle('hidden');

  $('resetBtn').onclick = () => {
    if (!confirm('Kembalikan kode ke awal?')) return;
    const l = LESSONS.find((x) => x.id === current);
    cm.setValue(l.starter);
  };
  $('hintBtn').onclick = () => {
    if (!confirm('Lihat solusi? Coba dulu sendiri sebelum melihatnya.')) return;
    const l = LESSONS.find((x) => x.id === current);
    cm.setValue(l.solution);
  };

  // ---------- Output helpers ----------
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  function out(text, cls) {
    const span = document.createElement('span');
    if (cls) span.className = cls;
    span.innerHTML = esc(text) + '\n';
    $('output').appendChild(span);
    $('output').scrollTop = $('output').scrollHeight;
  }
  function cleanError(e) {
    const m = String(e.message || e);
    const i = m.indexOf('File "<exec>"');
    return (i >= 0 ? 'Traceback (most recent call last):\n  ' + m.slice(i) : m).trim();
  }

  // ---------- Python ----------
  const INIT = `
import os, warnings
os.environ["MPLBACKEND"] = "AGG"
warnings.filterwarnings("ignore", message=".*non-interactive.*")
__figs = []
def __snap(fig):
    # Simpan gambar figure (sekali saja) sebelum ditutup, agar plt.show() dan plt.close() tetap menampilkan grafik.
    import io, base64
    import matplotlib.pyplot as plt
    num = getattr(fig, "number", None)
    if num is None or not plt.fignum_exists(num) or not fig.axes:
        return
    b = io.BytesIO()
    fig.savefig(b, format="png", dpi=90, bbox_inches="tight")
    __figs.append(base64.b64encode(b.getvalue()).decode())
def __prep():
    __figs.clear()
    import matplotlib.pyplot as plt
    if getattr(plt, "_ds_tangkap", False):
        return
    import matplotlib.figure as mfig
    tutup = plt.close
    def show(*a, **k):
        for n in plt.get_fignums():
            __snap(plt.figure(n))
        tutup("all")
    def close(fig=None):
        if fig is None:
            sasaran = [plt.gcf()] if plt.get_fignums() else []
        elif fig == "all":
            sasaran = [plt.figure(n) for n in plt.get_fignums()]
        elif isinstance(fig, mfig.Figure):
            sasaran = [fig]
        elif isinstance(fig, int) and plt.fignum_exists(fig):
            sasaran = [plt.figure(fig)]
        else:
            sasaran = []
        for f in sasaran:
            __snap(f)
        return tutup() if fig is None else tutup(fig)
    plt.show, plt.close, plt._ds_tutup, plt._ds_tangkap = show, close, tutup, True
def __grab():
    import sys
    if "matplotlib.pyplot" in sys.modules:
        import matplotlib.pyplot as plt
        for n in plt.get_fignums():
            __snap(plt.figure(n))
        getattr(plt, "_ds_tutup", plt.close)("all")
    res = list(__figs)
    __figs.clear()
    return res
`;

  async function initPython() {
    try {
      pyodide = await loadPyodide();
      pyodide.setStdout({ batched: (s) => out(s) });
      pyodide.setStderr({ batched: (s) => out(s, 'err') });
      await pyodide.runPythonAsync(INIT);
      $('pyStatus').textContent = 'Python siap';
      $('pyStatus').className = 'status ready';
      setButtons(true);
      document.querySelectorAll('.run-example').forEach((b) => { b.disabled = false; });
    } catch (e) {
      $('pyStatus').textContent = 'Gagal memuat Python (cek internet)';
      $('pyStatus').className = 'status error';
      console.error(e);
    }
  }

  // ---------- Ujian (pilihan ganda) ----------
  const PASS_RATE = 0.7;
  function renderQuiz(l) {
    const scores = store.get('quiz', {});
    const box = document.createElement('div');
    box.className = 'quiz';
    let html = '';
    if (scores[l.id] !== undefined) {
      html += `<div class="note">Skor terbaikmu: <b>${scores[l.id]}%</b>. Kamu boleh mengulang.</div>`;
    }
    l.quiz.forEach((q, i) => {
      html += `<div class="quiz-q" data-i="${i}"><p><b>${i + 1}.</b> ${q.q}</p>`;
      // acak urutan pilihan; value tetap indeks asli agar penilaian benar
      const order = q.options.map((_, j) => j);
      for (let a = order.length - 1; a > 0; a--) {
        const b = Math.floor(Math.random() * (a + 1));
        [order[a], order[b]] = [order[b], order[a]];
      }
      order.forEach((j) => {
        html += `<label class="quiz-opt" data-j="${j}"><input type="radio" name="q${i}" value="${j}"> <span>${q.options[j]}</span></label>`;
      });
      html += `<div class="quiz-why"></div></div>`;
    });
    html += `<button id="quizSubmit" class="primary">Kumpulkan jawaban</button> <span id="quizResult"></span>`;
    box.innerHTML = html;
    $('lessonContent').appendChild(box);

    $('quizSubmit').onclick = () => {
      let benar = 0, kosong = 0;
      box.querySelectorAll('.quiz-q').forEach((el) => {
        const i = +el.dataset.i, q = l.quiz[i];
        const pilih = el.querySelector('input:checked');
        el.querySelectorAll('.quiz-opt').forEach((o) => o.classList.remove('right', 'wrong'));
        const why = el.querySelector('.quiz-why');
        if (!pilih) { kosong++; why.innerHTML = '<i>Belum dijawab.</i>'; return; }
        const j = +pilih.value;
        const pick = (idx) => el.querySelector(`.quiz-opt[data-j="${idx}"]`);
        if (j === q.answer) { benar++; pick(j).classList.add('right'); }
        else { pick(j).classList.add('wrong'); pick(q.answer).classList.add('right'); }
        why.innerHTML = (j === q.answer ? `${ic('check')} <b>Benar.</b> ` : `${ic('x')} <b>Kurang tepat.</b> `) + q.why;
      });
      const persen = Math.round(100 * benar / l.quiz.length);
      const lulus = persen >= PASS_RATE * 100;
      $('quizResult').innerHTML = `Skor: <b>${benar}/${l.quiz.length}</b> (${persen}%) ` +
        (kosong ? `- ${kosong} soal belum dijawab. ` : '') +
        (lulus ? '<span style="color:var(--ok)">Lulus!</span>' : `<span style="color:var(--err)">Belum lulus (minimal ${PASS_RATE * 100}%). Baca pembahasan lalu coba lagi.</span>`);
      touchDay();
      const best = Math.max(persen, scores[l.id] ?? 0);
      scores[l.id] = best; store.set('quiz', scores);
      if (lulus) { done[l.id] = true; store.set('done', done); renderSidebar(); }
    };
  }

  // Tombol "Jalankan contoh" untuk setiap <pre class="run"> di materi
  function decorateExamples() {
    $('lessonContent').querySelectorAll('pre.run').forEach((pre) => {
      // Ambil kode SEBELUM tombol ditambahkan; kalau tidak, teks tombol ikut terbaca sebagai kode Python.
      const code = (pre.querySelector('code') || pre).textContent;
      const btn = document.createElement('button');
      btn.className = 'run-example';
      btn.innerHTML = ic('play') + ' Jalankan contoh';
      btn.title = 'Hasilnya tampil di panel Output (kode di editor tidak berubah)';
      btn.disabled = !pyodide || busy;
      btn.onclick = () => execute(code, null, 'Output contoh dari materi');
      pre.appendChild(btn);
    });
  }

  // Pasang visual interaktif: <div class="vis" data-vis="nama" data-title="Judul"></div>
  function mountVisuals() {
    $('lessonContent').querySelectorAll('.vis').forEach((el) => {
      const fn = (window.VIS || {})[el.dataset.vis];
      const title = el.dataset.title || 'Visual interaktif';
      el.innerHTML = `<div class="vis-title">${ic('spark')} ${title}</div><div class="vis-body"></div>`;
      const body = el.querySelector('.vis-body');
      try {
        if (!fn) throw new Error('visual "' + el.dataset.vis + '" tidak ditemukan');
        fn(body);
      } catch (e) {
        body.innerHTML = '<span class="info">Visual gagal dimuat: ' + esc(String(e.message || e)) + '</span>';
        console.error(e);
      }
    });
  }

  const setButtons = (on) => {
    $('runBtn').disabled = !on; $('checkBtn').disabled = !on;
    document.querySelectorAll('.run-example').forEach((b) => { b.disabled = !on; });
  };

  function run(check) {
    const lesson = LESSONS.find((l) => l.id === current);
    return execute(cm.getValue(), check ? lesson.test : null, check ? 'Output (periksa jawaban)' : 'Output');
  }

  async function execute(code, test, label) {
    if (!pyodide) { $('output').innerHTML = ''; out('Python masih dimuat, tunggu sebentar…', 'info'); return; }
    if (busy) return;
    busy = true;
    touchDay();
    setButtons(false);
    $('resultHeader').textContent = label;
    $('output').innerHTML = '';
    const ns = pyodide.globals.get('dict')();
    let ok = true;
    try {
      out('Memuat paket & menjalankan…', 'info');
      await pyodide.loadPackagesFromImports(code + '\n' + (test || ''));
      // Pasang penangkap grafik sebelum kode jalan, supaya plt.show()/plt.close() tidak membuang gambarnya.
      if (/matplotlib|seaborn/.test(code)) pyodide.runPython('__prep()');
      $('output').innerHTML = '';
      await pyodide.runPythonAsync(code, { globals: ns });
    } catch (e) { ok = false; out(cleanError(e), 'err'); }

    if (ok && test) {
      try {
        await pyodide.runPythonAsync(test, { globals: ns });
        const first = !done[current];
        out('\nBenar! Tugas selesai.' + (first ? ' +' + xpOf(LESSONS.find((x) => x.id === current)) + ' XP' : ''), 'ok');
        done[current] = true; store.set('done', done); renderSidebar();
      } catch (e) {
        const m = cleanError(e).split('\n').filter(Boolean).pop();
        out('\nBelum tepat: ' + m.replace(/^AssertionError:\s*/, ''), 'err');
      }
    }
    try {
      const figs = pyodide.runPython('__grab()').toJs();
      figs.forEach((b64) => {
        const img = document.createElement('img');
        img.src = 'data:image/png;base64,' + b64;
        $('output').appendChild(img);
      });
    } catch (e) { console.error('Gagal menampilkan grafik', e); }
    ns.destroy();
    busy = false;
    setButtons(true);
  }
  $('runBtn').onclick = () => run(false);
  $('checkBtn').onclick = () => run(true);

  // ---------- Splitter ----------
  (() => {
    const sp = $('splitter'); let drag = false;
    sp.onmousedown = () => { drag = true; document.body.style.userSelect = 'none'; };
    window.onmouseup = () => { drag = false; document.body.style.userSelect = ''; cm.refresh(); };
    window.onmousemove = (e) => {
      if (!drag) return;
      const r = $('main').getBoundingClientRect();
      const w = Math.min(Math.max(e.clientX - r.left, 280), r.width - 320);
      $('lessonPane').style.flex = `0 0 ${w}px`;
    };
  })();

  // ---------- Catatan ----------
  const lessonTitle = (id) => plainTitle((LESSONS.find((l) => l.id === id) || {}).title || id);
  let noteTimer = null;

  function saveNotes() {
    Object.keys(notes).forEach((k) => { if (!(notes[k] || '').trim()) delete notes[k]; });
    store.set('notes', notes);
    updateNotesBadge();
    renderSidebar();
  }
  function updateNotesBadge() {
    const n = Object.keys(notes).filter((k) => (notes[k] || '').trim()).length;
    $('notesCount').textContent = n ? n : '';
  }
  function openNotes(tab) {
    $('notesPanel').classList.add('open');
    switchNotesTab(tab || 'cur');
  }
  function closeNotes() { $('notesPanel').classList.remove('open'); }
  function switchNotesTab(tab) {
    document.querySelectorAll('#notesPanel .ntab').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
    $('notesCur').style.display = tab === 'cur' ? '' : 'none';
    $('notesAll').style.display = tab === 'all' ? '' : 'none';
    if (tab === 'cur') renderNoteEditor(); else renderAllNotes();
  }
  function renderNoteEditor() {
    $('noteLesson').textContent = lessonTitle(current);
    $('noteText').value = notes[current] || '';
    $('noteStatus').textContent = '';
  }
  function appendToNote(text) {
    const cur = (notes[current] || '').replace(/\s+$/, '');
    notes[current] = (cur ? cur + '\n\n' : '') + text + '\n';
    saveNotes();
    if ($('notesPanel').classList.contains('open') && $('notesCur').style.display !== 'none') {
      renderNoteEditor();
      $('noteText').scrollTop = $('noteText').scrollHeight;
      $('noteStatus').textContent = 'Ditambahkan';
    }
  }
  function renderAllNotes() {
    const term = $('noteSearch').value.trim().toLowerCase();
    const items = LESSONS.filter((l) => (notes[l.id] || '').trim())
      .filter((l) => !term || (notes[l.id] + ' ' + l.title).toLowerCase().includes(term));
    if (!items.length) {
      $('noteList').innerHTML = `<div class="muted-box">${term ? 'Tidak ada catatan yang cocok.' : 'Belum ada catatan. Tulis catatan di tab "Materi ini", atau sorot teks di materi lalu klik "Simpan ke catatan".'}</div>`;
      return;
    }
    $('noteList').innerHTML = items.map((l) => {
      const t = notes[l.id].trim();
      return `<div class="note-card" data-id="${l.id}"><b>${esc(l.title)}</b><div>${esc(t.length > 220 ? t.slice(0, 220) + '…' : t)}</div></div>`;
    }).join('');
    $('noteList').querySelectorAll('.note-card').forEach((el) => {
      el.onclick = () => { if (DS.routeToLesson) DS.routeToLesson(el.dataset.id); else openLesson(el.dataset.id); switchNotesTab('cur'); };
    });
  }
  function exportNotes() {
    const ids = LESSONS.filter((l) => (notes[l.id] || '').trim());
    if (!ids.length) { alert('Belum ada catatan untuk diunduh.'); return; }
    let md = '# Catatan Belajar Data Science\n\n';
    let lastMod = -1;
    ids.forEach((l) => {
      if (l.mi !== lastMod) { md += `## ${MODULES[l.mi].title}\n\n`; lastMod = l.mi; }
      md += `### ${l.title.replace(/^[^\p{L}\p{N}]+/u, '')}\n\n${notes[l.id].trim()}\n\n`;
    });
    const url = URL.createObjectURL(new Blob([md], { type: 'text/markdown;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'catatan-data-science.md';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  $('notesBtn').onclick = () => ($('notesPanel').classList.contains('open') ? closeNotes() : openNotes('cur'));
  $('notesClose').onclick = closeNotes;
  document.querySelectorAll('#notesPanel .ntab').forEach((b) => { b.onclick = () => switchNotesTab(b.dataset.tab); });
  $('noteText').oninput = () => {
    notes[current] = $('noteText').value;
    $('noteStatus').textContent = 'Menyimpan…';
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { saveNotes(); $('noteStatus').textContent = 'Tersimpan'; }, 350);
  };
  $('noteAddCode').onclick = () => appendToNote('```python\n' + cm.getValue().replace(/\s+$/, '') + '\n```');
  $('noteClear').onclick = () => {
    if (!(notes[current] || '').trim()) return;
    if (!confirm('Hapus catatan untuk materi ini?')) return;
    delete notes[current]; saveNotes(); renderNoteEditor();
  };
  $('noteSearch').oninput = renderAllNotes;
  $('noteExport').onclick = exportNotes;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNotes(); });

  // Sorot teks di materi -> tombol "Simpan ke catatan"
  function hideQuoteBtn() { $('quoteBtn').style.display = 'none'; }
  let quoted = '';
  $('lessonPane').addEventListener('mouseup', (e) => {
    if (e.target.closest('#quoteBtn')) return;
    setTimeout(() => {
      const sel = window.getSelection();
      const text = sel ? sel.toString().trim() : '';
      if (!text || !sel.anchorNode || !$('lessonContent').contains(sel.anchorNode)) { hideQuoteBtn(); return; }
      quoted = text.length > 1500 ? text.slice(0, 1500) + '…' : text;
      const r = sel.getRangeAt(0).getBoundingClientRect();
      const b = $('quoteBtn');
      b.style.display = 'block';
      b.style.top = Math.max(60, r.top - 38) + 'px';
      b.style.left = Math.min(window.innerWidth - 190, Math.max(8, r.left)) + 'px';
    }, 0);
  });
  $('quoteBtn').onmousedown = (e) => e.preventDefault();   // jangan hilangkan sorotan sebelum diklik
  $('quoteBtn').onclick = () => {
    appendToNote(quoted.split('\n').map((l) => '> ' + l).join('\n'));
    window.getSelection().removeAllRanges();
    hideQuoteBtn();
    if (!$('notesPanel').classList.contains('open')) openNotes('cur');
  };

  Object.assign(DS, {
    LESSONS, MODULES, store, ic, plainTitle, kindOf, xpOf, modColor,
    isDone: (id) => !!done[id],
    hasNote: (id) => !!(notes[id] || '').trim(),
    currentLessonId: () => current,
    openLesson, refreshChrome, closeNotes,
    refreshEditor: () => cm.refresh(),
  });

  updateNotesBadge();
  initPython();
  if (DS.start) DS.start(); else openLesson(current);   // kelas.js menentukan halaman awal lewat hash
})();
