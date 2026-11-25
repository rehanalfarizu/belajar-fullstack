# Kunci Jawaban: Docker

Cache layer, `.dockerignore`, multi-stage, user non-root, pemetaan port, volume, dan nama service
Compose dicoba dengan Docker 29 dan Compose v5 (memakai image dasar Node 22 buatan sendiri, karena
Docker Hub tidak bisa diakses dari lingkungan pembuatan materi).

---

## Soal 1

- **Image**: paket berisi aplikasi dan semua kebutuhannya, hanya bisa dibaca. Seperti cetakan.
- **Container**: image yang sedang berjalan. Satu image bisa menjadi banyak container.
- **Dockerfile**: resep langkah demi langkah untuk membuat image.
- **Registry**: tempat menyimpan dan membagikan image, misalnya Docker Hub atau GitHub Container
  Registry.

## Soal 2

`COPY . .` disalin sebelum `npm ci`. Mengubah file apa pun mengubah layer `COPY . .`, sehingga semua
layer setelahnya, termasuk `npm ci`, dijalankan ulang.

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
```

Sekarang `npm ci` hanya dijalankan ulang kalau `package.json` atau `package-lock.json` berubah.
Dalam percobaan, mengubah `server.js` membuat langkah dependency berstatus `CACHED`.

## Soal 3

`.env` ikut tersalin ke image. Siapa pun yang menarik image itu bisa membaca `JWT_SECRET` dan membuat
token palsu (misalnya token admin).

Sekarang: **ganti `JWT_SECRET`** (dan rahasia lain di file itu), hapus image dari registry, lalu
build ulang. Pencegahan: tambahkan `.dockerignore` berisi `.env`, dan berikan rahasia saat container
dijalankan (`-e` atau `--env-file`), bukan di dalam image.

## Soal 4

Format `-p` adalah `PORT_HOST:PORT_CONTAINER`. Perintah itu meneruskan port 3000 di host ke port 8080
di container, padahal aplikasi mendengarkan 3000. Tidak ada yang menjawab di port 8080 container.

```bash
docker run -d -p 3000:3000 perpus-api
# atau, kalau ingin diakses dari port 8080 di host:
docker run -d -p 8080:3000 perpus-api
```

## Soal 5

Data PostgreSQL disimpan di dalam container. `docker compose down` menghapus container, sehingga
datanya ikut hilang.

```yaml
services:
  db:
    image: postgres:16
    volumes:
      - datadb:/var/lib/postgresql/data
volumes:
  datadb:
```

Jangan memakai `docker compose down -v` kalau ingin datanya tetap ada, karena `-v` menghapus volume.

## Soal 6

Di dalam container `api`, `localhost` adalah container `api` itu sendiri, bukan database. Dalam
percobaan, request ke `localhost` dari service lain gagal dengan `ECONNREFUSED`, sedangkan nama
service berhasil.

```yaml
DATABASE_URL: postgresql://perpus:rahasia@db:5432/perpus
```

## Soal 7

Tahap pertama memasang semua dependency (termasuk `typescript` dan `vite`) lalu menjalankan build.
Tahap kedua mulai dari image dasar yang bersih, memasang dependency production saja, dan hanya
menyalin hasil build (`COPY --from=build /app/dist ./dist`). Image akhir tidak berisi alat build,
kode sumber, atau file sementara. Ukurannya lebih kecil (lebih cepat diunduh dan dijalankan), dan
lebih sedikit program di dalamnya berarti lebih sedikit yang bisa dimanfaatkan penyerang.

## Soal 8

Secara bawaan proses di container berjalan sebagai root. Kalau aplikasi punya celah (misalnya
penyerang bisa menjalankan perintah), ia mendapat hak root di container, yang bisa dipakai untuk
merusak lebih banyak atau mencoba keluar dari container. `USER node` membatasi hak proses ke user
biasa. Dalam percobaan, proses berjalan dengan `uid` 1000.
