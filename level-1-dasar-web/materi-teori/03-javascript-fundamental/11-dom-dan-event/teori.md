# DOM dan Event: Membuat Halaman Bereaksi

> Waktu baca: 25 menit. Contoh di sini dijalankan di **browser**, bukan Node. Buat satu file
> HTML, pasang `<script src="app.js" defer></script>`, lalu buka Console di DevTools.
>
> Prasyarat: [callback dan higher-order function](../07-callback-dan-higher-order/teori.md) dan
> [struktur dokumen HTML](../../01-html-fundamental/01-struktur-dokumen-dan-teks/teori.md).

## Kenapa ini penting

Sejauh ini JavaScript-mu berjalan di terminal. Di browser, JavaScript bisa membaca isi halaman,
mengubahnya, dan bereaksi saat pengguna mengetik atau mengklik. Mini proyek todo list di
Minggu 7 memakai semua yang ada di topik ini.

Topik ini juga penting untuk memahami **kenapa React ada**. Setelah menulis aplikasi kecil
dengan DOM langsung, kamu akan merasakan sendiri bagian yang merepotkan, dan React adalah
jawaban untuk kerepotan itu.

## DOM: halaman sebagai pohon objek

Browser mengubah HTML menjadi pohon objek yang disebut **DOM** (*Document Object Model*).
Setiap elemen adalah objek JavaScript yang bisa dibaca dan diubah. Pintu masuknya adalah
`document`.

## Memilih elemen

```javascript
const judul = document.querySelector("#judul");      // satu elemen (yang pertama cocok)
const info = document.querySelectorAll(".info");     // semua yang cocok (NodeList)
const kosong = document.querySelector("#tidak-ada"); // null kalau tidak ketemu
```

Selector-nya sama persis dengan selector CSS. Kalau hasilnya `null`, mengakses
`kosong.textContent` langsung error. Penyebab paling umum: salah ketik id, atau script
dijalankan sebelum HTML-nya selesai dibaca (tambahkan `defer` di tag `<script>`).

## Mengubah isi: `textContent` atau `innerHTML`?

```javascript
judul.textContent = "Daftar Tugas Hari Ini"; // teks biasa
judul.innerHTML = "<b>Daftar</b> Tugas";     // dibaca sebagai HTML
```

**Untuk data dari pengguna, selalu `textContent`.** `innerHTML` menjalankan HTML apa pun yang
dimasukkan, termasuk kode jahat:

```javascript
const nama = '<img src=x onerror="alert(\'diretas\')">'; // diketik pengguna di form
li.innerHTML = nama;   // ❌ kode di onerror dijalankan
li.textContent = nama; // ✅ tampil sebagai teks biasa, tidak dijalankan
```

Celah ini disebut **XSS** (*Cross-Site Scripting*), salah satu celah keamanan web paling
umum. Pakai `innerHTML` hanya untuk HTML yang kamu tulis sendiri, tidak pernah untuk input
pengguna.

## Membuat dan menambah elemen

```javascript
const li = document.createElement("li");
li.textContent = "Belajar DOM";
li.classList.add("tugas");
document.querySelector("#daftar").append(li);
```

## Class untuk mengubah tampilan

```javascript
li.classList.add("selesai");     // tambah
li.classList.remove("selesai");  // hapus
li.classList.toggle("selesai");  // tambah kalau belum ada, hapus kalau sudah ada
```

Ubah tampilan dengan **mengganti class**, dan biarkan CSS yang mengatur warnanya. Hindari
menulis `li.style.color = "gray"` di JavaScript. Pembagian tugas tetap jelas: HTML struktur,
CSS tampilan, JavaScript perilaku.

## Event: bereaksi terhadap pengguna

```javascript
const tombol = document.querySelector("#simpan");

tombol.addEventListener("click", (event) => {
  console.log("diklik!", event.target);
});
```

`addEventListener(jenis, callback)`: "kalau terjadi `click` pada tombol ini, jalankan fungsi
ini". Ingat topik callback: yang dikirim adalah **fungsinya**, bukan hasil memanggilnya.

Event yang sering dipakai: `click`, `submit` (form dikirim), `input` (isi berubah setiap
ketikan), `change`, `keydown`.

### Form: hentikan muat ulang halaman

```javascript
document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault(); // tanpa ini, halaman dimuat ulang dan semua data hilang
  const isian = document.querySelector("#isian");
  const judulBaru = isian.value.trim();
  if (judulBaru === "") return; // validasi sederhana
  // ... tambahkan tugas ...
  isian.value = "";
});
```

