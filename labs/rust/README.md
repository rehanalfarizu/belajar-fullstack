# Laboratorium Rust — Ringkasan stok dari berkas

**ID `rust-cli` · Kesulitan 4 · Prasyarat `rust-result` · 60 menit**

Petugas menerima daftar stok dalam berkas teks sederhana. Buat fungsi
yang membaca baris-baris tersebut dan menghitung jumlah judul serta
jumlah eksemplar. Aplikasi baris perintah menghubungkan fungsi ke berkas.

## Kontrak

- Setiap baris berisi satu judul dan stok, dipisahkan satu koma. Judul
  boleh mengandung spasi dan harus memiliki isi setelah `trim()`.
  Format ini memakai pemisah koma sederhana. Judul dengan koma berada di luar format.
- Abaikan baris yang hanya berisi spasi. Nomor galat tetap mengacu pada
  nomor baris asli, dihitung mulai dari satu.
- Stok harus dapat diuraikan sebagai `u64`, bilangan bulat nonnegatif
  sampai batas tipe tersebut. Laporkan juga ketika jumlah stok terlalu besar.
- Kembalikan `StockSummary` pada keberhasilan. Pakai `InvalidLine` untuk
  judul kosong atau koma yang hilang, `InvalidStock` untuk jumlah yang
  tidak valid, dan `TotalOverflow` untuk jumlah yang melampaui batas.
- Untuk berkas tanpa judul, hasilnya adalah nol judul dan nol eksemplar.

## Praktik

1. Telusuri [data contoh](data/stok.txt) di kertas. Prediksi jumlah judul
   dan eksemplar setelah setiap baris.
2. Isi [kode awal](examples/latihan.rs). Jalankan dari `labs/rust`.

   ```bash
   cargo test --example latihan
   cargo run --example latihan
   ```

3. Uji dengan data sendiri. Lanjutkan dengan membuat program terminal
   yang membaca berkas, meneruskan teks ke fungsimu, dan melaporkan galat.
   [Program dan pengujian acuan](src/main.rs) dapat dipakai setelah mencoba.

   ```bash
   cargo test
   cargo run -- data/stok.txt
   ```

Program acuan menulis `Judul: 3` dan `Eksemplar: 8`. Jalur galat
mengembalikan status gagal. Uji juga dengan nama berkas yang tidak ada.
`cargo test` memeriksa solusi acuan. Gunakan `cargo test --example latihan`
untuk menguji jawabanmu. Uji latihan akan gagal selama fungsi masih berisi `todo!`.

Jika angka pada kasus batas salah, periksa bagaimana fungsi menambah stok.
Pertimbangkan `checked_add`, yang mengembalikan `None` bila penjumlahan
melampaui batas. Jika nomor galat bergeser, hitung nomor baris sebelum
melewati baris kosong.

Lulus ketika uji latihan berhasil, satu berkas baru bisa diolah, dan
kamu bisa menjelaskan beda galat membaca berkas dengan galat isinya.
[Solusi fungsi](src/lib.rs)
