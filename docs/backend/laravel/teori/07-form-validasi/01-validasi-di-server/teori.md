# Validasi di Server dengan Form Request

> Waktu baca: 20 menit. Prasyarat: [Eloquent dan mass assignment](../../06-eloquent-orm/01-model-relasi-dan-n-plus-1/teori.md)
> dan [form di Blade](../../04-blade-template/01-blade-dan-escape/teori.md).

## Kenapa ini penting

Atribut `required` di HTML dan pengecekan di JavaScript bisa dimatikan dalam hitungan detik lewat
DevTools atau curl. Satu-satunya validasi yang benar-benar bisa dipercaya adalah yang berjalan
**di server**. Validasi frontend hanya untuk kenyamanan pengguna.

Laravel membuat validasi di server mudah dan rapi, sehingga tidak ada alasan untuk melewatkannya.

## Analogi: satpam gedung

Validasi adalah satpam di pintu masuk. Ia memeriksa setiap tamu sebelum masuk ke ruangan
(controller). Tamu dengan identitas tidak lengkap dikembalikan dengan penjelasan apa yang kurang.
Satpam punya pos sendiri (Form Request), sehingga petugas di dalam ruangan bisa fokus bekerja.

## 1. Cara tercepat: `$request->validate()`

```php
public function store(Request $request)
{
    $data = $request->validate([
        'name' => ['required', 'string', 'max:100'],
        'email' => ['required', 'email', 'unique:members,email'],
        'nim' => ['required', 'digits:12', 'unique:members,nim'],
    ]);

    Member::create($data);
    return redirect()->route('members.index')->with('status', 'Anggota terdaftar');
}
```

Kalau ada yang gagal, baris setelah `validate()` **tidak pernah dijalankan**. Laravel langsung
menjawab:

- Untuk **form web biasa**: kembali ke halaman sebelumnya, membawa pesan error dan isian lama
  (untuk `@error` dan `old()` di Blade).
- Untuk **request JSON/AJAX**: status **422** dengan isi seperti:

```json
{
  "message": "The email field must be a valid email address. (and 1 more error)",
  "errors": {
    "email": ["The email field must be a valid email address."],
    "nim": ["The nim field must be 12 digits."]
  }
}
```

`$data` hanya berisi isian yang **ada di aturan**. Isian lain yang dikirim penyerang (misalnya
`is_admin`) tidak ikut, ini salah satu pertahanan mass assignment.

## 2. Form Request: validasi punya class sendiri

Kalau aturannya panjang atau dipakai di beberapa tempat, pindahkan ke class sendiri:

```bash
php artisan make:request StoreLoanRequest
```

```php
// app/Http/Requests/StoreLoanRequest.php
class StoreLoanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', Loan::class) ?? false;
    }

    public function rules(): array
    {
        return [
            'member_id' => ['required', 'integer', 'exists:members,id'],
            'book_id' => ['required', 'integer', 'exists:books,id'],
            'due_at' => ['required', 'date', 'after:today', 'before_or_equal:+14 days'],
            'note' => ['nullable', 'string', 'max:500'],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['note' => trim((string) $this->input('note')) ?: null]);
    }
}
```

```php
// controller: cukup ganti tipe parameter
public function store(StoreLoanRequest $request)
{
    $loan = Loan::create($request->validated());
    ...
}
```

- `authorize()` bernilai `false` → Laravel menjawab **403**, dan controller tidak dijalankan.
- `rules()` berisi aturan. Validasi berjalan otomatis sebelum controller.
- `prepareForValidation()` merapikan input sebelum diperiksa (membuang spasi, mengubah format).
- `$request->validated()` mengambil hanya data yang lolos aturan. `$request->safe()->only([...])`
  untuk sebagian.

Controller menjadi pendek dan hanya berisi logika utama.

## 3. Aturan yang sering dipakai

