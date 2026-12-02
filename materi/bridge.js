// Memasang isi butir (window.MATERI) ke sistem kelas TANPA mengubah struktur data/kelas.js:
// tiap butir yang punya isi didaftarkan sebagai pelajaran (id = id butir, judul = judul butir) dan diberi field `pelajaran`.
// Pelajaran lama yang tidak dipetakan ke butir mana pun (dulu "Materi lepas") disembunyikan supaya belajar hanya lewat kelas.
// Harus dimuat setelah data/kelas.js dan sebelum app.js.
(function () {
  const M = window.MATERI || {};
  const lessons = [];
  const dipakai = new Set();
  (window.KELAS || []).forEach((k) => k.modul.forEach((m) => m.butir.forEach((b) => {
    if (b.pelajaran) { dipakai.add(b.pelajaran); return; }   // butir yang sudah terhubung ke pelajaran lama tetap
    const c = M[b.id];
    if (!c) return;
    lessons.push({ id: b.id, title: b.judul, ...c });
    b.pelajaran = b.id;
  })));
  const cur = (window.CURRICULUM || []).map((mod) => ({ ...mod, lessons: mod.lessons.filter((l) => dipakai.has(l.id)) })).filter((mod) => mod.lessons.length);
  if (lessons.length) cur.push({ title: 'Materi kelas', lessons });
  window.CURRICULUM = cur;
  window.MATERI_LEPAS = [];
})();
