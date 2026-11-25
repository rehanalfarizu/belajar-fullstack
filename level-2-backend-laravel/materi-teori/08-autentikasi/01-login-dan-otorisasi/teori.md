# Login dan Otorisasi: Siapa Kamu, dan Boleh Apa

> Waktu baca: 25 menit. Prasyarat: [validasi di server](../../07-form-validasi/01-validasi-di-server/teori.md).
> Konsep hash password dan perbedaan autentikasi/otorisasi juga dibahas di
> [jalur Node](../../../../level-2-backend-nodejs/materi-teori/05-authentication-jwt/01-hash-password-dan-jwt/teori.md).

## Kenapa ini penting

Hampir semua aplikasi punya pengguna, dan sebagian besar celah keamanan serius berasal dari dua
pertanyaan yang dijawab dengan salah: "siapa kamu?" dan "kamu boleh melakukan ini?". Laravel sudah
menyediakan alat yang baik untuk keduanya, tapi kamu tetap harus memakainya di tempat yang benar.

## Dua pertanyaan yang berbeda

| | Autentikasi | Otorisasi |
|---|---|---|
| Pertanyaan | Kamu siapa? | Kamu boleh melakukan ini? |
| Contoh | Login dengan email dan password | Hanya pemilik ulasan yang boleh menghapusnya |
| Gagal | 401 (API) atau diarahkan ke halaman login (web) | 403, atau 404 untuk menyembunyikan keberadaan data |
| Alat Laravel | `Auth`, session, middleware `auth` | Gate, Policy, `@can` |

## Analogi: kartu akses kantor

Satpam memeriksa kartu identitasmu di lobi (autentikasi). Tapi kartu yang sah tidak membuka semua
pintu: kartu staf tidak membuka ruang server (otorisasi). Dan setiap pintu memeriksa kartunya
sendiri, bukan hanya pintu depan.

## 1. Session: cara server mengingatmu

Di aplikasi web Laravel (route `web`), login disimpan di **session** di server. Browser hanya
memegang cookie berisi id session yang dienkripsi dengan `APP_KEY`. Setiap request membawa cookie
itu, dan Laravel tahu siapa penggunanya: `auth()->user()` atau `$request->user()`.

Ini berbeda dengan JWT di jalur Node, tempat data pengguna ada di dalam token. Dengan session,
logout benar-benar menghapus sesi di server.

## 2. Password: hash, bukan enkripsi

```php
use Illuminate\Support\Facades\Hash;

$hash = Hash::make('rahasia123');          // bcrypt secara bawaan
Hash::check('rahasia123', $hash);          // true
```

Model `User` bawaan Laravel memakai cast `'password' => 'hashed'`, sehingga password yang diisi
lewat model otomatis di-hash. Jangan pernah menyimpan, mencatat di log, atau mengirim password
dalam bentuk asli.

## 3. Alur login manual

Starter kit Laravel bisa membuatkan semua halaman login. Tapi memahami alurnya penting, karena
itulah yang ditanyakan di interview:

```php
public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required', 'string'],
    ]);

    if (Auth::attempt($credentials)) {
        $request->session()->regenerate();       // id session baru setelah login
        return redirect()->intended('/dashboard');
    }

    return back()
        ->withErrors(['email' => 'Email atau password salah.'])
        ->onlyInput('email');
}

public function logout(Request $request)
{
    Auth::logout();
    $request->session()->invalidate();           // hapus isi session
    $request->session()->regenerateToken();      // token CSRF baru
    return redirect('/');
}
```

- `Auth::attempt` mencari user berdasarkan email dan mencocokkan hash password.
- `session()->regenerate()` mencegah **session fixation**: penyerang yang sempat menanam id session
  tertentu sebelum korban login tidak bisa memakainya setelah korban login.
- `redirect()->intended()` membawa pengguna ke halaman yang tadi ingin dibukanya sebelum diminta
  login.
- Pesan error tidak membedakan "email tidak terdaftar" dan "password salah".
- `onlyInput('email')`: email dikembalikan ke form, password tidak.

### Membatasi percobaan login

Tanpa batas, penyerang bisa mencoba ribuan password. Laravel punya `RateLimiter`:

