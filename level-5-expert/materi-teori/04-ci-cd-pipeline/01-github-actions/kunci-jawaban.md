# Kunci Jawaban: CI/CD dengan GitHub Actions

Workflow lengkap di teori (job test dengan service PostgreSQL dan job deploy) lolos pemeriksaan
`actionlint` 1.7, dan salah ketik `needs` terdeteksi olehnya. Workflow tidak dijalankan di GitHub
saat materi ini dibuat.

---

## Soal 1

a. CI · b. CD · c. CI

## Soal 2

a. Setiap ada pull request (dibuka, atau ada commit baru di dalamnya).
b. `npm install` diganti `npm ci`. `npm ci` memasang persis versi di `package-lock.json` dan gagal
   kalau lock file tidak sesuai, sehingga CI menguji kombinasi library yang sama dengan yang akan
   berjalan di production.
c. `cache: npm` di `actions/setup-node`.

## Soal 3

- File `formatRupiah.js` belum di-commit atau di-push. Di laptop file itu ada, di mesin CI yang
  bersih tidak ada.
- Beda huruf besar-kecil: file bernama `FormatRupiah.js` atau foldernya `Utils`. macOS dan Windows
  secara bawaan tidak membedakan, tapi Linux di CI membedakan.

(Kemungkinan lain: path yang hanya ada di laptop, atau file yang dibuat oleh langkah build yang tidak
dijalankan di CI.)

## Soal 4

Kunci deploy tertulis di file workflow, sehingga terbaca oleh siapa pun yang bisa melihat repo (dan
tersimpan selamanya di riwayat Git).

```yaml
- name: Panggil deploy hook
  run: curl -fsS -X POST "$DEPLOY_HOOK"
  env:
    DEPLOY_HOOK: ${{ secrets.RENDER_DEPLOY_HOOK }}
```

Kunci lama harus **diganti** (buat deploy hook baru di Render), lalu simpan yang baru di GitHub
Secrets. Menghapus baris dari file tidak cukup.

## Soal 5

```yaml
  deploy:
    needs: test
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: curl -fsS -X POST "$DEPLOY_HOOK"
        env:
          DEPLOY_HOOK: ${{ secrets.RENDER_DEPLOY_HOOK }}
```

## Soal 6

Tambahkan `services` di job dengan image `postgres:16`, isi `env` untuk password dan nama database,
petakan port `5432:5432`, dan beri `options` health check (`--health-cmd pg_isready` beserta interval
dan jumlah percobaan). Test membaca `DATABASE_URL` yang mengarah ke `localhost:5432`.

Container database butuh beberapa detik untuk siap menerima koneksi. Tanpa menunggu health check,
langkah test bisa berjalan duluan dan gagal karena koneksi ditolak, padahal kodenya benar.

## Soal 7

- Bug sungguhan (misalnya race condition atau test yang bergantung pada urutan) tersembunyi di balik
  "kadang gagal" dan bisa muncul di production.
- Tim berhenti percaya pada CI. Saat test gagal karena bug sungguhan, orang menganggapnya flaky dan
  menekan re-run lagi.
- Waktu terbuang untuk run berulang.

Yang benar: selidiki penyebabnya (waktu tunggu async, data bersama antar-test, ketergantungan pada
jam atau urutan), perbaiki, atau karantina test itu sementara dengan catatan yang jelas.