| Aturan | Arti |
|---|---|
| `required` / `nullable` | Wajib ada / boleh kosong |
| `string`, `integer`, `numeric`, `boolean`, `array` | Tipe data |
| `min:3`, `max:100` | Panjang teks, nilai angka, atau jumlah item, tergantung tipenya |
| `between:1,5` | Rentang |
| `email`, `url:http,https`, `date`, `digits:12` | Format |
| `in:pagi,siang,malam` atau `Rule::enum(Shift::class)` | Pilihan terbatas |
| `unique:members,email` | Belum ada di tabel |
| `exists:books,id` | Harus ada di tabel |
| `confirmed` | Harus sama dengan isian `xxx_confirmation` (untuk password) |
| `after:today`, `before_or_equal:+14 days` | Perbandingan tanggal |
| `bail` | Berhenti memeriksa isian ini setelah aturan pertama gagal |

### Unique saat mengubah data

Saat anggota mengubah profilnya, email miliknya sendiri sudah ada di tabel. Aturan `unique` biasa
akan menolaknya. Kecualikan barisnya sendiri:

```php
use Illuminate\Validation\Rule;

'email' => ['required', 'email', Rule::unique('members', 'email')->ignore($this->route('member'))],
```

## 4. Menampilkan error di Blade

```blade
<input name="email" value="{{ old('email') }}" @class(['input', 'input-error' => $errors->has('email')])>
@error('email')
    <p class="error">{{ $message }}</p>
@enderror
```

`$errors` tersedia di semua view dari route web. Pesan bahasa Indonesia bisa diatur lewat file
terjemahan (`lang/id/validation.php`) atau method `messages()` di Form Request.

## 5. Validasi, sanitasi, dan otorisasi itu berbeda

| | Pertanyaan | Contoh |
|---|---|---|
| Validasi | Apakah datanya benar? | Email berformat benar, tanggal setelah hari ini |
| Sanitasi | Apakah datanya perlu dirapikan? | Buang spasi, ubah ke huruf kecil |
| Otorisasi | Apakah orang ini **boleh** melakukannya? | Hanya petugas yang boleh mencatat peminjaman |

Data yang valid belum tentu boleh. Anggota A yang mengirim data valid untuk mengubah profil anggota
B tetap harus ditolak (topik autentikasi dan otorisasi).

## 6. Menguji validasi

```php
public function test_peminjaman_ditolak_tanpa_buku(): void
{
    $petugas = User::factory()->create(['role' => 'petugas']); // misalkan policy mengizinkan petugas

    $this->actingAs($petugas)
        ->postJson('/loans', ['member_id' => 1, 'due_at' => now()->addDays(7)->toDateString()])
        ->assertStatus(422)
        ->assertJsonValidationErrors(['book_id']);
}
```

Test seperti ini membuktikan bahwa aturan benar-benar dijalankan di server, bukan hanya di form.

## Kesalahan umum

- Hanya validasi di frontend.
- Memakai `$request->all()` setelah validasi, bukan `$request->validated()`.
- `unique` tanpa `ignore()` di form edit, sehingga pengguna tidak bisa menyimpan email miliknya
  sendiri.
- Menganggap validasi sudah cukup tanpa otorisasi.
- Menulis aturan panjang yang sama di beberapa controller, bukan Form Request.

## Ringkasan

- Validasi di server wajib. Frontend hanya untuk kenyamanan.
- Gagal validasi: web kembali dengan error dan `old()`, JSON mendapat 422 dengan `errors`.
- Form Request memisahkan `authorize()`, `rules()`, dan perapian input dari controller.
- `$request->validated()` hanya berisi data yang lolos aturan.
- Validasi, sanitasi, dan otorisasi adalah tiga hal berbeda.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [07-form-validasi](../../../../../../labs/backend/laravel/07-form-validasi/TUGAS.md) soal 01–03.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [login dan otorisasi](../../08-autentikasi/01-login-dan-otorisasi/teori.md).
