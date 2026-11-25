# Peta Folder: Mana di Repo Ini, Mana di Repo Terpisah

Aturannya satu:

> **Semua soal latihan dikerjakan di repo ini, di folder `latihan-saya/`.**
> Repo baru hanya dibuat kalau soalnya memerintahkan membuat repo baru.

## Susunan di laptop

```text
Documents/
├── belajar-fullstack/                 ← REPO INI
│   ├── level-0 ... level-5/           ← bahan dan soal (dibaca saja)
│   ├── modul-keamanan-web/            ← bahan dan soal (dibaca saja)
│   ├── modul-logika-problem-solving/  ← bahan dan soal (dibaca saja)
│   └── latihan-saya/                  ← SEMUA JAWABANMU
│       ├── JURNAL.md                  ← satu entri tiap sesi
│       ├── 01-fondasi/minggu-01/      ← jawaban HTML + catatan-git.md
│       ├── 02-javascript/minggu-03/   ← dibuat saat minggunya tiba
│       ├── logika/                    ← jawaban modul logika (dibuat oleh cek.mjs)
│       └── inggris-tmu/               ← latihan Inggris
│
└── proyek-terpisah/                   ← BUKAN repo, hanya wadah
    ├── latihan-git-pertama/           ← repo sendiri (tugas Git dasar, minggu 1)
    ├── portofolio-statis/             ← repo sendiri (minggu 2–4)
    └── portofolio-utama/              ← repo sendiri (Laravel + Vue, minggu 5–11)
```

## Tabel cepat

| Pekerjaan | Tempat | Repo |
|---|---|---|
| Soal HTML, CSS, JavaScript, TypeScript | `latihan-saya/01-fondasi/`, `02-javascript/`, ... | belajar-fullstack |
| Soal logika | `latihan-saya/logika/` | belajar-fullstack |
| Latihan Inggris | `latihan-saya/inggris-tmu/` | belajar-fullstack |
| Catatan, jurnal, log bug | `latihan-saya/JURNAL.md`, `CATATAN-HARIAN.md` | belajar-fullstack |
| Latihan perintah Git (`init`, `add`, `commit`, `push`) | `proyek-terpisah/latihan-git-pertama/` | **terpisah** |
| Catatan latihan Git | `latihan-saya/01-fondasi/minggu-01/catatan-git.md` | belajar-fullstack |
| Portofolio statis (deploy GitHub Pages) | `proyek-terpisah/portofolio-statis/` | **terpisah** |
| Proyek Laravel + Vue untuk dilamar | `proyek-terpisah/portofolio-utama/` | **terpisah** |

Kenapa portofolio terpisah: itu yang kamu tunjukkan ke perusahaan, jadi repo-nya
harus bersih, hanya berisi proyek itu.

## Larangan

- Jangan `git init` di dalam folder `belajar-fullstack` atau subfoldernya.
  Folder ini sudah repo. Repo di dalam repo membuat Git bingung.
- Jangan mengedit file di folder bahan (`level-*`, `modul-*`). Salin ke
  `latihan-saya/` dulu kalau soal menyuruh mengedit kerangka.

## Alur satu soal di repo ini

1. Baca soal di folder bahan.
2. Buat file jawaban di `latihan-saya/...` dengan nama yang sama.
3. Kerjakan tanpa AI.
4. Simpan:
   ```bash
   cd ~/Documents/belajar-fullstack
   git add latihan-saya/...
   git commit -m "feat: soal ..."
   ```
5. Tulis entri di `latihan-saya/JURNAL.md`.

## Alur di repo terpisah

```bash
cd ~/Documents/proyek-terpisah/latihan-git-pertama
git add .
git commit -m "..."
git push
```

Lalu kembali ke belajar-fullstack untuk menulis catatan dan jurnal.
