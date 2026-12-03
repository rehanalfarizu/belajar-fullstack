# Result, Option, dan masukan berkas

**ID `rust-result` · Prasyarat `rust-ownership` · 45 menit**

`Result<T, E>` membawa keberhasilan `Ok(T)` atau kegagalan `Err(E)`
yang dapat diproses pemanggil. `Option<T>` membawa nilai `Some(T)` atau
ketiadaan `None`. Gunakan `Result` ketika penyebab kegagalan penting,
seperti izin baca atau isi yang tidak sesuai format.

## Jejak satu baris

```rust
fn read_stock(line: &str) -> Result<u64, String> {
    let (_, value) = line
        .split_once(',')
        .ok_or_else(|| String::from("Pemisah koma tidak ditemukan."))?;
    value
        .trim()
        .parse::<u64>()
        .map_err(|_| String::from("Stok harus bilangan bulat nonnegatif."))
}
```

Untuk `"Bumi, 3"`, `split_once` memberi dua potongan pinjaman dari satu
string. `trim()` membuang spasi di sekitar jumlah. `parse` menghasilkan
`Ok(3)`. Untuk `"Bumi"`, hasil `None` diubah menjadi `Err` dengan pesan.
Operator `?` segera mengembalikan galat itu, sehingga `parse` tidak dijalankan.

Membaca berkas dengan `std::fs::read_to_string` juga menghasilkan
`Result`. Bedakan galat sistem operasi saat membuka berkas dari galat
format saat mengolah string. Antarmuka terminal melaporkan keduanya,
sementara fungsi pengolah teks tetap bisa diuji tanpa membaca disk.

## Praktik dan penilaian

1. Prediksi hasil fungsi untuk `"Laut, 0"`, `"Laut"`, dan `"Laut, -2"`.
   Buat uji dengan `assert_eq!` untuk satu keberhasilan dan dua kegagalan.
2. Tambahkan nomor baris pada galat agar pengguna tahu baris mana yang harus diperiksa.
3. Bandingkan perlakuan baris kosong dan berkas yang gagal dibuka.
   Tuliskan alasan kapan ketiadaan data sah dan kapan proses harus gagal.
4. Gunakan format yang dijelaskan di [laboratorium Rust](../../labs/rust/README.md)
   untuk menguji beberapa baris. Jangan menelan galat dari baris rusak.

Lulus setelah bisa menjelaskan titik eksekusi berpindah ketika `?`
menemui galat, dan menguji dua kategori kegagalan secara terpisah.
