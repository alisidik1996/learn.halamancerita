// Visual interaktif untuk materi. Dipasang lewat <div class="vis" data-vis="nama" data-title="Judul">.
(function () {
  const VIS = (window.VIS = {});
  const q = (r, s) => r.querySelector(s);
  const qa = (r, s) => [...r.querySelectorAll(s)];
  const range = (n) => [...Array(n).keys()];
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const num = (v, d = 1) => (Number.isInteger(v) ? String(v) : v.toFixed(d));
  const COL = ['#2072CE', '#FF9600', '#58CC02', '#FF4B4B', '#7C5CFF', '#4dd0e1'];

  function prng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function gauss(r) { const u = Math.max(r(), 1e-9), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function erf(x) {
    const s = Math.sign(x); x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  const pdf = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const lin = (v, a, b, c, d) => c + (v - a) / (b - a) * (d - c);

  // ============================================================ PYTHON
  VIS['var-box'] = (root) => {
    root.innerHTML = `<div class="ctl">Nama <input class="in n" value="umur" size="9"> = <input class="in v" value="25" size="14">
      <span class="muted">coba: 25 &nbsp; 1.65 &nbsp; "Ayu" &nbsp; True &nbsp; None &nbsp; Ayu (tanpa kutip)</span></div><div class="vout"></div>`;
    const n = q(root, '.n'), v = q(root, '.v'), out = q(root, '.vout');
    const kind = (s) => {
      s = s.trim();
      if (/^-?\d+$/.test(s)) return ['int', '#3b82f6', 'bilangan bulat'];
      if (/^-?(\d+\.\d*|\.\d+)$/.test(s)) return ['float', '#a855f7', 'bilangan desimal (pakai titik)'];
      if (/^(True|False)$/.test(s)) return ['bool', '#10b981', 'benar/salah'];
      if (s === 'None') return ['NoneType', '#6b7280', 'tidak ada nilai'];
      if (/^("[^"]*"|'[^']*')$/.test(s)) return ['str', '#f59e0b', 'teks (diapit kutip)'];
      return null;
    };
    const upd = () => {
      const k = kind(v.value), nm = n.value.trim() || '?';
      if (!k) {
        out.innerHTML = `<div class="warnbox">Python membaca <code>${esc(v.value)}</code> sebagai <b>nama variabel</b> bukan teks, sehingga muncul <code>NameError: name '${esc(v.value.trim())}' is not defined</code>.<br>Jika maksudmu teks, beri tanda kutip: <code>"${esc(v.value.trim())}"</code>.</div>`;
        return;
      }
      out.innerHTML = `<div class="varrow"><div class="varlabel">${esc(nm)}</div><div class="arrow">⟵ label ditempel pada</div>
        <div class="varbox" style="border-color:${k[1]}"><b>${esc(v.value.trim())}</b><span class="badge" style="background:${k[1]}">${k[0]}</span></div></div>
        <div class="cap"><code>${esc(nm)} = ${esc(v.value.trim())}</code> &nbsp;→ tipe <code>${k[0]}</code>: ${k[2]}.</div>`;
    };
    n.oninput = v.oninput = upd; upd();
  };

  VIS['list-index'] = (root) => {
    const data = [80, 90, 75, 60, 95], N = data.length;
    const opt = '<option value="">(kosong)</option>' + range(11).map((i) => `<option value="${i - 5}">${i - 5}</option>`).join('');
    root.innerHTML = `<div class="ctl"><code>nilai[</code> <select class="a">${opt}</select> <code>:</code> <select class="b">${opt}</select> <code>]</code>
      <span class="muted">Pilih awal dan akhir. Akhir tidak ikut.</span></div><div class="cells"></div><div class="cap res"></div>`;
    const A = q(root, '.a'), B = q(root, '.b');
    A.value = '1'; B.value = '4';
    const norm = (s, def) => { if (s === '') return def; let k = parseInt(s, 10); if (k < 0) k += N; return Math.min(Math.max(k, 0), N); };
    const upd = () => {
      const s = norm(A.value, 0), e = norm(B.value, N);
      q(root, '.cells').innerHTML = data.map((x, i) =>
        `<div class="cell ${i >= s && i < e ? 'on' : ''}"><small>${i}</small><b>${x}</b><small class="neg">${i - N}</small></div>`).join('');
      const sel = data.slice(s, e);
      q(root, '.res').innerHTML = `<code>nilai[${A.value}:${B.value}]</code> → <b>[${sel.join(', ')}]</b> ` +
        `<span class="muted">(angka atas = indeks, angka bawah = indeks negatif)</span>`;
    };
    A.onchange = B.onchange = upd; upd();
  };

  VIS['loop-trace'] = (root) => {
    const items = range(8).map((i) => i + 1);
    root.innerHTML = `<div class="ctl"><button class="next">Langkah berikutnya</button> <button class="reset">Ulang</button></div>
      <pre class="trace"></pre><div class="cells items"></div><div class="cap st"></div><div class="cells acc"></div>`;
    let step = 0;
    const lines = ['genap = []', 'for i in range(1, 9):', '    if i % 2 == 0:', '        genap.append(i)'];
    const draw = () => {
      const i = items[step - 1], ok = step > 0 && i % 2 === 0;
      const hl = step === 0 ? [0] : ok ? [1, 2, 3] : [1, 2];
      q(root, '.trace').innerHTML = lines.map((l, k) => `<span class="${hl.includes(k) ? 'hlline' : ''}">${esc(l)}</span>`).join('\n');
      q(root, '.items').innerHTML = items.map((x, k) => `<div class="cell ${k === step - 1 ? 'on' : k < step - 1 ? 'dim' : ''}"><b>${x}</b></div>`).join('');
      const got = items.slice(0, step).filter((x) => x % 2 === 0);
      q(root, '.st').innerHTML = step === 0 ? 'Klik <b>Langkah berikutnya</b> untuk menjalankan satu putaran loop.'
        : `Putaran ${step}: <code>i = ${i}</code> → <code>${i} % 2 == 0</code> adalah <b>${ok ? 'True → dimasukkan ke genap' : 'False → dilewati'}</b>.` +
          (step === items.length ? ' Loop selesai.' : '');
      q(root, '.acc').innerHTML = '<span class="muted">genap =</span> ' + (got.length ? got.map((x) => `<div class="cell on"><b>${x}</b></div>`).join('') : '<span class="muted">[ ] kosong</span>');
    };
    q(root, '.next').onclick = () => { step = step >= items.length ? 0 : step + 1; draw(); };
    q(root, '.reset').onclick = () => { step = 0; draw(); };
    draw();
  };

  VIS['func-flow'] = (root) => {
    // Tiga tahap: argumen masuk -> mesin (fungsi) -> hasil keluar. Hasil berubah langsung saat slider digeser.
    const F = {
      luas: { code: 'def luas_lingkaran(r):\n    return 3.14159 * r ** 2', arg: 'r', f: (x) => 3.14159 * x * x, expr: (x) => `3.14159 * ${x} ** 2` },
      kuadrat: { code: 'def kuadrat(x):\n    return x ** 2', arg: 'x', f: (x) => x * x, expr: (x) => `${x} ** 2` },
      fahrenheit: { code: 'def ke_fahrenheit(c):\n    return c * 9 / 5 + 32', arg: 'c', f: (x) => x * 9 / 5 + 32, expr: (x) => `${x} * 9 / 5 + 32` },
    };
    root.innerHTML = `<div class="ctl">Pilih fungsi: <select class="fn"><option value="luas">luas_lingkaran(r)</option><option value="kuadrat">kuadrat(x)</option><option value="fahrenheit">ke_fahrenheit(c)</option></select></div>
      <div class="ff-slider"><span>Geser argumen</span><input type="range" class="x chunky" min="0" max="20" step="1" value="3" aria-label="Nilai argumen"><b class="xv">3</b></div>
      <div class="ff-stage"></div>`;
    const arrow = '<svg class="i ff-arrow"><use href="#i-right"/></svg>';
    const upd = () => {
      const f = F[q(root, '.fn').value], x = +q(root, '.x').value;
      const y = num(+f.f(x).toFixed(5), 2);
      q(root, '.xv').textContent = x;
      q(root, '.ff-stage').innerHTML =
        `<div class="ff-col"><span class="ff-label">1. Argumen masuk</span><div class="ff-bubble in">${x}</div></div>${arrow}
         <div class="ff-col"><span class="ff-label">2. Mesin (fungsi)</span><div class="ff-machine"><pre>${esc(f.code)}</pre>
           <div class="ff-calc">${f.arg} = ${x}<br>${f.expr(x)} = ${y}</div></div></div>${arrow}
         <div class="ff-col"><span class="ff-label">3. Hasil keluar</span><div class="ff-bubble res">${y}</div></div>`;
    };
    root.oninput = upd; root.onchange = upd; upd();
  };

  VIS['comp-filter'] = (root) => {
    const data = [12, 7, 3, 18, 25, 4, 9];
    root.innerHTML = `<div class="ctl"><code>[</code><select class="ex"><option value="n">n</option><option value="n * 10">n * 10</option><option value="n ** 2">n ** 2</option></select>
      <code>for n in angka if n</code> <select class="op"><option>&gt;</option><option>&lt;</option></select>
      <input type="range" class="th" min="0" max="26" value="8"> <b class="thv"></b> <code>]</code></div><div class="cells src"></div><div class="cap code"></div><div class="cells res"></div>`;
    const upd = () => {
      const op = q(root, '.op').value, th = +q(root, '.th').value, ex = q(root, '.ex').value;
      q(root, '.thv').textContent = th;
      const pass = (x) => (op === '>' ? x > th : x < th);
      const tf = (x) => (ex === 'n' ? x : ex === 'n * 10' ? x * 10 : x * x);
      q(root, '.src').innerHTML = '<span class="muted">angka =</span> ' + data.map((x) => `<div class="cell ${pass(x) ? 'on' : 'dim'}"><b>${x}</b><small>${pass(x) ? 'lolos' : 'dibuang'}</small></div>`).join('');
      q(root, '.code').innerHTML = `<code>[${ex} for n in angka if n ${esc(op)} ${th}]</code> ↓`;
      const res = data.filter(pass).map(tf);
      q(root, '.res').innerHTML = '<span class="muted">hasil =</span> ' + (res.length ? res.map((x) => `<div class="cell on"><b>${x}</b></div>`).join('') : '<span class="muted">[ ] kosong</span>');
    };
    root.oninput = root.onchange = upd; upd();
  };

  // ============================================================ NUMPY
  VIS['np-shape'] = (root) => {
    root.innerHTML = `<div class="ctl"><code>np.arange(12).reshape(</code><select class="sh"></select><code>)</code> <span class="muted">Klik sebuah kotak untuk melihat indeksnya.</span></div>
      <div class="grid"></div><div class="cap"></div>`;
    const pairs = [[1, 12], [2, 6], [3, 4], [4, 3], [6, 2], [12, 1]];
    q(root, '.sh').innerHTML = pairs.map((p, i) => `<option value="${i}" ${i === 2 ? 'selected' : ''}>${p[0]}, ${p[1]}</option>`).join('');
    let sel = 6;
    const draw = () => {
      const [r, c] = pairs[+q(root, '.sh').value];
      let h = `<div class="mgrid" style="grid-template-columns:auto repeat(${c},44px)"><span></span>` + range(c).map((j) => `<small class="axl">kol ${j}</small>`).join('');
      for (let i = 0; i < r; i++) {
        h += `<small class="axl">baris ${i}</small>`;
        for (let j = 0; j < c; j++) { const v = i * c + j; h += `<div class="cell ${v === sel ? 'on' : ''}" data-v="${v}"><b>${v}</b></div>`; }
      }
      q(root, '.grid').innerHTML = h + '</div>';
      const rr = Math.floor(sel / c), cc = sel % c;
      q(root, '.cap').innerHTML = `<code>a.shape = (${r}, ${c})</code> &nbsp; Elemen terpilih: <code>a[${rr}, ${cc}] = ${sel}</code>. Angka diisi <b>baris demi baris</b>.`;
      qa(root, '.mgrid .cell').forEach((el) => { el.onclick = () => { sel = +el.dataset.v; draw(); }; });
    };
    q(root, '.sh').onchange = draw; draw();
  };

  VIS['np-axis'] = (root) => {
    const M = [[80, 70, 90, 60], [60, 85, 75, 90], [70, 95, 60, 80]];
    root.innerHTML = `<div class="ctl"><code>m.</code><select class="fn"><option>mean</option><option>sum</option><option>max</option></select><code>(axis=</code>
      <select class="ax"><option value="0">0</option><option value="1">1</option><option value="n">tidak diisi</option></select><code>)</code></div><div class="axv"></div><div class="cap"></div>`;
    const agg = (fn, a) => (fn === 'sum' ? a.reduce((x, y) => x + y, 0) : fn === 'max' ? Math.max(...a) : a.reduce((x, y) => x + y, 0) / a.length);
    const upd = () => {
      const fn = q(root, '.fn').value, ax = q(root, '.ax').value;
      const col = range(4).map((j) => agg(fn, M.map((r) => r[j])));
      const row = M.map((r) => agg(fn, r));
      const all = agg(fn, M.flat());
      let h = '<table class="mt">';
      M.forEach((r, i) => {
        h += '<tr>' + r.map((x) => `<td class="${ax === 'n' ? 'hlc' : ax === '0' ? 'colh' : 'rowh'}">${x}</td>`).join('');
        h += ax === '1' ? `<td class="res">${num(row[i], 1)}</td>` : '<td class="blank"></td>';
        h += '</tr>';
      });
      if (ax === '0') h += '<tr>' + col.map((x) => `<td class="res">${num(x, 1)}</td>`).join('') + '<td class="blank"></td></tr>';
      h += '</table>';
      q(root, '.axv').innerHTML = h;
      q(root, '.cap').innerHTML = ax === '0' ? `<b>axis=0</b>: meringkas <b>ke bawah</b>. Hasil: satu angka per <b>kolom</b>, bentuk (4,).`
        : ax === '1' ? `<b>axis=1</b>: meringkas <b>ke samping</b>. Hasil: satu angka per <b>baris</b>, bentuk (3,).`
        : `Tanpa axis, seluruh 12 angka diringkas menjadi satu angka: <b>${num(all, 2)}</b>.`;
    };
    root.onchange = upd; upd();
  };

  VIS['broadcast'] = (root) => {
    const M = [[80, 70, 90], [60, 85, 75], [70, 95, 60]];
    const m = range(3).map((j) => +(M.reduce((s, r) => s + r[j], 0) / 3).toFixed(1));
    root.innerHTML = `<div class="ctl"><button class="prev">Sebelumnya</button> <button class="next">Langkah berikutnya</button> <span class="muted st"></span></div>
      <div class="bc"></div><div class="cap"></div>`;
    let step = 0;
    const table = (rows, cls = '') => `<table class="mt ${cls}">${rows.map((r) => '<tr>' + r.map((x) => `<td>${typeof x === 'number' ? num(x, 1) : x}</td>`).join('') + '</tr>').join('')}</table>`;
    const draw = () => {
      const stretched = [m, m, m], res = M.map((r) => r.map((x, j) => +(x - m[j]).toFixed(1)));
      const texts = ['<code>nilai</code> berbentuk (3, 3) dan <code>rata_kolom</code> berbentuk (3,). Bentuknya berbeda. Bisakah dikurangkan?',
        'NumPy "merentangkan" vektor (3,) menjadi 3 baris identik agar cocok dengan (3, 3). Tidak ada salinan data yang benar-benar dibuat.',
        'Sekarang dikurangkan elemen dengan elemen. Hasil: setiap nilai dikurangi rata-rata kolomnya.'];
      let h = table(M) + '<span class="op">−</span>';
      h += step === 0 ? table([m], 'vec') : table(stretched, 'stretch');
      if (step === 2) h += '<span class="op">=</span>' + table(res, 'resm');
      q(root, '.bc').innerHTML = h;
      q(root, '.cap').innerHTML = texts[step];
      q(root, '.st').textContent = `langkah ${step + 1} dari 3`;
    };
    q(root, '.next').onclick = () => { step = Math.min(2, step + 1); draw(); };
    q(root, '.prev').onclick = () => { step = Math.max(0, step - 1); draw(); };
    draw();
  };

  // ============================================================ PANDAS
  VIS['df-anatomy'] = (root) => {
    const cols = ['produk', 'kategori', 'harga'];
    const rows = [['Pensil', 'ATK', 3000], ['Buku', 'ATK', 15000], ['Tas', 'Fashion', 120000]];
    let h = '<table class="mt df"><tr><th class="corner"></th>' + cols.map((c, j) => `<th data-h="${j}">${c}</th>`).join('') + '</tr>';
    rows.forEach((r, i) => { h += `<tr><th class="ix" data-i="${i}">${i}</th>` + r.map((x, j) => `<td data-r="${i}" data-c="${j}">${x}</td>`).join('') + '</tr>'; });
    h += '</table>';
    root.innerHTML = h + '<div class="cap">Arahkan kursor ke bagian tabel mana pun.</div>';
    const cap = q(root, '.cap');
    const clear = () => qa(root, '.hl,.hl2').forEach((e) => e.classList.remove('hl', 'hl2'));
    root.onmouseover = (e) => {
      const t = e.target.closest('th,td'); if (!t) return;
      clear();
      if (t.dataset.h !== undefined) {
        const j = +t.dataset.h; qa(root, `[data-h="${j}"],[data-c="${j}"]`).forEach((x) => x.classList.add('hl'));
        cap.innerHTML = `<b>Nama kolom</b> "${cols[j]}". Seluruh kolom ini adalah satu <b>Series</b>, diambil dengan <code>df["${cols[j]}"]</code>.`;
      } else if (t.dataset.i !== undefined) {
        const i = +t.dataset.i; qa(root, `[data-i="${i}"],[data-r="${i}"]`).forEach((x) => x.classList.add('hl'));
        cap.innerHTML = `<b>Indeks</b> (label baris) = ${i}. Satu baris diambil dengan <code>df.loc[${i}]</code> atau <code>df.iloc[${i}]</code>.`;
      } else if (t.dataset.r !== undefined) {
        const i = +t.dataset.r, j = +t.dataset.c;
        qa(root, `[data-r="${i}"],[data-i="${i}"]`).forEach((x) => x.classList.add('hl2'));
        qa(root, `[data-c="${j}"],[data-h="${j}"]`).forEach((x) => x.classList.add('hl2'));
        t.classList.add('hl');
        cap.innerHTML = `Sel ini = <b>${t.textContent}</b>. Akses dengan label: <code>df.loc[${i}, "${cols[j]}"]</code> atau dengan posisi: <code>df.iloc[${i}, ${j}]</code>.`;
      }
    };
    root.onmouseleave = () => { clear(); cap.textContent = 'Arahkan kursor ke bagian tabel mana pun.'; };
  };

  VIS['filter-mask'] = (root) => {
    const R = [['Pensil', 3000], ['Buku', 15000], ['Tas', 120000], ['Pulpen', 5000], ['Sepatu', 250000], ['Penghapus', 2000]];
    root.innerHTML = `<div class="ctl"><code>df[df["harga"]</code> <select class="op"><option>&gt;</option><option>&lt;</option></select>
      <input type="range" class="th" min="0" max="260000" step="1000" value="10000"> <b class="thv"></b><code>]</code></div><div class="tbl"></div><div class="cap"></div>`;
    const upd = () => {
      const op = q(root, '.op').value, th = +q(root, '.th').value;
      q(root, '.thv').textContent = th.toLocaleString('id-ID');
      const pass = (x) => (op === '>' ? x > th : x < th);
      q(root, '.tbl').innerHTML = '<table class="mt"><tr><th>produk</th><th>harga</th><th class="maskh">mask</th></tr>' +
        R.map((r) => `<tr class="${pass(r[1]) ? '' : 'dimrow'}"><td>${r[0]}</td><td>${r[1].toLocaleString('id-ID')}</td><td class="mask ${pass(r[1])}">${pass(r[1]) ? 'True' : 'False'}</td></tr>`).join('') + '</table>';
      q(root, '.cap').innerHTML = `Langkah 1: perbandingan menghasilkan kolom <b>mask</b> True/False. Langkah 2: hanya baris <b>True</b> yang diambil → <b>${R.filter((r) => pass(r[1])).length}</b> dari ${R.length} baris.`;
    };
    root.oninput = root.onchange = upd; upd();
  };

  VIS['groupby-flow'] = (root) => {
    const R = [['ATK', 30000], ['ATK', 60000], ['Fashion', 120000], ['ATK', 100000], ['Fashion', 250000], ['Elektronik', 500000]];
    const G = ['ATK', 'Fashion', 'Elektronik'];
    root.innerHTML = `<div class="ctl"><code>df.groupby("kategori")["total"].</code><select class="fn"><option>sum</option><option>mean</option><option>count</option><option>max</option><option>min</option></select><code>()</code></div>
      <div class="gb"><div class="gbl"></div><div class="arrow">→<br><small>split · apply · combine</small></div><div class="gbr"></div></div><div class="cap"></div>`;
    const upd = () => {
      const fn = q(root, '.fn').value;
      const f = (a) => (fn === 'sum' ? a.reduce((x, y) => x + y, 0) : fn === 'mean' ? a.reduce((x, y) => x + y, 0) / a.length : fn === 'count' ? a.length : fn === 'max' ? Math.max(...a) : Math.min(...a));
      q(root, '.gbl').innerHTML = '<table class="mt"><tr><th>kategori</th><th>total</th></tr>' +
        R.map((r) => `<tr style="background:${COL[G.indexOf(r[0])]}40"><td>${r[0]}</td><td>${r[1].toLocaleString('id-ID')}</td></tr>`).join('') + '</table>';
      q(root, '.gbr').innerHTML = '<table class="mt"><tr><th>kategori</th><th>total.' + fn + '()</th></tr>' +
        G.map((g, i) => `<tr style="background:${COL[i]}40"><td>${g}</td><td><b>${Math.round(f(R.filter((r) => r[0] === g).map((r) => r[1]))).toLocaleString('id-ID')}</b></td></tr>`).join('') + '</table>';
      q(root, '.cap').innerHTML = 'Baris dikelompokkan menurut warna (split), fungsi dihitung per kelompok (apply), lalu digabung menjadi satu tabel (combine).';
    };
    root.onchange = upd; upd();
  };

  // ============================================================ VISUALISASI
  VIS['chart-guide'] = (root) => {
    const cards = [
      { t: 'Garis', q: 'Bagaimana perubahan dari waktu ke waktu?', c: 'plt.plot', svg: '<polyline points="8,48 30,38 52,42 74,22 96,12" fill="none" stroke="#2072CE" stroke-width="3"/>' },
      { t: 'Batang', q: 'Bagaimana perbandingan antar kategori?', c: 'plt.bar', svg: [[10, 30], [34, 14], [58, 40], [82, 24]].map((p) => `<rect x="${p[0]}" y="${p[1]}" width="18" height="${56 - p[1]}" fill="#FF9600"/>`).join('') },
      { t: 'Histogram', q: 'Bagaimana sebaran satu variabel?', c: 'plt.hist', svg: [6, 14, 28, 44, 34, 20, 9].map((h, i) => `<rect x="${6 + i * 13}" y="${56 - h}" width="12" height="${h}" fill="#58CC02"/>`).join('') },
      { t: 'Scatter', q: 'Apakah dua variabel berhubungan?', c: 'plt.scatter', svg: [[12, 46], [24, 40], [34, 42], [46, 30], [58, 28], [70, 20], [84, 14], [92, 18]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#FF4B4B"/>`).join('') },
    ];
    root.innerHTML = '<div class="cards">' + cards.map((c) => `<div class="card"><svg viewBox="0 0 104 60"><line x1="4" y1="56" x2="100" y2="56" stroke="#B8B8B8"/><line x1="4" y1="4" x2="4" y2="56" stroke="#B8B8B8"/>${c.svg}</svg>
      <b>${c.t}</b><small>${c.q}</small><code>${c.c}</code></div>`).join('') + '</div><div class="cap">Pilih grafik dari <b>pertanyaan</b> yang ingin dijawab, bukan dari selera.</div>';
  };

  VIS['hist-bins'] = (root) => {
    const r = prng(7), data = range(200).map(() => 165 + 8 * gauss(r));
    root.innerHTML = `<div class="ctl">bins = <input type="range" class="b" min="2" max="40" value="10"> <b class="bv"></b></div><div class="svgw"></div><div class="cap"></div>`;
    const lo = Math.min(...data), hi = Math.max(...data);
    const upd = () => {
      const nb = +q(root, '.b').value; q(root, '.bv').textContent = nb;
      const cnt = Array(nb).fill(0); data.forEach((x) => { cnt[Math.min(nb - 1, Math.floor((x - lo) / (hi - lo) * nb))]++; });
      const mx = Math.max(...cnt), W = 560, H = 220, L = 40, B = 30, bw = (W - L - 10) / nb;
      let s = `<svg viewBox="0 0 ${W} ${H}" class="chart"><line x1="${L}" y1="${H - B}" x2="${W - 10}" y2="${H - B}" stroke="#B8B8B8"/><line x1="${L}" y1="10" x2="${L}" y2="${H - B}" stroke="#B8B8B8"/>`;
      cnt.forEach((c, i) => { const h = c / mx * (H - B - 20); s += `<rect x="${L + i * bw + 1}" y="${H - B - h}" width="${bw - 2}" height="${h}" fill="#2072CE"/>`; });
      s += `<text x="${L}" y="${H - 10}" fill="#6B6B6B" font-size="12">${lo.toFixed(0)}</text><text x="${W - 40}" y="${H - 10}" fill="#6B6B6B" font-size="12">${hi.toFixed(0)}</text>
        <text x="${L - 6}" y="20" fill="#6B6B6B" font-size="12" text-anchor="end">${mx}</text><text x="${W / 2}" y="${H - 10}" fill="#6B6B6B" font-size="12" text-anchor="middle">tinggi (cm)</text></svg>`;
      q(root, '.svgw').innerHTML = s;
      q(root, '.cap').innerHTML = nb <= 4 ? 'Terlalu sedikit bin: bentuk sebaran tersembunyi.' : nb >= 30 ? 'Terlalu banyak bin: grafik bergerigi dan sulit dibaca.' : 'Jumlah bin yang cukup: bentuk lonceng (distribusi normal) terlihat jelas.';
    };
    q(root, '.b').oninput = upd; upd();
  };

  VIS['corr-scatter'] = (root) => {
    const rn = prng(11), z1 = range(70).map(() => gauss(rn)), z2 = range(70).map(() => gauss(rn));
    root.innerHTML = `<div class="ctl">Korelasi target <input type="range" class="r" min="-1" max="1" step="0.05" value="0.8"> <b class="rv"></b></div><div class="svgw"></div><div class="cap"></div>`;
    const upd = () => {
      const r = +q(root, '.r').value; q(root, '.rv').textContent = r.toFixed(2);
      const ys = z1.map((x, i) => r * x + Math.sqrt(1 - r * r) * z2[i]);
      const mx = z1.reduce((a, b) => a + b, 0) / 70, my = ys.reduce((a, b) => a + b, 0) / 70;
      let sxy = 0, sxx = 0, syy = 0; z1.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; syy += (ys[i] - my) ** 2; });
      const rr = sxy / Math.sqrt(sxx * syy), W = 380, H = 260;
      let s = `<svg viewBox="0 0 ${W} ${H}" class="chart sq"><rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#E5E5E5"/>`;
      z1.forEach((x, i) => { s += `<circle cx="${lin(x, -3.2, 3.2, 12, W - 12)}" cy="${lin(ys[i], 3.2, -3.2, 12, H - 12)}" r="3.6" fill="#FF9600" fill-opacity=".8"/>`; });
      q(root, '.svgw').innerHTML = s + '</svg>';
      const kuat = Math.abs(rr) > 0.7 ? 'kuat' : Math.abs(rr) > 0.3 ? 'sedang' : 'lemah / tidak ada';
      q(root, '.cap').innerHTML = `<code>r</code> yang dihitung dari titik-titik: <b>${rr.toFixed(2)}</b>. Hubungan linear ${rr > 0.05 ? 'positif' : rr < -0.05 ? 'negatif' : ''} <b>${kuat}</b>. Geser ke 0 lalu ke ±1 dan lihat bentuk awan titik berubah.`;
    };
    q(root, '.r').oninput = upd; upd();
  };

  // ============================================================ STATISTIK
  function bell(opts) {
    const W = 560, H = 200, L = 20, B = 24, X = (z) => lin(z, -4, 4, L, W - L), Y = (p) => lin(p, 0, 0.42, H - B, 10);
    let path = '';
    for (let z = -4; z <= 4.001; z += 0.05) path += `${z === -4 ? 'M' : 'L'}${X(z).toFixed(1)},${Y(pdf(z)).toFixed(1)}`;
    const shade = (a, b, col) => { let p = `M${X(a)},${Y(0)}`; for (let z = a; z <= b + 0.0001; z += 0.05) p += `L${X(z).toFixed(1)},${Y(pdf(z)).toFixed(1)}`; return `<path d="${p}L${X(b)},${Y(0)}Z" fill="${col}" fill-opacity=".55"/>`; };
    let s = `<svg viewBox="0 0 ${W} ${H}" class="chart"><line x1="${L}" y1="${H - B}" x2="${W - L}" y2="${H - B}" stroke="#B8B8B8"/>`;
    (opts.shades || []).forEach((sh) => { s += shade(sh[0], sh[1], sh[2]); });
    s += `<path d="${path}" fill="none" stroke="#3C3C3C" stroke-width="2"/>`;
    for (let z = -3; z <= 3; z++) s += `<text x="${X(z)}" y="${H - 6}" fill="#6B6B6B" font-size="11" text-anchor="middle">${z === 0 ? 'mean' : (z > 0 ? '+' : '') + z + ' std'}</text>`;
    (opts.lines || []).forEach((l) => { s += `<line x1="${X(l)}" y1="${Y(0)}" x2="${X(l)}" y2="${Y(pdf(l)) - 6}" stroke="#FF4B4B" stroke-width="2" stroke-dasharray="4 3"/>`; });
    return s + '</svg>';
  }

  VIS['normal-curve'] = (root) => {
    root.innerHTML = `<div class="ctl">Jarak dari mean: <input type="range" class="k" min="0.2" max="3.5" step="0.1" value="1"> <b class="kv"></b> std
      <button class="p" data-k="1">1 std</button><button class="p" data-k="2">2 std</button><button class="p" data-k="3">3 std</button></div><div class="svgw"></div><div class="cap"></div>`;
    const upd = () => {
      const k = +q(root, '.k').value; q(root, '.kv').textContent = k.toFixed(1);
      q(root, '.svgw').innerHTML = bell({ shades: [[-k, k, '#2072CE']] });
      q(root, '.cap').innerHTML = `Luas area biru = proporsi data dalam <b>±${k.toFixed(1)} std</b> dari mean = <b>${(100 * (2 * Phi(k) - 1)).toFixed(1)}%</b>. Aturan 68-95-99.7: 1 std ≈ 68%, 2 std ≈ 95%, 3 std ≈ 99.7%.`;
    };
    q(root, '.k').oninput = upd;
    qa(root, '.p').forEach((b) => { b.onclick = () => { q(root, '.k').value = b.dataset.k; upd(); }; });
    upd();
  };

  VIS['pvalue'] = (root) => {
    root.innerHTML = `<div class="ctl">Selisih yang kamu amati (dalam std galat): <input type="range" class="z" min="0" max="4" step="0.05" value="2.2"> <b class="zv"></b></div><div class="svgw"></div><div class="cap"></div>`;
    const upd = () => {
      const z = +q(root, '.z').value; q(root, '.zv').textContent = z.toFixed(2);
      const p = 2 * (1 - Phi(z));
      q(root, '.svgw').innerHTML = bell({ shades: [[-4, -z, '#FF4B4B'], [z, 4, '#FF4B4B']], lines: [-z, z] });
      q(root, '.cap').innerHTML = `Kurva = selisih yang muncul <b>kebetulan</b> bila H0 benar (tidak ada beda). Area merah = peluang kebetulan sebesar itu atau lebih ekstrem: <b>p-value = ${p < 0.001 ? '< 0.001' : p.toFixed(3)}</b>. ` +
        (p < 0.05 ? '<span style="color:var(--ok)">p &lt; 0.05 → tolak H0 (signifikan).</span>' : '<span style="color:var(--err)">p ≥ 0.05 → bukti belum cukup untuk menolak H0.</span>') + ' Ambang 0.05 jatuh sekitar z = 1.96.';
    };
    q(root, '.z').oninput = upd; upd();
  };

  // ============================================================ MACHINE LEARNING
  VIS['ml-flow'] = (root) => {
    const S = [['1. Data', 'X (fitur) dan y (target).'], ['2. Pisah', '<code>train_test_split</code>: simpan sebagian data sebagai data uji. Jangan disentuh.'],
      ['3. Fit', '<code>model.fit(X_latih, y_latih)</code>: model belajar HANYA dari data latih.'], ['4. Predict', '<code>model.predict(X_uji)</code>: menebak data yang belum pernah dilihat.'],
      ['5. Evaluasi', 'Bandingkan prediksi dengan y_uji: R², akurasi, recall, dan lain-lain.']];
    root.innerHTML = '<div class="steps">' + S.map((s, i) => `<div class="step ${i === 0 ? 'on' : ''}" data-i="${i}">${s[0]}</div>`).join('<span class="arrow">→</span>') + '</div><div class="cap"></div>';
    const show = (i) => { qa(root, '.step').forEach((e, k) => e.classList.toggle('on', k === i)); q(root, '.cap').innerHTML = S[i][1]; };
    qa(root, '.step').forEach((e) => { e.onclick = () => show(+e.dataset.i); }); show(0);
  };

  VIS['train-test'] = (root) => {
    root.innerHTML = `<div class="ctl">Data uji: <input type="range" class="t" min="10" max="50" step="5" value="20"> <b class="tv"></b>% <button class="sh">Acak ulang</button></div><div class="cells tt"></div><div class="cap"></div>`;
    let order = range(40), seed = 1;
    const shuffle = () => { const r = prng(seed++ * 7919); order = range(40); for (let i = 39; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } };
    shuffle();
    const upd = () => {
      const pct = +q(root, '.t').value, nTe = Math.round(40 * pct / 100); q(root, '.tv').textContent = pct;
      const te = new Set(order.slice(0, nTe));
      q(root, '.tt').innerHTML = range(40).map((i) => `<div class="cell sm ${te.has(i) ? 'te' : 'tr'}"><b>${i + 1}</b></div>`).join('');
      q(root, '.cap').innerHTML = `<span class="lg tr"></span> latih: <b>${40 - nTe}</b> baris (model belajar) &nbsp; <span class="lg te"></span> uji: <b>${nTe}</b> baris (disimpan untuk menilai). Tombol acak meniru <code>random_state</code> berbeda: baris uji berganti, sehingga skor ikut berubah.`;
    };
    q(root, '.t').oninput = upd; q(root, '.sh').onclick = () => { shuffle(); upd(); }; upd();
  };

  VIS['kfold'] = (root) => {
    root.innerHTML = `<div class="ctl">k = <select class="k"><option>3</option><option selected>5</option><option>6</option><option>10</option></select> lipatan</div><div class="kf"></div><div class="cap"></div>`;
    const upd = () => {
      const k = +q(root, '.k').value, n = 30, sz = n / k;
      q(root, '.kf').innerHTML = range(k).map((f) => `<div class="kfrow"><small>putaran ${f + 1}</small><div class="cells">` +
        range(n).map((i) => `<div class="cell xs ${Math.floor(i / sz) === f ? 'te' : 'tr'}"></div>`).join('') + '</div></div>').join('');
      q(root, '.cap').innerHTML = `<span class="lg te"></span> uji &nbsp; <span class="lg tr"></span> latih. Dengan ${k} lipatan, model dilatih <b>${k} kali</b> dan setiap baris data menjadi data uji <b>tepat satu kali</b>. Skor akhir = rata-rata ${k} skor.`;
    };
    q(root, '.k').onchange = upd; upd();
  };

  function polyfit(xs, ys, d) {
    const n = d + 1, A = range(n).map(() => Array(n + 1).fill(0));
    xs.forEach((x, k) => { const pw = range(2 * n).map((p) => x ** p); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += pw[i + j]; A[i][n] += pw[i] * ys[k]; } });
    for (let i = 0; i < n; i++) A[i][i] += 1e-8;
    for (let i = 0; i < n; i++) {
      let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      [A[i], A[p]] = [A[p], A[i]];
      for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c]; }
    }
    const c = Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) { let s = A[i][n]; for (let j = i + 1; j < n; j++) s -= A[i][j] * c[j]; c[i] = s / A[i][i]; }
    return c;
  }
  const polyval = (c, x) => c.reduce((s, ck, k) => s + ck * x ** k, 0);

  VIS['overfit'] = (root) => {
    const rn = prng(3), f = (x) => Math.sin(2 * Math.PI * x);
    const trX = range(12).map((i) => i / 11), trY = trX.map((x) => f(x) + 0.28 * gauss(rn));
    const teX = range(40).map(() => rn()), teY = teX.map((x) => f(x) + 0.28 * gauss(rn));
    root.innerHTML = `<div class="ctl">Kompleksitas model (derajat polinomial): <input type="range" class="d" min="1" max="10" value="1"> <b class="dv"></b></div><div class="svgw"></div><div class="cap"></div>`;
    const t = (x) => 2 * x - 1;
    const upd = () => {
      const d = +q(root, '.d').value; q(root, '.dv').textContent = d;
      const c = polyfit(trX.map(t), trY, d);
      const mse = (X, Y) => X.reduce((s, x, i) => s + (polyval(c, t(x)) - Y[i]) ** 2, 0) / X.length;
      const etr = mse(trX, trY), ete = mse(teX, teY);
      const W = 560, H = 250, L = 10, X = (x) => lin(x, 0, 1, L, W - L), Y = (y) => lin(Math.max(-2, Math.min(2, y)), 2, -2, 10, H - 10);
      let s = `<svg viewBox="0 0 ${W} ${H}" class="chart"><rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#E5E5E5"/>`;
      let tp = '', mp = ''; for (let x = 0; x <= 1.0001; x += 0.01) { tp += `${x === 0 ? 'M' : 'L'}${X(x)},${Y(f(x))}`; mp += `${x === 0 ? 'M' : 'L'}${X(x)},${Y(polyval(c, t(x)))}`; }
      s += `<path d="${tp}" fill="none" stroke="#58CC02" stroke-dasharray="5 4" stroke-width="2"/><path d="${mp}" fill="none" stroke="#FF4B4B" stroke-width="3"/>`;
      teX.forEach((x, i) => { s += `<circle cx="${X(x)}" cy="${Y(teY[i])}" r="3.5" fill="none" stroke="#FF9600" stroke-width="1.5"/>`; });
      trX.forEach((x, i) => { s += `<circle cx="${X(x)}" cy="${Y(trY[i])}" r="5" fill="#2072CE"/>`; });
      q(root, '.svgw').innerHTML = s + '</svg>';
      const verdict = d <= 2 ? '<b style="color:var(--err)">Underfitting</b>: model terlalu sederhana, kedua error tinggi.' : d <= 5 ? '<b style="color:var(--ok)">Pas</b>: mengikuti pola tanpa menghafal noise.' : '<b style="color:var(--err)">Overfitting</b>: melewati titik latih (error latih kecil) tetapi liar di antara titik, error uji naik.';
      q(root, '.cap').innerHTML = `<span class="lg" style="background:#2072CE"></span>data latih &nbsp; <span class="lg" style="border:2px solid #FF9600;background:none"></span>data uji &nbsp; <span style="color:#3F8F00">- - pola sebenarnya</span> &nbsp; <span style="color:#D93A3A">— model</span><br>
        Error latih: <b>${etr.toFixed(3)}</b> &nbsp; Error uji: <b>${ete.toFixed(3)}</b> &nbsp; ${verdict}`;
    };
    q(root, '.d').oninput = upd; upd();
  };

  VIS['confusion'] = (root) => {
    root.innerHTML = `<div class="ctl cm4"><label>TP <input type="range" class="tp" min="0" max="100" value="40"> <b class="tpv"></b></label><label>FP <input type="range" class="fp" min="0" max="100" value="5"> <b class="fpv"></b></label>
      <label>FN <input type="range" class="fn" min="0" max="100" value="10"> <b class="fnv"></b></label><label>TN <input type="range" class="tn" min="0" max="1000" value="945"> <b class="tnv"></b></label></div>
      <div class="cmwrap"><table class="mt cm"><tr><th></th><th>Prediksi positif</th><th>Prediksi negatif</th></tr><tr><th>Sebenarnya positif</th><td class="g tpc"></td><td class="b fnc"></td></tr><tr><th>Sebenarnya negatif</th><td class="b fpc"></td><td class="g tnc"></td></tr></table>
      <div class="bars"></div></div><div class="cap"></div>`;
    const upd = () => {
      const v = (k) => +q(root, '.' + k).value, [tp, fp, fn, tn] = ['tp', 'fp', 'fn', 'tn'].map(v);
      ['tp', 'fp', 'fn', 'tn'].forEach((k) => { q(root, '.' + k + 'v').textContent = v(k); });
      q(root, '.tpc').innerHTML = `TP<br><b>${tp}</b>`; q(root, '.fnc').innerHTML = `FN<br><b>${fn}</b>`; q(root, '.fpc').innerHTML = `FP<br><b>${fp}</b>`; q(root, '.tnc').innerHTML = `TN<br><b>${tn}</b>`;
      const tot = tp + fp + fn + tn || 1, acc = (tp + tn) / tot, prec = tp / (tp + fp || 1), rec = tp / (tp + fn || 1), f1 = prec + rec ? 2 * prec * rec / (prec + rec) : 0;
      const bar = (n, x, c) => `<div class="bar"><span>${n}</span><div><i style="width:${(x * 100).toFixed(1)}%;background:${c}"></i></div><b>${(x * 100).toFixed(1)}%</b></div>`;
      q(root, '.bars').innerHTML = bar('Akurasi', acc, '#2072CE') + bar('Precision', prec, '#58CC02') + bar('Recall', rec, '#FF9600') + bar('F1', f1, '#7C5CFF');
      q(root, '.cap').innerHTML = `Akurasi = (TP+TN)/semua. Precision = TP/(TP+FP): dari yang ditebak positif, berapa yang benar. Recall = TP/(TP+FN): dari yang sebenarnya positif, berapa yang tertangkap. ` +
        (acc > 0.9 && rec < 0.85 ? '<br><b style="color:var(--err)">Perhatikan: akurasi tinggi tetapi recall rendah. Akurasi menyesatkan pada data tidak seimbang.</b>' : '');
    };
    root.oninput = upd; upd();
  };

  VIS['reg-line'] = (root) => {
    const xs = range(10).map((i) => i + 1), noise = [-2, 3, -1, 2, -3, 1, 3, -2, 2, -1], ys = xs.map((x, i) => 2 + 2 * x + noise[i]);
    const mx = 5.5, my = ys.reduce((a, b) => a + b, 0) / 10;
    const bb = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0), aa = my - bb * mx;
    const sse = (a, b) => xs.reduce((s, x, i) => s + (ys[i] - (a + b * x)) ** 2, 0);
    const best = sse(aa, bb);
    root.innerHTML = `<div class="ctl"><label>kemiringan b <input type="range" class="b" min="-1" max="5" step="0.1" value="0.5"> <b class="bv"></b></label>
      <label>intersep a <input type="range" class="a" min="-10" max="20" step="0.5" value="15"> <b class="av"></b></label> <button class="fit">Garis terbaik</button></div><div class="svgw"></div><div class="cap"></div>`;
    const upd = () => {
      const a = +q(root, '.a').value, b = +q(root, '.b').value; q(root, '.av').textContent = a; q(root, '.bv').textContent = b.toFixed(1);
      const W = 420, H = 270, X = (x) => lin(x, 0, 11, 30, W - 10), Y = (y) => lin(y, 0, 32, H - 25, 10), e = sse(a, b);
      let s = `<svg viewBox="0 0 ${W} ${H}" class="chart sq"><line x1="30" y1="${H - 25}" x2="${W - 10}" y2="${H - 25}" stroke="#B8B8B8"/><line x1="30" y1="10" x2="30" y2="${H - 25}" stroke="#B8B8B8"/>`;
      xs.forEach((x, i) => { const yh = Math.max(0, Math.min(32, a + b * x)); s += `<line x1="${X(x)}" y1="${Y(ys[i])}" x2="${X(x)}" y2="${Y(yh)}" stroke="#FF4B4B" stroke-width="2" opacity=".8"/>`; });
      s += `<line x1="${X(0)}" y1="${Y(Math.max(-5, Math.min(40, a)))}" x2="${X(11)}" y2="${Y(Math.max(-5, Math.min(40, a + b * 11)))}" stroke="#58CC02" stroke-width="3"/>`;
      xs.forEach((x, i) => { s += `<circle cx="${X(x)}" cy="${Y(ys[i])}" r="5" fill="#2072CE"/>`; });
      q(root, '.svgw').innerHTML = s + '</svg>';
      q(root, '.cap').innerHTML = `Garis merah = <b>residual</b> (selisih data dan garis). Jumlah kuadrat residual (SSE) = <b>${e.toFixed(1)}</b>. SSE terkecil yang mungkin = <b>${best.toFixed(1)}</b> (a=${aa.toFixed(1)}, b=${bb.toFixed(2)}). ${e < best * 1.05 ? '<b style="color:var(--ok)">Hampir optimal.</b>' : 'Geser slider untuk memperkecil SSE.'} Regresi linear mencari garis dengan SSE terkecil.`;
    };
    root.oninput = upd; q(root, '.fit').onclick = () => { q(root, '.a').value = Math.round(aa * 2) / 2; q(root, '.b').value = bb.toFixed(1); upd(); }; upd();
  };
})();
