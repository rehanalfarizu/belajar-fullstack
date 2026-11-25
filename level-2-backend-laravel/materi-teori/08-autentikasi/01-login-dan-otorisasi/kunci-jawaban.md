# Kunci Jawaban: Login dan Otorisasi

Alur login/logout, `Gate::authorize`, `->can()`, `before()`, dan `denyAsNotFound()` dicocokkan
dengan dokumentasi Laravel 13 (Authentication dan Authorization).

---

## Soal 1

a. Autentikasi · b. Otorisasi · c. Otorisasi (kepemilikan) · d. Autentikasi

## Soal 2

a. `$request->session()->regenerate();`. Mencegah **session fixation**: kalau penyerang sempat
   membuat korban memakai id session tertentu sebelum login, id itu tidak berlaku lagi setelah
   login, sehingga penyerang tidak ikut "masuk".
b. `onlyInput('email')`. Email dikembalikan ke form supaya tidak perlu diketik ulang. Password tidak
   pernah dikembalikan ke halaman atau disimpan di session.
c. Misalnya "Email atau password salah." Pesan "Email tidak terdaftar" memberi tahu penyerang email
   mana yang terdaftar, sehingga ia bisa fokus menebak password akun-akun itu.

## Soal 3

```php
$request->session()->invalidate();       // hapus seluruh isi session dan buat id baru
$request->session()->regenerateToken();  // buat token CSRF baru
```

Tanpa keduanya, data lain di session lama bisa tertinggal, dan token CSRF lama masih berlaku.

## Soal 4

**Tidak aman.** `@can` hanya menyembunyikan tombol. Anggota mana pun yang login bisa mengirim
`DELETE /reservations/15` (punya orang lain) lewat curl atau DevTools, dan controller langsung
menghapusnya. Ini IDOR.

```php
public function destroy(Reservation $reservation)
{
    Gate::authorize('delete', $reservation);
    $reservation->delete();
    return back();
}
```

(Atau pasang `->can('delete', 'reservation')` di route.)

## Soal 5

```php
use Illuminate\Auth\Access\Response;

class ReservationPolicy
{
    public function before(User $user, string $ability): ?bool
    {
        return $user->is_admin ? true : null;
    }

    public function view(User $user, Reservation $reservation): Response
    {
        return $reservation->user_id === $user->id
            ? Response::allow()
            : Response::denyAsNotFound();
    }

    public function delete(User $user, Reservation $reservation): bool
    {
        return $reservation->user_id === $user->id;
    }
}
```

`before()` mengembalikan `null` untuk non-admin, sehingga pemeriksaan dilanjutkan ke method `view`
atau `delete`.

## Soal 6

Ambil lewat relasi pengguna yang sedang login:

```php
public function index(Request $request)
{
    return view('reservations.index', [
        'reservations' => $request->user()->reservations()->latest()->paginate(10),
    ]);
}
```

## Soal 7

Tanpa batas, penyerang bisa mencoba password sebanyak yang sanggup dikirim programnya, ribuan per
menit, terutama dengan daftar password yang sering dipakai.

Di contoh teori:

- **Kunci**: email (huruf kecil) + alamat IP, sehingga satu penyerang tidak bisa terus menebak satu
  akun dari alamat yang sama.
- **`hit($kunci, 60)`** dipanggil setiap login **gagal**, mencatat kegagalan yang berlaku 60 detik.
- **`tooManyAttempts($kunci, 5)`** diperiksa sebelum mencoba login. Setelah 5 kegagalan, login
  ditolak sementara.
- **`clear($kunci)`** dipanggil saat login **berhasil**, supaya kegagalan sebelumnya tidak
  menghukum pengguna yang sah.
