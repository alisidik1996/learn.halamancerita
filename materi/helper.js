// Pembantu penulisan materi kelas. Isi tiap butir ditulis di materi/kN-mM.js sebagai data, lalu dipasang oleh materi/bridge.js.
// Format artikel: Tujuan belajar -> Penjelasan/Contoh (isi) -> Ringkasan (3 poin) -> Coba sendiri (latihan di editor).
window.MATERI = window.MATERI || {};
window.MATERI_ART = (o) => ({
  html: `<div class="note"><b>Tujuan belajar</b> ${o.tujuan}</div>
${o.isi}
<h3>Ringkasan</h3>
<ul>${o.ringkasan.map((r) => `<li>${r}</li>`).join('')}</ul>
<h3>Coba sendiri</h3>
${o.tugas}`,
  starter: o.starter, solution: o.solution, test: o.test,
});
// Format kuis coding: deskripsi tugas, contoh input/output, kriteria lolos, lalu penjelasan solusi (terlipat). Kode solusi ada di tombol Solusi.
window.MATERI_KUIS = (o) => ({
  html: `<div class="note"><b>Kuis coding</b> ${o.ringkas}</div>
<h3>Deskripsi tugas</h3>
${o.tugas}
<h3>Contoh input dan output</h3>
${o.contoh}
<h3>Kriteria lolos</h3>
<ul>${o.kriteria.map((k) => `<li>${k}</li>`).join('')}</ul>
<p>Tulis kodemu di editor, tekan <b>Jalankan</b> untuk mencoba, lalu <b>Periksa Jawaban</b> untuk dinilai. Tombol <b>Solusi</b> menampilkan contoh jawaban.</p>
<details><summary>Penjelasan solusi (coba dulu sendiri sebelum membuka)</summary>
${o.penjelasan}
</details>`,
  starter: o.starter, solution: o.solution, test: o.test,
});
// Penulisan ringkas: ART(tujuan, isi, [3 ringkasan], tugas, starter, solution, test); UJI(topik, [[soal, [4 opsi], indeksJawaban, penjelasan], ...]).
window.ART = (tujuan, isi, ringkasan, tugas, starter, solution, test) => window.MATERI_ART({ tujuan, isi, ringkasan, tugas, starter, solution, test });
window.UJI = (topik, daftar) => window.MATERI_UJIAN(daftar.map(([q, options, answer, why]) => ({ q, options, answer, why })), topik);
// Submission (proyek): deskripsi, langkah, kriteria penilaian, contoh hasil. Dinilai mandiri: Periksa Jawaban menandai selesai setelah kamu menyelesaikannya.
window.PROYEK = (o) => ({
  html: `<div class="note"><b>Proyek (submission)</b> ${o.ringkas}</div>
<h3>Deskripsi tugas</h3>
${o.tugas}
<h3>Langkah pengerjaan</h3>
<ol>${o.langkah.map((l) => `<li>${l}</li>`).join('')}</ol>
<h3>Kriteria penilaian</h3>
<ul>${o.kriteria.map((k) => `<li>${k}</li>`).join('')}</ul>
<h3>Contoh hasil yang diharapkan</h3>
${o.contoh}
<p>Kerjakan proyek di notebook atau editormu sendiri, simpan di GitHub, lalu periksa semua kriteria penilaian. Tekan <b>Periksa Jawaban</b> bila semua kriteria sudah kamu penuhi untuk menandai butir ini selesai.</p>`,
  starter: o.starter || '# Catatan proyekmu (opsional)\n# Tuliskan ringkasan temuan dan tautan repositorimu di sini.\n',
  solution: o.solution || '# Proyek dikerjakan mandiri. Lihat bagian "Contoh hasil yang diharapkan" dan kriteria penilaian.\n',
  test: 'assert True',
});
// Posisi jawaban benar diputar secara deterministik per soal supaya tidak menumpuk di satu pilihan (urutan opsi tetap, hanya diputar).
const putarOpsi = (quiz) => quiz.map((s, i) => {
  const r = (i * 3 + 1) % 4;
  const opsi = s.options.map((_, j) => s.options[(j - r + 4) % 4]);
  return { ...s, options: opsi, answer: (s.answer + r) % 4 };
});
window.MATERI_UJIAN = (quiz, topik) => ({
  html: `<p>Ujian akhir modul${topik ? ' ' + topik : ''}. Jawab semua soal, lalu tekan <b>Kumpulkan jawaban</b>. Kamu lulus jika skor minimal <b>70%</b>. Setiap jawaban disertai pembahasan, jadi gunakan juga untuk belajar. Editor di kanan bisa dipakai sebagai kertas coretan.</p>`,
  starter: '# Ruang coba bebas untuk ujian ini.\n\n', solution: '# Ruang coba bebas untuk ujian ini.\n\n', test: '', quiz: putarOpsi(quiz),
});
