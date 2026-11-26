# Kunci Bab 11. Form dengan JavaScript

[Kembali ke materi](materi.md)

## Level 1

```js
function validasiPinjam(data) {
  const error = {};
  if (data.nama.trim().length < 3) {
    error.nama = "Nama minimal 3 huruf.";
  }
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(data.nim)) {
    error.nim = "Format NIM: 22.11.4567.";
  }
  const jumlah = Number(data.jumlah);
  if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > 3) {
    error.jumlah = "Jumlah 1 sampai 3 buku.";
  }
  return error;
}
```

`Number.isInteger` menolak `NaN` (dari "dua") dan desimal (1.5) sekaligus.

## Level 2

```js
const ISIAN = ["nama", "nim", "jumlah"];
const daftar = [];
const form = document.querySelector("#form");

function tampilkanError(error) {
  for (const nama of ISIAN) {
    document.querySelector(`#${nama}-error`).textContent = error[nama] || "";
    form.elements[nama].setAttribute("aria-invalid", error[nama] ? "true" : "false");
  }
}

function render() {
  const ul = document.querySelector("#daftar");
  ul.replaceChildren();
  for (const p of daftar) {
    const li = document.createElement("li");
    li.textContent = `${p.nama} (${p.nim}): ${p.jumlah} buku`;
    ul.append(li);
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const error = validasiPinjam(data);
  tampilkanError(error);
  const salah = ISIAN.find((n) => error[n]);
  if (salah) {
    form.elements[salah].focus();
    return;
  }
  daftar.push({ ...data, nama: data.nama.trim() });
  form.reset();
  render();
});
```

`ISIAN.find(...)` mencari isian salah pertama **sesuai urutan di form**, bukan urutan kunci di objek error.

## Level 3

```js
const disentuh = new Set();

function perbaruiSatu(nama) {
  const error = validasiPinjam(Object.fromEntries(new FormData(form)));
  const tampil = disentuh.has(nama) ? error[nama] : undefined;
  document.querySelector(`#${nama}-error`).textContent = tampil || "";
  form.elements[nama].setAttribute("aria-invalid", tampil ? "true" : "false");
}

form.addEventListener("focusout", (e) => {
  if (ISIAN.includes(e.target.name)) {
    disentuh.add(e.target.name);
    perbaruiSatu(e.target.name);
  }
});

form.addEventListener("input", (e) => {
  if (disentuh.has(e.target.name)) {
    perbaruiSatu(e.target.name);
  }
});
```

Di listener `submit`, tambahkan semua isian ke `disentuh` sebelum menampilkan error. Event `blur` tidak
naik ke induk, jadi untuk delegasi di `form` dipakai `focusout` yang perilakunya sama tapi naik.

Kenapa tidak langsung memerahkan: pengguna yang baru mengetik huruf pertama email belum salah, dia belum
selesai. Pesan "email tidak valid" saat itu terasa seperti dimarahi sebelum diberi kesempatan.
