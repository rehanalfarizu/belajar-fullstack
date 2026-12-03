// JavaScript Bab 9 · Level 3: Buktikan XSS, lalu tutup. Soal ada di 03-xss.html.

// ===== Tulis kodemu di bawah ini =====

const komentar = [
  "Bukunya bagus sekali!",
  '<img src="tidak-ada.png" alt="" onerror="console.log(\'XSS: kode penyerang jalan!\')">',
];

const ul = document.querySelector("#komentar");
for (const k of komentar) {
  ul.innerHTML += `<li>${k}</li>`;
}
