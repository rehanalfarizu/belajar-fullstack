# Bab 10. Menguji Komponen

> Prasyarat: [Bab 9](../bab-09-custom-hook/materi.md) dan Kelas Node [bab 12](../../../level-2-backend-nodejs/kelas-node/bab-12-menguji-api/materi.md).
> Kode contoh di folder [`contoh/`](contoh/), file latihan di [`latihan/`](latihan/).

Semua latihan sejak bab 1 diuji dengan **Vitest** (*test runner* bawaan Vite, mirip `node:test`) dan
**Testing Library**. Sekarang kamu yang menulisnya.

## 10.1 Uji pertama

Kode: `contoh/tombol-suka.test.jsx` (menguji `contoh/tombol-suka.jsx`)

```jsx
import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TombolSuka from "./tombol-suka.jsx";

test("awalnya belum disukai", () => {
  render(<TombolSuka />);
  expect(screen.getByRole("button", { name: "Suka" })).toHaveAttribute("aria-pressed", "false");
});

test("klik mengubah tampilan dan memberi tahu induk", async () => {
  const user = userEvent.setup();
  const onUbah = vi.fn();
  render(<TombolSuka onUbah={onUbah} />);

  await user.click(screen.getByRole("button", { name: "Suka" }));

  expect(screen.getByRole("button", { name: "Disukai" })).toHaveAttribute("aria-pressed", "true");
  expect(onUbah).toHaveBeenCalledWith(true);
});
```

### Hasilnya

```
✓ bab-10-menguji-komponen/contoh/tombol-suka.test.jsx > awalnya belum disukai
✓ bab-10-menguji-komponen/contoh/tombol-suka.test.jsx > klik mengubah tampilan dan memberi tahu induk
Test Files  1 passed (1)
Tests  2 passed (2)
```

| Kode | Arti |
|---|---|
| `render(<Komponen />)` | Render ke DOM tiruan (jsdom) |
| `screen.getByRole("button", { name: "Suka" })` | Cari elemen **seperti pengguna mencarinya**: berdasarkan peran dan nama yang terbaca |
| `userEvent.setup()` lalu `await user.click(...)` | Meniru pengguna sungguhan: fokus, mouse, keyboard. Selalu `await`. |
| `vi.fn()` | Fungsi palsu yang mencatat setiap panggilannya |
| `toHaveAttribute`, `toBeDisabled`, `toHaveTextContent` | Pemeriksaan tambahan dari `@testing-library/jest-dom` |

Jalankan uji satu bab: `npm run uji -- bab-10-menguji-komponen`. Mode pantau (uji ulang setiap file
disimpan): `npx vitest bab-10-menguji-komponen`.

## 10.2 Urutan memilih query

Testing Library sengaja mendorong uji yang mirip cara orang memakai halaman. Urutan yang disarankan:

| Prioritas | Query | Kapan |
|---|---|---|
| 1 | `getByRole(peran, { name })` | Hampir selalu: tombol, tautan, heading, input, list |
| 2 | `getByLabelText("Email")` | Input form |
| 3 | `getByText("...")` | Teks biasa |
| 4 | `getByAltText`, `getByTitle` | Gambar |
| Terakhir | `getByTestId` | Kalau benar-benar tidak ada cara lain |

Bonus: kalau `getByRole` tidak bisa menemukan tombolmu, kemungkinan besar pembaca layar juga tidak.
Menulis uji sekaligus memeriksa aksesibilitas.

| Awalan | Tidak ditemukan | Dipakai untuk |
|---|---|---|
| `getBy...` | melempar error | elemen yang harus ada sekarang |
| `queryBy...` | `null` | memastikan elemen **tidak** ada: `expect(screen.queryByRole("alert")).toBeNull()` |
| `findBy...` | Promise yang menunggu (bawaan 1 detik) | elemen yang muncul nanti, misalnya setelah data tiba |

## 10.3 Fungsi palsu dan data palsu

Komponen yang mengambil data diuji dengan memberinya fungsi palsu, bukan server sungguhan:

