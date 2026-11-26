# Kunci Bab 10. Event

[Kembali ke materi](materi.md)

## Level 1

```js
const tombol = document.querySelector("#mode");

tombol.addEventListener("click", () => {
  const gelap = document.body.classList.toggle("gelap");
  tombol.textContent = gelap ? "Mode terang" : "Mode gelap";
  tombol.setAttribute("aria-pressed", String(gelap));
});
```

`classList.toggle` mengembalikan `true` kalau class baru saja ditambahkan, jadi tidak perlu mengecek lagi.

## Level 2

```js
function render() {
  const kata = keadaan.kata.trim().toLowerCase();
  const cocok = katalog.filter(
    (b) =>
      b.judul.toLowerCase().includes(kata) &&
      (keadaan.kategori === "semua" || b.kategori === keadaan.kategori),
  );

  const ul = document.querySelector("#hasil");
  ul.replaceChildren();
  for (const b of cocok) {
    const li = document.createElement("li");
    li.textContent = b.judul;
    ul.append(li);
  }
  document.querySelector("#kosong").textContent =
    cocok.length === 0 ? "Tidak ada buku yang cocok." : "";
}

document.querySelector("#cari").addEventListener("input", (e) => {
  keadaan.kata = e.target.value;
  render();
});

document.querySelector("#kategori").addEventListener("change", (e) => {
  keadaan.kategori = e.target.value;
  render();
});

render();
```

Objek `keadaan` (*state*) adalah satu-satunya sumber kebenaran. Kedua event hanya mengubahnya, `render`
yang memutuskan tampilan. Ini cara berpikir yang sama dengan React dan Vue.

## Level 3

```js
const MAKS = 3;

function tombol(teks, aksi, judul) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = teks;
  b.dataset.aksi = aksi;
  b.dataset.judul = judul;
  return b;
}

function render() {
  const ulKatalog = document.querySelector("#katalog");
  ulKatalog.replaceChildren();
  for (const judul of katalog) {
    const li = document.createElement("li");
    li.textContent = judul + " ";
    const b = tombol("Pinjam", "pinjam", judul);
    b.disabled = keranjang.includes(judul);
    li.append(b);
    ulKatalog.append(li);
  }

  const ulKeranjang = document.querySelector("#keranjang");
  ulKeranjang.replaceChildren();
  for (const judul of keranjang) {
    const li = document.createElement("li");
    li.textContent = judul + " ";
    li.append(tombol("Batal", "batal", judul));
    ulKeranjang.append(li);
  }
}

function pesan(teks) {
  document.querySelector("#pesan").textContent = teks;
}

document.querySelector("#katalog").addEventListener("click", (e) => {
  const b = e.target.closest("[data-aksi=pinjam]");
  if (!b) return;
  if (keranjang.length >= MAKS) {
    pesan(`Keranjang penuh, maksimal ${MAKS} buku.`);
    return;
  }
  keranjang.push(b.dataset.judul);
  pesan("");
  render();
});

document.querySelector("#keranjang").addEventListener("click", (e) => {
  const b = e.target.closest("[data-aksi=batal]");
  if (!b) return;
  keranjang.splice(keranjang.indexOf(b.dataset.judul), 1);
  pesan("");
  render();
});

render();
```

Tombol buku yang sudah di keranjang `disabled`, sehingga klik di sana tidak memicu event sama sekali. Itu
yang mencegah buku dobel. `splice(posisi, 1)` menghapus satu isi array pada posisi tertentu.
