// validasi({ body, query, params }) memeriksa bagian request yang diberi skema.
// Hasil yang sudah bersih disimpan di req.valid.body, req.valid.query, req.valid.params.
export function validasi(skema) {
  return (req, res, next) => {
    req.valid = {};
    for (const bagian of ["body", "query", "params"]) {
      if (!skema[bagian]) continue;
      const hasil = skema[bagian].safeParse(req[bagian] ?? {});
      if (!hasil.success) {
        return res.status(400).json({
          error: "Data tidak valid",
          detail: hasil.error.issues.map((m) => ({ field: m.path.join("."), pesan: m.message })),
        });
      }
      req.valid[bagian] = hasil.data;
    }
    next();
  };
}
