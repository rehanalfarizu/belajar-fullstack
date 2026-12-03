# Soal Teori: Docker

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: Istilah

Jelaskan dengan bahasamu sendiri perbedaan image, container, Dockerfile, dan registry.

## Soal 2: Build lambat

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "server.js"]
```

Setiap kali satu baris `server.js` diubah, build butuh 2 menit. Kenapa? Tulis ulang supaya cepat.

## Soal 3: Rahasia di image

Proyek tidak punya `.dockerignore`, dan ada file `.env` berisi `JWT_SECRET`. Image di-push ke
registry publik. Apa risikonya? Apa yang harus dilakukan sekarang, dan bagaimana mencegahnya?

## Soal 4: Port

```bash
docker run -d -p 3000:8080 perpus-api
```

Aplikasi di dalam container mendengarkan port 3000. Kenapa `curl localhost:3000` gagal? Tulis
perintah yang benar.

## Soal 5: Data hilang

Kamu menjalankan PostgreSQL di container tanpa volume. Setelah `docker compose down` dan `up` lagi,
semua tabel hilang. Kenapa? Perbaiki `compose.yaml`-nya.

## Soal 6: localhost di Compose

```yaml
services:
  api:
    environment:
      DATABASE_URL: postgresql://perpus:rahasia@localhost:5432/perpus
  db:
    image: postgres:16
```

API selalu gagal terhubung ke database (`ECONNREFUSED`). Kenapa? Perbaiki.

## Soal 7: Multi-stage

Aplikasi TypeScript butuh `typescript` dan `vite` untuk build, tapi tidak saat berjalan. Jelaskan
bagaimana multi-stage build membuat image akhir lebih kecil dan lebih aman.

## Soal 8: Root

Kenapa sebaiknya menambahkan `USER node` di Dockerfile?
