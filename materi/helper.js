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
// Artikel dengan judul topik eksplisit: A({ judul, tujuan, isi, ringkasan, tugas, starter, solution, test }).
// Judul disalin ke data/kelas.js oleh tests/judul_materi.js --tulis.
window.A = (o) => ({ ...window.MATERI_ART(o), judul: o.judul });
// Kuis coding dengan judul topik: K({ judul, ringkas, tugas, contoh, kriteria, penjelasan, starter, solution, test }).
window.K = (o) => ({ ...window.MATERI_KUIS(o), judul: o.judul });
// Latihan pemula tanpa menulis fungsi: kode sudah lengkap, pelajar menjalankannya lalu mengisi variabel jawaban.
// JAWAB({ kode, isian, cek }): isian = jawaban benar (teks Python), cek = assert yang memeriksa jawaban.
// Opsi ubah: [teksLama, teksBaru] bila latihan juga meminta mengubah satu baris kode sebelum menjawab.
window.JAWAB = ({ kode = '', isian, cek, ubah }) => {
  const susun = (k) => (k ? k.trimEnd() + '\n\n' : '') + '# Tulis jawabanmu di bawah ini, lalu tekan Periksa Jawaban\njawaban = ';
  const kodeSolusi = ubah ? kode.replace(ubah[0], ubah[1]) : kode;
  return { starter: susun(kode) + 'None\n', solution: susun(kodeSolusi) + isian + '\n', test: 'assert jawaban is not None, "isi dulu variabel jawaban"\n' + cek };
};
// Latihan mengubah kode yang sudah ada (bukan menulis dari nol): EDIT({ awal, akhir, cek }).
window.EDIT = ({ awal, akhir, cek }) => ({ starter: awal.trimEnd() + '\n', solution: akhir.trimEnd() + '\n', test: cek });
// Proyek dengan judul: P({ judul, ...opsi PROYEK }).
window.P = (o) => ({ ...window.PROYEK(o), judul: o.judul });
// Dataset latihan bersama (kode Python yang membuat DataFrame), dipakai di contoh dan latihan agar tiap blok tetap mandiri.
window.DATA_PY = {
  toko: `import pandas as pd
toko = pd.DataFrame({
    "tanggal": ["2024-01-03", "2024-01-03", "2024-01-05", "2024-01-08", "2024-01-09", "2024-01-12",
                "2024-02-02", "2024-02-06", "2024-02-10", "2024-02-14", "2024-02-20", "2024-02-27"],
    "kota": ["Bandung", "Jakarta", "Jakarta", "Surabaya", "Bandung", "Jakarta",
             "Surabaya", "Jakarta", "Bandung", "Jakarta", "Surabaya", "Bandung"],
    "produk": ["Kopi", "Teh", "Kopi", "Roti", "Teh", "Kopi", "Kopi", "Roti", "Kopi", "Teh", "Roti", "Kopi"],
    "jumlah": [3, 5, 2, 4, 1, 6, 2, 3, 4, 2, 5, 1],
    "harga": [25000, 15000, 25000, 18000, 15000, 25000, 25000, 18000, 25000, 15000, 18000, 25000],
})
toko["omzet"] = toko["jumlah"] * toko["harga"]`,
  // Kelas 5: pesanan toko online (dibuat acak dengan seed tetap agar hasilnya selalu sama).
  pesanan: `import numpy as np
import pandas as pd
rng = np.random.default_rng(42)
n = 400
pesanan = pd.DataFrame({
    "id_pesanan": np.arange(1001, 1001 + n),
    "tanggal": pd.to_datetime("2024-01-01") + pd.to_timedelta(rng.integers(0, 182, n), unit="D"),
    "kota": rng.choice(["Jakarta", "Bandung", "Surabaya", "Medan", "Makassar"], n, p=[0.35, 0.2, 0.2, 0.15, 0.1]),
    "kategori": rng.choice(["Elektronik", "Fashion", "Rumah", "Kecantikan"], n, p=[0.25, 0.35, 0.2, 0.2]),
    "jumlah": rng.integers(1, 6, n),
    "harga": rng.choice([25_000, 50_000, 75_000, 150_000, 300_000], n),
    "rating": rng.choice([1, 2, 3, 4, 5], n, p=[0.05, 0.05, 0.15, 0.35, 0.4]),
})
pesanan["total"] = pesanan["jumlah"] * pesanan["harga"]`,
};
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
