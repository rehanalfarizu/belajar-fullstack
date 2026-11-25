# Soal Teori: Form Terkendali dan Validasi

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Isian yang tidak bisa diketik

```jsx
function FormNama() {
  const [nama, setNama] = useState("");
  return <input value={nama} />;
}
```

Pengguna mengetik, tapi tidak ada huruf yang muncul. Kenapa? Perbaiki.

## Soal 2: Alur input terkendali

Jelaskan urutan yang terjadi dari pengguna menekan tombol huruf "a" sampai huruf itu muncul di
isian terkendali.

## Soal 3: Satu fungsi untuk semua isian

Form punya isian `judul` (teks), `jumlah` (number), `kategori` (select), dan `penting` (checkbox).
Tulis state awal dan satu fungsi `ubah` untuk semuanya. Pastikan `jumlah` disimpan sebagai angka.

## Soal 4: Validasi

Tulis fungsi `validasiProduk(n)` yang mengembalikan object error untuk aturan:

- `nama` wajib, maksimal 50 huruf
- `harga` harus angka lebih dari 0
- `stok` harus bilangan bulat 0 atau lebih

## Soal 5: Klik dua kali

Pengguna yang tidak sabar mengklik tombol "Bayar" tiga kali. Server membuat tiga pembayaran.
Sebutkan perbaikan di frontend dan di backend.

## Soal 6: Pesan server

```jsx
const res = await fetch("/api/daftar", { method: "POST", /* ... */ });
if (!res.ok) {
  alert("Gagal");
  return;
}
```

API membalas 409 dengan `{ "pesan": "Email sudah terdaftar" }` atau 400 dengan
`{ "pesan": "Password minimal 8 karakter" }`. Apa kekurangan kode di atas? Perbaiki.

## Soal 7: Validasi di mana?

Temanmu bilang: "Form React-ku sudah memvalidasi semua isian, jadi API tidak perlu memvalidasi
lagi." Apakah dia benar? Jelaskan.

## Soal 8: Kapan menampilkan error

Form pendaftaran menampilkan "Format email tidak valid" begitu pengguna mengetik huruf pertama.
Apa masalahnya dari sisi pengalaman pengguna, dan alternatif apa yang lebih baik?
