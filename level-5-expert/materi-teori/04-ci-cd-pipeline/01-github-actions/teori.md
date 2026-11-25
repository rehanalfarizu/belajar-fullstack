# CI/CD dengan GitHub Actions

> Waktu baca: 25 menit. Prasyarat: [Git dan pull request](../../../../level-0-dasar-engineering/materi-git-github/materi-teori/00-mulai-di-sini.md),
> [testing](../../02-testing/01-piramida-test/teori.md), dan
> [deployment](../../../../level-4-fullstack-integrasi/materi-teori/05-deployment/01-dari-laptop-ke-internet/teori.md).
>
> **Cara contoh diperiksa:** workflow di bawah diperiksa dengan `actionlint` 1.7 (pemeriksa workflow
> GitHub Actions) dan lolos tanpa masalah. Workflow tidak dijalankan di GitHub saat materi ini dibuat.
> Versi action (`actions/checkout@v7`, `actions/setup-node@v7`) adalah versi mayor terbaru per
> November 2026.

## Kenapa ini penting

Bayangkan setiap pull request di timmu harus diuji manual: clone, install, jalankan test, build. Pasti
ada yang lupa, dan kode rusak masuk ke `main`. CI/CD membuat mesin melakukannya setiap kali ada
perubahan, tanpa lupa dan tanpa malas.

- **CI** (*Continuous Integration*): setiap push atau pull request otomatis di-install, dicek gaya
  kodenya, diuji, dan di-build.
- **CD** (*Continuous Delivery/Deployment*): kode yang lolos otomatis disiapkan atau langsung
  di-deploy.

Repo portofolio dengan tanda centang hijau CI di setiap pull request memberi sinyal kuat bahwa kamu
terbiasa bekerja seperti di tim.

## Analogi: pemeriksaan di pabrik

Setiap produk yang keluar dari jalur produksi melewati pos pemeriksaan otomatis. Produk yang gagal
langsung ditahan dan tidak sampai ke truk pengiriman. Yang lolos semua pos langsung dikirim.

## 1. Workflow pertama

Simpan di `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint --if-present
      - run: npm test
      - run: npm run build
```

| Bagian | Arti |
|---|---|
| `on` | Kapan workflow berjalan: push ke `main` dan setiap pull request |
| `jobs` | Kumpulan pekerjaan. Setiap job berjalan di mesin baru yang bersih |
| `runs-on` | Sistem operasi mesinnya |
| `steps` | Langkah berurutan. Satu langkah gagal, job berhenti dan ditandai merah |
| `uses` | Memakai action buatan orang lain (mengambil kode, memasang Node) |
| `run` | Menjalankan perintah terminal |
| `cache: npm` | Menyimpan unduhan npm antar-run supaya `npm ci` lebih cepat |

`npm ci` (bukan `npm install`) memasang **persis** versi di `package-lock.json` dan gagal kalau
lock file tidak sesuai `package.json`. Itulah yang kamu inginkan di CI.

Kenapa mesin bersih itu penting? Di mesin bersih tidak ada file yang "kebetulan ada di laptopmu".
Kalau test lolos di laptop tapi gagal di CI, sering kali penyebabnya file yang lupa di-commit,
variabel lingkungan yang hanya ada di laptop, atau test yang bergantung pada urutan.

## 2. Database untuk integration test

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: perpus_test
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 5s
          --health-timeout 5s
          --health-retries 10
    env:
      DATABASE_URL: postgresql://postgres:postgres@localhost:5432/perpus_test
    steps:
      # ... sama seperti di atas
```

`services` menyalakan container PostgreSQL di samping job. `health-cmd` membuat langkah-langkah job
menunggu sampai database benar-benar siap. Password di sini hanya untuk database sementara di CI,
bukan rahasia production.

## 3. Rahasia

Rahasia production (kunci deploy, token) **tidak pernah** ditulis di file workflow. Simpan di
**Settings → Secrets and variables → Actions** di repo GitHub, lalu baca:

```yaml
- name: Panggil deploy hook
  run: curl -fsS -X POST "$DEPLOY_HOOK"
  env:
    DEPLOY_HOOK: ${{ secrets.RENDER_DEPLOY_HOOK }}
```

- GitHub menyamarkan nilai rahasia di log menjadi `***`.
- Memasukkan rahasia lewat `env` lalu memakai `"$DEPLOY_HOOK"` lebih aman daripada menempelkan
  `${{ secrets.X }}` langsung di tengah perintah.
- Workflow yang dipicu pull request dari **fork** tidak mendapat akses ke rahasia, sehingga orang
  asing tidak bisa mencurinya dengan mengirim pull request berisi workflow jahat.

## 4. Dari CI ke CD

```yaml
  deploy:
    needs: test
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - name: Panggil deploy hook
        run: curl -fsS -X POST "$DEPLOY_HOOK"
        env:
          DEPLOY_HOOK: ${{ secrets.RENDER_DEPLOY_HOOK }}
```

- `needs: test`: deploy hanya berjalan kalau job `test` lolos.
- `if: ...`: hanya untuk push ke `main`, bukan untuk pull request.
- `environment: production`: GitHub Environments bisa diberi aturan, misalnya harus disetujui orang
  tertentu sebelum berjalan, dan punya rahasia sendiri.

Banyak platform (Vercel, Render, Railway) juga bisa deploy otomatis saat `main` berubah. Dengan job
`deploy` yang bergantung pada `test`, kamu memastikan hanya kode yang lolos test yang di-deploy.

## 5. Pipeline yang sehat

```
pull request → lint → test → build → (review) → merge ke main → test lagi → deploy → cek /health
```

- **Cepat**: CI yang butuh 30 menit akan diabaikan orang. Pakai cache, jalankan test paralel.
- **Andal**: test yang kadang gagal tanpa alasan (*flaky*) membuat orang berhenti percaya pada CI.
  Perbaiki atau hapus, jangan dibiarkan.
- **Wajib**: aktifkan *branch protection* di `main`, supaya pull request tidak bisa di-merge sebelum
  CI hijau.
- **Bisa dibatalkan**: ketahui cara kembali ke versi sebelumnya kalau deploy bermasalah.

Periksa file workflow sebelum push dengan `actionlint`. Dalam percobaan, salah ketik
`needs: tes` langsung dilaporkan: `job "deploy" needs job "tes" which does not exist in this
workflow`.

## Kesalahan umum

- Rahasia ditulis langsung di file workflow.
- `npm install` di CI, sehingga versi library bisa berbeda dari laptop.
- Deploy tanpa `needs: test`.
- CI merah dibiarkan, atau test flaky di-"ulang sampai hijau".
- `main` tidak dilindungi, sehingga orang bisa push langsung tanpa CI.
- Workflow terlalu lambat karena tidak memakai cache.

## Ringkasan

- CI menjalankan install, lint, test, dan build di mesin bersih untuk setiap perubahan.
- Workflow: `on` (kapan), `jobs` (apa), `steps` (langkah). `npm ci` di CI.
- `services` menyediakan database sementara untuk integration test.
- Rahasia di GitHub Secrets, dibaca lewat `env`, disamarkan di log, dan tidak tersedia untuk fork.
- CD: `needs` + `if` + `environment` supaya hanya kode yang lolos yang di-deploy dari `main`.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [05-latihan-cicd](../../../materi-praktikum/05-latihan-cicd/TUGAS.md) soal 01–02.
- Referensi lengkap: [README.md](../README.md).
- Topik berikutnya: [WebSocket dan Socket.IO](../../05-websocket-real-time/01-websocket-dan-socketio/teori.md).
