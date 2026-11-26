// satu listener di induk, bukan satu per tombol
document.querySelector("#daftar").addEventListener("click", (event) => {
  const tombol = event.target.closest(".hapus");
  if (!tombol) {
    return;                      // yang diklik bukan tombol hapus
  }
  const li = tombol.closest("li");
  document.querySelector("#log").textContent = `Dihapus: ${li.dataset.judul}`;
  li.remove();
});
