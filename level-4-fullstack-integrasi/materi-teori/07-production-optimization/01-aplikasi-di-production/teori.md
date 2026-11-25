# Aplikasi di Production: Mengukur, Mencatat, dan Mempercepat

> Waktu baca: 20 menit. Prasyarat: aplikasi sudah di-deploy ([deployment](../../05-deployment/01-dari-laptop-ke-internet/teori.md)),
> dan [performa backend](../../../../level-2-backend-nodejs/materi-teori/06-backend-performance-security/01-keamanan-dan-performa-backend/teori.md)
> serta [frontend](../../../../level-3-frontend-react/materi-teori/06-frontend-performance-security/01-performa-dan-keamanan-frontend/teori.md).

## Kenapa ini penting

"Sudah online" belum berarti "sudah siap dipakai". Setelah deploy muncul pertanyaan baru: berapa
lama halaman terbuka? Kalau ada error malam hari, bagaimana kamu tahu? Bagian mana yang membuat
lambat?

Kamu tidak perlu membangun sistem monitoring perusahaan besar. Cukup beberapa kebiasaan yang
membuat aplikasimu bisa **diamati** dan cukup cepat, yang juga menjadi bahan cerita bagus di
interview.

## Analogi: dokter dan pasien

Dokter tidak langsung memberi obat. Ia mengukur dulu: suhu, tekanan darah, hasil lab. Setelah tahu
masalahnya, baru diobati, lalu diukur lagi untuk memastikan obatnya bekerja.

Optimasi juga begitu: **ukur → temukan bagian paling lambat → perbaiki → ukur lagi**.

## 1. Ke mana waktunya pergi?

Satu klik pengguna melewati banyak tahap:

```
Browser ──jaringan──▶ Frontend (CDN) ──▶ unduh JS/CSS/gambar ──▶ React berjalan
        ──jaringan──▶ Backend ──▶ query database ──▶ JSON kembali ──▶ React menggambar
```

Waktu bisa habis di mana saja. Mempercepat query 5 ms tidak ada artinya kalau gambar beranda
berukuran 4 MB. Karena itu, ukur dulu:

- **Tab Network** di DevTools: file mana yang paling besar dan request mana yang paling lama. Pakai
  *throttling* "Fast 4G" atau "Slow 4G" untuk merasakan pengalaman pengguna HP.
- **Lighthouse**: skor dan saran untuk frontend.
- **Log waktu di backend**: endpoint mana yang lambat (bagian berikut).

## 2. Mencatat setiap request

Middleware kecil ini mencatat method, URL, status, dan lama proses setiap request:

```js
app.use((req, res, next) => {
  const mulai = performance.now();
  res.on("finish", () => {
    const ms = Math.round(performance.now() - mulai);
    console.log(JSON.stringify({
      waktu: new Date().toISOString(),
      method: req.method, url: req.originalUrl, status: res.statusCode, ms,
    }));
  });
  next();
});
```

Hasil percobaan:

```
{"waktu":"...","method":"GET","url":"/api/cepat","status":200,"ms":3}
{"waktu":"...","method":"GET","url":"/api/lambat","status":200,"ms":301}
{"waktu":"...","method":"GET","url":"/api/x","status":404,"ms":1}
```

Kenapa ditulis sebagai JSON satu baris, bukan kalimat? Karena log di platform (menu Logs di Render
atau Railway) bisa dicari dan disaring: "semua request dengan status 500", "semua request di atas
1000 ms". Di proyek nyata ada library khusus untuk ini (misalnya pino), tapi prinsipnya sama.

Yang **tidak** boleh dicatat: password, token, isi cookie, dan data pribadi yang tidak perlu.

## 3. Tahu saat aplikasi mati

- Endpoint `/api/health` (dari topik deployment) bisa dipantau oleh layanan **uptime monitor**
  gratis, yang mengirim email kalau endpoint tidak menjawab.
- Untuk error di frontend dan backend, layanan **error tracking** (misalnya Sentry) mengumpulkan
  error beserta lokasinya di kode, sehingga kamu tahu ada masalah sebelum pengguna melapor.

Untuk portofolio, punya `/api/health` dan log yang rapi saja sudah lebih baik dari kebanyakan
proyek pemula.

## 4. Cache: jangan mengirim ulang yang tidak berubah

### File frontend

`vite build` memberi nama file dengan *hash* isinya, misalnya `index-piJ1de60.js`. Kalau isinya
berubah, namanya berubah. Artinya file dengan nama itu **tidak akan pernah berubah**, sehingga
browser boleh menyimpannya selama mungkin. Sebaliknya, `index.html` harus selalu diperiksa ulang,
karena dialah yang menunjuk ke nama file terbaru.

