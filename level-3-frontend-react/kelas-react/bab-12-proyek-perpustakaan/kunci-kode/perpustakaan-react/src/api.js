// SEMUA komunikasi dengan server ada di file ini, dan hanya di sini.

export async function minta(path, { method = "GET", body } = {}) {
  const respons = await fetch("/api" + path, {
    method,
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = respons.status === 204 ? null : await respons.json().catch(() => null);
  if (!respons.ok) {
    const error = new Error(data?.error ?? `Permintaan gagal (${respons.status})`);
    error.status = respons.status;
    throw error;
  }
  return data;
}

function query(objek) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(objek)) {
    if (v !== undefined && v !== null && v !== "") p.set(k, v);
  }
  const teks = p.toString();
  return teks ? `?${teks}` : "";
}

export const daftarBuku = (q = {}) => minta(`/buku${query(q)}`);
export const detailBuku = (id) => minta(`/buku/${id}`);
export const masuk = (email, password) => minta("/auth/login", { method: "POST", body: { email, password } });
export const keluar = () => minta("/auth/logout", { method: "POST" });
export const saya = () => minta("/auth/saya");
export const pinjam = (data) => minta("/peminjaman", { method: "POST", body: data });
export const daftarPeminjaman = (status) => minta(`/peminjaman${query({ status })}`);
export const kembalikan = (id) => minta(`/peminjaman/${id}/kembali`, { method: "POST" });
export const ringkasan = () => minta("/laporan/ringkasan");
