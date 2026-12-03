# Menjelaskan Kode dalam Bahasa Inggris

Tujuan: paham kodenya (bukan hafal), lalu bisa menjelaskannya dengan suara.
Kalau penjelasan dalam bahasa Indonesia saja masih gagap, itu tanda kodenya
belum paham. Jangan pindah ke bahasa Inggris dulu.

## Aturan (sama dengan START-HERE.md)

1. Saat mengerjakan soal: tanpa AI.
2. Kalau buntu: tulis minimal dua dugaan dan uji keduanya.
3. Setelah soal jalan: baru boleh minta review.
4. Latihan bicara (file ini) boleh memakai chatbot suara, karena yang dilatih
   adalah bicaranya, bukan jawaban soal.

## Kerangka 2 menit (pakai tiap Jumat, setelah uji tertutup)

Rekam suaramu. Urutannya selalu sama, jadi tidak perlu mencari kalimat.

| Langkah | Pola kalimat | Contoh |
|---|---|---|
| 1. Apa fungsinya | This code ... | This function takes a list of prices and returns the total. |
| 2. Cara kerjanya | First, ... Then ... Finally, ... | First, it checks the input. Then it adds each price. Finally, it returns the total. |
| 3. Kenapa begitu | I chose this because ... | I used reduce because it keeps the code short. |
| 4. Kasus tepi | If ..., the code ... | If the list is empty, it returns zero. |
| 5. Bug yang ditemui | The symptom was ... The cause was ... I found it by ... | The symptom was NaN. The cause was a missing starting value. I found it by logging each step. |

Setelah merekam: putar ulang, catat dua kalimat yang gagap, ucapkan ulang
dua kalimat itu lima kali. Salin kalimat bagusmu ke `kartu.json`.

## Pola kalimat yang sering dipakai

- Input dan output: "It takes ... as input and returns ..."
- Urutan: "First ... then ... after that ... finally ..."
- Alasan: "I did this because ..." / "The reason is ..."
- Perbandingan: "Compared to ..., this is ... because ..."
- Kondisi: "If ..., it ... Otherwise, it ..."
- Perulangan: "It loops through each item and ..."
- Kesalahan: "If something goes wrong, it throws an error with a clear message."
- Pengujian: "I tested it with empty input, a very large number, and unusual characters."

## Istilah per minggu (ikut START-HERE.md)

Tiap minggu: pilih 6 istilah, buat kalimat contoh dari soal yang baru kamu
kerjakan, lalu masukkan ke `kartu.json`. Daftar di bawah hanya titik awal.

| Mgg | Topik | Istilah (arti) |
|---|---|---|
| 1 | Git, HTML | repository (repositori), commit (menyimpan perubahan), branch (cabang), merge (menggabungkan), element (elemen), attribute (atribut) |
| 2 | HTML, CSS | selector (pemilih), property (properti), layout (tata letak), flexbox, margin, padding |
| 3 | CSS, JavaScript | responsive (menyesuaikan layar), variable (variabel), function (fungsi), parameter, return value (nilai kembalian), array |
| 4 | JavaScript, TypeScript | asynchronous (tidak serentak), promise, error handling (penanganan galat), type (tipe), interface, input validation (validasi input) |
| 5 | Laravel | route (rute), controller (pengendali), request, response, framework (kerangka kerja), dependency (ketergantungan) |
| 6 | Laravel | template, migration (migrasi), model, query, relationship (relasi), SQL injection |
| 7 | Laravel | form validation (validasi form), authentication (autentikasi), authorization (otorisasi), session, hashing, ownership (kepemilikan data) |
| 8 | Laravel | REST API, endpoint, HTTP method, status code, JSON, deployment (penerapan di server) |
| 9 | Vue | reactivity (reaktivitas), component (komponen), props, emit (mengirim event), lifecycle (siklus hidup), composable |
| 10 | Vue, integrasi | state management (pengelolaan status), HTTP request, CORS, cookie, token, authentication flow (alur autentikasi) |
| 11 | Keamanan, deploy | XSS, CSRF, secure configuration (konfigurasi aman), environment variable, audit, vulnerability (kerentanan) |

## Istilah untuk menjelaskan TwinSpace dan data sensor

sensor, time series (deret waktu), data stream (aliran data), broker (penghubung pesan MQTT),
publish/subscribe (kirim/langganan), dashboard (dasbor), real time (waktu nyata),
digital twin, forecasting (prakiraan), anomaly detection (deteksi anomali), occupancy (keterisian ruangan),
record (rekaman data), statistical significance (signifikansi statistik).

## Daftar periksa pemahaman TwinSpace (tanpa membuka kode)

- [x] Aku bisa menggambar alur data dari sensor sampai dasbor.
- [ ] Aku bisa menjelaskan kenapa tiap komponen dipilih dan apa pilihan lainnya.
- [ ] Aku bisa menjelaskan bagian kode yang kutulis sendiri.
- [ ] Aku punya satu cerita bug yang kupecahkan sendiri (isi di `progress/workspace/` bagian Log Bug).
- [ ] Aku punya satu hal yang akan kuperbaiki kalau mengerjakannya lagi.

Ulangi setelah minggu 4, 8, dan 11.
