# LEVEL-0 — Software Engineering & Tooling

## Apa itu LEVEL-0?

LEVEL-0 membangun model mental ilmu komputer, cara memecahkan masalah, workflow
engineering, Git, terminal, dan environment sebelum masuk ke web.

```
LEVEL-0 STRUKTUR:
├── materi-teori/      → cara berpikir programmer, CS fundamental, Git, kode rapi
├── materi-praktikum/  → latihan membaca dokumen (ERD, PRD, API) dan refactor kode rapi
├── materi-git-github/ → modul Git & GitHub lengkap (teori + 3 praktikum)
├── software/          → 10 panduan install & setup software
├── tutorial/          → 3 tutorial: dev environment, kolaborasi Git, command line
├── materi-tutorial/   → 1 tutorial setup dev environment (versi lain)
└── README.md          → (kamu di sini)
```

---

## Urutan Belajar

0. **Mulai dari sini:** [Cara berpikir programmer](materi-teori/00-cara-berpikir-programmer/README.md):
   computational thinking, membaca kode, problem solving dan debugging, serta hal
   wajib dalam programming. Setiap topik berisi teori, soal teori, dan kunci jawaban.
1. [Fundamental ilmu komputer](materi-teori/01-computer-science-fundamental.md).
   Versi teori dengan soal dan kunci jawaban: [fondasi engineering](materi-teori/01-fondasi-engineering/README.md)
   (cara kerja komputer dan web, prinsip software engineering, pola pikir keamanan dan performa).
2. [Git & GitHub](materi-teori/02-git-github-fundamental.md).
3. [Software engineering & problem solving](materi-teori/03-software-engineering-principles.md).
4. [Mindset security & performa](materi-teori/04-security-performance-mindset.md).
5. [Membaca dokumen teknis: ERD, PRD, API](materi-teori/05-membaca-dokumen-teknis.md)
   dengan [latihannya](materi-praktikum/01-latihan-membaca-dokumen/README.md).
   Dikerjakan nanti saat sudah belajar database (lihat README latihan).
6. [Self problem solving](SELF_PROBLEM_SOLVING.md) — kerjakan tanpa solusi.
7. **Install tools dan verifikasi** — jangan install semuanya tanpa kebutuhan.
8. **Git collaboration dan command line** — kuasai workflow yang dapat dipulihkan.

Setelah itu, lanjut ke **LEVEL 1: Mulai Coding (HTML, CSS, JavaScript)**.

---

## 📦 Software (10 File)

Sepuluh software esensial yang membentuk toolset seorang fullstack developer:

1. **Visual Studio Code** — editor kode utama, gratis dan extensible.
2. **Node.js & npm** — runtime JavaScript untuk backend.
3. **Git Command Line** — version control system untuk melacak perubahan kode.
4. **Docker** — containerization platform untuk konsistensi environment.
5. **PostgreSQL & Database Tools** — relational database untuk data terstruktur.
6. **API Testing Tools** — cURL, Thunder Client, dan Postman untuk testing endpoint.
7. **GitHub Desktop & GUI Tools** — antarmuka visual untuk Git.
8. **Terminal, iTerm2 & Oh-My-Zsh** — shell customization untuk produktivitas.
9. **MongoDB Atlas & Compass** — NoSQL document database di cloud.
10. **Web Browsers & DevTools** — Chrome DevTools untuk debugging.

---

## 📚 Tutorial (3 File)

Tiga tutorial praktis di folder `tutorial/` untuk mengintegrasikan semua software:

1. **Dev Environment Setup** (`tutorial/01-dev-environment-setup.md`) — output: semua tools berjalan dan terkonfigurasi.
2. **Git Collaboration Workflow** (`tutorial/02-git-collaboration-workflow.md`) — output: bisa berkolaborasi via GitHub PR.
3. **Command Line Mastery** (`tutorial/03-command-line-mastery.md`) — output: 50+ command baru dikuasai.

---

## Checklist Sebelum Lanjut ke LEVEL-1

**Software:**

- VS Code terinstall beserta extensions penting.
- Node.js 24 LTS dan npm terpasang.
- Git terkonfigurasi dengan `user.name` dan `user.email`.
- Akun GitHub aktif dengan SSH key.
- Docker, PostgreSQL, MongoDB, dan API client boleh ditunda sampai level yang
  memakainya agar beban awal tidak berlebihan.
- Chrome DevTools sudah dipahami.

**Tutorial:**

- Dev environment setup: semua verification **PASSED**.
- Git workflow: sudah membuat minimal satu PR.
- Command line: bisa memakai pipe, grep, find, dan tmux.
- Sudah membuat 5+ aliases di `~/.zshrc`.

---

## Tips Belajar

Lima tips untuk memaksimalkan LEVEL-0:

1. **Jangan copy-paste commands — KETIK sendiri**. Melatih muscle memory.
2. **Setelah install software, VERIFIKASI langsung**. Buka terminal, ketik command verifikasi. Jangan skip langkah ini.
3. **BUAT ALIASES di `~/.zshrc`**. Setup sekali, hemat waktu setiap hari.
4. **EKSPERIMEN dengan command**. Jangan takut break sesuatu — yang di-break tinggal buat ulang.
5. **Tutup browser, buka Terminal**. Developer menghabiskan sebagian besar waktu di terminal.

---

## Durasi Estimasi

```
LEVEL-0 Estimated Time: 10-16 jam

├── Software install: 2-3 jam
│   └── Download + install + setup
├── Tutorial setup: 1-2 jam
│   └── Configure semua tools
└── Verification: 1 jam
    └── Test semua berjalan
```

---

## Setelah LEVEL-0

Lanjut ke **LEVEL-1: Fundamental Web**, dengan tiga pilar:

1. **HTML Fundamental** — struktur halaman.
2. **CSS Fundamental** — tampilan visual.
3. **JavaScript Fundamental** — interaktivitas.

Di akhir LEVEL-1, kamu akan membangun website statis pertama.

---

## Referensi Tambahan

- **VS Code Shortcuts**: https://code.visualstudio.com/shortcuts
- **Git Cheatsheet**: https://education.github.com/git-cheat-sheet-education
- **npm Cheatsheet**: https://devhints.io/npm
- **Docker Cheatsheet**: https://dockerlabs.collabnix.com/docker/cheatsheet
- **Chrome DevTools**: https://developer.chrome.com/docs/devtools
