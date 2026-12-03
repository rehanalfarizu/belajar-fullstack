import express from "express";
import { z } from "zod";
import { pool } from "./db.mjs";

export const app = express();
app.use(express.json());

const BATAS_PINJAM = 3;

class ErrorHttp extends Error {
  constructor(status, pesan) {
    super(pesan);
    this.status = status;
  }
}

// Jalankan fungsi di dalam transaksi. Commit kalau berhasil, rollback kalau ada error.
async function transaksi(kerja) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const hasil = await kerja(client);
    await client.query("COMMIT");
    return hasil;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

const skemaPinjam = z.object({
  anggotaId: z.number().int().positive(),
  bukuId: z.number().int().positive(),
});

app.post("/peminjaman", async (req, res) => {
  const hasil = skemaPinjam.safeParse(req.body);
  if (!hasil.success) {
    return res.status(400).json({
      error: "Data tidak valid",
      detail: hasil.error.issues.map((m) => ({ field: m.path.join("."), pesan: m.message })),
    });
  }
  const { anggotaId, bukuId } = hasil.data;

  const baru = await transaksi(async (db) => {
    // Kunci baris anggota supaya dua permintaan dari anggota yang sama diproses bergantian.
    const anggota = await db.query("SELECT id FROM anggota WHERE id = $1 FOR UPDATE", [anggotaId]);
    if (anggota.rowCount === 0) throw new ErrorHttp(404, "Anggota tidak ditemukan");

    const buku = await db.query("SELECT id FROM buku WHERE id = $1", [bukuId]);
    if (buku.rowCount === 0) throw new ErrorHttp(404, "Buku tidak ditemukan");

    const { rows: [{ aktif }] } = await db.query(
      "SELECT count(*)::int AS aktif FROM peminjaman WHERE anggota_id = $1 AND tanggal_kembali IS NULL",
      [anggotaId],
    );
    if (aktif >= BATAS_PINJAM) throw new ErrorHttp(409, "Batas pinjam tercapai");

    const kurangi = await db.query("UPDATE buku SET stok = stok - 1 WHERE id = $1 AND stok > 0", [bukuId]);
    if (kurangi.rowCount === 0) throw new ErrorHttp(409, "Stok habis");

    const { rows: [p] } = await db.query(
      `INSERT INTO peminjaman (anggota_id, buku_id, tanggal_pinjam, jatuh_tempo)
       VALUES ($1, $2, CURRENT_DATE, CURRENT_DATE + 7)
       RETURNING id, anggota_id, buku_id, tanggal_pinjam, jatuh_tempo`,
      [anggotaId, bukuId],
    );
    return p;
  });

  res.status(201).json({
    id: baru.id,
    anggotaId: baru.anggota_id,
    bukuId: baru.buku_id,
    tanggalPinjam: baru.tanggal_pinjam,
    jatuhTempo: baru.jatuh_tempo,
  });
});

app.post("/peminjaman/:id/kembali", async (req, res) => {
  const hasil = await transaksi(async (db) => {
    const { rows: [p] } = await db.query(
      "SELECT id, buku_id, tanggal_kembali FROM peminjaman WHERE id = $1 FOR UPDATE",
      [Number(req.params.id)],
    );
    if (!p) throw new ErrorHttp(404, "Peminjaman tidak ditemukan");
    if (p.tanggal_kembali !== null) throw new ErrorHttp(409, "Sudah dikembalikan");

    const { rows: [k] } = await db.query(
      `UPDATE peminjaman SET tanggal_kembali = CURRENT_DATE WHERE id = $1
       RETURNING id, tanggal_kembali, GREATEST(CURRENT_DATE - jatuh_tempo, 0) AS terlambat`,
      [p.id],
    );
    await db.query("UPDATE buku SET stok = stok + 1 WHERE id = $1", [p.buku_id]);
    return k;
  });
  res.json({ id: hasil.id, tanggalKembali: hasil.tanggal_kembali, terlambatHari: hasil.terlambat });
});

app.use((err, req, res, next) => {
  if (err instanceof ErrorHttp) return res.status(err.status).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan di server" });
});
