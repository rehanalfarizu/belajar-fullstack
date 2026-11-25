# Docker dari Nol: Image, Container, Volume, dan Compose

> Waktu baca: 30 menit. Prasyarat: [deployment](../../../../level-4-fullstack-integrasi/materi-teori/05-deployment/01-dari-laptop-ke-internet/teori.md).
>
> **Cara contoh diperiksa:** perilaku Docker di topik ini (cache layer, `.dockerignore`, multi-stage,
> user non-root, port, volume, dan nama service di Compose) dicoba dengan Docker 29 dan Compose v5.
> Lingkungan pembuatan materi tidak bisa mengunduh image dari Docker Hub, jadi percobaannya memakai
> image dasar berisi Node 22 yang dibuat sendiri dan server Node tanpa dependency. Contoh di bawah
> ditulis dengan image resmi `node:22-alpine` dan `npm ci`, seperti yang akan kamu pakai.

## Kenapa ini penting

"Di laptopku jalan" adalah kalimat yang paling sering terdengar saat deploy gagal. Versi Node beda,
library sistem beda, variabel lingkungan beda. Docker membungkus aplikasi beserta semua yang
dibutuhkannya menjadi satu paket yang berjalan sama di laptopmu, laptop temanmu, CI, dan server.

## Analogi: kontainer pengiriman

Sebelum ada kontainer standar, setiap barang dimuat dengan caranya sendiri, dan pelabuhan harus
tahu cara menangani masing-masing. Dengan kontainer, isinya boleh apa saja, tapi bentuk luarnya
standar, sehingga kapal, truk, dan derek mana pun bisa memindahkannya.

- **Image** = cetakan kontainer beserta isinya (hanya bisa dibaca).
- **Container** = kontainer yang sedang berjalan, dibuat dari image.
- **Dockerfile** = resep membuat image.
- **Registry** (Docker Hub, GitHub Container Registry) = gudang tempat image disimpan dan dibagikan.

Container bukan mesin virtual. Ia berbagi kernel dengan sistem host, sehingga jauh lebih ringan dan
cepat dinyalakan.

## 1. Dockerfile pertama

```dockerfile
FROM node:22-alpine
WORKDIR /app

# 1) dependency dulu
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# 2) baru kode
COPY . .

ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]
```

| Instruksi | Arti |
|---|---|
| `FROM` | Image dasar |
| `WORKDIR` | Folder kerja di dalam image |
| `COPY` | Salin file dari proyek ke image |
| `RUN` | Jalankan perintah saat **membuat** image |
| `ENV` | Variabel lingkungan |
| `EXPOSE` | Dokumentasi port yang dipakai aplikasi (tidak membuka port dengan sendirinya) |
| `USER` | Jalankan sebagai user ini, bukan root |
| `CMD` | Perintah saat container **dijalankan** |

```bash
docker build -t perpus-api:1 .
docker run -d --name api -p 8080:3000 perpus-api:1
curl localhost:8080/api/health
```

`-p 8080:3000` artinya port 8080 di komputermu diteruskan ke port 3000 di dalam container. Dalam
percobaan, request ke `localhost:8080` dijawab oleh server yang mencatat `jalan di port 3000` di
dalam container.

## 2. Cache layer: kenapa urutan penting

Setiap instruksi membuat satu *layer*. Saat build ulang, Docker memakai ulang layer yang tidak
berubah, **sampai** menemukan layer pertama yang berubah. Setelah itu semua layer dibuat ulang.

Hasil percobaan dengan Dockerfile di atas:

| Yang diubah | Langkah pemasangan dependency |
|---|---|
| Hanya `server.js` | `CACHED` (dipakai ulang, cepat) |
| `package.json` | Dijalankan ulang |

Karena `package.json` disalin dan dependency dipasang **sebelum** `COPY . .`, mengubah kode tidak
memicu `npm ci` ulang. Kalau urutannya dibalik (`COPY . .` dulu), setiap perubahan satu baris kode
memasang ulang seluruh dependency.

## 3. `.dockerignore`

```
node_modules
.env
.git
dist
```

Tanpa file ini, `COPY . .` ikut menyalin `node_modules` dari laptopmu (bisa tidak cocok dengan sistem
di container) dan **`.env` berisi rahasia** ke dalam image. Siapa pun yang mendapat image itu bisa
membacanya. Dalam percobaan, dengan `.dockerignore` di atas, file `/app/.env` tidak ada di dalam
container.

