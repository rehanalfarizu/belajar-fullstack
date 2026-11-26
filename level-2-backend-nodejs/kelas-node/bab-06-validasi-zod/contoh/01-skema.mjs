import { z } from "zod";

const skemaBuku = z.object({
  judul: z.string().trim().min(1, "judul wajib diisi"),
  penulis: z.string().trim().min(1, "penulis wajib diisi"),
  kategori: z.enum(["fiksi", "nonfiksi", "teknologi"]),
  tahun: z.number().int().min(1900).max(2100).optional(),
  stok: z.number().int().min(0).default(0),
});

const baik = skemaBuku.safeParse({ judul: "  Sapiens ", penulis: "Harari", kategori: "nonfiksi", id: 99 });
console.log(baik.success, baik.data);

const buruk = skemaBuku.safeParse({ judul: "", kategori: "komik", stok: -1 });
console.log(buruk.success);
for (const masalah of buruk.error.issues) {
  console.log(`- ${masalah.path.join(".")}: ${masalah.message}`);
}