Kalau kamu menyajikan frontend dari Express:

```js
app.use("/assets", express.static(path.join(dist, "assets"), { maxAge: "1y", immutable: true }));
app.use(express.static(dist, { maxAge: 0 }));
```

Hasil percobaan:

| File | `Cache-Control` |
|---|---|
| `/assets/index-piJ1de60.js` | `public, max-age=31536000, immutable` |
| `/` (`index.html`) | `public, max-age=0` |

Vercel dan Netlify mengatur hal serupa secara otomatis untuk proyek Vite.

### Data dari API

Data yang jarang berubah (daftar kategori, pengaturan toko) tidak perlu diambil dari database di
setiap request. Pilihannya, dari yang paling sederhana:

1. Frontend menyimpannya di state atau context setelah diambil sekali.
2. Backend menyimpan hasil query di memori selama beberapa menit.
3. Penyimpanan cache bersama seperti Redis, untuk aplikasi dengan beberapa server.

Ingat aturan terpenting cache: **data yang di-cache bisa basi**. Tentukan berapa lama data boleh
basi, dan hapus cache saat data diubah.

## 5. Kompresi

JSON dan teks mudah dikompresi. Percobaan dengan daftar 2.000 produk:

- Tanpa kompresi: 105.781 byte.
- Dengan gzip: sekitar 10.400 byte, kira-kira sepersepuluhnya.

```js
const compression = require("compression");
app.use(compression());
```

Banyak platform dan CDN sudah mengompresi otomatis. Periksa header `Content-Encoding` di tab
Network sebelum menambah middleware. Tapi ingat, kompresi bukan pengganti paginasi. Mengirim 2.000
produk tetap pemborosan kalau pengguna hanya melihat 20.

## 6. Database: biasanya tersangka utama

Dari Level 2: paginasi, index untuk kolom yang sering dicari, dan hindari N+1 query. Tambahan
untuk production:

- **Pakai pool koneksi** (`new Pool()`), jangan membuat koneksi baru di setiap request. Paket
  database gratis biasanya membatasi jumlah koneksi.
- Letakkan backend dan database di **region yang sama** atau berdekatan. Setiap query yang harus
  menyeberang benua menambah ratusan milidetik.
- Ambil hanya kolom yang dibutuhkan, bukan selalu `SELECT *`.

## 7. Pekerjaan berat jangan membuat pengguna menunggu

Mengirim email konfirmasi, membuat laporan PDF, atau mengolah gambar bisa butuh beberapa detik.
Jangan membuat request pengguna menunggu semua itu. Simpan pesanan, jawab 201, lalu kerjakan
email di latar belakang (*background job*). Di aplikasi besar ini memakai antrean (*queue*). Untuk
proyek belajar, cukup pahami idenya dan sebutkan saat interview.

## Daftar periksa

- [ ] Ada log setiap request dengan status dan lama proses; tidak ada data rahasia di log.
- [ ] `/api/health` ada dan dipantau.
- [ ] Skor Lighthouse dicek dan masalah terbesarnya diperbaiki.
- [ ] File hasil build di-cache lama, `index.html` tidak.
- [ ] Response dikompresi (cek `Content-Encoding`).
- [ ] Daftar panjang dipaginasi, kolom pencarian punya index, tidak ada N+1.
- [ ] Backend dan database di region yang berdekatan.

## Kesalahan umum

- Mengoptimasi sebelum mengukur, lalu menghabiskan waktu di bagian yang tidak berpengaruh.
- Menguji kecepatan hanya dari laptop dengan internet kencang.
- Log berupa kalimat bebas yang sulit dicari, atau log yang berisi password dan token.
- Cache tanpa batas waktu, sehingga pengguna melihat data lama.
- Cache `index.html` terlalu lama, sehingga pengguna tidak mendapat versi terbaru setelah deploy.

## Ringkasan

- Ukur dulu (Network, Lighthouse, log waktu), perbaiki bagian paling lambat, lalu ukur lagi.
- Log terstruktur dan health check membuat aplikasi bisa diamati.
- File ber-hash di-cache lama, `index.html` selalu diperiksa ulang.
- Kompresi memperkecil JSON dan teks secara drastis, tapi tidak menggantikan paginasi.
- Database sering menjadi sumber lambat: pool, index, region, dan kolom secukupnya.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Referensi lengkap: [README.md](../README.md) (SLI, budget latency, CDN, dan strategi rilis).
- Fase berikutnya: [Level 5](../../../../level-5-expert/README.md).