Rahasia diberikan saat container dijalankan, bukan dimasukkan ke image:

```bash
docker run -e DATABASE_URL=... -e JWT_SECRET=... perpus-api:1
# atau
docker run --env-file .env.production perpus-api:1
```

## 4. Multi-stage build: image akhir lebih kecil dan bersih

Aplikasi yang perlu di-build (TypeScript, Vite) butuh alat build yang tidak diperlukan saat
berjalan. Pisahkan:

```dockerfile
# tahap 1: build
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# tahap 2: yang dijalankan
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/server.js"]
```

Image akhir hanya berisi hasil tahap terakhir. Dalam percobaan, folder `/app` di image akhir hanya
berisi `dist` dan `server.js`. Kode sumber, script build, dan file lain dari tahap build tidak ikut.

## 5. Jangan jalan sebagai root

Secara bawaan, proses di container berjalan sebagai root. Kalau ada celah di aplikasimu, penyerang
mendapat hak root di dalam container. `USER node` (user yang sudah ada di image `node`) membatasi
kerusakannya. Dalam percobaan, proses melaporkan `uid` 1000, bukan 0.

## 6. Volume: data yang bertahan

Isi container **hilang** saat container dihapus. Percobaan dengan server yang menghitung kunjungan
di sebuah file:

| Cara | Kunjungan setelah container dihapus dan dibuat ulang |
|---|---|
| File di dalam container | Kembali ke 1 |
| File di volume (`-v datapus:/data`) | Lanjut ke 2 |

```bash
docker volume create datapus
docker run -d -v datapus:/data perpus-api:1
```

Database di container **wajib** memakai volume. Tanpa itu, semua data hilang setiap container dibuat
ulang.

## 7. Docker Compose: beberapa container sekaligus

```yaml
# compose.yaml
services:
  api:
    build: .
    ports:
      - "8080:3000"
    environment:
      DATABASE_URL: postgresql://perpus:rahasia@db:5432/perpus
    depends_on:
      - db
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: perpus
      POSTGRES_PASSWORD: rahasia
      POSTGRES_DB: perpus
    volumes:
      - datadb:/var/lib/postgresql/data
volumes:
  datadb:
```

```bash
docker compose up -d     # nyalakan semua
docker compose logs api  # lihat log satu service
docker compose down      # matikan (volume tetap ada; tambah -v untuk menghapusnya)
```

Hal yang paling sering membingungkan: **di dalam container, `localhost` adalah container itu sendiri**.
Untuk menghubungi service lain, pakai **nama service-nya**. Percobaan dari service lain di Compose:

| Alamat | Hasil |
|---|---|
| `http://api:3000/api/health` | `{"status":"ok"}` |
| `http://localhost:3000/api/health` | Gagal, `ECONNREFUSED` |

Karena itu `DATABASE_URL` di atas memakai host `db`, bukan `localhost`.

`depends_on` hanya mengatur urutan menyalakan, bukan menunggu database **siap** menerima koneksi.
Aplikasi tetap perlu mencoba ulang koneksi, atau pakai `healthcheck` dengan
`condition: service_healthy`.

## Kesalahan umum

- `COPY . .` sebelum memasang dependency, sehingga build selalu lambat.
- Tidak ada `.dockerignore`, sehingga `.env` dan `node_modules` masuk image.
- Rahasia ditulis di Dockerfile (`ENV JWT_SECRET=...`).
- Menjalankan sebagai root.
- Database tanpa volume.
- Memakai `localhost` untuk menghubungi service lain di Compose.
- Memakai tag `latest` di production, sehingga tidak jelas versi mana yang berjalan.

## Ringkasan

- Image adalah cetakan, container adalah yang berjalan. Dockerfile adalah resepnya.
- Urutan instruksi menentukan cache: dependency dulu, kode belakangan.
- `.dockerignore` mencegah rahasia dan file besar masuk image. Rahasia diberikan saat `run`.
- Multi-stage membuat image akhir kecil. `USER node` menghindari root.
- Volume untuk data yang harus bertahan. Di Compose, service saling memanggil dengan nama.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [03-latihan-docker](../../../materi-praktikum/03-latihan-docker/TUGAS.md) soal 01–04.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [GitHub Actions](../../04-ci-cd-pipeline/01-github-actions/teori.md).
