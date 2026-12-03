# Soal Teori: Laravel di Production

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Periksa `.env` ini

```
APP_ENV=local
APP_DEBUG=true
APP_KEY=
APP_URL=http://localhost
```

Ini isi `.env` di server production. Sebutkan semua masalahnya dan akibatnya.

## Soal 2: Web root

Hosting mengarahkan domain ke `/home/perpus/aplikasi` (folder proyek), bukan
`/home/perpus/aplikasi/public`. Apa yang bisa dicoba penyerang?

## Soal 3: Urutan deploy

Urutkan dan jelaskan fungsi setiap perintah:
`php artisan optimize`, `composer install --no-dev --optimize-autoloader`,
`php artisan migrate --force`, `npm run build`.

## Soal 4: Perubahan `.env` tidak berefek

Kamu mengganti `MAIL_FROM_ADDRESS` di `.env` server, tapi email masih dikirim dari alamat lama.
Kenapa? Apa yang harus dilakukan?

## Soal 5: Error 500 setelah deploy

Log berisi `failed to open stream: Permission denied` untuk file di `storage/logs`. Apa penyebabnya,
dan kenapa `chmod -R 777` bukan solusi yang baik?

## Soal 6: Email tidak terkirim

Pendaftaran anggota memasukkan email konfirmasi ke antrean (queue). Di laptop jalan, di server
email tidak pernah terkirim. Apa yang kemungkinan belum ada di server? Setelah deploy berikutnya,
apa yang harus dilakukan terhadap proses itu?

## Soal 7: Backup

"Database kita aman, ada backup otomatis setiap malam." Pertanyaan apa yang sebaiknya kamu ajukan
sebelum percaya pernyataan ini?
