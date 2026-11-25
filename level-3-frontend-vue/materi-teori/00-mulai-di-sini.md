# Teori Vue per Topik

Setiap topik berisi `teori.md`, `soal-teori.md` (dijawab di kertas), dan `kunci-jawaban.md`.
Contoh dijalankan di Chromium dengan Vue 3.5, Vue Router 5.5, dan Pinia 4.1, termasuk klik dan isian
sungguhan serta server lokal yang sengaja diperlambat untuk menguji request yang saling menyalip.
(Pengujian memakai komponen dengan template berupa teks. Perilakunya sama dengan file `.vue` di
proyek Vite.)

Sebelum mulai, pastikan topik [DOM dan event](../../level-1-dasar-web/materi-teori/03-javascript-fundamental/11-dom-dan-event/teori.md)
dan [async dan await](../../level-1-dasar-web/materi-teori/03-javascript-fundamental/08-async-dan-await/teori.md)
sudah dipahami.

| No | Topik | Soal praktikum pasangannya |
|---|---|---|
| 1 | [Template dan directive](01-vue-dan-template-syntax/01-template-dan-directive/teori.md) | 01, 02, 11 |
| 2 | [Reaktivitas: ref, reactive, computed, watch](02-reactivity-ref-reactive-computed/01-ref-computed-dan-watch/teori.md) | 01, 02, 05 |
| 3 | [Props, emit, dan slot](03-component-props-emit-slot/01-props-emit-dan-slot/teori.md) | 03, 04, 05 |
| 4 | [Lifecycle dan composable](04-lifecycle-dan-composable/01-lifecycle-dan-composable/teori.md) | 06, 07, 10 |
| 5 | [Vue Router](05-vue-router/01-routing-dan-guard/teori.md) | 08 |
| 6 | [Pinia dan HTTP](06-pinia-dan-http/01-pinia-dan-http/teori.md) | 09, 10 |

Semua soal praktikum ada di [materi-praktikum/TUGAS.md](../materi-praktikum/TUGAS.md).

Jalur Vue biasanya dipasangkan dengan [Laravel](../../level-2-backend-laravel/materi-teori/00-mulai-di-sini.md).
Konsep yang sama di React ada di [teori React](../../level-3-frontend-react/materi-teori/00-mulai-di-sini.md).
Membandingkan keduanya membantu memisahkan konsep umum (state, komponen, efek samping) dari sintaks
masing-masing framework.

File `README.md` di setiap folder topik, dan [02-performance-security.md](02-performance-security.md),
adalah referensi lengkap.
