// Bab 08 · Siapa boleh melakukan apa
// user:   { id, role } atau null kalau belum masuk. role: "admin", "teknisi", "pemilik"
// device: { id, ownerId }

export function can(user, action, device) {
  // TODO 1: tulis aturan dari tabel di latihan.md.
  // TODO 2: apa pun yang tidak tertulis di tabel menghasilkan false.
  throw new Error("Isi fungsi can.");
}

export function readDevice(user, id, devices) {
  // TODO 3: belum masuk → { status: 401 }
  // TODO 4: tidak ada, atau tidak boleh membaca → { status: 404 }
  // TODO 5: boleh → { status: 200, device }
  throw new Error("Isi fungsi readDevice.");
}
