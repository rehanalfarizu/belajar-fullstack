# Soal Teori: Testing

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Jenis test

Pilih unit, integrasi, atau E2E:

a. Fungsi `hitungPoin(pinjaman)` memberi 10 poin untuk pengembalian tepat waktu.
b. `POST /api/pinjaman` menyimpan data ke database dan menjawab 201.
c. Anggota login, mencari buku, meminjam, lalu melihatnya di halaman "Rak Saya".
d. Komponen `FormUlasan` menampilkan error saat bintang tidak dipilih (API ditiru dengan MSW).

## Soal 2: Tulis unit test

Fungsi `statusPinjaman(jatuhTempo, hariIni)` mengembalikan `"aman"`, `"hari-ini"`, atau
`"terlambat"`. Tulis test untuk ketiga keadaan, ditambah satu kasus tepi.

## Soal 3: Cara mencari elemen

Urutkan dari yang paling disarankan, dan jelaskan kenapa:
`getByTestId("tombol-simpan")`, `getByRole("button", { name: "Simpan" })`,
`container.querySelector(".btn-primary")`, `getByText("Simpan")`.

## Soal 4: Test yang kadang gagal

```jsx
await user.click(screen.getByRole("button", { name: "Muat ulasan" }));
expect(screen.getByText("Buku yang bagus!")).toBeInTheDocument();
```

Test ini lolos di laptopmu, tapi kadang gagal di CI. Kenapa? Perbaiki.

## Soal 5: Server sungguhan

Test komponen `DaftarBuku` memanggil API production sungguhan. Sebutkan tiga masalahnya. Apa
penggantinya?

## Soal 6: Menguji error

Kamu ingin memastikan `DaftarBuku` menampilkan "Gagal memuat" saat server error 500. Bagaimana
membuat keadaan ini dalam test tanpa merusak server?

## Soal 7: Coverage

Atasanmu meminta coverage 100%. Temanmu menambah test yang memanggil semua fungsi tanpa `expect`.
Apakah ini berguna? Jelaskan.

## Soal 8: Bug baru

Pengguna melaporkan denda tidak dihitung untuk peminjaman yang terlambat tepat 1 hari. Apa urutan
langkah yang baik untuk memperbaikinya, dengan test?
