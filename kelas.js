// Sistem kelas: daftar kelas, detail kelas (modul + butir), halaman butir, materi lepas, router hash, dan progres butir.
// Data struktur ada di data/kelas.js. Pelajaran interaktif tetap dirender app.js (editor, tombol, ujian tidak berubah).
(() => {
  const DS = (window.DS = window.DS || {});
  const KELAS = window.KELAS || [];
  const LEPAS = window.MATERI_LEPAS || [];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
  const store = window.DSStore;      // SQLite lewat storage.js (get/set sinkron dari memori)

  // warna per kelas: [warna, warna teks di atasnya]
  const COLORS = [['#58CC02', '#1F3D06'], ['#2072CE', '#FFFFFF'], ['#E4572E', '#FFFFFF'], ['#7C5CFF', '#FFFFFF'],
    ['#007F7F', '#FFFFFF'], ['#BE2F89', '#FFFFFF'], ['#A85A00', '#FFFFFF']];
  const JENIS_ICON = { artikel: 'note', 'kuis coding': 'code', ujian: 'quiz', submission: 'flag' };
  const JENIS_LABEL = { artikel: 'Artikel', 'kuis coding': 'Kuis coding', ujian: 'Ujian', submission: 'Submission' };
  const STATUS_LABEL = { belum: 'Belum mulai', berjalan: 'Sedang berjalan', selesai: 'Selesai' };

  // ---------- indeks ----------
  const INFO = new Map();        // idButir -> { k, m, b, i }   (i = urutan dalam kelas)
  const BY_LESSON = new Map();   // idPelajaran -> idButir
  KELAS.forEach((k, ki) => {
    k.warna = COLORS[ki % COLORS.length];
    k.urut = [];
    k.modul.forEach((m) => m.butir.forEach((b) => {
      INFO.set(b.id, { k, m, b, i: k.urut.length });
      k.urut.push(b);
      if (b.pelajaran) BY_LESSON.set(b.pelajaran, b.id);
    }));
  });
  const noKelas = (k) => k.id.slice(1);
  const lepasSet = new Set(LEPAS);

  // ---------- progres ----------
  // Butir berisi pelajaran: selesai = DS.isDone(pelajaran) (ds-done, tidak berubah). Butir tanpa isi: ds-progress.
  let prog = store.get('progress', {});
  const isReal = (b) => !!b.pelajaran;
  const isDone = (b) => (isReal(b) ? DS.isDone(b.pelajaran) : !!prog[b.id]);
  function tally(items) {
    const t = { total: items.length, nReal: 0, realDone: 0, marks: 0 };
    for (const b of items) {
      if (isReal(b)) { t.nReal++; if (isDone(b)) t.realDone++; } else if (prog[b.id]) t.marks++;
    }
    return t;
  }
  // "selesai" hanya bila SEMUA butir kelas berisi materi dan selesai; tanda selesai di placeholder tidak menaikkan bar.
  const status = (t) => (t.total && t.realDone === t.total ? 'selesai' : (t.realDone || t.marks) ? 'berjalan' : 'belum');
  const pctOf = (t) => (t.nReal ? Math.round((100 * t.realDone) / t.nReal) : 0);
  const fmtM = (m) => (m >= 60 ? `${Math.floor(m / 60)} j${m % 60 ? ' ' + (m % 60) + ' mnt' : ''}` : `${m} mnt`);
  const lessonOf = (id) => DS.LESSONS.find((l) => l.id === id);
  const lessonTitle = (id) => { const l = lessonOf(id); return l ? DS.plainTitle(l.title) : id; };
  const hashForLesson = (id) => (BY_LESSON.has(id) ? '#/butir/' + BY_LESSON.get(id) : '#/pelajaran/' + id);

  // ---------- router ----------
  function parse() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
    const [a, b] = parts;
    if (a === 'kelas' && KELAS.some((k) => k.id === b)) return { view: 'detail', id: b };
    if (a === 'butir' && INFO.has(b)) return { view: 'butir', id: b };
    if (a === 'lepas') return { view: 'lepas' };
    if (a === 'pelajaran' && b && lessonOf(b)) return { view: 'pelajaran', id: b };
    return { view: 'kelas' };
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  let ctx = null;                       // konteks belajar aktif: { type: 'butir' | 'lepas', id }
  const openMods = {};                  // idKelas -> Set(nomor modul yang terbuka)

  function setView(v) {
    document.body.dataset.view = v;
    if (v === 'belajar') return;
    document.body.classList.remove('no-code');
    const lc = $('lessonContent');
    delete lc.dataset.lessonId; delete lc.dataset.lessonTitle; delete lc.dataset.itemId;
    if (DS.closeNotes) DS.closeNotes();
    $('quoteBtn').style.display = 'none';
    $('kelasView').scrollTop = 0;
  }

  function render() {
    const r = parse();
    if (r.view === 'kelas') return showList();
    if (r.view === 'detail') return showDetail(r.id);
    if (r.view === 'lepas') return showLepas();
    if (r.view === 'butir') return showButir(r.id);
    if (BY_LESSON.has(r.id)) { location.replace('#/butir/' + BY_LESSON.get(r.id)); return null; }   // pelajaran sudah punya slot kelas
    return showLepasLesson(r.id);
  }

  // ---------- potongan HTML bersama ----------
  const bar = (pct) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>`;
  const crumb = (parts) => `<nav class="crumb" aria-label="Navigasi">${parts.map((p, i) => (i ? ic('right') : '') + p).join('')}</nav>`;

  function lastRoute() {
    const l = store.get('last', null);
    if (l && l.hash && l.title) return l;
    const cur = DS.currentLessonId && DS.currentLessonId();
    return cur && lessonOf(cur) ? { hash: hashForLesson(cur), title: lessonTitle(cur) } : null;
  }
  // Butir yang terakhir dibuka. Pengguna lama (belum pernah membuka lewat kelas) memakai pelajaran terakhir ds-current bila sudah punya slot kelas.
  function lastItemId() {
    const id = store.get('lastitem', '');
    if (id && INFO.has(id)) return id;
    const cur = DS.currentLessonId && DS.currentLessonId();
    return (cur && BY_LESSON.get(cur)) || '';
  }
  function openSet(k) {
    if (!openMods[k.id]) {
      const li = INFO.get(lastItemId());
      openMods[k.id] = new Set([li && li.k === k ? li.m.nomor : k.modul[0].nomor]);
    }
    return openMods[k.id];
  }
  function nextTarget(k) {
    const b = k.urut.find((x) => isReal(x) && !isDone(x)) || k.urut[0];
    return { hash: '#/butir/' + b.id, mulai: !k.urut.some((x) => isDone(x)) };
  }

  // ---------- daftar kelas ----------
  function cardHtml(k) {
    const t = tally(k.urut), st = status(t), pct = pctOf(t);
    const prog = t.nReal ? `${t.realDone}/${t.nReal} materi tersedia selesai` : 'Belum ada materi interaktif';
    return `<a class="kc" style="--kc:${k.warna[0]};--kc-ink:${k.warna[1]}" href="#/kelas/${k.id}" data-kelas="${k.id}">
      <div class="kc-top"><span class="kc-no">Kelas ${noKelas(k)}</span><span class="pill lv">${esc(k.level)}</span></div>
      <h2>${esc(k.nama)}</h2>
      <p class="kc-meta">${k.modul.length} modul · ${k.jam} jam · ${t.total} butir</p>
      ${bar(pct)}
      <div class="kc-row"><small>${prog}</small><span class="pill st-${st}">${STATUS_LABEL[st]}</span></div>
      <span class="kc-cta">${st === 'belum' ? 'Buka kelas' : 'Lanjutkan'} ${ic('right')}</span></a>`;
  }
  function showList() {
    ctx = null; setView('kelas');
    const L = DS.LESSONS, nDone = L.filter((l) => DS.isDone(l.id)).length;
    const nItems = KELAS.reduce((a, k) => a + k.urut.length, 0);
    const last = lastRoute();
    $('kelasView').innerHTML = `<div class="kv-wrap">
      <header class="kv-hero">
        <div class="kv-intro"><h1>Pilih kelasmu</h1>
          <p>Tujuh kelas berurutan dari dasar sampai mahir. Semua kelas terbuka, jadi kamu bebas memilih urutannya.</p></div>
        <div class="kv-total" id="totalProgress">
          <div class="kv-total-n"><b>${nDone}/${L.length}</b> materi interaktif selesai</div>
          ${bar(L.length ? Math.round((100 * nDone) / L.length) : 0)}
          <small>Silabus: ${nItems} butir di ${KELAS.length} kelas. ${BY_LESSON.size} butir sudah berisi materi, ${LEPAS.length} pelajaran lain ada di Materi lepas.</small>
          ${last ? `<a class="btn-check small" id="resumeBtn" href="${esc(last.hash)}">${ic('play')} Lanjutkan: ${esc(last.title)}</a>` : ''}
        </div>
      </header>
      <div class="kv-grid">${KELAS.map(cardHtml).join('')}</div>
      <a class="kv-lepas" href="#/lepas"><b>Materi lepas</b><span>${LEPAS.length} pelajaran interaktif (NumPy, Pandas, Visualisasi, Statistik, Machine Learning, dan lainnya) yang belum punya slot di silabus kelas mana pun.</span>${ic('right')}</a>
    </div>`;
    DS.refreshChrome();
  }

  // ---------- detail kelas ----------
  function itemHtml(b, curId) {
    const done = isDone(b), cur = b.id === curId, real = isReal(b);
    const mnt = (b.perkiraan ? '~' : '') + fmtM(b.menit);
    const judul = real && lessonOf(b.pelajaran) ? lessonTitle(b.pelajaran) : b.judul;
    const stat = cur ? '<span class="pill now">Sedang dibuka</span>' : done ? '<span class="it-ok">Selesai</span>' : real ? '' : '<span class="it-soon">Segera hadir</span>';
    return `<li><a class="it${done ? (real ? ' done' : ' marked') : ''}${cur ? ' current' : ''}" href="#/butir/${b.id}" data-id="${b.id}">
      <span class="it-i">${ic(done ? 'check' : JENIS_ICON[b.jenis])}</span>
      <span class="it-t">${esc(judul)}${real ? '<span class="tag live">Interaktif</span>' : ''}</span>
      <span class="it-j">${JENIS_LABEL[b.jenis]}</span><span class="it-m">${mnt}</span><span class="it-s">${stat}</span></a></li>`;
  }
  function moduleHtml(k, m, open, curId) {
    const t = tally(m.butir);
    const prog = t.nReal ? `${t.realDone}/${t.nReal} selesai` : 'Segera hadir';
    return `<section class="mod${open ? ' open' : ''}" data-k="${k.id}" data-m="${m.nomor}">
      <button class="mod-h" type="button" aria-expanded="${open}" aria-controls="mi-${k.id}-${m.nomor}">
        <span class="mod-n">${m.nomor}</span>
        <span class="mod-t"><b>${esc(m.judul)}</b><small>${m.butir.length} butir · ${fmtM(m.menit)}</small></span>
        <span class="mod-p${t.nReal ? '' : ' soon'}">${prog}</span>${ic('right')}
      </button>
      <ol class="mod-items" id="mi-${k.id}-${m.nomor}"${open ? '' : ' hidden'}>${m.butir.map((b) => itemHtml(b, curId)).join('')}</ol>
    </section>`;
  }
  function showDetail(id) {
    ctx = null; setView('detail');
    const k = KELAS.find((x) => x.id === id);
    const t = tally(k.urut), st = status(t), pct = pctOf(t), open = openSet(k), curId = lastItemId();
    const nt = nextTarget(k);
    const sumNote = k.menit !== k.jam * 60 ? ` <small class="kd-note">Jumlah durasi modul: ${fmtM(k.menit)}</small>` : '';
    $('kelasView').innerHTML = `<div class="kv-wrap" style="--kc:${k.warna[0]};--kc-ink:${k.warna[1]}">
      ${crumb(['<a href="#/kelas">Semua kelas</a>', `<span>Kelas ${noKelas(k)}</span>`])}
      <header class="kd-head">
        <div class="kd-info">
          <div class="kc-top"><span class="kc-no">Kelas ${noKelas(k)}</span><span class="pill lv">${esc(k.level)}</span><span class="pill st-${st}">${STATUS_LABEL[st]}</span></div>
          <h1>${esc(k.nama)}</h1>
          <p class="kc-meta">${k.modul.length} modul · ${k.jam} jam · ${t.total} butir${sumNote}</p>
        </div>
        <div class="kd-prog">
          ${bar(pct)}
          <small>${t.nReal ? `${t.realDone}/${t.nReal} materi tersedia selesai` : 'Belum ada materi interaktif di kelas ini'}</small>
          <a class="btn-check small" href="${nt.hash}">${ic('play')} ${nt.mulai ? 'Mulai belajar' : 'Lanjutkan'}</a>
        </div>
      </header>
      <div class="mods">${k.modul.map((m) => moduleHtml(k, m, open.has(m.nomor), curId)).join('')}</div>
    </div>`;
    DS.refreshChrome();
  }

  // ---------- materi lepas ----------
  function showLepas() {
    ctx = null; setView('lepas');
    const groups = DS.MODULES.map((m, mi) => ({ m, mi, ls: DS.LESSONS.filter((l) => l.mi === mi && lepasSet.has(l.id)) })).filter((g) => g.ls.length);
    $('kelasView').innerHTML = `<div class="kv-wrap">
      ${crumb(['<a href="#/kelas">Semua kelas</a>', '<span>Materi lepas</span>'])}
      <header class="kd-head"><div class="kd-info"><h1>Materi lepas</h1>
        <p class="kc-meta">${LEPAS.length} pelajaran interaktif yang belum punya slot di silabus kelas mana pun. Isinya tidak berubah dan tetap bisa dipelajari.</p></div></header>
      <div class="mods">${groups.map((g) => {
        const [c, ink] = DS.modColor(g.mi), d = g.ls.filter((l) => DS.isDone(l.id)).length;
        return `<section class="mod open" style="--kc:${c};--kc-ink:${ink}"><div class="mod-h static"><span class="mod-n">${g.mi + 1}</span>
          <span class="mod-t"><b>${esc(g.m.title)}</b><small>${g.ls.length} pelajaran</small></span><span class="mod-p">${d}/${g.ls.length} selesai</span></div>
          <ol class="mod-items">${g.ls.map((l) => `<li><a class="it${DS.isDone(l.id) ? ' done' : ''}" href="#/pelajaran/${l.id}" data-id="${l.id}">
            <span class="it-i">${ic(DS.isDone(l.id) ? 'check' : DS.kindOf(l) === 'quiz' ? 'quiz' : DS.kindOf(l) === 'project' ? 'flag' : 'code')}</span>
            <span class="it-t">${esc(DS.plainTitle(l.title))}<span class="tag live">Interaktif</span></span>
            <span class="it-j">${DS.kindOf(l) === 'quiz' ? 'Ujian' : DS.kindOf(l) === 'project' ? 'Proyek' : 'Materi + latihan'}</span><span class="it-m"></span><span class="it-s"></span></a></li>`).join('')}</ol></section>`;
      }).join('')}</div></div>`;
    DS.refreshChrome();
  }

  // ---------- belajar: butir kelas ----------
  function remember(hash, title, itemId) {
    store.set('last', { hash, title });
    if (itemId) store.set('lastitem', itemId);
  }
  function showButir(id) {
    const { k, m, b } = INFO.get(id);
    ctx = { type: 'butir', id };
    setView('belajar');
    openSet(k).add(m.nomor);
    const tag = crumb(['<a href="#/kelas">Semua kelas</a>', `<a href="#/kelas/${k.id}">Kelas ${noKelas(k)}</a>`, `<span>Modul ${m.nomor}</span>`]) +
      `<div class="module-tag">Kelas ${noKelas(k)} · Modul ${m.nomor}: ${esc(m.judul)}</div>`;
    if (isReal(b)) {
      remember('#/butir/' + id, lessonTitle(b.pelajaran), id);
      DS.openLesson(b.pelajaran, { tagHtml: tag, color: k.warna });
      return;
    }
    remember('#/butir/' + id, `${b.judul} (Kelas ${noKelas(k)})`, id);
    showPlaceholder(k, m, b, tag);
  }
  function showPlaceholder(k, m, b, tag) {
    document.body.classList.add('no-code');
    document.documentElement.style.setProperty('--mc', k.warna[0]);
    document.documentElement.style.setProperty('--mc-ink', k.warna[1]);
    if (DS.closeNotes) DS.closeNotes();
    $('quoteBtn').style.display = 'none';
    const lc = $('lessonContent');
    delete lc.dataset.lessonId; delete lc.dataset.lessonTitle;
    lc.dataset.itemId = b.id;
    lc.innerHTML = `${tag}<h2>${esc(b.judul)}</h2>
      <div class="ph">${ic('note')}<b>Materi segera hadir</b>
        <p>Butir ini sudah ada di silabus (${JENIS_LABEL[b.jenis]}, ${b.perkiraan ? 'sekitar ' : ''}${fmtM(b.menit)}, Kelas ${noKelas(k)} Modul ${m.nomor}), tetapi isinya belum ditulis.</p>
        <button id="markDone" class="btn-check small" type="button"></button>
        <p class="ph-note">Tanda selesai tersimpan di butir ini, tetapi belum dihitung ke bar progres sampai butir ini punya isi.</p>
      </div>`;
    const btn = $('markDone');
    const paint = () => { btn.innerHTML = prog[b.id] ? `${ic('check')} Sudah ditandai (batalkan)` : `${ic('check')} Tandai selesai`; btn.classList.toggle('on', !!prog[b.id]); };
    paint();
    btn.onclick = () => {
      if (prog[b.id]) delete prog[b.id]; else prog[b.id] = true;
      store.set('progress', prog);
      paint(); DS.renderSidebar();
    };
    $('lessonPane').scrollTop = 0;
    DS.updateNav();
    DS.renderSidebar();
    DS.refreshChrome();
  }

  // ---------- belajar: materi lepas ----------
  function showLepasLesson(id) {
    ctx = { type: 'lepas', id };
    setView('belajar');
    const l = lessonOf(id);
    remember('#/pelajaran/' + id, lessonTitle(id), null);
    const tag = crumb(['<a href="#/kelas">Semua kelas</a>', '<a href="#/lepas">Materi lepas</a>']) +
      `<div class="module-tag">Modul ${l.mi + 1}: ${esc(l.module)}</div>`;
    DS.openLesson(id, { tagHtml: tag, color: DS.modColor(l.mi) });
  }

  // ---------- sidebar belajar ----------
  function classSidebar(info) {
    const { k, b: cur } = info, t = tally(k.urut), open = openSet(k);
    const noteDot = (b) => (isReal(b) && DS.hasNote(b.pelajaran) ? `<span class="note-dot" title="Ada catatan">${ic('note')}</span>` : '');
    return `<div class="sb-top" style="--mc:${k.warna[0]};--mc-ink:${k.warna[1]}">
        <a class="sb-back" href="#/kelas">${ic('left')} Semua kelas</a>
        <a class="sb-class" href="#/kelas/${k.id}"><span class="sb-no">Kelas ${noKelas(k)}</span><b>${esc(k.nama)}</b></a>
        ${bar(pctOf(t))}<small>${t.nReal ? `${t.realDone}/${t.nReal} materi tersedia selesai` : 'Belum ada materi interaktif'}</small>
      </div>` + k.modul.map((m) => {
      const o = open.has(m.nomor), mt = tally(m.butir);
      return `<section class="sb-mod${o ? ' open' : ''}" data-k="${k.id}" data-m="${m.nomor}" style="--mc:${k.warna[0]};--mc-ink:${k.warna[1]}">
        <button class="sb-mh" type="button" aria-expanded="${o}">
          <span class="sb-mn">${m.nomor}</span><span class="sb-mt">${esc(m.judul)}</span>
          <span class="sb-mc">${mt.nReal ? mt.realDone + '/' + mt.nReal : m.butir.length}</span>${ic('right')}</button>
        <div class="sb-items"${o ? '' : ' hidden'}>${m.butir.map((b) => {
          const done = isDone(b), cls = ['sb-item', b.id === cur.id ? 'active' : '', done ? 'done' : '', isReal(b) ? '' : 'soon'].join(' ');
          const judul = isReal(b) && lessonOf(b.pelajaran) ? lessonTitle(b.pelajaran) : b.judul;
          return `<a class="${cls}" href="#/butir/${b.id}" data-id="${b.id}"><span class="dot">${ic(done ? 'check' : JENIS_ICON[b.jenis])}</span><span class="lt">${esc(judul)}</span>${noteDot(b)}</a>`;
        }).join('')}</div></section>`;
    }).join('');
  }
  function lepasSidebar(activeId) {
    const CIRC = 2 * Math.PI * 21;
    const head = `<div class="sb-top" style="--mc:#3C3C3C;--mc-ink:#FFFFFF"><a class="sb-back" href="#/kelas">${ic('left')} Semua kelas</a>
      <a class="sb-class" href="#/lepas"><span class="sb-no">Materi lepas</span><b>${LEPAS.length} pelajaran interaktif</b></a></div>`;
    return head + DS.MODULES.map((m, mi) => {
      const [mc, ink] = DS.modColor(mi);
      const items = DS.LESSONS.filter((l) => l.mi === mi && lepasSet.has(l.id));
      if (!items.length) return '';
      const d = items.filter((l) => DS.isDone(l.id)).length, t = items.length;
      return `<section class="mod-card" style="--mc:${mc};--mc-ink:${ink}">
        <div class="mod-head"><div class="ring"><svg viewBox="0 0 48 48"><circle class="rbg" cx="24" cy="24" r="21"/><circle class="rfg" cx="24" cy="24" r="21" stroke-dasharray="${(CIRC * d / t).toFixed(1)} ${CIRC.toFixed(1)}"/></svg><b>${d}/${t}</b></div>
        <div><div class="mod-name">${esc(m.title)}</div><div class="mod-sub">${d} dari ${t} selesai</div></div></div><div class="mod-lessons">${items.map((l) => {
          const cls = ['lesson-link', l.id === activeId ? 'active' : '', DS.isDone(l.id) ? 'done' : ''].join(' ');
          const kind = DS.kindOf(l), icon = DS.isDone(l.id) ? 'check' : kind === 'quiz' ? 'quiz' : kind === 'project' ? 'flag' : 'circle';
          const note = DS.hasNote(l.id) ? `<span class="note-dot" title="Ada catatan">${ic('note')}</span>` : '';
          return `<a class="${cls}" href="#/pelajaran/${l.id}" data-id="${l.id}"><span class="dot">${ic(icon)}</span><span class="lt">${esc(DS.plainTitle(l.title))}</span>${note}</a>`;
        }).join('')}</div></section>`;
    }).join('');
  }

  // ---------- pintu masuk untuk app.js ----------
  DS.renderSidebar = () => {
    if (document.body.dataset.view !== 'belajar' || !ctx) return;
    const sb = $('sidebar');
    sb.innerHTML = ctx.type === 'butir' ? classSidebar(INFO.get(ctx.id)) : lepasSidebar(ctx.id);
    const act = sb.querySelector('.sb-item.active, .lesson-link.active');
    if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
  };
  DS.updateNav = () => {
    let prev = null, next = null;
    if (ctx && ctx.type === 'butir') {
      const { k, i } = INFO.get(ctx.id); prev = k.urut[i - 1]; next = k.urut[i + 1];
    } else if (ctx) {
      const i = LEPAS.indexOf(ctx.id); prev = LEPAS[i - 1]; next = LEPAS[i + 1];
    }
    $('prevBtn').disabled = !prev; $('nextBtn').disabled = !next;
  };
  DS.step = (dir) => {
    if (!ctx) return;
    if (ctx.type === 'butir') { const { k, i } = INFO.get(ctx.id); const b = k.urut[i + dir]; if (b) go('#/butir/' + b.id); }
    else { const id = LEPAS[LEPAS.indexOf(ctx.id) + dir]; if (id) go('#/pelajaran/' + id); }
  };
  DS.routeToLesson = (id) => go(hashForLesson(id));
  DS.go = go;
  DS.start = () => { DS.refreshChrome(); render(); };

  window.addEventListener('hashchange', render);
  // buka-tutup modul (detail kelas dan sidebar); delegasi supaya tetap bekerja setelah render ulang
  document.addEventListener('click', (e) => {
    const h = e.target.closest('.mod-h:not(.static), .sb-mh');
    if (!h) return;
    const sec = h.parentElement, k = KELAS.find((x) => x.id === sec.dataset.k);
    if (!k) return;
    const set = openSet(k), n = +sec.dataset.m, o = !set.has(n);
    if (o) set.add(n); else set.delete(n);
    sec.classList.toggle('open', o);
    h.setAttribute('aria-expanded', String(o));
    const list = sec.querySelector('.mod-items, .sb-items');
    if (list) list.hidden = !o;
  });
})();
