# Soal Teori: Login dan Otorisasi

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Autentikasi atau otorisasi?

a. Pengguna memasukkan email dan password.
b. Hanya petugas yang boleh membuka laporan denda.
c. Anggota hanya boleh membatalkan reservasinya sendiri.
d. Server memeriksa cookie session untuk tahu siapa yang sedang membuka halaman.

## Soal 2: Lengkapi login

```php
if (Auth::attempt($credentials)) {
    // (1) ...
    return redirect()->intended('/dashboard');
}
return back()->withErrors(['email' => '...'])->/* (2) */;
```

a. Apa baris (1), dan serangan apa yang dicegahnya?
b. Apa (2), dan kenapa password tidak ikut dikembalikan?
c. Tulis pesan error yang aman, dan jelaskan kenapa tidak memakai "Email tidak terdaftar".

## Soal 3: Logout yang lengkap

Temanmu menulis logout hanya dengan `Auth::logout(); return redirect('/');`. Dua baris apa yang
disarankan dokumentasi Laravel untuk ditambahkan, dan apa gunanya?

## Soal 4: Tombol tersembunyi

```blade
@can('delete', $reservation)
    <form method="POST" action="{{ route('reservations.destroy', $reservation) }}">
        @csrf @method('DELETE') <button>Batalkan</button>
    </form>
@endcan
```

```php
public function destroy(Reservation $reservation)
{
    $reservation->delete();
    return back();
}
```

Apakah reservasi orang lain aman? Jelaskan dan perbaiki.

## Soal 5: Tulis policy

`ReservationPolicy`: admin boleh semua; anggota boleh melihat dan membatalkan reservasinya sendiri;
anggota lain yang mencoba melihat reservasi orang lain mendapat 404 (bukan 403).

## Soal 6: Daftar milikku

```php
public function index()
{
    return view('reservations.index', ['reservations' => Reservation::latest()->paginate(10)]);
}
```

Halaman "Reservasi Saya" ini menampilkan reservasi semua anggota. Perbaiki.

## Soal 7: Brute force

Tanpa pembatasan, berapa banyak password yang bisa dicoba penyerang? Jelaskan cara kerja
`RateLimiter` di contoh teori: kunci apa yang dipakai, kapan `hit()` dipanggil, dan kapan `clear()`.
