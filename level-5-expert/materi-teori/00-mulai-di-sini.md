# Teori Level 5 per Topik

Setiap topik berisi `teori.md`, `soal-teori.md` (dijawab di kertas), dan `kunci-jawaban.md`.

**Cara contoh diperiksa:**
- React 19, Core Web Vitals, SSE, dan E2E dijalankan di Chromium.
- Test diuji dengan Vitest, Testing Library, MSW, supertest, dan Playwright Test.
- Docker dicoba dengan Docker 29 dan Compose, memakai image dasar Node buatan sendiri karena Docker
  Hub tidak bisa diakses dari lingkungan pembuatan materi.
- Workflow GitHub Actions diperiksa dengan `actionlint`, tapi tidak dijalankan di GitHub.
- WebSocket diuji dengan `ws` dan Socket.IO. Uji kursi bersamaan memakai PostgreSQL 16.

Batasannya ditulis di awal topik masing-masing.

Level ini menganggap kamu sudah menyelesaikan satu proyek fullstack di
[Level 4](../../level-4-fullstack-integrasi/materi-teori/00-mulai-di-sini.md). Kerjakan topiknya
dengan menerapkan langsung ke proyek itu, bukan proyek baru.

| No | Topik | Praktikum pasangannya |
|---|---|---|
| 0 | [React modern: actions, optimistic, Suspense, pola lanjutan](00-react-modern/01-react-19-dan-pola-lanjutan/teori.md) | `01-latihan-advanced-react` soal 01–05 |
| 1 | [Mengukur dan mempercepat web (Core Web Vitals)](01-performance-optimization/01-mengukur-dan-mempercepat-web/teori.md) | `01-latihan-performa` soal 01–03 |
| 2 | [Testing: unit, komponen, integrasi, E2E](02-testing/01-piramida-test/teori.md) | `02-latihan-testing` soal 01–04 |
| 3 | [Docker dari nol](03-docker-containerization/01-docker-dari-nol/teori.md) | `03-latihan-docker` soal 01–04 |
| 4 | [CI/CD dengan GitHub Actions](04-ci-cd-pipeline/01-github-actions/teori.md) | `05-latihan-cicd` soal 01–02 |
| 5 | [Real-time: WebSocket, Socket.IO, SSE](05-websocket-real-time/01-websocket-dan-socketio/teori.md) | `04-latihan-websocket` soal 01–03 |
| 6 | [Merancang sistem](06-system-design/01-merancang-sistem/teori.md) | `06-latihan-system-design` |
| 7 | [Observability dan reliability](07-observability-reliability/01-observability-dan-reliability/teori.md) | diterapkan di proyek portofolio |
| 8 | [Keamanan lanjutan](08-advanced-security/01-keamanan-lanjutan/teori.md) | threat model proyek + [modul keamanan web](../../modul-keamanan-web/README.md) |

Urutan yang disarankan untuk persiapan magang: **2 (testing) → 4 (CI) → 3 (Docker) → 1 (performa)**,
karena keempatnya paling sering terlihat di repo portofolio. Topik lain menyusul sesuai proyek.

File `README.md` di setiap folder topik adalah referensi lengkap.
