// Memasang isi butir (window.MATERI) ke sistem kelas TANPA mengubah data/kelas.js:
// tiap butir yang punya isi didaftarkan sebagai pelajaran (id = id butir, judul = judul butir) dan diberi field `pelajaran`.
// Butir yang belum punya isi tetap "Materi segera hadir". Harus dimuat setelah data/kelas.js dan sebelum app.js.
(function () {
  const M = window.MATERI || {};
  const lessons = [];
  (window.KELAS || []).forEach((k) => k.modul.forEach((m) => m.butir.forEach((b) => {
    const c = M[b.id];
    if (!c || b.pelajaran) return;                       // jangan menimpa butir yang sudah terhubung ke pelajaran lama
    lessons.push({ id: b.id, title: b.judul, ...c });
    b.pelajaran = b.id;
  })));
  if (lessons.length) (window.CURRICULUM = window.CURRICULUM || []).push({ title: 'Materi kelas', lessons });
})();
