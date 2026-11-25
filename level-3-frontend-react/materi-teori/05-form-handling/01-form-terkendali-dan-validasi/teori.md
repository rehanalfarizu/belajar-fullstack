# Form Terkendali dan Validasi

> Waktu baca: 25 menit. Prasyarat: [state dan event](../../02-react-hooks/01-state-dan-event/teori.md)
> dan [form dan input HTML](../../../../level-1-dasar-web/materi-teori/01-html-fundamental/02-form-dan-input/teori.md).
> Contoh dicek dengan React 19 dan server API lokal, dengan isian dan klik sungguhan.

## Kenapa ini penting

Login, pendaftaran, checkout, tambah produk: hampir semua fitur aplikasi berakhir di sebuah form.
Form yang baik tidak hanya mengirim data, tapi juga memberi tahu pengguna apa yang salah,
mencegah pengiriman ganda, dan menampilkan jawaban server (misalnya "email sudah terdaftar").
Ini juga bagian proyek portofolio yang paling sering dicoba pewawancara.

## Input terkendali (*controlled input*)

Di HTML biasa, isian menyimpan nilainya sendiri. Di React, kita biasanya membuat **state sebagai
satu-satunya sumber kebenaran**:

```jsx
function FormCari() {
  const [kata, setKata] = useState("");

  return (
    <input
      value={kata}                              // tampilan diambil dari state
      onChange={(e) => setKata(e.target.value)} // setiap ketikan menyimpan ke state
    />
  );
}
```

Alurnya: pengguna mengetik → `onChange` → `setKata` → render ulang → `value` menampilkan state
terbaru. Karena nilai selalu ada di state, kamu bisa memvalidasinya, mengubahnya (misalnya ke
huruf kecil), atau mengosongkannya kapan saja.

Kalau `value` ditulis tanpa `onChange`, isian menjadi **tidak bisa diketik**, dan React
memperingatkan: `You provided a value prop to a form field without an onChange handler.`

## Banyak isian dengan satu state

```jsx
const [nilai, setNilai] = useState({ nama: "", email: "", prodi: "if", setuju: false });

function ubah(e) {
  const { name, value, type, checked } = e.target;
  setNilai((n) => ({ ...n, [name]: type === "checkbox" ? checked : value }));
}

<input name="nama" value={nilai.nama} onChange={ubah} />
<input name="email" value={nilai.email} onChange={ubah} />
<select name="prodi" value={nilai.prodi} onChange={ubah}>
  <option value="if">Informatika</option>
  <option value="si">Sistem Informasi</option>
</select>
<input type="checkbox" name="setuju" checked={nilai.setuju} onChange={ubah} />
```

- Atribut `name` di setiap isian sama dengan kunci di object state.
- `[name]: ...` adalah kunci dari variabel (dibahas di topik object). Satu fungsi `ubah` melayani
  semua isian.
- Checkbox memakai `checked`, bukan `value`.
- Nilai dari isian selalu **teks**, termasuk `<input type="number">`. Ubah ke angka sebelum
  dihitung atau dikirim.

## Validasi

Pisahkan aturan validasi menjadi fungsi murni, supaya mudah dibaca dan diuji:

```jsx
function validasi(n) {
  const error = {};
  if (n.nama.trim().length < 2) error.nama = "Nama minimal 2 huruf";
  if (!/^\S+@\S+\.\S+$/.test(n.email)) error.email = "Format email tidak valid";
  if (!n.setuju) error.setuju = "Kamu harus menyetujui ketentuan";
  return error; // object kosong = valid
}
```

Tampilkan pesan di dekat isiannya:

```jsx
<input id="email" name="email" value={nilai.email} onChange={ubah} />
{error.email && <p className="error">{error.email}</p>}
```

Kapan memvalidasi?

| Waktu | Kelebihan | Kekurangan |
|---|---|---|
| Saat submit | Sederhana | Pengguna baru tahu salahnya di akhir |
| Saat isian ditinggalkan (`onBlur`) | Tidak mengganggu saat mengetik | Perlu mencatat isian mana yang sudah disentuh |
| Setiap ketikan (`onChange`) | Umpan balik langsung | Mengganggu kalau error muncul sebelum selesai mengetik |

Untuk awal, validasi saat submit sudah cukup baik. Praktikum validasi per field membahas versi
`onBlur`.