Dengarkan event `submit` di form, bukan `click` di tombol. Dengan begitu, menekan `Enter` di
kotak isian juga berfungsi.

## Pola penting: data → render

Cara paling rapi membuat aplikasi kecil dengan DOM:

1. Simpan data di **satu variabel** (array tugas).
2. Buat **satu fungsi `render`** yang menggambar ulang seluruh daftar dari data itu.
3. Setiap ada perubahan: ubah data, lalu panggil `render()`.

```javascript
let tugas = [];
const daftar = document.querySelector("#daftar");

function render() {
  daftar.innerHTML = ""; // kosongkan (aman: bukan input pengguna)
  for (const t of tugas) {
    const li = document.createElement("li");
    li.textContent = t.judul;
    li.dataset.id = t.id; // jadi atribut data-id="..."
    if (t.selesai) li.classList.add("selesai");

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.className = "hapus";
    li.append(hapus);

    daftar.append(li);
  }
}
```

Fungsi tambah dan hapus tidak menyentuh DOM sama sekali. Mereka hanya mengubah `tugas`
(memakai pola CRUD dari topik 05), lalu memanggil `render()`. Tampilan selalu sesuai data.

**Inilah ide dasar React.** Di React, data disebut *state*, dan React memanggil "render" untuk
kamu setiap state berubah, dengan cara yang jauh lebih efisien.

## Event delegation: satu pendengar untuk banyak tombol

Tombol "Hapus" dibuat ulang setiap `render`. Daripada memasang event di setiap tombol, pasang
**satu** di induknya:

```javascript
daftar.addEventListener("click", (event) => {
  if (!event.target.classList.contains("hapus")) return; // bukan tombol hapus, abaikan
  const id = Number(event.target.closest("li").dataset.id);
  tugas = tugas.filter((t) => t.id !== id);
  render();
});
```

Klik pada tombol "naik" ke induknya, jadi induk bisa memeriksa `event.target`, yaitu elemen
yang benar-benar diklik. `closest("li")` mencari leluhur terdekat berupa `<li>`. Perhatikan
`Number(...)`: nilai `dataset` selalu teks.

## Menyimpan data di browser: `localStorage`

```javascript
localStorage.setItem("tugas", JSON.stringify(tugas)); // simpan: harus teks

const tersimpan = localStorage.getItem("tugas");      // ambil: teks, atau null
tugas = tersimpan ? JSON.parse(tersimpan) : [];
```

- `localStorage` hanya menyimpan **teks**. `setItem("x", { a: 1 })` menyimpan
  `"[object Object]"`. Ubah dulu dengan `JSON.stringify`.
- Data hanya ada di browser itu, di perangkat itu. Bukan database.
- `JSON.parse` bisa gagal kalau isinya rusak. Bungkus dengan `try/catch` dan sediakan nilai
  bawaan.
- Jangan simpan password atau data sensitif di sini; script apa pun di halaman bisa membacanya.

## Kesalahan umum

- **`innerHTML` dengan input pengguna** (celah XSS).
- **Lupa `event.preventDefault()`** di form.
- **Script jalan sebelum HTML dimuat**, sehingga `querySelector` menghasilkan `null`.
- **Mengubah DOM di banyak tempat** tanpa satu sumber data, sehingga tampilan dan data tidak
  sinkron.
- **Lupa bahwa `dataset` dan `input.value` selalu teks.**
- **Menyimpan object ke `localStorage` tanpa `JSON.stringify`.**

## Ringkasan

- DOM = halaman sebagai pohon objek. `querySelector` untuk memilih.
- `textContent` untuk data pengguna; `innerHTML` hanya untuk HTML buatan sendiri.
- `classList` untuk mengubah tampilan lewat CSS.
- `addEventListener` + callback; `preventDefault` di form.
- Pola data → `render()`; event delegation untuk elemen yang dibuat ulang.
- `localStorage` menyimpan teks: `JSON.stringify` dan `JSON.parse`.

## Lanjut

- Tutorial: [JavaScript interaktif](../../../tutorial/04-javascript-interaktif.md) dan
  [debug dengan Chrome DevTools](../../../tutorial/05-debug-chrome-devtools.md).
- Mini proyek Minggu 7: todo list di browser dengan data tersimpan di `localStorage`, ditulis
  dari file kosong.
- Materi berikutnya: [TypeScript](../../04-typescript-fundamental/README.md) (Minggu 14), atau
  lanjut ke Node.js di Fase 3.