```jsx
const ambil = vi.fn().mockResolvedValue([{ id: 1, judul: "Sapiens", stok: 2 }]);
render(<DaftarBuku ambil={ambil} />);
expect(await screen.findByText("Sapiens")).toBeInTheDocument();

const gagal = vi.fn().mockRejectedValue(new Error("Server mati"));
```

Itulah sebabnya latihan bab 6 dan proyek bab 12 menerima fungsi `ambil` dari luar, atau memusatkan semua
`fetch` di satu modul `api.js` yang bisa diganti saat uji dengan `vi.mock("./api.js")`.

## 10.4 Mengukur kualitas uji

Sama seperti Kelas Node bab 12: latihan bab ini memberi satu versi komponen yang benar dan beberapa versi yang
**sengaja salah** di `latihan/versi/`. Ujimu (file `*.uji.jsx`) harus lulus di versi asli dan gagal di setiap
versi salah. `npm run uji -- bab-10` menjalankan ujimu pada versi asli, sekaligus pemeriksa
(`*.uji.test.jsx`) yang mencoba semua versi.

Untuk mencoba satu versi: `VERSI=c npx vitest run bab-10-menguji-komponen/latihan/01-penghitung.uji.jsx`.

## Kesalahan umum

- Lupa `await` pada `user.click` dan `findBy`.
- `getByTestId` di mana-mana. Uji jadi lulus walau tombolnya tidak bisa dipakai pembaca layar.
- Menguji detail dalam (nilai state, nama fungsi) alih-alih yang terlihat pengguna.
- Uji yang memanggil server sungguhan: lambat dan tergantung jaringan.
- Hanya menguji jalan yang lancar.

## Latihan

Semua file latihan sudah disiapkan di folder [`latihan/`](latihan/). Soal ada di komentar paling atas setiap file.

Sebagian besar latihan punya **uji otomatis** (file `.test.jsx`). Jalankan dari folder `kelas-react`:

```bash
npm run uji -- bab-10-menguji-komponen/latihan/
```

Untuk melihat komponenmu di browser, jalankan `npm run dev` lalu pilih filenya di galeri. Kerjakan sampai semua uji lulus. Jangan ubah file `.test.jsx`. Jawaban yang bukan kode ditulis di [`latihan/jawaban.md`](latihan/jawaban.md). Kunci ada di [kunci.md](kunci.md): buka setelah mencoba sendiri.

### Pemanasan: Rusak dan lihat uji gagal

Tidak ada kode, jawab di `latihan/jawaban.md`.

Di `contoh/tombol-suka.jsx`, ganti `onUbah(!suka)` menjadi `onUbah(suka)`. Jalankan ujinya dan baca pesan gagalnya dengan teliti. Kembalikan. Tulis di `jawaban.md`: bagian mana dari pesan itu yang langsung memberi tahu letak kesalahannya?

**Selesai kalau:**
- [ ] Terbiasa membaca pesan gagal Vitest.

### Level 1: Uji penghitung

File: [`latihan/01-penghitung.uji.jsx`](latihan/01-penghitung.uji.jsx), [`latihan/01-penghitung.uji.test.jsx`](latihan/01-penghitung.uji.test.jsx), [`latihan/penghitung.jsx`](latihan/penghitung.jsx), [`latihan/versi/penghitung-asli.jsx`](latihan/versi/penghitung-asli.jsx), [`latihan/versi/penghitung-a.jsx`](latihan/versi/penghitung-a.jsx), [`latihan/versi/penghitung-b.jsx`](latihan/versi/penghitung-b.jsx), [`latihan/versi/penghitung-c.jsx`](latihan/versi/penghitung-c.jsx), [`latihan/versi/penghitung-d.jsx`](latihan/versi/penghitung-d.jsx), [`latihan/versi/penghitung-e.jsx`](latihan/versi/penghitung-e.jsx)

Tulis uji untuk `Penghitung` dari `./penghitung.jsx`. Spesifikasi: props `awal` (bawaan 0) dan `maks` (bawaan 5); menampilkan `Jumlah: n`; tombol `Tambah` (+1) dan `Kurang` (−1); `Kurang` nonaktif di 0, `Tambah` nonaktif di `maks`; `Atur ulang` kembali ke `awal`. Harus menangkap 5 versi salah.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 2: Uji form masuk

