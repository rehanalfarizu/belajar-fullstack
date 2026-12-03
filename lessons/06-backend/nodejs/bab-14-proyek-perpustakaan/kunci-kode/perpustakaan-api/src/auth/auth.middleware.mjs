import jwt from "jsonwebtoken";
import { pool } from "../bersama/db.mjs";
import { ErrorHttp } from "../bersama/error.mjs";
import { buatRepoPengguna } from "./pengguna.repository.mjs";

const repo = buatRepoPengguna(pool);

function ambilToken(req) {
  if (req.cookies?.token) return req.cookies.token;
  const header = req.get("authorization");
  return header?.startsWith("Bearer ") ? header.slice(7) : undefined;
}

export async function wajibLogin(req, res, next) {
  const token = ambilToken(req);
  if (!token) throw new ErrorHttp(401, "Belum login");
  let isi;
  try {
    isi = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch (error) {
    throw new ErrorHttp(401, error.name === "TokenExpiredError" ? "Sesi berakhir, silakan login lagi" : "Belum login");
  }
  const pengguna = await repo.cariId(Number(isi.sub));
  if (!pengguna) throw new ErrorHttp(401, "Belum login");
  req.pengguna = pengguna;
  next();
}

export function izinkan(...peranBoleh) {
  return (req, res, next) => {
    if (!peranBoleh.includes(req.pengguna?.peran)) throw new ErrorHttp(403, "Tidak punya akses");
    next();
  };
}
