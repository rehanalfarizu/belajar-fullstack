import { buatApp } from "./app.mjs";

// Gagal cepat: lebih baik server menolak menyala sekarang daripada menyala lalu error saat ada yang login.
const masalah = [];
if (!process.env.DATABASE_URL) masalah.push("DATABASE_URL belum diisi");
if ((process.env.JWT_SECRET ?? "").length < 32) masalah.push("JWT_SECRET belum diisi atau kurang dari 32 karakter");
if (masalah.length > 0) {
  console.error(`Server tidak dinyalakan:\n- ${masalah.join("\n- ")}\nLihat .env.example di folder lessons/06-backend/nodejs.`);
  process.exit(1);
}

const port = Number(process.env.PORT ?? 3000);
buatApp().listen(port, () => console.log(`API perpustakaan berjalan di http://localhost:${port}`));
