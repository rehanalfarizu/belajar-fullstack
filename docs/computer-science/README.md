# Level 0 — Dasar rekayasa perangkat lunak dan alat kerja

## Apa itu LEVEL-0?

Pelajari cara komputer menjalankan kode, cara memecah masalah, dan alur kerja
dengan Git serta terminal. Siapkan lingkungan pengembangan sebelum masuk ke web.

```
LEVEL-0 STRUKTUR:
├── materi-teori/      → cara berpikir pemrogram, dasar ilmu komputer, Git, kode rapi
├── materi-praktikum/  → membaca dokumen teknis dan merapikan struktur kode
├── materi-git-github/ → teori Git dan GitHub serta tiga praktikum
├── software/          → 10 panduan pemasangan dan konfigurasi alat
├── tutorial/          → lingkungan pengembangan, kolaborasi Git, dan baris perintah
├── materi-tutorial/   → tutorial alternatif untuk menyiapkan lingkungan pengembangan
└── README.md          → (kamu di sini)
```

---

## Urutan Belajar

0. **Mulai dari sini:** [Cara berpikir programmer](../../lessons/01-computational-thinking/konsep/README.md):
   berpikir komputasional berarti merumuskan solusi sebagai langkah yang dapat
   dijalankan komputer. Pelajari juga cara membaca kode, memecahkan masalah, dan
   mencari penyebab galat. Setiap topik berisi teori, soal, dan kunci jawaban.
1. [Dasar ilmu komputer](dasar-ilmu-komputer.md).
   Materi [fondasi rekayasa perangkat lunak](../../lessons/08-software-engineering/prinsip/README.md)
   membahas cara kerja komputer dan web, prinsip rekayasa, keamanan, serta performa.
2. [Git & GitHub](git.md).
3. [Rekayasa perangkat lunak dan pemecahan masalah](../software-engineering/prinsip-rekayasa.md).
4. [Cara berpikir tentang keamanan dan performa](../cybersecurity/keamanan-dan-performa.md).
5. [Membaca dokumen teknis: ERD, PRD, API](../software-engineering/fondasi/05-membaca-dokumen-teknis.md)
   dengan [latihannya](../../labs/fundamentals/rekayasa/01-latihan-membaca-dokumen/README.md).
   Kerjakan setelah belajar basis data (lihat README latihan).
6. Kerjakan [pemecahan masalah mandiri](../../assessments/fondasi-engineering.md) tanpa kunci jawaban.
7. Pasang dan periksa alat yang diperlukan untuk tahap ini.
8. Latih kolaborasi Git dan cara memulihkan perubahan lewat baris perintah.

Setelah itu, lanjut ke **Level 1 — Dasar web (HTML, CSS, JavaScript)**.

---

## 📦 Software (10 File)

Alat kerja yang dipakai di sepanjang jalur fullstack.

1. **Visual Studio Code** untuk menyunting kode dan memasang ekstensi.
2. **Node.js** untuk menjalankan JavaScript di luar peramban dan **npm** untuk mengelola paket.
3. **Git** untuk mencatat riwayat perubahan kode melalui baris perintah.
4. **Docker** untuk menjalankan layanan dalam container, yaitu lingkungan proses yang terisolasi.
5. **PostgreSQL** untuk menyimpan data relasional dalam tabel yang saling terkait.
6. **curl, Thunder Client, dan Postman** untuk mengirim permintaan HTTP dan menguji endpoint API.
7. **GitHub Desktop** untuk memakai Git lewat antarmuka grafis.
8. **Terminal, iTerm2, dan Oh My Zsh** untuk menjalankan perintah dan menyesuaikan shell, yaitu program yang membaca perintah.
9. **MongoDB Atlas dan Compass** untuk bekerja dengan basis data dokumen.
10. **Chrome DevTools** untuk memeriksa halaman dan mencari penyebab galat di peramban.

---

## 📚 Tutorial (3 File)

Tiga tutorial praktis di folder `tutorial/` untuk mengintegrasikan semua software:

1. [Penyiapan lingkungan pengembangan](tutorial/01-dev-environment-setup.md) sampai alat siap dipakai.
2. [Kolaborasi dengan Git](tutorial/02-git-collaboration-workflow.md) melalui pull request (PR), yaitu usulan penggabungan perubahan di GitHub.
3. [Latihan baris perintah](tutorial/03-command-line-mastery.md) untuk menguasai lebih dari 50 perintah.

---

## DAFTAR PERIKSA Sebelum Lanjut ke LEVEL-1

**Software:**

- VS Code dan ekstensi yang diperlukan sudah terpasang.
- Node.js 24 LTS dan npm terpasang.
- Git terkonfigurasi dengan `user.name` dan `user.email`.
- Akun GitHub aktif dengan kunci SSH.
- Docker, PostgreSQL, MongoDB, dan klien API boleh ditunda sampai level yang
  memakainya agar beban awal tidak berlebihan.
- Chrome DevTools sudah dipahami.

**Tutorial:**

- Semua pemeriksaan lingkungan pengembangan lulus.
- Sudah membuat minimal satu PR.
- Bisa meneruskan keluaran antarperintah dengan pipe (`|`) serta memakai `grep`, `find`, dan `tmux`.
- Sudah membuat setidaknya lima alias, yaitu nama singkat pengganti perintah, di `~/.zshrc`.

---

## Tips Belajar

Lima tips untuk memaksimalkan LEVEL-0:

1. Ketik sendiri setiap perintah agar terbiasa dengan sintaksnya.
2. Setelah memasang alat, jalankan perintah pemeriksaan di terminal.
3. Buat alias di `~/.zshrc` untuk perintah yang sering dipakai.
4. Coba perintah baru di folder latihan yang mudah dibuat ulang.
5. Luangkan waktu untuk bekerja langsung di terminal.

---

## Durasi Estimasi

```
Perkiraan waktu Level 0: 10–16 jam

├── Pemasangan alat: 2–3 jam
│   └── Unduh, pasang, dan atur alat
├── Tutorial penyiapan: 1–2 jam
│   └── Sesuaikan konfigurasi alat
└── Pemeriksaan: 1 jam
    └── Pastikan alat berjalan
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
