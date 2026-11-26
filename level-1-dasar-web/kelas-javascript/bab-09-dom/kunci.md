# Kunci Bab 9. DOM

[Kembali ke materi](materi.md)

## Level 1

```js
document.querySelector("#nama").textContent = profil.nama;
document.querySelector("#prodi").textContent = profil.prodi;

const ul = document.querySelector("#keahlian");
for (const k of profil.keahlian) {
  const li = document.createElement("li");
  li.textContent = k;
  ul.append(li);
}

if (profil.tersedia) {
  document.querySelector(".kartu").classList.add("tersedia");
}
```

## Level 2

```js
function render(data) {
  const tbody = document.querySelector("#isi");
  tbody.replaceChildren();

  for (const p of data) {
    const tr = document.createElement("tr");
    for (const nilai of [p.nama, p.judul, p.jatuhTempo]) {
      const td = document.createElement("td");
      td.textContent = nilai;
      tr.append(td);
    }
    if (p.terlambat) {
      tr.classList.add("terlambat");
    }
    tbody.append(tr);
  }

  const jumlah = data.filter((p) => p.terlambat).length;
  document.querySelector("#ringkas").textContent = `Terlambat: ${jumlah}`;
}

render(peminjaman);
```

Perulangan kecil `for (const nilai of [...])` menghindari menulis tiga blok `td` yang sama.

## Level 3

Sebelum diperbaiki (hasil percobaan): komentar kedua menjadi elemen `<img>` sungguhan. Gambarnya gagal
dimuat, atribut `onerror` dijalankan, dan Console mencetak `XSS: kode penyerang jalan!`. Di website nyata,
kode itu bisa mencuri sesi login orang yang membuka halaman.

```js
const ul = document.querySelector("#komentar");
for (const k of komentar) {
  const li = document.createElement("li");
  li.textContent = k;
  ul.append(li);
}
```

Sesudah: komentar kedua tampil sebagai teks `<img src=...>`, dan Console bersih. Pelajari lebih lanjut di
[modul keamanan web, bab XSS](../../../modul-keamanan-web/06-xss-dan-csrf/).
