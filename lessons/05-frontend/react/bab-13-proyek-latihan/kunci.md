# Catatan Bab 13. Proyek Latihan

[Kembali ke materi](materi.md)

Setiap set punya `solusi-jangan-dibuka-dulu.md` sendiri. Untuk yang lain, bandingkan dengan kunci bab yang
terkait:

| Topik soal | Bandingkan dengan |
|---|---|
| JSX, props, komponen | Bab 1–2 |
| useState, event | Bab 3 |
| list, key, kondisi | Bab 4 |
| form | Bab 5 |
| useEffect, fetch | Bab 6, bab 9 Level 3 |
| router | Bab 7 |
| context, reducer | Bab 8 |
| useRef, useCallback, memo | Bab 5 Level 2, bab 11 Level 2 |

## Hal yang sering salah di soal lama

- `useEffect` yang mengambil data tanpa menangani error, keadaan kosong, dan jawaban basi (bab 6).
- `key={index}` untuk daftar yang bisa diubah urutannya (bab 4.1).
- Token login di `localStorage` (bab 11.2): di kelas ini, cookie HttpOnly dari backend.
- `useCallback`/`useMemo` di semua tempat tanpa alasan (bab 11.3).
