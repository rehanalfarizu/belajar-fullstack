# Form dan Input: Cara Halaman Menerima Data

> Waktu baca: 20 menit. Prasyarat: [struktur dokumen dan teks](../01-struktur-dokumen-dan-teks/teori.md).

## Kenapa ini penting

Hampir setiap aplikasi web menerima data dari pengguna: login, pendaftaran, checkout,
pencarian, komentar. Semua itu lewat **form**. Di Fase 3 kamu akan membuat API yang
menerima data form, dan di Fase 4 membuat form di React. Kalau dasar form HTML sudah kuat,
dua fase itu jauh lebih mudah.

## Analogi: formulir kertas di loket

Bayangkan formulir pendaftaran di loket kampus:

- Setiap isian punya **label** ("Nama lengkap") dan **kotak** untuk diisi.
- Ada isian bebas, pilihan satu (jenis kelamin), dan pilihan banyak (minat).
- Setelah diisi, formulir **diserahkan ke loket tertentu**.

Form HTML sama persis. Label = `<label>`, kotak = `<input>`, loket tujuan = atribut
`action`, cara menyerahkan = atribut `method`.

## Form dan cara datanya dikirim

```html
<form action="/daftar" method="post">
  <label for="nama">Nama lengkap</label>
  <input id="nama" name="nama" type="text" required />

  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />

  <button type="submit">Daftar</button>
</form>
```

Saat tombol ditekan, browser mengumpulkan semua isian yang punya atribut **`name`**, lalu
mengirimnya ke alamat di `action`:

```text
nama=Rina+Wulandari&email=rina%40contoh.id
```

Atribut `name` adalah **kunci** datanya. Isian tanpa `name` **tidak ikut dikirim**. Ini
bug yang sangat sering terjadi: form terlihat lengkap, tapi server menerima data kosong.

### GET atau POST?

| | `method="get"` | `method="post"` |
|---|---|---|
| Data dikirim lewat | URL: `/cari?kata=kopi` | Isi permintaan, tidak terlihat di URL |
| Cocok untuk | Pencarian, filter (boleh disimpan sebagai link) | Login, pendaftaran, pembayaran |
| Data rahasia? | Jangan: tersimpan di riwayat browser | Ya, tetap wajib lewat HTTPS |

## Label: bukan sekadar tulisan

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" />
```

`for` pada label harus sama dengan `id` pada input. Hubungan ini membuat:

- Klik tulisan "Email" langsung memfokuskan kotak isian. Penting di HP, karena kotaknya kecil.
- Pembaca layar mengumumkan "Email, kotak isian" saat pengguna sampai ke kotak itu.

`placeholder` **bukan pengganti** label. Placeholder hilang saat pengguna mulai mengetik,
jadi pengguna lupa kotak itu untuk apa.

## Jenis input

| `type` | Untuk | Kelebihan |
|---|---|---|
| `text` | Teks bebas | |
| `email` | Email | Dicek formatnya; keyboard HP menampilkan `@` |
| `password` | Kata sandi | Isinya disamarkan |
| `number` | Angka | Ada tombol naik-turun; bisa diberi `min`, `max` |
| `tel` | Nomor HP | Keyboard angka di HP; tetap disimpan sebagai **teks** |
| `date` | Tanggal | Muncul pemilih tanggal |
| `file` | Unggah file | Form-nya butuh `enctype="multipart/form-data"` |

### Pilih satu, pilih banyak

```html
<!-- radio: name SAMA supaya hanya satu yang bisa dipilih -->
<input type="radio" id="pagi" name="jadwal" value="pagi" />
<label for="pagi">Kelas pagi</label>
<input type="radio" id="malam" name="jadwal" value="malam" />
<label for="malam">Kelas malam</label>

<!-- checkbox: boleh lebih dari satu -->
<input type="checkbox" id="web" name="minat" value="web" />
<label for="web">Web</label>
<input type="checkbox" id="data" name="minat" value="data" />
<label for="data">Data</label>
```

Yang dikirim adalah `value`, bukan tulisan labelnya. Radio dengan `name` berbeda akan
bisa dipilih semuanya, karena browser menganggapnya pertanyaan yang berbeda.

### Dropdown, teks panjang, dan pengelompokan

```html
<fieldset>
  <legend>Data kuliah</legend>

  <label for="prodi">Program studi</label>
  <select id="prodi" name="prodi">
    <option value="">-- pilih --</option>
    <option value="if">Informatika</option>
    <option value="si">Sistem Informasi</option>
  </select>

  <label for="motivasi">Motivasi</label>
  <textarea id="motivasi" name="motivasi" rows="4"></textarea>
</fieldset>
```

`<fieldset>` dan `<legend>` mengelompokkan isian yang berhubungan, seperti kotak bergaris
di formulir kertas.

## Tombol: hati-hati dengan bawaannya

`<button>` di dalam form **otomatis bertipe `submit`**. Tombol "Tambah baris" atau "Lihat
password" tanpa `type="button"` akan mengirim form dan memuat ulang halaman. Selalu tulis
tipenya:

```html
<button type="submit">Kirim</button>
<button type="button">Lihat password</button>
<button type="reset">Kosongkan</button>
```

## Validasi bawaan browser

```html
<input name="nama" required minlength="3" />
<input name="umur" type="number" min="17" max="60" />
<input name="nim" pattern="[0-9]{11}" title="NIM terdiri dari 11 angka" />
```

Browser menolak mengirim form dan menampilkan pesan kalau syarat tidak terpenuhi.

**Tapi validasi di browser bisa dilewati.** Siapa pun bisa menghapus `required` lewat
DevTools atau mengirim data langsung tanpa membuka halamanmu. Validasi browser hanya
untuk kenyamanan pengguna. **Validasi sebenarnya selalu di server.** Ini dibahas lagi di
Fase 3 dan di jalur Laravel.

## Kesalahan umum

- **Lupa `name`**, sehingga data tidak terkirim.
- **`for` dan `id` tidak sama**, atau label tidak ada sama sekali.
- **Radio dengan `name` berbeda**, sehingga semua bisa dipilih.
- **`<button>` tanpa `type`** di dalam form.
- **Menganggap validasi HTML sudah cukup aman.**
- **Nomor HP dengan `type="number"`**: angka 0 di depan hilang, dan muncul tombol naik-turun
  yang aneh. Pakai `type="tel"`.

## Ringkasan

- Form mengumpulkan isian yang punya `name`, lalu mengirimnya ke `action` dengan `method`.
- GET lewat URL (pencarian), POST lewat isi permintaan (login, pendaftaran).
- Label wajib, dihubungkan dengan `for` = `id`. Placeholder bukan label.
- Radio: `name` sama. Yang dikirim adalah `value`.
- Tulis `type` di setiap tombol.
- Validasi browser untuk kenyamanan; validasi server untuk keamanan.

## Lanjut

- Praktikum: [form pendaftaran](../../../materi-praktikum/01-latihan-html/soal/04-form-pendaftaran.md)
  dan [form lanjutan](../../../materi-praktikum/01-latihan-html/soal/09-form-lanjutan.md).
- Topik berikutnya: [Media, tabel, dan aksesibilitas](../03-media-tabel-dan-aksesibilitas/teori.md).
