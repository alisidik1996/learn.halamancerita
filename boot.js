// Pemuat aplikasi: data belajar dibaca dari SQLite DULU, baru skrip aplikasi dimuat (urutan terjaga).
// Skrip aplikasi membaca data saat dimuat, jadi data harus sudah siap sebelum skrip-skrip itu berjalan.
window.APP_SCRIPTS = [
  'lessons/01-python.js', 'lessons/02-numpy.js', 'lessons/03-pandas.js', 'lessons/04-visualisasi.js',
  'lessons/05-statistik.js', 'lessons/06-ml.js', 'lessons/07-ujian.js', 'lessons/08-proyek.js',
  'data/kelas.js', 'materi/helper.js', 'materi/sql.js', 'materi/k1-m0.js', 'materi/k1-m1.js', 'materi/k1-m2.js', 'materi/k1-m3.js', 'materi/k1-m4.js', 'materi/k1-m5.js', 'materi/k1-m6.js', 'materi/k1-m7.js',
  'materi/k2-m0.js', 'materi/k2-m1.js', 'materi/k2-m2.js', 'materi/k2-m3.js', 'materi/k2-m4.js', 'materi/k2-m5.js',
  'materi/k3-m0.js', 'materi/k3-m1.js', 'materi/k3-m2.js', 'materi/k3-m3.js', 'materi/k3-m4.js', 'materi/k3-m5.js', 'materi/k3-m6.js', 'materi/k3-m7.js', 'materi/k3-m8.js', 'materi/k3-m9.js', 'materi/k3-m10.js', 'materi/k3-m11.js', 'materi/k3-m12.js', 'materi/k3-m13.js',
  'materi/k4-m0.js', 'materi/k4-m1.js', 'materi/k4-m2.js', 'materi/k4-m3.js', 'materi/k4-m4.js', 'materi/k4-m5.js', 'materi/k4-m6.js', 'materi/k4-m7.js', 'materi/k4-m8.js', 'materi/k4-m9.js',
  'materi/k5-m0.js', 'materi/k5-m1.js', 'materi/k5-m2.js', 'materi/k5-m3.js', 'materi/k5-m4.js', 'materi/k5-m5.js', 'materi/k5-m6.js', 'materi/k5-m7.js', 'materi/k5-m8.js',
  'materi/k6-m0.js', 'materi/k6-m1.js', 'materi/k6-m2.js', 'materi/k6-m3.js', 'materi/k6-m4.js', 'materi/k6-m5.js', 'materi/k6-m6.js', 'materi/k6-m7.js', 'materi/k6-m8.js',
  'materi/k7-m0.js', 'materi/k7-m1.js', 'materi/k7-m2.js', 'materi/k7-m3.js', 'materi/k7-m4.js', 'materi/k7-m5.js', 'materi/k7-m6.js', 'materi/k7-m7.js', 'materi/k7-m8.js', 'materi/k7-m9.js', 'materi/k7-m10.js',
  'materi/bridge.js',
  'visuals.js', 'kelas.js', 'app.js', 'pomodoro.js', 'chat.js',
];

(function () {
  if (window.__NO_AUTOBOOT__) return;           // dipakai tes: memuat sendiri
  const box = document.getElementById('bootMsg');
  const say = (html) => { if (box) box.innerHTML = html; };
  const fail = (title, detail) => say(
    `<div class="boot-card"><b>${title}</b><p>${detail}</p>` +
    '<p>Pastikan aplikasi dijalankan lewat <code>start.bat</code> (bukan membuka <code>index.html</code> langsung), lalu muat ulang halaman.</p>' +
    '<button type="button" class="btn-check small" onclick="location.reload()">Coba lagi</button></div>');
  const load = (src) => new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src; s.async = false;
    s.onload = resolve;
    s.onerror = () => reject(new Error('Gagal memuat ' + src));
    document.body.appendChild(s);
  });

  (async () => {
    try { await window.DSStore.init(); }
    catch (e) { fail('Penyimpanan belajar tidak terhubung', String(e && e.message || e)); return; }
    try { for (const src of window.APP_SCRIPTS) await load(src); }
    catch (e) { fail('Aplikasi gagal dimuat', String(e && e.message || e)); return; }
    if (box) box.remove();
  })();
})();
