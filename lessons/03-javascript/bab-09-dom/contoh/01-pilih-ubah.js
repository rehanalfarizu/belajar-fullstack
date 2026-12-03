const judul = document.querySelector("#judul");
const status = document.querySelector(".status");

console.log(judul.textContent);

judul.textContent = "Perpustakaan Kampus Amikom";
status.textContent = "Status: buka";
status.classList.add("buka");

const tautan = document.querySelector("#tautan");
tautan.setAttribute("href", "https://developer.mozilla.org/id/");
tautan.textContent = "Belajar di MDN";
