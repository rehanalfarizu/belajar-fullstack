// Bab 09 · Konfigurasi, log, dan pesan galat

// env berisi teks seperti process.env, misalnya { PORT: "3000" }.
export function loadConfig(env) {
  // TODO 1: PORT boleh kosong dan nilainya menjadi 3000.
  //         Kalau diisi, harus bilangan bulat 1 sampai 65535.
  //         Kalau salah, lempar new Error("PORT tidak sah").
  // TODO 2: SESSION_SECRET wajib ada dan minimal 32 karakter.
  //         Kalau salah, lempar new Error("SESSION_SECRET tidak sah").
  // TODO 3: kembalikan { port, sessionSecret }. port berupa angka.
  throw new Error("Isi fungsi loadConfig.");
}

const hidden = ["password", "token", "secret", "authorization", "cookie"];

export function redact(value) {
  // TODO 4: kembalikan salinan. Isi properti yang namanya ada di hidden diganti "[disembunyikan]".
  //         Besar kecil huruf nama tidak berpengaruh. Periksa juga objek dan array di dalamnya.
  throw new Error("Isi fungsi redact.");
}

export function toPublicError(error, requestId) {
  // TODO 5: kalau error.expose === true, pakai error.status dan error.message.
  // TODO 6: selain itu, status 500 dengan pesan "Terjadi kesalahan di server."
  // Bentuk hasil: { status, body: { error, requestId } }
  throw new Error("Isi fungsi toPublicError.");
}
