# Kunci Jawaban: Form Terkendali dan Validasi

Perilaku input terkendali, validasi, dan pengiriman ke API sudah dicek dengan React 19, server
lokal, dan isian serta klik sungguhan.

---

## Soal 1

`value` mengikat isian ke state `nama`, tapi tidak ada `onChange` yang mengubah state. Setiap
ketikan langsung dikembalikan ke nilai state (`""`). React juga memperingatkan
`You provided a value prop to a form field without an onChange handler`.

```jsx
<input value={nama} onChange={(e) => setNama(e.target.value)} />
```

## Soal 2

1. Pengguna menekan "a".
2. Browser memicu event `onChange` dengan `e.target.value` berisi teks baru.
3. Handler memanggil `setNama(e.target.value)`.
4. React menyimpan state baru dan menggambar ulang komponen.
5. `value={nama}` sekarang berisi teks baru, dan React memperbarui isian di layar.

## Soal 3

```jsx
const [nilai, setNilai] = useState({
  judul: "",
  jumlah: 1,
  kategori: "umum",
  penting: false,
});

function ubah(e) {
  const { name, value, type, checked } = e.target;
  let isi = value;
  if (type === "checkbox") isi = checked;
  if (type === "number") isi = value === "" ? "" : Number(value);
  setNilai((n) => ({ ...n, [name]: isi }));
}
```

Isian number yang dikosongkan sengaja dibiarkan `""` supaya pengguna bisa menghapus angka lalu
mengetik ulang. Validasi yang memastikan nilainya angka sebelum dikirim.

## Soal 4

```jsx
function validasiProduk(n) {
  const error = {};
  const nama = n.nama.trim();
  if (nama === "") error.nama = "Nama wajib diisi";
  else if (nama.length > 50) error.nama = "Nama maksimal 50 huruf";

  const harga = Number(n.harga);
  if (!Number.isFinite(harga) || harga <= 0) error.harga = "Harga harus lebih dari 0";

  const stok = Number(n.stok);
  if (!Number.isInteger(stok) || stok < 0) error.stok = "Stok harus bilangan bulat 0 atau lebih";

  return error;
}
```

Perhatikan `n.stok === ""`: `Number("")` adalah 0, jadi stok kosong lolos sebagai 0. Kalau stok
wajib diisi, tambahkan pengecekan teks kosong lebih dulu.

## Soal 5

- **Frontend**: nonaktifkan tombol saat status `mengirim` (`disabled={status === "mengirim"}`),
  dan ubah teksnya ("Memproses...").
- **Backend**: jangan bergantung pada frontend. Contoh: cek status pesanan di dalam transaksi
  dengan `SELECT ... FOR UPDATE` (hanya pesanan berstatus "menunggu" yang boleh dibayar), atau
  minta klien mengirim kunci unik per percobaan bayar (*idempotency key*) sehingga permintaan
  dengan kunci yang sama hanya diproses sekali.

## Soal 6

Semua kegagalan ditampilkan sama ("Gagal"), sehingga pengguna tidak tahu harus berbuat apa.
`alert` juga memblokir halaman dan tidak bisa diberi gaya. Selain itu tidak ada penanganan kalau
server tidak bisa dihubungi sama sekali.

```jsx
try {
  const res = await fetch("/api/daftar", { method: "POST", /* ... */ });
  const data = await res.json();
  if (!res.ok) {
    setPesanServer(data.pesan ?? "Pendaftaran gagal, coba lagi");
    return;
  }
  // berhasil ...
} catch {
  setPesanServer("Tidak bisa terhubung ke server");
}
```

Lalu tampilkan `pesanServer` di dekat tombol dengan `role="alert"`.

## Soal 7

**Tidak benar.** Validasi frontend bisa dilewati: siapa pun bisa mengirim permintaan langsung ke
API dengan curl, Postman, atau console browser, atau mematikan JavaScript. Validasi frontend untuk
**kenyamanan** (umpan balik cepat). Validasi backend untuk **keamanan dan kebenaran data**, dan
wajib selalu ada.

## Soal 8

Pengguna dimarahi sebelum sempat selesai mengetik, padahal ia belum salah. Rasanya mengganggu dan
membuat form terasa "galak".

Alternatif: tampilkan error saat isian ditinggalkan (`onBlur`) atau saat submit. Setelah error
tampil, boleh dicek ulang di setiap ketikan supaya pesannya **hilang** begitu isian sudah benar.
