const KUNCI = "perpus-catatan";

function muat() {
  try {
    const teks = localStorage.getItem(KUNCI);
    return teks ? JSON.parse(teks) : [];
  } catch {
    return [];                 // data rusak atau localStorage tidak bisa dipakai
  }
}

function simpan(data) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(data));
  } catch {
    // mode privat atau penyimpanan penuh: aplikasi tetap jalan tanpa menyimpan
  }
}

let catatan = muat();

function render() {
  const ul = document.querySelector("#daftar");
  ul.replaceChildren();
  for (const c of catatan) {
    const li = document.createElement("li");
    li.textContent = c;
    ul.append(li);
  }
}

document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = e.target.elements.catatan;
  catatan.push(input.value.trim());
  simpan(catatan);
  input.value = "";
  render();
});

document.querySelector("#hapus-semua").addEventListener("click", () => {
  catatan = [];
  simpan(catatan);
  render();
});

render();
