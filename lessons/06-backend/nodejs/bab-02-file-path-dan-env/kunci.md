# Kunci Bab 2. File, Path, dan Environment

[Kembali ke materi](materi.md)

## Level 1

```js
export async function ringkasKatalog(lokasiFile) {
  const buku = JSON.parse(await readFile(lokasiFile, "utf8"));
  return {
    judul: buku.length,
    stok: buku.reduce((t, b) => t + b.stok, 0),
    habis: buku.filter((b) => b.stok === 0).map((b) => b.judul),
  };
}
```

## Level 2

```js
export async function muat(lokasi) {
  try {
    return JSON.parse(await readFile(lokasi, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export async function tambah(lokasi, teks) {
  const data = await muat(lokasi);
  data.push({ teks, waktu: new Date().toISOString() });
  await writeFile(lokasi, JSON.stringify(data, null, 2));
  return data.length;
}
```

Menelan semua error (`catch { return []; }`) terlihat aman, tapi berbahaya: kalau file rusak, `muat`
mengembalikan `[]`, lalu `tambah` menimpa file dengan satu catatan, dan semua catatan lama hilang.

## Level 3

```js
export function bacaKonfigurasi(env) {
  const salah = [];
  const port = Number(env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) salah.push("PORT");
  if (!env.DATABASE_URL?.startsWith("postgres://")) salah.push("DATABASE_URL");
  if (!env.JWT_SECRET || env.JWT_SECRET.length < 16) salah.push("JWT_SECRET");
  if (salah.length > 0) {
    throw new Error(`Konfigurasi salah: ${salah.join(", ")}`);
  }
  return {
    port,
    databaseUrl: env.DATABASE_URL,
    jwtSecret: env.JWT_SECRET,
    mode: env.NODE_ENV ?? "development",
  };
}
```

`?.` (*optional chaining*) menghasilkan `undefined` alih-alih error kalau `DATABASE_URL` tidak ada. Pola
"periksa konfigurasi sekali saat server mulai, gagal keras kalau salah" mencegah server menyala setengah
jalan lalu error saat request pertama.