```php
$kunci = Str::lower($request->input('email')) . '|' . $request->ip();

if (RateLimiter::tooManyAttempts($kunci, 5)) {
    $detik = RateLimiter::availableIn($kunci);
    throw ValidationException::withMessages(['email' => "Terlalu banyak percobaan. Coba lagi dalam {$detik} detik."]);
}

if (! Auth::attempt($credentials)) {
    RateLimiter::hit($kunci, 60);        // catat kegagalan, berlaku 60 detik
    // ... kembalikan error
}

RateLimiter::clear($kunci);              // berhasil: hapus hitungan
```

### Melindungi route

```php
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', DashboardController::class);
    Route::resource('reviews', ReviewController::class);
});
```

Tamu yang membuka route ini diarahkan ke halaman login.

## 4. Otorisasi dengan Policy

Login saja belum cukup. Anggota yang sudah login tidak boleh mengubah ulasan milik anggota lain.

```bash
php artisan make:policy ReviewPolicy --model=Review
```

```php
// app/Policies/ReviewPolicy.php
class ReviewPolicy
{
    public function before(User $user, string $ability): ?bool
    {
        return $user->is_admin ? true : null;   // admin boleh semua; null = lanjut ke method biasa
    }

    public function update(User $user, Review $review): bool
    {
        return $review->user_id === $user->id;
    }

    public function delete(User $user, Review $review): bool
    {
        return $review->user_id === $user->id;
    }
}
```

Laravel menemukan `ReviewPolicy` untuk model `Review` berdasarkan nama. Cara memakainya:

```php
// di controller
use Illuminate\Support\Facades\Gate;

public function update(UpdateReviewRequest $request, Review $review)
{
    Gate::authorize('update', $review);   // tidak boleh → 403
    $review->update($request->validated());
    ...
}

// atau di route
Route::put('/reviews/{review}', [ReviewController::class, 'update'])->can('update', 'review');

// atau di Form Request
public function authorize(): bool
{
    return $this->user()->can('update', $this->route('review'));
}
```

Di Blade, `@can` hanya mengatur **tampilan**:

```blade
@can('delete', $review)
    <button>Hapus</button>
@endcan
```

Menyembunyikan tombol tidak melindungi apa pun. Siapa pun tetap bisa mengirim `DELETE /reviews/12`
lewat curl. Pemeriksaan di controller, route, atau Form Request tetap wajib.

## 5. IDOR: celah paling sering

**IDOR** (*Insecure Direct Object Reference*) terjadi saat server menerima id dari pengguna tanpa
memeriksa kepemilikan:

```php
// BERCELAH: anggota mana pun bisa mengubah ulasan siapa pun dengan mengganti id di URL
public function update(Request $request, Review $review)
{
    $review->update($request->validate([...]));
}
```

Pertahanannya:

1. Policy yang memeriksa kepemilikan (bagian 4).
2. Untuk daftar milik sendiri, ambil lewat relasi pengguna, bukan dari semua data:

```php
$reviews = $request->user()->reviews()->latest()->paginate(10);
```

### 403 atau 404?

403 memberi tahu "data ini ada, tapi bukan milikmu". Untuk data pribadi, kadang lebih baik
menjawab 404 supaya keberadaan data pun tidak terungkap:

```php
use Illuminate\Auth\Access\Response;

public function view(User $user, Loan $loan): Response
{
    return $loan->member->user_id === $user->id
        ? Response::allow()
        : Response::denyAsNotFound();
}
```

## Kesalahan umum

- Hanya memakai middleware `auth` tanpa memeriksa kepemilikan (IDOR).
- Hanya menyembunyikan tombol dengan `@can`.
- Lupa `session()->regenerate()` setelah login, atau `invalidate()` saat logout.
- Pesan login yang membedakan email tidak terdaftar dan password salah.
- Tidak membatasi percobaan login.
- Mengambil `user_id` dari input, bukan dari `$request->user()`.

## Ringkasan

- Autentikasi = siapa kamu. Otorisasi = boleh apa. Keduanya wajib.
- Web Laravel memakai session. Login: `Auth::attempt` + `regenerate()`. Logout: `logout()` +
  `invalidate()` + `regenerateToken()`.
- Password di-hash dengan `Hash::make`, dicek dengan `Auth::attempt` atau `Hash::check`.
- Policy memusatkan aturan akses. Periksa dengan `Gate::authorize`, `->can()`, atau Form Request.
- `@can` hanya tampilan. IDOR dicegah dengan pemeriksaan kepemilikan di server.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [08-autentikasi](../../../materi-praktikum/08-autentikasi/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [REST API dengan Laravel](../../09-rest-api/01-api-dengan-laravel/teori.md).
