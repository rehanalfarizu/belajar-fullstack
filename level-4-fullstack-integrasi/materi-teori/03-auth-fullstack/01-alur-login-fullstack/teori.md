# Alur Login Fullstack: Dari Form Login sampai Token Diperbarui

> Waktu baca: 30 menit. Prasyarat: [hash password dan JWT](../../../../level-2-backend-nodejs/materi-teori/05-authentication-jwt/01-hash-password-dan-jwt/teori.md),
> [rute terlindungi](../../../../level-3-frontend-react/materi-teori/03-react-router/01-routing-dan-rute-terlindungi/teori.md),
> [context](../../../../level-3-frontend-react/materi-teori/04-state-management/01-context-dan-berbagi-state/teori.md),
> dan [CORS dan cookie](../../02-cors-cookies/01-cors-dan-cookie/teori.md).

## Kenapa ini penting

Login adalah fitur yang menyentuh semua lapisan: form React, request lintas origin, cookie,
middleware Express, database, dan penanganan error. Hampir setiap proyek portofolio punya fitur
ini, dan pertanyaan "ceritakan alur login di aplikasimu" sangat sering muncul di interview.

Kamu sudah mempelajari bagian-bagiannya secara terpisah. Topik ini menyambungkannya.

## Analogi: gelang dan kartu member

Di Level 2 kamu memakai analogi gelang konser untuk JWT. Sekarang bayangkan taman bermain:

- **Gelang harian** (*access token*): cepat diperiksa di setiap wahana, tapi hanya berlaku
  sebentar. Kalau hilang dan dipakai orang lain, kerugiannya terbatas.
- **Kartu member** (*refresh token*): disimpan di dompet, tidak dipakai di wahana. Kartu ini hanya
  ditunjukkan di loket untuk mendapat gelang baru. Loket bisa memblokir kartu kapan saja.

## Dua pola yang umum

| | Pola A: token di cookie | Pola B: access token di memori + refresh token di cookie |
|---|---|---|
| Access token disimpan | Cookie `httpOnly` | Variabel JavaScript (hilang saat halaman dimuat ulang) |
| Dikirim ke API | Otomatis oleh browser | Header `Authorization: Bearer ...` |
| Masa berlaku | Panjang (misalnya 1 hari) | Pendek (misalnya 15 menit) |
| Logout | Hapus cookie | Hapus refresh token di server dan cookie |
| Dipakai di praktikum | `02-latihan-auth-fullstack` | `01-latihan-auth` soal 03 |

Pola A lebih sederhana. Pola B lebih rumit tetapi memberi kontrol lebih: refresh token bisa
dicabut di server, dan access token yang bocor hanya berlaku sebentar. Pahami keduanya.

## Pola A: token di cookie

### Alur

```
1. Pengguna mengisi form login
2. React  ── POST /api/auth/login {email, password} ──▶ Express
3. Express: cari user, bcrypt.compare, buat JWT
4. Express ── 200 {user} + Set-Cookie: token=...; HttpOnly ──▶ browser menyimpan cookie
5. React menyimpan data user di AuthContext dan pindah ke /dashboard
6. Request berikutnya: browser otomatis mengirim cookie, middleware Express memeriksanya
7. Halaman dimuat ulang: AuthContext kosong, React bertanya GET /api/auth/me
   ├─ 200 {user} → masih login
   └─ 401        → belum login
```

Langkah 7 sering terlupa. State React hilang setiap halaman dimuat ulang, tapi cookie tetap ada.
Karena JavaScript tidak bisa membaca cookie `httpOnly`, satu-satunya cara tahu "masih login atau
tidak" adalah **bertanya ke server**.

### Backend

```js
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await cariUserByEmail(email);
  const cocok = user && (await bcrypt.compare(password, user.password_hash));
  if (!cocok) return res.status(401).json({ error: { kode: "LOGIN_GAGAL", pesan: "Email atau password salah" } });

  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });
  res.json({ data: { id: user.id, nama: user.nama, role: user.role } });
});

function wajibLogin(req, res, next) {
  const token = req.cookies.token; // butuh cookie-parser
  if (!token) return res.status(401).json({ error: { kode: "BELUM_LOGIN", pesan: "Silakan login" } });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: { kode: "SESI_TIDAK_SAH", pesan: "Silakan login lagi" } });
  }
}

app.get("/api/auth/me", wajibLogin, async (req, res) => {
  res.json({ data: await cariUserById(req.user.sub) });
});

app.post("/api/auth/logout", (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  res.status(204).end();
});
```

