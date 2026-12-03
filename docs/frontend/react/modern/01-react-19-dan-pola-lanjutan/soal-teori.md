# Soal Teori: React Modern

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Dari useState ke action

```jsx
function FormAnggota() {
  const [nama, setNama] = useState("");
  const [mengirim, setMengirim] = useState(false);
  const [error, setError] = useState("");

  async function kirim(e) {
    e.preventDefault();
    setMengirim(true);
    const res = await fetch("/api/anggota", { method: "POST", body: JSON.stringify({ nama }), headers: { "Content-Type": "application/json" } });
    setMengirim(false);
    if (!res.ok) setError("Gagal mendaftar");
  }
  // ...
}
```

Tulis ulang dengan `<form action>` dan `useActionState`. State apa saja yang tidak perlu lagi?

## Soal 2: Optimistic

Tombol "Suka" pada ulasan. Server hampir selalu berhasil, tapi kadang gagal.

a. Kenapa cocok memakai optimistic UI?
b. Apa yang terjadi pada tampilan kalau server gagal dan kamu tidak mengubah state asli?
c. Apa yang sebaiknya ditambahkan untuk pengguna?

## Soal 3: Aplikasi putih

Widget "Rekomendasi" kadang melempar error saat render karena data dari server tidak lengkap.
Setiap kali itu terjadi, seluruh halaman menjadi putih. Jelaskan penyebabnya dan perbaikannya.

## Soal 4: Error boundary tidak menangkap

```jsx
<PenangkapError>
  <button onClick={() => { throw new Error("klik gagal"); }}>Hapus</button>
</PenangkapError>
```

Apakah error boundary menangkap error ini? Bagaimana seharusnya error di event handler ditangani?

## Soal 5: Modal terpotong

Modal konfirmasi dirender di dalam kartu yang memakai `overflow: hidden`, sehingga modalnya
terpotong. Apa solusinya, dan apakah event `onClick` di dalam modal masih bisa memanggil fungsi milik
kartu?

## Soal 6: Code splitting

Halaman admin memakai library grafik yang besar. 95% pengguna tidak pernah membuka halaman admin.
Tulis cara memuat halaman admin hanya saat dibutuhkan, dan jelaskan apa yang berubah pada file hasil
build.

## Soal 7: use

```jsx
function Profil({ id }) {
  const user = use(fetch(`/api/user/${id}`).then((r) => r.json()));
  return <p>{user.nama}</p>;
}
```

Apa masalah kode ini?
