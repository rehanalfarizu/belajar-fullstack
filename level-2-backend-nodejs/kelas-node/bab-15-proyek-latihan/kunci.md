# Catatan Bab 15. Proyek Latihan

[Kembali ke materi](materi.md)

Set soal ini tidak punya kunci lengkap, kecuali set 01 (`01-latihan-nodejs/solusi-jangan-dibuka-dulu.md`).
Pakai kunci bab yang terkait sebagai pembanding:

| Soal | Bandingkan dengan |
|---|---|
| 02 soal 1–2 (routing, middleware) | Bab 4 Level 2, bab 5 Level 1–2 |
| 02 soal 3 (body dan error) | Bab 5 Level 1, bab 6 Level 2 |
| 02 soal 4 (REST API `tasks`) | Bab 4 Level 2 (CRUD catatan) |
| 03 soal 1 (PostgreSQL) | Bab 9 Level 1–2 |
| 04 soal 1 (hash) | Bab 10 Level 1 (scrypt; prinsipnya sama dengan bcrypt) |
| 04 soal 2–3 (JWT, login) | Bab 10 Level 2 |
| 04 soal 4 (middleware) | Bab 10 Level 3, bab 11 Level 1 |

## Hal yang sering salah di soal lama

- Soal REST `tasks` menyarankan id dari *timestamp*. Dua request dalam milidetik yang sama mendapat id yang
  sama. Pakai penghitung (`idBerikut++`) atau biarkan database membuatnya (`SERIAL`).
- Contoh lama sering mengirim `err.message` ke pengguna. Di kelas ini: pesan umum untuk 500, detail di log.
- Contoh JWT lama sering menyimpan token di `localStorage`. Di kelas ini: cookie `HttpOnly` (bab 10).
- Sequelize `sync({ force: true })` **menghapus** semua tabel. Jangan pernah dipakai pada database yang
  berisi data sungguhan.
