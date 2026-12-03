# Kunci Jawaban: GitHub dan Pull Request

---

## Soal 1

a. Git
b. GitHub
c. Git (GitHub menyimpan dan menampilkan riwayat itu, tapi yang mencatat adalah Git).
   "Keduanya" juga bisa diterima kalau alasannya dijelaskan.
d. GitHub

## Soal 2

a. `git clone <url>`
b. `git push`
c. `git pull`

## Soal 3

a. Di GitHub ada commit yang belum ada di laptopmu, biasanya karena teman sudah push
   lebih dulu. Git menolak supaya commit temanmu tidak tertimpa.
b. `git pull`, selesaikan konflik kalau ada, jalankan dan cek hasilnya, lalu `git push`
   lagi.
c. `--force` menimpa riwayat di GitHub dengan riwayat laptopmu. Commit teman yang belum
   kamu miliki bisa **hilang** dari GitHub.

## Soal 4

**B → E → D → C → A → F → G**

## Soal 5

1. **Fork** repo itu ke akun GitHub-mu.
2. **Clone** fork tersebut ke laptop.
3. Buat branch, misalnya `docs/perbaiki-typo`.
4. Perbaiki, commit, lalu push ke fork-mu.
5. Buka **pull request** dari fork-mu ke repo asli, dengan deskripsi yang jelas.
6. Pemilik repo me-review dan me-merge. Kalau ada komentar, perbaiki di branch yang sama.

## Soal 6

Contoh:

a. "Fungsi `prosesData` mengerjakan tiga hal (menghitung, memvalidasi, menyimpan). Mungkin
   lebih mudah dibaca dan diuji kalau dipecah jadi tiga fungsi?"
b. "Di baris 24, perulangan mulai dari `i = 1`, jadi barang pertama tidak terhitung.
   Sebaiknya mulai dari 0."
c. "Bagian ini bisa lebih singkat dengan `filter`, contohnya seperti ini: ... Tapi ini
   saran, bukan wajib."

Polanya: tunjuk lokasi, jelaskan masalah atau alasannya, beri usulan, dan tandai apakah
wajib atau saran.

## Soal 7

Contoh:

```markdown
## Apa yang berubah
Navbar berubah menjadi menu hamburger di layar dengan lebar di bawah 768px.

## Kenapa
Di HP, lima menu navbar bertumpuk dua baris dan menutupi judul halaman.

## Cara mengecek
1. Buka index.html di Chrome, buka DevTools, aktifkan mode perangkat (Ctrl+Shift+M).
2. Pilih lebar 375px → navbar menjadi ikon hamburger.
3. Klik ikonnya → menu terbuka ke bawah; klik lagi → menu tertutup.
4. Ubah lebar ke 1024px → navbar kembali horizontal.
```

## Soal 8

Lima hal:

1. Penjelasan satu kalimat: aplikasi apa dan untuk siapa.
2. Screenshot dan link demo yang bisa dibuka.
3. Teknologi yang dipakai.
4. Cara menjalankan di laptop.
5. Keputusan teknis penting beserta alasannya.

Kenapa penting: pewawancara jarang punya waktu menjalankan proyekmu. Mereka membuka
README untuk menilai dalam satu atau dua menit apakah proyekmu selesai, bisa dijalankan,
dan apakah kamu paham alasan di balik pilihanmu. Bagian "keputusan teknis" sering jadi
bahan pertanyaan interview.
