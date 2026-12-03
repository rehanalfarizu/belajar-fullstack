# Soal Teori: CI/CD dengan GitHub Actions

Kerjakan di kertas, lalu cocokkan dengan [kunci jawaban](kunci-jawaban.md).

---

## Soal 1: CI atau CD?

a. Setiap pull request otomatis menjalankan test.
b. Setelah merge ke `main`, aplikasi otomatis di-deploy ke Render.
c. Build dicek setiap push supaya error TypeScript ketahuan.

## Soal 2: Baca workflow

```yaml
on:
  pull_request:
jobs:
  cek:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npm install
      - run: npm test
```

a. Kapan workflow ini berjalan?
b. Satu perintah sebaiknya diganti. Yang mana, dan kenapa?
c. Satu opsi bisa mempercepat run berikutnya. Apa?

## Soal 3: Lolos di laptop, gagal di CI

Test lolos di laptopmu tapi gagal di CI dengan `Cannot find module './utils/formatRupiah'`. Sebutkan
dua kemungkinan penyebab. (Petunjuk: mesin CI bersih, dan sistem file Linux membedakan huruf besar
dan kecil.)

## Soal 4: Rahasia

```yaml
- run: curl -X POST https://api.render.com/deploy/srv-abc?key=rnd_A1b2C3d4
```

Apa masalahnya? Tulis ulang dengan benar, dan sebutkan apa yang harus dilakukan terhadap kunci itu.

## Soal 5: Deploy yang aman

Tulis job `deploy` yang: hanya berjalan setelah job `test` lolos, hanya untuk push ke `main`, dan
memakai environment `production`.

## Soal 6: Database di CI

Integration test butuh PostgreSQL. Jelaskan cara menyediakannya di GitHub Actions, dan kenapa job
harus menunggu database siap.

## Soal 7: Test flaky

Satu test di CI kadang merah, kadang hijau, tanpa perubahan kode. Tim terbiasa menekan "Re-run" sampai
hijau. Kenapa kebiasaan ini berbahaya?
