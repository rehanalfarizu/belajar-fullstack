// ============================================================
// 04 — RATE LIMITING DAN HEADER KEAMANAN
// express-rate-limit, helmet, dan pencatatan kejadian keamanan.
// ============================================================
// Install : npm install express helmet express-rate-limit
// Jalankan: node --env-file-if-exists=.env code/04-rate-limiting.mjs
// ============================================================

import { fileURLToPath } from "node:url";
import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();
app.use(express.json());

// ============================================================
// BAGIAN 1: HELMET — header keamanan
// ============================================================

// TODO 1: atur helmet dengan CSP sendiri
// app.use(helmet({
//   contentSecurityPolicy: {
//     directives: {
//       defaultSrc: ["'self'"],
//       scriptSrc: ["'self'"],
//       objectSrc: ["'none'"],
//       frameAncestors: ["'none'"],
//     },
//   },
//   frameguard: { action: "deny" },
// }));
//
// Catatan: helmet sengaja mengirim `X-XSS-Protection: 0`. Filter XSS lama di
// browser malah bisa disalahgunakan, jadi jangan dinyalakan dengan
// "1; mode=block". Pertahanan XSS yang benar: escape output + CSP.

// TODO 2: header tambahan di luar bawaan helmet
// app.use((req, res, next) => {
//   res.setHeader("Permissions-Policy", "geolocation=(), camera=(), microphone=()");
//   next();
// });
// (Referrer-Policy sudah diatur helmet: no-referrer.)

// ============================================================
// BAGIAN 2: RATE LIMITING
// ============================================================
// Opsi jumlah maksimum bernama `limit` (nama lamanya `max`).
// Kunci bawaan adalah IP klien. express-rate-limit sudah menangani IPv6
// dengan benar. Kalau kamu menulis keyGenerator sendiri yang memakai IP,
// bungkus dengan helper `ipKeyGenerator` dari paket ini (lihat README-nya).
// Di belakang proxy (Railway, Render, Nginx), atur `app.set("trust proxy", 1)`
// supaya req.ip berisi IP klien, bukan IP proxy.

// TODO 3: limiter global (semua endpoint)
// - Jendela: 15 menit
// - Maksimum: 100 request per IP
// - Kirim header RateLimit standar
// - Pesan sendiri saat terlampaui
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  limit: 100,
  standardHeaders: "draft-8", // header RateLimit versi standar terbaru
  legacyHeaders: false, // matikan header X-RateLimit-* lama
  message: {
    error: "Terlalu banyak request. Coba lagi dalam beberapa menit.",
    code: "RATE_LIMIT_EXCEEDED",
  },
  // Lewati path tertentu (health check, aset statis):
  // skip: (req) => ["/api/health", "/favicon.ico"].includes(req.path),
});

// TODO 4: limiter auth (login, register, reset password)
// - Jendela: 15 menit
// - Maksimum: 5 percobaan GAGAL per IP
// - Hanya hitung request yang gagal (skipSuccessfulRequests)
// - Pikirkan: apakah cukup per IP? Bagaimana dengan penyerang yang menebak
//   password SATU akun dari banyak IP? (jawab di jurnal)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true, // login yang berhasil tidak dihitung
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Terlalu banyak percobaan login. Coba lagi dalam 15 menit.",
    code: "AUTH_RATE_LIMITED",
  },
});

// TODO 5: limiter API (endpoint berat)
// - Jendela: 1 menit
// - Maksimum: 30 request per IP per menit
export const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 menit
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Terlalu banyak request API. Perlambat.",
    code: "API_RATE_LIMITED",
  },
});

// TODO 6: limiter ketat untuk operasi sensitif
// - Jendela: 1 jam
// - Maksimum: 3 permintaan
// - Untuk: reset password, ganti email, hapus akun
export const strictLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 jam
  limit: 3,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Terlalu banyak permintaan. Coba lagi dalam 1 jam.",
    code: "STRICT_RATE_LIMITED",
  },
});

// Cara memasang limiter:
// app.use(globalLimiter);                   // semua request
// app.use("/api/auth", authLimiter);        // endpoint auth saja
// app.use("/api/posts", apiLimiter);        // endpoint baca yang berat
// app.use("/api/password", strictLimiter);  // sangat sensitif

// ============================================================
// BAGIAN 3: MENCATAT KEJADIAN KEAMANAN
// ============================================================

