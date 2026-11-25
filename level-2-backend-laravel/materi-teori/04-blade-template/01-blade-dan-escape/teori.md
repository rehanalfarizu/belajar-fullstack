# Blade: Menampilkan Data dengan Aman dan Rapi

> Waktu baca: 20 menit. Prasyarat: [route dan controller](../../03-routing-controller/01-route-controller-dan-middleware/teori.md)
> dan [HTML](../../../../level-1-dasar-web/materi-teori/01-html-fundamental/01-struktur-dokumen-dan-teks/teori.md).

## Kenapa ini penting

Blade adalah cara Laravel membuat HTML. Hampir setiap halaman yang dilihat pengguna melewatinya.
Dua hal yang membuat Blade penting dipahami: **keamanan** (salah satu tanda kurung bisa membuka
celah XSS) dan **kerapian** (tanpa layout dan komponen, header yang sama tertulis di puluhan file).

## Analogi: formulir dengan kolom isian

Template Blade seperti formulir cetak: bagian tetapnya sudah dicetak, dan ada kolom kosong untuk
diisi data. Petugas yang mengisi (Blade) selalu menulis dengan huruf cetak biasa, sehingga coretan
aneh dari pengisi formulir tidak bisa berubah menjadi bagian formulir itu sendiri.

## 1. Mengirim data ke view

```php
// controller
return view('books.index', ['books' => $books, 'judulHalaman' => 'Katalog']);
```

`'books.index'` berarti file `resources/views/books/index.blade.php`. Key array menjadi variabel
di view: `$books` dan `$judulHalaman`.

## 2. `{{ }}` dan `{!! !!}`

```blade
<h1>{{ $judulHalaman }}</h1>
<p>{{ $book->title }}</p>
```

`{{ }}` mencetak nilai setelah **di-escape** dengan fungsi `e()`, yang memakai `htmlspecialchars`
PHP. Hasil percobaan dengan PHP 8.3, untuk input `<script>alert("x")</script> & O'Neil`:

```
&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; O&#039;Neil
```

Browser menampilkannya sebagai teks biasa. Script tidak dijalankan.

`{!! $x !!}` mencetak **tanpa** escape. Jangan pernah dipakai untuk data dari pengguna. Kalau
benar-benar perlu menampilkan HTML dari pengguna (misalnya isi editor teks), bersihkan dulu dengan
library khusus (*HTML purifier*).

### XSS bergantung pada tempatnya

`{{ }}` aman untuk isi teks dan nilai atribut biasa. Tapi ada tempat yang tetap berbahaya walaupun
di-escape:

```blade
{{-- BERBAHAYA: tautan dari pengguna --}}
<a href="{{ $member->website }}">Website</a>
```

Kalau `website` berisi `javascript:alert(1)`, escape tidak mengubah apa pun (tidak ada karakter
`<`, `"`, atau `'`), dan kodenya berjalan saat diklik. Validasi di server bahwa URL diawali
`https://` atau `http://` (rule `url:http,https`).

```blade
{{-- BENAR: data PHP ke JavaScript --}}
<script>
  const buku = {{ Js::from($book) }};
</script>
```

Jangan menyusun JavaScript dengan menempelkan teks. `Js::from` (atau directive `@json`) mengubah
data menjadi JSON yang aman ditaruh di dalam tag `<script>`.

## 3. Directive yang sering dipakai

```blade
@if ($books->isEmpty())
    <p>Belum ada buku.</p>
@else
    <ul>
        @foreach ($books as $book)
            <li>
                <a href="{{ route('books.show', $book) }}">{{ $book->title }}</a>
                @if ($loop->last) (terbaru) @endif
            </li>
        @endforeach
    </ul>
@endif

{{ $books->links() }}  {{-- tombol paginasi --}}

@auth
    <p>Halo, {{ auth()->user()->name }}</p>
@endauth
```

`@forelse ... @empty ... @endforelse` adalah gabungan `@foreach` dan pesan kalau kosong.
`{{-- komentar --}}` tidak ikut dikirim ke browser, berbeda dengan `<!-- -->` HTML.

## 4. Layout dan komponen: tulis sekali

### Layout dengan komponen

```blade
{{-- resources/views/components/layout.blade.php --}}
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>{{ $title ?? 'Perpustakaan' }}</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <nav>...</nav>
    <main>{{ $slot }}</main>
</body>
</html>
```

```blade
{{-- resources/views/books/index.blade.php --}}
<x-layout title="Katalog Buku">
    <h1>Katalog</h1>
    ...
</x-layout>
```

Isi di antara `<x-layout>` dan `</x-layout>` masuk ke `{{ $slot }}`. Navigasi cukup ditulis sekali.

### Komponen kecil

```blade
{{-- resources/views/components/kartu-buku.blade.php --}}
@props(['book'])
<article class="kartu">
    <h2>{{ $book->title }}</h2>
    <p>{{ $book->author }}</p>
</article>
```

```blade
@foreach ($books as $book)
    <x-kartu-buku :book="$book" />
@endforeach
```

Tanda `:` di `:book` berarti nilainya ekspresi PHP (`$book`), bukan teks `"$book"`.

Laravel juga mendukung gaya lama `@extends` dan `@section`. Kamu akan menemukannya di banyak proyek,
jadi kenali keduanya.

## 5. Form di Blade

```blade
<form method="POST" action="{{ route('books.update', $book) }}">
    @csrf
    @method('PUT')

    <label for="title">Judul</label>
    <input id="title" name="title" value="{{ old('title', $book->title) }}">
    @error('title')
        <p class="error">{{ $message }}</p>
    @enderror

    <button type="submit">Simpan</button>
</form>
```

- **`@csrf`** wajib di setiap form `POST`/`PUT`/`DELETE` di route web. Tanpa itu, Laravel menolak
  dengan status **419**. Token ini melindungi dari CSRF (situs lain mengirim form atas nama
  pengguna).
- **`@method('PUT')`**: form HTML hanya mengenal `GET` dan `POST`. Directive ini menambah isian
  tersembunyi `_method` supaya Laravel memperlakukannya sebagai `PUT`.
- **`old('title', ...)`**: kalau validasi gagal, isian yang sudah diketik dikembalikan, sehingga
  pengguna tidak perlu mengetik ulang.
- **`@error`**: menampilkan pesan error validasi untuk isian tersebut (topik validasi).

## Kesalahan umum

- Memakai `{!! !!}` untuk data dari pengguna.
- Menaruh URL dari pengguna di `href` tanpa validasi skema.
- Menyusun JavaScript dengan menempelkan teks PHP, bukan `Js::from`.
- Lupa `@csrf`, lalu bingung dengan error 419 "Page Expired".
- Menyalin `<nav>` dan `<head>` ke setiap halaman, bukan memakai layout.
- Menulis query database di dalam Blade. Ambil data di controller, Blade hanya menampilkan.

## Ringkasan

- `{{ }}` meng-escape dengan `htmlspecialchars`, sehingga aman untuk teks dan atribut biasa.
- `{!! !!}` tidak meng-escape. Jangan untuk input pengguna.
- XSS bergantung pada tempat: `href` butuh validasi skema, data ke `<script>` memakai `Js::from`.
- Layout dan komponen (`<x-...>`, `{{ $slot }}`, `@props`) menghindari pengulangan.
- Form butuh `@csrf`, `@method` untuk PUT/DELETE, `old()`, dan `@error`.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [04-blade-template](../../../materi-praktikum/04-blade-template/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [migration dan query builder](../../05-database-migration/01-migration-dan-query-builder/teori.md).
