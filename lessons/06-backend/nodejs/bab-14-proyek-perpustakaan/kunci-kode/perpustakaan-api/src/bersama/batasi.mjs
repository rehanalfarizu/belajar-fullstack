// Pembatas laju dari bab 5 Level 3, ditambah dua hal untuk dipakai sungguhan:
// - kunci(req) menentukan siapa yang dihitung (bawaan: alamat IP);
// - catatan yang jendelanya sudah lewat dibersihkan, supaya Map tidak terus membesar.
export function batasi({ maks, jendelaMs, kunci = (req) => req.ip }) {
  const catatan = new Map(); // kunci -> { jumlah, mulai }

  return (req, res, next) => {
    const sekarang = Date.now();
    if (catatan.size > 10_000) {
      for (const [k, c] of catatan) {
        if (sekarang - c.mulai >= jendelaMs) catatan.delete(k);
      }
    }

    const k = kunci(req);
    let c = catatan.get(k);
    if (!c || sekarang - c.mulai >= jendelaMs) {
      c = { jumlah: 0, mulai: sekarang };
      catatan.set(k, c);
    }
    c.jumlah++;
    if (c.jumlah > maks) {
      const sisaDetik = Math.ceil((c.mulai + jendelaMs - sekarang) / 1000);
      res.set("Retry-After", String(sisaDetik));
      return res.status(429).json({ error: "Terlalu banyak percobaan, coba lagi nanti" });
    }
    next();
  };
}
