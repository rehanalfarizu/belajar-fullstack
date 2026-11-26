let jumlah = 0;
const tampil = document.querySelector("#jumlah");

function render() {
  tampil.textContent = jumlah;
}

document.querySelector("#tambah").addEventListener("click", () => {
  jumlah = jumlah + 1;
  render();
});

document.querySelector("#reset").addEventListener("click", () => {
  jumlah = 0;
  render();
});
