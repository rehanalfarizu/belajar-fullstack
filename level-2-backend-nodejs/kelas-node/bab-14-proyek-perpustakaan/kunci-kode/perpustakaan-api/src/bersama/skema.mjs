import { z } from "zod";

export const KATEGORI = ["fiksi", "nonfiksi", "teknologi"];
export const paramId = z.object({ id: z.coerce.number().int().positive().max(2147483647) });
