const katalog = ["Laskar Pelangi", "Sang Pemimpi", "Bumi Manusia", "Sapiens", "Filosofi Teras"];

function render(kata) {
  const cocok = katalog.filter((j) => j.toLowerCase().includes(kata.trim().toLowerCase()));
  const ul = document.querySelector("#hasil");
  ul.replaceChildren();
  for (const j of cocok) {
    const li = document.createElement("li");
    li.textContent = j;
    ul.append(li);
  }
  document.querySelector("#info").textContent = `${cocok.length} buku ditemukan`;
}

document.querySelector("#cari").addEventListener("input", (event) => {
  render(event.target.value);
});

render("");