Pesan "Email atau password salah" sengaja tidak membedakan email yang tidak terdaftar dan password
yang salah. Pesan yang terlalu jelas membantu penyerang menebak email mana yang terdaftar.

### Frontend: AuthContext yang bertanya saat dibuka

```jsx
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [memeriksa, setMemeriksa] = useState(true); // penting!

  useEffect(() => {
    request("/auth/me")
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setMemeriksa(false));
  }, []);

  async function login(email, password) {
    const u = await request("/auth/login", { method: "POST", body: { email, password } });
    setUser(u);
  }

  async function logout() {
    await request("/auth/logout", { method: "POST" });
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, memeriksa, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
```

(`request()` adalah klien API dari [topik sebelumnya](../../01-rest-api-design/02-frontend-memanggil-api/teori.md),
yang sudah memakai `credentials: "include"`.)

Kenapa ada `memeriksa`? Tanpa itu, saat halaman dimuat ulang `user` bernilai `null` selama
beberapa ratus milidetik, dan rute terlindungi langsung melempar pengguna ke `/login`, padahal ia
masih login. Rute terlindungi harus menunggu:

```jsx
function RuteTerlindungi({ children }) {
  const { user, memeriksa } = useAuth();
  if (memeriksa) return <p>Memeriksa sesi...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
```

## Pola B: access token pendek + refresh token

### Alur

```
Login     → server mengirim accessToken (15 menit) di body JSON
            + refresh token (7 hari) di cookie httpOnly, path=/api/auth
Request   → header Authorization: Bearer <accessToken>
401       → POST /api/auth/refresh (cookie ikut otomatis)
            → server mencabut refresh token lama, memberi yang baru + accessToken baru
            → ulangi request yang tadi gagal
Muat ulang→ accessToken hilang dari memori → langsung panggil /api/auth/refresh
Logout    → server mencabut refresh token, menghapus cookie
```

### Rotasi refresh token

Setiap kali refresh token dipakai, server **menggantinya** dengan yang baru dan mencabut yang lama:

```js
app.post("/api/auth/refresh", (req, res) => {
  const lama = req.cookies.refresh;
  const userId = refreshAktif.get(lama); // di proyek nyata: tabel di database
  if (!userId) return res.status(401).json({ error: { kode: "SESI_BERAKHIR", pesan: "Sesi berakhir, silakan login lagi" } });

  refreshAktif.delete(lama);   // token lama tidak berlaku lagi
  buatRefresh(res, userId);    // simpan token baru + pasang cookie baru
  res.json({ accessToken: buatAkses(userId) });
});
```

Keuntungannya: kalau refresh token dicuri dan dipakai, salah satu pihak (pencuri atau pengguna asli)
akan memakai token yang sudah dicabut. Server bisa mendeteksi pemakaian ulang itu dan mencabut
semua sesi pengguna tersebut.

### Interceptor axios: perbarui token lalu ulangi

```js
let accessToken = null;
export function setAccessToken(t) { accessToken = t; }

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL, withCredentials: true });

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

let refreshBerjalan = null;
function mintaAksesBaru() {
  if (!refreshBerjalan) {
    refreshBerjalan = api.post("/auth/refresh")
      .then((res) => { accessToken = res.data.accessToken; })
      .finally(() => { refreshBerjalan = null; });
  }
  return refreshBerjalan;
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const asli = error.config;
    const bukanRefresh = !asli.url.includes("/auth/refresh");
    if (error.response?.status === 401 && !asli._sudahDiulang && bukanRefresh) {
      asli._sudahDiulang = true;
      await mintaAksesBaru();
      return api(asli); // ulangi request yang tadi gagal
    }
    return Promise.reject(error);
  },
);
```

Tiga penjaga di kode itu masing-masing mencegah masalah nyata:

1. **`_sudahDiulang`**: request yang sama hanya diulang sekali. Tanpa ini, 401 yang terus-menerus
   bisa membuat perulangan tanpa akhir.
