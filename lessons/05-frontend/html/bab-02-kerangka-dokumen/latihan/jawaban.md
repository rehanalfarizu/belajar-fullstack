# Jawaban Bab 2

Tulis jawaban yang bukan kode di sini: tebakan, penjelasan, catatan percobaan. Tulis **sebelum** membuka kunci.

## Level 1: Ketik ulang kerangka
sudah saya lakukan dan semua tampilan di browser sama dengan contoh. Saya bisa menjelaskan arti setiap tag yang saya ketik.


## Level 2: Kerangka dari ingatan
kerangka dari ingatan sudah saya lakukan dan semua tampilan di browser sama dengan contoh. Saya bisa menjelaskan arti setiap tag yang saya ketik.


## Level 3: Cari tahu sendiri
1. Tanpa `<meta charset>`, teks `Café ☕ 📚` bisa menjadi `CafÃ© â˜• ðŸ“š` karena browser tidak tahu karakter encoding yang digunakan. Browser defaultnya menggunakan ISO-8859-1 atau Windows-1252, sehingga karakter non-ASCII seperti "é" dan emoji diinterpretasikan secara salah. Masalah ini bisa tidak terlihat di Live Server karena Live Server mungkin mengirimkan header HTTP yang menyatakan charset UTF-8, sedangkan hosting mungkin tidak mengirimkan header tersebut, sehingga browser menggunakan defaultnya.
2. Saat membuat file `Profil.html` (huruf P besar) dan membuka alamatnya dengan huruf kecil (`.../profil.html`), server Linux tidak menemukan file tersebut karena Linux membedakan huruf besar dan kecil dalam nama file. Akibatnya, browser menampilkan halaman error 404 (Not Found).
