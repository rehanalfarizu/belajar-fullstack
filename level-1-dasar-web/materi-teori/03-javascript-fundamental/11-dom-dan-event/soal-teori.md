# Soal Teori: DOM dan Event

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Memilih elemen

```html
<ul id="menu">
  <li class="item">Kopi</li>
  <li class="item">Teh</li>
</ul>
```

Apa hasil setiap baris?

```javascript
document.querySelector(".item").textContent;
document.querySelectorAll(".item").length;
document.querySelector("#produk");
```

## Soal 2: `null`

```html
<head>
  <script src="app.js"></script>
</head>
<body>
  <h1 id="judul">Halo</h1>
</body>
```

Isi `app.js`: `document.querySelector("#judul").textContent = "Selamat datang";`

Halaman menampilkan error `Cannot set properties of null`. Kenapa? Sebutkan dua cara
memperbaikinya.

## Soal 3: `textContent` atau `innerHTML`

Kolom komentar menampilkan komentar pengguna dengan `div.innerHTML = komentar;`. Seseorang
mengirim komentar berisi `<img src=x onerror="...">`.

a. Apa yang terjadi?
b. Apa nama celah keamanan ini?
c. Perbaiki kodenya.

## Soal 4: Form yang memuat ulang

```javascript
form.addEventListener("submit", () => {
  const nama = input.value;
  daftar.append(buatItem(nama));
});
```

Item muncul sekejap lalu hilang. Kenapa? Perbaiki.

## Soal 5: Mengirim fungsi

Apa beda dua baris ini, dan mana yang benar?

```javascript
tombol.addEventListener("click", simpan());
tombol.addEventListener("click", simpan);
```

## Soal 6: Data → render

Jelaskan dengan kata sendiri pola "satu sumber data + satu fungsi `render`". Apa keuntungannya
dibandingkan menambah dan menghapus elemen DOM langsung di setiap event?

## Soal 7: Event delegation

```javascript
const id = event.target.closest("li").dataset.id;
tugas = tugas.filter((t) => t.id !== id);
```

Data `tugas` memakai id berupa angka (misalnya `1732500000000`). Setelah tombol hapus diklik,
tugasnya tidak terhapus. Kenapa? Perbaiki.

## Soal 8: `localStorage`

```javascript
localStorage.setItem("tugas", tugas);
const data = localStorage.getItem("tugas");
```

`tugas` adalah array object. Apa isi `data`? Perbaiki penyimpanan dan pengambilannya, termasuk
kasus saat belum ada data tersimpan.

## Soal 9: Kenapa React?

Setelah membuat todo list dengan DOM langsung, sebutkan dua hal yang terasa merepotkan, yang
menurutmu menjadi alasan orang membuat React.