**Validasi di frontend hanya untuk kenyamanan.** Backend tetap wajib memvalidasi ulang, karena
siapa pun bisa mengirim data langsung ke API tanpa membuka form-mu.

## Mengirim ke API

```jsx
const [status, setStatus] = useState("diam"); // diam | mengirim | berhasil | gagal
const [pesanServer, setPesanServer] = useState("");

async function kirim(e) {
  e.preventDefault(); // cegah muat ulang halaman

  const errorBaru = validasi(nilai);
  setError(errorBaru);
  if (Object.keys(errorBaru).length > 0) return;

  setStatus("mengirim");
  setPesanServer("");
  try {
    const res = await fetch("/api/daftar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nilai),
    });
    const data = await res.json();
    if (!res.ok) {
      setPesanServer(data.pesan ?? "Pendaftaran gagal");
      setStatus("gagal");
      return;
    }
    setStatus("berhasil");
    setNilai({ nama: "", email: "", prodi: "if", setuju: false }); // kosongkan form
  } catch {
    setPesanServer("Tidak bisa terhubung ke server");
    setStatus("gagal");
  }
}

<form onSubmit={kirim} noValidate>
  {/* isian */}
  <button type="submit" disabled={status === "mengirim"}>
    {status === "mengirim" ? "Mengirim..." : "Daftar"}
  </button>
  {status === "berhasil" && <p>Pendaftaran berhasil</p>}
  {pesanServer && <p role="alert">{pesanServer}</p>}
</form>
```

Hasil percobaan nyata:

| Langkah | Yang terjadi |
|---|---|
| Klik Daftar dengan form kosong | Tiga pesan error, tidak ada request ke server |
| Klik Daftar dengan data valid | Tombol berubah "Mengirim..." dan **nonaktif** |
| Server membalas 409 | Tampil "Email sudah terdaftar" dari server |
| Server membalas 201 | Tampil "Pendaftaran berhasil", form dikosongkan |

Tiga hal yang membuat form ini terasa profesional:

1. **Tombol nonaktif saat mengirim**, sehingga klik dua kali tidak membuat dua akun.
2. **Pesan dari server ditampilkan**, karena hanya server yang tahu email sudah dipakai.
3. **`noValidate`** di form mematikan pesan bawaan browser, supaya semua pesan error memakai gaya
   yang sama dari validasimu sendiri. (Tanpa `noValidate`, atribut seperti `required` juga tetap
   boleh dipakai.)

## Aksesibilitas form tetap berlaku

Semua aturan dari form HTML tetap berlaku di React: setiap isian punya `<label>` (dengan
`htmlFor`), pesan error bisa diberi `role="alert"` supaya dibacakan pembaca layar, dan tombol
memakai `type` yang jelas.

## Kesalahan umum

- **`value` tanpa `onChange`**, sehingga isian tidak bisa diketik.
- **Lupa `e.preventDefault()`.**
- **Checkbox memakai `value`** alih-alih `checked`.
- **Mengirim angka sebagai teks** dari `<input type="number">`.
- **Tombol tetap aktif saat mengirim.**
- **Hanya menampilkan "Gagal"** tanpa membaca pesan dari server.
- **Validasi hanya di frontend.**

## Ringkasan

- Input terkendali: `value` dari state + `onChange` yang menyimpan ke state.
- Satu object state dan satu fungsi `ubah` memakai atribut `name`; checkbox memakai `checked`.
- Validasi sebagai fungsi murni yang mengembalikan object error; tampilkan di dekat isian.
- Submit: `preventDefault`, validasi, status `mengirim` (tombol nonaktif), cek `res.ok`, tampilkan
  pesan server, kosongkan form kalau berhasil.
- Validasi frontend untuk kenyamanan; backend tetap memvalidasi.

## Lanjut

- Praktikum: [controlled components](../../../materi-praktikum/05-latihan-form/soal/01-controlled-components.md),
  [validasi per field](../../../materi-praktikum/05-latihan-form/soal/02-validasi-per-field.md),
  [async dan multistep](../../../materi-praktikum/05-latihan-form/soal/03-async-dan-multistep.md),
  dan [form submission](../../../materi-praktikum/05-latihan-form/soal/04-form-submission.md).
- Topik berikutnya: [Performa dan keamanan frontend](../../06-frontend-performance-security/01-performa-dan-keamanan-frontend/teori.md).
