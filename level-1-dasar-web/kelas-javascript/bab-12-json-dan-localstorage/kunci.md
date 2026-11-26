# Kunci Bab 12. JSON dan localStorage

[Kembali ke materi](materi.md)

## Level 1

```js
function simpanData(gudang, kunci, data) {
  gudang.setItem(kunci, JSON.stringify(data));
}

function muatData(gudang, kunci, bawaan) {
  try {
    const teks = gudang.getItem(kunci);
    return teks === null ? bawaan : JSON.parse(teks);
  } catch {
    return bawaan;
  }
}
```

Di browser, panggil dengan `muatData(localStorage, "kunci", [])`. Teknik mengirim "alat" lewat parameter
supaya bisa diganti saat diuji disebut *dependency injection*.

## Level 2

```js
const KUNCI = "bacaan-saya";
let bacaan = muatData(localStorage, KUNCI, []);

function render() {
  const ul = document.querySelector("#daftar");
  ul.replaceChildren();
  for (const b of bacaan) {
    const li = document.createElement("li");
    li.dataset.id = b.id;

    const label = document.createElement("label");
    const cek = document.createElement("input");
    cek.type = "checkbox";
    cek.checked = b.selesai;
    label.append(cek, " " + b.judul);

    const hapus = document.createElement("button");
    hapus.type = "button";
    hapus.className = "hapus";
    hapus.textContent = "Hapus";

    li.append(label, " ", hapus);
    ul.append(li);
  }
  const selesai = bacaan.filter((b) => b.selesai).length;
  document.querySelector("#ringkas").textContent = `${selesai} dari ${bacaan.length} selesai`;
}

function ubah(dataBaru) {
  bacaan = dataBaru;
  simpanData(localStorage, KUNCI, bacaan);
  render();
}

document.querySelector("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = e.target.elements.judul;
  ubah([...bacaan, { id: crypto.randomUUID(), judul: input.value.trim(), selesai: false }]);
  input.value = "";
});

document.querySelector("#daftar").addEventListener("change", (e) => {
  const id = e.target.closest("li").dataset.id;
  ubah(bacaan.map((b) => (b.id === id ? { ...b, selesai: e.target.checked } : b)));
});

document.querySelector("#daftar").addEventListener("click", (e) => {
  if (!e.target.closest(".hapus")) return;
  const id = e.target.closest("li").dataset.id;
  ubah(bacaan.filter((b) => b.id !== id));
});

render();
```

Satu fungsi `ubah` memastikan setiap perubahan **selalu** disimpan lalu dirender. Lupa salah satunya
adalah bug yang paling sering muncul di pola ini.

## Level 3

```js
function bacaImpor(teks) {
  let data;
  try {
    data = JSON.parse(teks);
  } catch {
    return { error: "Teks bukan JSON yang valid." };
  }
  if (!Array.isArray(data)) {
    return { error: "Data harus berupa daftar (array)." };
  }
  if (!data.every((b) => b && typeof b.judul === "string")) {
    return { error: "Setiap item wajib punya judul berupa teks." };
  }
  return {
    data: data.map((b) => ({
      id: typeof b.id === "string" ? b.id : crypto.randomUUID(),
      judul: b.judul,
      selesai: b.selesai === true,
    })),
  };
}

document.querySelector("#ekspor").addEventListener("click", () => {
  document.querySelector("#json").value = JSON.stringify(bacaan, null, 2);
});

document.querySelector("#impor").addEventListener("click", () => {
  const hasil = bacaImpor(document.querySelector("#json").value);
  const pesan = document.querySelector("#pesan");
  if (hasil.error) {
    pesan.textContent = hasil.error;
    return;
  }
  ubah(hasil.data);
  pesan.textContent = `${hasil.data.length} judul diimpor.`;
});
```

**Jangan pernah percaya data dari luar**, walaupun "dari luar" itu hanya kotak teks. Periksa bentuknya,
lalu bangun ulang objeknya hanya dengan properti yang kamu kenal. Pola yang sama dipakai di server.