File: [`latihan/02-form-masuk.uji.jsx`](latihan/02-form-masuk.uji.jsx), [`latihan/02-form-masuk.uji.test.jsx`](latihan/02-form-masuk.uji.test.jsx), [`latihan/form-masuk.jsx`](latihan/form-masuk.jsx), [`latihan/versi/form-masuk-asli.jsx`](latihan/versi/form-masuk-asli.jsx), [`latihan/versi/form-masuk-a.jsx`](latihan/versi/form-masuk-a.jsx), [`latihan/versi/form-masuk-b.jsx`](latihan/versi/form-masuk-b.jsx), [`latihan/versi/form-masuk-c.jsx`](latihan/versi/form-masuk-c.jsx), [`latihan/versi/form-masuk-d.jsx`](latihan/versi/form-masuk-d.jsx), [`latihan/versi/form-masuk-e.jsx`](latihan/versi/form-masuk-e.jsx), [`latihan/versi/form-masuk-f.jsx`](latihan/versi/form-masuk-f.jsx)

Tulis uji untuk `FormMasuk({ onMasuk })` dari `./form-masuk.jsx`. Spesifikasi: input `Email` dan `Kata sandi` (sandi harus tersembunyi, `type="password"`); kosong → pesan `Email dan kata sandi wajib diisi` dengan `role="alert"` dan `onMasuk` tidak dipanggil; kalau isi, `onMasuk({ email, sandi })` dipanggil dengan email di-trim dan huruf kecil; selama `onMasuk` belum selesai, tombol bertuliskan `Memproses...` dan nonaktif; kalau `onMasuk` melempar error, pesannya tampil sebagai alert. Harus menangkap 6 versi salah.

**Selesai kalau:**
- [ ] Semua uji lulus.

### Level 3: Uji daftar dengan data palsu

File: [`latihan/03-daftar.uji.jsx`](latihan/03-daftar.uji.jsx), [`latihan/03-daftar.uji.test.jsx`](latihan/03-daftar.uji.test.jsx), [`latihan/daftar-buku.jsx`](latihan/daftar-buku.jsx), [`latihan/versi/daftar-buku-asli.jsx`](latihan/versi/daftar-buku-asli.jsx), [`latihan/versi/daftar-buku-a.jsx`](latihan/versi/daftar-buku-a.jsx), [`latihan/versi/daftar-buku-b.jsx`](latihan/versi/daftar-buku-b.jsx), [`latihan/versi/daftar-buku-c.jsx`](latihan/versi/daftar-buku-c.jsx), [`latihan/versi/daftar-buku-d.jsx`](latihan/versi/daftar-buku-d.jsx), [`latihan/versi/daftar-buku-e.jsx`](latihan/versi/daftar-buku-e.jsx)

Tulis uji untuk `DaftarBuku({ ambil })` dari `./daftar-buku.jsx`, dengan `ambil` berupa `vi.fn()`. Spesifikasi: selama menunggu tampil `Memuat...` (`role="status"`); berhasil → `<li>` judul, dengan ` (habis)` untuk stok 0 dan tidak ada angka 0 yang tersesat; array kosong → `Belum ada buku.`; error → alert berisi `Gagal: <pesan error>` dan tombol `Coba lagi` yang memanggil `ambil` lagi. Harus menangkap 5 versi salah.

**Selesai kalau:**
- [ ] Semua uji lulus.

## Ringkasan

- Vitest + Testing Library: `render`, `screen.getByRole`, `userEvent`, `expect`.
- Query seperti pengguna: peran dan label dulu, `testId` terakhir.
- `getBy` ada sekarang, `queryBy` memastikan tidak ada, `findBy` menunggu.
- Data dan fungsi dari luar diganti `vi.fn()`.

Berikutnya: [Bab 11. Performa dan keamanan](../bab-11-performa-dan-keamanan/materi.md)
