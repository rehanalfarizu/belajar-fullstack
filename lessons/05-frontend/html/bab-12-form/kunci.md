# Kunci Bab 12. Form

[Kembali ke materi](materi.md)

## Level 1

```html
<form action="https://httpbin.org/get" method="get">
  <label for="nama">Nama</label>
  <input type="text" id="nama" name="nama">

  <label for="email">Email</label>
  <input type="email" id="email" name="email">

  <label for="pesan">Pesan</label>
  <textarea id="pesan" name="pesan" rows="5" cols="40"></textarea>

  <button type="submit">Kirim</button>
</form>
```

Di halaman httpbin, bagian `"args"` berisi `nama`, `email`, dan `pesan` sesuai isianmu.

## Level 2 dan Level 3

Level 3 adalah Level 2 ditambah validasi, jadi kuncinya digabung:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pendaftaran UKM</title>
  <style>
    label, legend { display: block; margin-top: 12px; }
    fieldset label { display: inline; margin-top: 0; }
  </style>
</head>
<body>
  <h1>Pendaftaran UKM</h1>
  <form action="https://httpbin.org/get" method="get">
    <label for="nama">Nama lengkap</label>
    <input type="text" id="nama" name="nama" required minlength="3" maxlength="60">

    <label for="nim">NIM</label>
    <input type="text" id="nim" name="nim" required pattern="[0-9]{2}\.[0-9]{2}\.[0-9]{4}"
      title="Format: 22.11.4567">

    <label for="email">Email</label>
    <input type="email" id="email" name="email" required>

    <label for="hp">Nomor HP</label>
    <input type="tel" id="hp" name="hp" required pattern="08[0-9]{8,11}"
      title="Diawali 08, total 10 sampai 13 angka">

    <label for="lahir">Tanggal lahir</label>
    <input type="date" id="lahir" name="lahir" required>

    <label for="prodi">Program studi</label>
    <select id="prodi" name="prodi" required>
      <option value="">-- pilih --</option>
      <option value="if">Informatika</option>
      <option value="si">Sistem Informasi</option>
      <option value="ti">Teknologi Informasi</option>
    </select>

    <label for="semester">Semester</label>
    <input type="number" id="semester" name="semester" required min="1" max="14">

    <fieldset>
      <legend>Jenis kelamin</legend>
      <input type="radio" id="lk" name="jk" value="laki-laki" required>
      <label for="lk">Laki-laki</label>
      <input type="radio" id="pr" name="jk" value="perempuan">
      <label for="pr">Perempuan</label>
    </fieldset>

    <fieldset>
      <legend>UKM yang diminati (pilih minimal satu)</legend>
      <input type="checkbox" id="ukm-musik" name="ukm" value="musik">
      <label for="ukm-musik">Musik</label>
      <input type="checkbox" id="ukm-robotik" name="ukm" value="robotik">
      <label for="ukm-robotik">Robotik</label>
      <input type="checkbox" id="ukm-futsal" name="ukm" value="futsal">
      <label for="ukm-futsal">Futsal</label>
      <input type="checkbox" id="ukm-pers" name="ukm" value="pers">
      <label for="ukm-pers">Pers Mahasiswa</label>
    </fieldset>

    <label for="alasan">Alasan bergabung</label>
    <textarea id="alasan" name="alasan" rows="4" cols="40"></textarea>

    <button type="submit">Daftar</button>
  </form>
</body>
</html>
```

### Penjelasan bagian yang sulit

- **`pattern="08[0-9]{8,11}"`**: `08` (2 angka) lalu 8 sampai 11 angka lagi, jadi total 10–13 angka.
  `pattern` selalu harus cocok dengan **seluruh** isian, tidak cukup sebagian.
- **`required` pada radio** cukup ditulis di satu radio dalam kelompok. Browser memeriksa satu kelompok
  dengan `name` yang sama.
- **`select required`** bekerja karena opsi pertama `value=""`, yang dianggap kosong.

### Kenapa HTML tidak bisa mewajibkan "minimal satu checkbox"

`required` pada checkbox berarti **checkbox itu sendiri** wajib dicentang. Kalau `required` dipasang di
keempat checkbox, pengguna harus mencentang keempatnya. Berbeda dengan radio, checkbox dengan `name`
sama tidak dianggap satu kelompok oleh validasi browser.

Solusi sementara yang masuk akal:

1. Tulis jelas di `legend`: "pilih minimal satu", dan biarkan **server** yang menolak kalau kosong.
   (Inilah yang dipakai di kunci.)
2. Atau ganti menjadi `select multiple`, atau radio kalau sebenarnya hanya boleh satu UKM.
3. Nanti dengan JavaScript, form bisa dicegah terkirim kalau tidak ada checkbox yang dicentang.

### Kenapa server tetap harus memeriksa

Validasi HTML berjalan di browser pengguna, dan browser itu sepenuhnya di tangan pengguna. Atribut
`required` dan `pattern` bisa dihapus lewat DevTools, dan data juga bisa dikirim langsung tanpa membuka
formnya sama sekali (misalnya dengan alat seperti `curl` atau Postman). Validasi browser membantu
pengguna yang jujur salah ketik. Server melindungi data dari semua orang.
