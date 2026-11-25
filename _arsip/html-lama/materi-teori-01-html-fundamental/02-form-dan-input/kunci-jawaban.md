# Kunci Jawaban: Form dan Input

---

## Soal 1

a. `/daftar?nama=Rina`
b. **Tidak.** Input kota tidak punya atribut `name`, jadi browser tidak tahu harus memberi
   kunci apa, dan isian itu dilewati. Perbaikan: tambahkan `name="kota"`.

## Soal 2

a. **post**: kata sandi tidak boleh terlihat di URL atau tersimpan di riwayat browser.
b. **get**: hasil pencarian boleh dibagikan sebagai link, dan tidak ada data rahasia.
c. **post**: data sensitif, dan mengubah sesuatu di server.
d. **get**: filter bisa disimpan atau dibagikan sebagai link (`?kota=jogja`).

Aturan praktis: GET untuk **mengambil** (tidak mengubah apa pun), POST untuk **mengirim**
yang mengubah sesuatu atau berisi rahasia.

## Soal 3

- Placeholder **hilang** saat pengguna mulai mengetik, jadi pengguna bisa lupa kotak itu
  untuk apa, terutama di form panjang.
- Pembaca layar tidak selalu membacakan placeholder sebagai nama kotak.
- Teks placeholder biasanya abu-abu pucat dan sulit dibaca.
- Tanpa label, area yang bisa diklik hanya kotak kecilnya.

## Soal 4

`name`-nya berbeda (`kelamin_l` dan `kelamin_p`), sehingga browser menganggapnya dua
pertanyaan berbeda. Pengguna bisa memilih **keduanya**, dan setelah dipilih tidak bisa
dibatalkan.

```html
<input type="radio" id="l" name="kelamin" value="L" />
<label for="l">Laki-laki</label>
<input type="radio" id="p" name="kelamin" value="P" />
<label for="p">Perempuan</label>
```

## Soal 5

`<button>` di dalam form otomatis bertipe `submit`. Setiap klik mengirim form, dan halaman
dimuat ulang. Perbaikan:

```html
<button type="button">Tambah nomor HP lain</button>
```

Lalu tambahkan perilakunya dengan JavaScript (dibahas di Fase 2).

## Soal 6

a. `date`
b. `tel` (bukan `number`: angka 0 di depan bisa hilang, dan nomor HP tidak dihitung)
c. `number` dengan `min="1"` dan `max="10"`
d. `file` (dengan `accept="image/*"`, dan form memakai `enctype="multipart/form-data"`)
e. `password`

## Soal 7

**Tidak benar.** `required` dan `type="email"` hanya dicek oleh browser. Siapa pun bisa
menghapusnya lewat DevTools atau mengirim data langsung ke server dengan alat seperti
Postman atau curl, tanpa membuka form sama sekali.

Yang masih harus dilakukan: **validasi ulang di server** (wajib diisi, format email,
panjang maksimal, dan lain-lain) sebelum data disimpan.

## Soal 8

Contoh:

```html
<form action="/pesan" method="post">
  <label for="nama">Nama pemesan</label>
  <input id="nama" name="nama" type="text" required minlength="2" />

  <label for="jenis">Jenis kopi</label>
  <select id="jenis" name="jenis" required>
    <option value="">-- pilih --</option>
    <option value="americano">Americano</option>
    <option value="kopi-susu">Kopi susu</option>
    <option value="latte">Latte</option>
  </select>

  <fieldset>
    <legend>Ukuran</legend>
    <input type="radio" id="kecil" name="ukuran" value="kecil" required />
    <label for="kecil">Kecil</label>
    <input type="radio" id="besar" name="ukuran" value="besar" />
    <label for="besar">Besar</label>
  </fieldset>

  <fieldset>
    <legend>Tambahan</legend>
    <input type="checkbox" id="gula-aren" name="tambahan" value="gula-aren" />
    <label for="gula-aren">Gula aren</label>
    <input type="checkbox" id="extra-shot" name="tambahan" value="extra-shot" />
    <label for="extra-shot">Extra shot</label>
  </fieldset>

  <label for="catatan">Catatan</label>
  <textarea id="catatan" name="catatan" rows="3"></textarea>

  <button type="submit">Pesan</button>
</form>
```

Cek jawabanmu: setiap `for` sama dengan `id`, radio memakai `name` yang sama, dan setiap
isian punya `name`.
