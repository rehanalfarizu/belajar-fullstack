const katalog = [
  { judul: "Laskar Pelangi", stok: 3 },
  { judul: "Sapiens", stok: 0 },
  { judul: "Bumi Manusia", stok: 1 },
];

function render(data) {
  const ul = document.querySelector("#katalog");
  ul.replaceChildren();                       // kosongkan dulu

  for (const buku of data) {
    const li = document.createElement("li");
    li.textContent = `${buku.judul} (stok ${buku.stok})`;
    if (buku.stok === 0) {
      li.classList.add("habis");
    }
    ul.append(li);
  }

  const tersedia = data.filter((b) => b.stok > 0).length;
  document.querySelector("#ringkasan").textContent = `${tersedia} dari ${data.length} judul tersedia`;
}

render(katalog);
