// Satu-satunya tempat semua bagian dirangkai.
import { pool } from "./bersama/db.mjs";
import { buatRepoBuku } from "./buku/buku.repository.mjs";
import { buatLayananBuku } from "./buku/buku.service.mjs";
import { buatApp } from "./app.mjs";

const repoBuku = buatRepoBuku(pool);
const layananBuku = buatLayananBuku({ repoBuku });
const app = buatApp({ layananBuku });

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`API berjalan di http://localhost:${port}`));
