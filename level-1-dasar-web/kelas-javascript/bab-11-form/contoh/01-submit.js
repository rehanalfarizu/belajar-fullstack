const form = document.querySelector("#form-pinjam");

form.addEventListener("submit", (event) => {
  event.preventDefault();                       // jangan muat ulang halaman

  const data = new FormData(form);              // ambil semua isian berdasarkan name
  const nama = data.get("nama").trim();
  const judul = data.get("judul").trim();

  document.querySelector("#hasil").textContent = `${nama} meminjam ${judul}`;
  form.reset();
});
