# Kunci Bab 13. Asynchronous dan fetch

[Kembali ke materi](materi.md)

## Level 1

Urutannya: `["E", "A", "F", "C", "B", "D"]`.

1. `E`: kode biasa, berjalan pertama.
2. `A`: `jalankan()` dipanggil dan berjalan **sampai `await` pertama** seperti fungsi biasa.
3. `setTimeout(..., 0)` hanya menjadwalkan `B`, tidak langsung menjalankannya.
4. `await` membuat `jalankan` berhenti sementara dan mengembalikan kendali, jadi `F` tercatat.
5. `C`: lanjutan setelah `await Promise.resolve()` dijalankan begitu kode biasa selesai, **sebelum** timer.
6. `B`: timer 0 ms berjalan setelah itu.
7. `D`: setelah menunggu 10 ms.

Kamu tidak perlu menghafal aturan "antrean" ini. Yang penting: kode setelah `await` berjalan belakangan, dan
kode di luar fungsi async tidak menunggunya.

## Level 2

```js
function tunggu(ms) {
  return new Promise((selesai) => setTimeout(selesai, ms));
}

async function cobaUlang(tugas, kali) {
  let errorTerakhir;
  for (let i = 1; i <= kali; i++) {
    try {
      return await tugas();
    } catch (error) {
      errorTerakhir = error;
    }
  }
  throw errorTerakhir;
}
```

`return await` di dalam `try` penting: tanpa `await`, Promise yang gagal tidak tertangkap oleh `catch` di
fungsi ini.

## Level 3

```js
let semuaBuku = [];

function tampilkan(data) {
  const ul = document.querySelector("#daftar");
  ul.replaceChildren();
  for (const b of data) {
    const li = document.createElement("li");
    li.textContent = `${b.judul} (${b.penulis})${b.stok === 0 ? " - habis" : ""}`;
    ul.append(li);
  }
}

function saring() {
  const kata = document.querySelector("#cari").value.trim().toLowerCase();
  const cocok = semuaBuku.filter((b) => b.judul.toLowerCase().includes(kata));
  tampilkan(cocok);
  document.querySelector("#status").textContent =
    cocok.length === 0 ? "Tidak ada buku yang cocok." : `${cocok.length} buku`;
}

async function muat() {
  const status = document.querySelector("#status");
  status.textContent = "Memuat...";
  try {
    const respons = await fetch("buku.json");
    if (!respons.ok) throw new Error(`Server menjawab ${respons.status}`);
    semuaBuku = await respons.json();
    if (semuaBuku.length === 0) {
      status.textContent = "Belum ada buku.";
      return;
    }
    saring();
  } catch (error) {
    status.textContent = `Gagal memuat: ${error.message}. `;
    const ulang = document.createElement("button");
    ulang.type = "button";
    ulang.textContent = "Coba lagi";
    ulang.addEventListener("click", muat);
    status.append(ulang);
  }
}

document.querySelector("#cari").addEventListener("input", saring);
muat();
```

Data dimuat sekali ke `semuaBuku`. Pencarian hanya menyaring array itu. Inilah perbedaan **mengambil**
data dan **menampilkan** data.
