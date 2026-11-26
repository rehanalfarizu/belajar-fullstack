async function muatKatalog(url) {
  const status = document.querySelector("#status");
  const ul = document.querySelector("#daftar");
  ul.replaceChildren();
  status.textContent = "Memuat...";                          // 1. memuat

  try {
    const respons = await fetch(url);
    if (!respons.ok) {
      throw new Error(`Server menjawab ${respons.status}`);
    }
    const data = await respons.json();

    if (data.length === 0) {
      status.textContent = "Belum ada buku.";                // 2. kosong
      return;
    }
    for (const buku of data) {
      const li = document.createElement("li");
      li.textContent = `${buku.judul} (${buku.penulis})`;
      ul.append(li);
    }
    status.textContent = `${data.length} buku dimuat.`;      // 3. berhasil
  } catch (error) {
    status.textContent = `Gagal memuat: ${error.message}`;   // 4. error
  }
}

document.querySelector("#muat").addEventListener("click", () => muatKatalog("buku.json"));
document.querySelector("#muat-salah").addEventListener("click", () => muatKatalog("tidak-ada.json"));
