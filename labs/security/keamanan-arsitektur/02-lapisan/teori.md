# Bab 02 · Memisahkan bagian aplikasi

**Setelah bab ini kamu bisa** membagi aplikasi menjadi lapisan, sehingga satu bagian
bisa diganti dan diuji tanpa membongkar bagian lain.

## Masalahnya

Satu fungsi membaca permintaan, memeriksa aturan, menulis database, dan mencetak
tampilan. Saat database diganti, semua ikut berubah. Saat aturan salah, kamu harus
menyalakan server hanya untuk mengujinya.

## Gambaran

```text
antarmuka            layanan               penyimpanan
(HTTP, terminal) ──► (aturan) ──────────►  (database, memori)
menerjemahkan        memutuskan            menyimpan
```

Setiap lapisan punya satu alasan untuk berubah. Aturan tidak tahu apakah datanya
disimpan di PostgreSQL atau di memori.

## Istilah

| Istilah | Arti sederhana |
|---|---|
| Arsitektur | Pembagian tugas antarbagian dan cara mereka bekerja sama |
| Kontrak | Janji sebuah bagian: masukannya, hasilnya, dan kegagalannya |
| Dependensi | Bagian lain yang dibutuhkan supaya sebuah bagian bekerja |
| *Dependency injection* | Dependensi diberikan dari luar, bukan dibuat sendiri di dalam |
| *Trade-off* | Yang didapat dan yang dikorbankan dari sebuah pilihan |

## Contoh lengkap

Aturan perpustakaan: setiap anggota boleh meminjam paling banyak dua buku.

```js
// Penyimpanan: hanya tahu cara menyimpan.
function createMemoryStore() {
  const loans = [];
  return {
    countByMember: (member) => loans.filter((loan) => loan.member === member).length,
    save: (loan) => { loans.push(loan); },
  };
}

// Layanan: hanya tahu aturan.
function createLoanService(store) {
  return {
    borrow(member, book) {
      if (store.countByMember(member) >= 2) return { ok: false, error: "LIMIT_REACHED" };
      store.save({ member, book });
      return { ok: true };
    },
  };
}

// Antarmuka: menerjemahkan hasil menjadi tampilan.
const messages = { LIMIT_REACHED: "Batas dua buku sudah tercapai." };
function show(result) {
  console.log(result.ok ? "Berhasil dipinjam." : messages[result.error]);
}

const service = createLoanService(createMemoryStore());
show(service.borrow("Nina", "Laut"));
show(service.borrow("Nina", "Gunung"));
show(service.borrow("Nina", "Hutan"));
```

Hasilnya:

```text
Berhasil dipinjam.
Berhasil dipinjam.
Batas dua buku sudah tercapai.
```

Perhatikan tiga hal:

1. `createLoanService` menerima `store` dari luar. Untuk pengujian, kamu bisa memberi
   penyimpanan tiruan.
2. Layanan mengembalikan kode `LIMIT_REACHED`, bukan kalimat. Kalimat untuk pengguna
   adalah urusan antarmuka.
3. Tidak ada `console.log` di dalam layanan.

Waktu juga dependensi. Kode yang memanggil `Date.now()` di dalam aturan sulit diuji
karena hasilnya selalu berubah. Kirim fungsi `now` dari luar.

## Hubungannya dengan keamanan

Kalau aturan hak akses tersebar di sepuluh rute, satu rute yang terlupa menjadi
celah. Kalau aturannya di layanan, semua jalan masuk melewati pemeriksaan yang sama.

## Menulis keputusan arsitektur

Catatan keputusan disebut **ADR** (*Architecture Decision Record*). Isinya pendek:
keadaan saat itu, pilihan yang ada, keputusan, dan akibatnya. Enam bulan lagi kamu akan
lupa alasannya, dan catatan ini mengingatkanmu. Gunakan [templat ADR](../templat/adr.md).

## Kesalahan yang sering terjadi

| Gejala | Penyebab |
|---|---|
| Uji aturan membutuhkan server menyala | Aturan tercampur dengan HTTP atau database |
| Banyak lapisan yang hanya meneruskan data | Pembagian terlalu banyak untuk aplikasi kecil |
| Dua layanan saling memanggil | Batasnya salah. Tentukan siapa pemilik aturannya |

## Coba utak-atik

Buat berkas `progress/workspace/praktik/coba.mjs` dan salin [contoh](contoh.mjs) di atas
ke dalamnya. Jalankan dari folder utama repo:

```powershell
node progress/workspace/praktik/coba.mjs
```

Ubah **satu baris percobaan** setiap kali. Tulis tebakanmu, jalankan, lalu kembalikan
kodenya sebelum mencoba yang berikutnya.

| Percobaan | Tebak dulu |
|---|---|
| 1. Ubah batas `>= 2` menjadi `>= 1` | Baris mana yang berubah? |
| 2. Hapus baris `store.save({ member, book });` | Apakah batasnya masih bekerja? |
| 3. Ganti peminjam terakhir menjadi `"Eka"` | Apakah masih ditolak? |

<details>
<summary>Hasil percobaan</summary>

1. Peminjaman kedua ikut ditolak. Hanya satu baris aturan yang disentuh.
2. Tidak. Semua berhasil, karena penyimpanan selalu melaporkan nol pinjaman.
3. Tidak. Batas dihitung per anggota.

</details>

Terakhir, buat satu percobaanmu sendiri dan catat apa yang kamu pelajari.

## Cek paham

Kamu ingin menyimpan pinjaman ke berkas, bukan memori. Bagian mana yang berubah?

<details>
<summary>Jawaban</summary>

Hanya penyimpanan. Buat objek baru yang punya `countByMember` dan `save`, lalu
berikan ke `createLoanService`. Aturan dan tampilan tidak berubah.

</details>

Lanjut ke [latihan](latihan.md).