export const securityEvents = {
  FAILED_LOGIN: "FAILED_LOGIN",
  RATE_LIMIT_HIT: "RATE_LIMIT_HIT",
  SUSPICIOUS_PATH: "SUSPICIOUS_PATH",
  INVALID_TOKEN: "INVALID_TOKEN",
  SQL_INJECTION_ATTEMPT: "SQL_INJECTION_ATTEMPT",
  XSS_ATTEMPT: "XSS_ATTEMPT",
  SLOW_REQUEST: "SLOW_REQUEST",
};

// TODO 7: pencatat kejadian keamanan
// Satu baris JSON per kejadian, supaya mudah dicari dan dihitung.
// Di production pakai logger terstruktur (misalnya pino) — dibahas di
// Kelas Expert bab 06.
export function logSecurityEvent(eventType, details = {}) {
  const entry = { timestamp: new Date().toISOString(), level: "warn", eventType, ...details };
  console.log(`[SECURITY] ${JSON.stringify(entry)}`);

  // TODO: simpan ke database atau file log untuk dianalisis
  // TODO: (opsional) beri peringatan kalau melewati ambang, misalnya
  //       10 login gagal dalam 1 menit
}

// TODO 8: catat login gagal
// Catat: waktu, IP, email yang dicoba. JANGAN pernah mencatat password.
export function logFailedLogin(ip, email, reason = "invalid_credentials") {
  // TODO: logSecurityEvent(securityEvents.FAILED_LOGIN, { ip, email, reason })
}

// TODO 9: pendeteksi path mencurigakan
// Deteksi: path berisi .env, /admin, /wp-, /.git, dan sejenisnya.
function detectSuspiciousPath(req, res, next) {
  const suspiciousPatterns = [
    /\.env/,
    /\.git/,
    /\/admin/,
    /\/wp-admin/,
    /\/wp-login/,
    /\.\./, // percobaan path traversal
    /<script|javascript:/i, // XSS di URL
    /union.*select/i, // SQL injection
  ];

  const path = req.path.toLowerCase();

  // TODO: periksa apakah ada pola yang cocok dengan `path`
  // TODO: kalau mencurigakan: logSecurityEvent(securityEvents.SUSPICIOUS_PATH, { path, ip, ua })
  // TODO: request tetap diteruskan (jangan blokir berdasarkan path saja, bisa
  //       salah tangkap), tapi tandai untuk diperiksa

  next();
}

// TODO 10: pendeteksi request lambat
// Tandai request yang lebih dari 5 detik (kemungkinan DoS atau slowloris).
function responseTimeMiddleware(req, res, next) {
  const start = Date.now();
  // TODO: saat event res "finish", hitung durasi = Date.now() - start
  // TODO: kalau durasi > 5000: logSecurityEvent(securityEvents.SLOW_REQUEST, { path, durasi, ip })
  next();
}

// ============================================================
// BAGIAN 4: SUSUNAN MIDDLEWARE LENGKAP
// ============================================================
/*
Urutan yang disarankan:

1. helmet()                  // header keamanan
2. detectSuspiciousPath      // tandai request mencurigakan
3. responseTimeMiddleware    // pantau request lambat
4. globalLimiter             // batas umum
5. express.json()            // baca body JSON
6. route-route aplikasi
7. penanganan error global
*/

// ============================================================
// SERVER DEMO
// ============================================================

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  }),
);

app.use(detectSuspiciousPath);
app.use(responseTimeMiddleware);

// Health check (tidak dibatasi)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Endpoint auth (dibatasi)
app.post("/api/auth/login", authLimiter, (req, res) => {
  // Express 5: tanpa body JSON, req.body bernilai undefined.
  const { email } = req.body ?? {};
  // Demo: selalu gagal, supaya rate limit bisa diuji
  logFailedLogin(req.ip, email);
  res.status(401).json({ error: "Email atau password salah" });
});

app.post("/api/auth/register", authLimiter, (req, res) => {
  res.status(201).json({ message: "Terdaftar (demo)" });
});

// Endpoint pencarian (dibatasi)
app.get("/api/posts/search", apiLimiter, (req, res) => {
  res.json({ data: [], query: req.query.q });
});

// Endpoint untuk mencoba limiter global
app.get("/api/rate-limit-test", globalLimiter, (req, res) => {
  res.json({ message: "Request ini dibatasi limiter global" });
});

const PORT = process.env.PORT || 3001;
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORT, () => {
    console.log(`Server keamanan: http://localhost:${PORT}`);
    console.log("Uji rate limiting:");
    console.log(`  for i in 1 2 3 4 5 6; do curl -s -X POST http://localhost:${PORT}/api/auth/login; echo; done`);
    console.log("  (request ke-6 seharusnya mendapat 429)");
  });
}

export { app };
