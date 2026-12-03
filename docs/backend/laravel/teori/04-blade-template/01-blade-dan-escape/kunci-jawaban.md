# Kunci Jawaban: Blade

Hasil escape dicek dengan `htmlspecialchars` di PHP 8.3 (fungsi yang dipakai `e()` di Blade).
Directive dan komponen mengikuti dokumentasi Laravel 13 (Blade Templates).

---

## Soal 1

- `{{ }}`: tampil teks `<b>Rina</b>` apa adanya, karena `<` dan `>` diubah menjadi `&lt;` dan
  `&gt;`.
- `{!! !!}`: tampil **Rina** dengan huruf tebal, karena HTML-nya dijalankan.

Untuk `<img src=x onerror="...">`, hanya `{{ }}` yang aman. Dengan `{!! !!}`, gambar gagal dimuat
dan kode di `onerror` dijalankan (XSS).

## Soal 2

**Tidak.** Teks `javascript:fetch(...)` tidak berisi karakter yang diubah oleh escape HTML (`<`, `>`,
`"`, `'`, `&`), jadi tetap utuh. Saat diklik, browser menjalankan kodenya dan cookie bisa terkirim
ke penyerang (kalau tidak `HttpOnly`).

Perbaikan: validasi di server dengan rule `url:http,https` (hanya menerima skema http dan https),
dan tambahkan `rel="noopener noreferrer"` untuk tautan ke luar.

## Soal 3

```blade
<script>
  const peminjaman = {{ Js::from($loans) }};
  // atau: const peminjaman = @json($loans);
</script>
```

Jangan menulis `const x = '{{ $something }}';` atau menempelkan teks PHP ke JavaScript. Escape HTML
tidak dirancang untuk konteks JavaScript.

## Soal 4

`@csrf` terlupa. Route web memeriksa token CSRF untuk request `POST`, `PUT`, `PATCH`, dan `DELETE`.
Tanpa token, Laravel menolak dengan 419. Token ini memastikan form benar-benar dikirim dari situsmu
sendiri, bukan dari situs lain yang mencoba mengirim form atas nama pengguna yang sedang login
(CSRF).

## Soal 5

```blade
<form method="POST" action="{{ route('members.update', $member) }}">
    @csrf
    @method('PUT')

    <input name="name" value="{{ old('name', $member->name) }}">
    @error('name')
        <p class="error">{{ $message }}</p>
    @enderror

    <button>Simpan</button>
</form>
```

## Soal 6

File: `resources/views/components/badge-status.blade.php`

```blade
@props(['status'])
<span class="badge">{{ $status }}</span>
```

(Kalau `status` adalah enum, tampilkan labelnya, misalnya `{{ $status->label() }}`.)

## Soal 7

- Blade seharusnya hanya menampilkan data. Query di view membuat logika tersebar dan sulit dites.
- Query yang sama tidak bisa dipakai ulang atau dipaginasi dengan rapi.
- Mudah memicu masalah N+1 (query di dalam perulangan).

Ambil data di controller (misalnya `Book::where('stock', '>', 0)->paginate(10)`), lalu kirim ke
view.