2. **`bukanRefresh`**: kalau `/auth/refresh` sendiri menjawab 401, jangan mencoba refresh lagi.
   Berarti sesi sudah habis, dan pengguna harus login.
3. **`refreshBerjalan`**: kalau beberapa request gagal bersamaan, semuanya menunggu refresh yang
   sama.

Penjaga ketiga terlihat berlebihan sampai kamu melihat hasil percobaannya. Tiga request
dijalankan bersamaan setelah access token kedaluwarsa (server memakai rotasi):

| Versi | Hasil 3 request |
|---|---|
| Tanpa `refreshBerjalan` (setiap request refresh sendiri) | `Budi`, `401 /auth/refresh`, `401 /auth/refresh` |
| Dengan `refreshBerjalan` | `Budi`, `Budi`, `Budi` |

Tanpa penjaga itu, ketiga request mengirim refresh token yang **sama**. Yang pertama berhasil dan
memicu rotasi, sehingga dua sisanya memakai token yang sudah dicabut dan ditolak. Pengguna
tiba-tiba terlempar ke halaman login, padahal tidak melakukan kesalahan apa pun.

Dalam percobaan yang sama juga terlihat: `localStorage` kosong dan `document.cookie` bernilai
`""`. Tidak ada token yang bisa dibaca JavaScript di halaman.

## Frontend memeriksa demi kenyamanan, backend demi keamanan

Menyembunyikan menu admin dan rute terlindungi hanya mengatur **tampilan**. Siapa pun bisa
memanggil API langsung dengan curl. Setiap endpoint sensitif tetap butuh middleware di backend:

```js
const izinkan = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ error: { kode: "TIDAK_BERHAK", pesan: "Tidak punya akses" } });

app.get("/api/admin/statistik", wajibLogin, izinkan("admin"), handler);
```

Dalam percobaan, user dengan role `user` yang memanggil endpoint ini mendapat 403, walaupun
token-nya sah.

Jangan lupa **kepemilikan**: role `user` boleh mengubah ulasan, tapi hanya ulasannya sendiri. Cek
`ulasan.user_id === req.user.sub` di backend (lihat topik JWT di Level 2).

## Kesalahan umum

- Tidak memeriksa sesi (`/me` atau refresh) saat aplikasi dibuka, sehingga pengguna "logout" setiap
  halaman dimuat ulang.
- Tidak ada status `memeriksa`, sehingga pengguna dilempar ke `/login` sesaat setelah memuat ulang.
- Interceptor tanpa penjaga, sehingga terjadi perulangan tanpa akhir atau logout massal.
- Hanya menyembunyikan tombol di frontend tanpa pemeriksaan role di backend.
- Logout hanya menghapus state React, tanpa menghapus cookie atau mencabut refresh token di server.
- Menyimpan password, hash, atau data sensitif lain di payload JWT. Payload JWT bisa dibaca siapa pun.

## Ringkasan

- Pola A: token di cookie `httpOnly`, frontend bertanya `/auth/me` saat dibuka. Sederhana.
- Pola B: access token pendek di memori dan refresh token di cookie, dengan rotasi. Lebih aman,
  lebih rumit.
- Rute terlindungi menunggu pemeriksaan sesi selesai sebelum memutuskan.
- Interceptor refresh butuh tiga penjaga: ulang sekali, jangan refresh untuk refresh, dan satu
  refresh untuk banyak request.
- Backend tetap memeriksa login, role, dan kepemilikan di setiap endpoint.

## Lanjut

- Soal teori: [soal-teori.md](soal-teori.md), lalu [kunci jawaban](kunci-jawaban.md).
- Praktikum: [01-latihan-fullstack](../../../materi-praktikum/01-latihan-fullstack/TUGAS.md) soal 04,
  [01-latihan-auth](../../../materi-praktikum/01-latihan-auth/TUGAS.md) soal 01–04, lalu
  [02-latihan-auth-fullstack](../../../materi-praktikum/02-latihan-auth-fullstack/TUGAS.md).
- Topik berikutnya: [CSR, SSR, dan SSG](../../04-ssr-ssg-nextjs/01-csr-ssr-dan-ssg/teori.md) (opsional)
  atau [deployment](../../05-deployment/01-dari-laptop-ke-internet/teori.md).
