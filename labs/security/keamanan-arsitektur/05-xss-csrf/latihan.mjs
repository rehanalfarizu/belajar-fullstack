// Bab 05 · Menampilkan data dan memeriksa asal permintaan

export function escapeHtml(text) {
  // TODO 1: ganti lima karakter: & < > " '
  //         menjadi &amp; &lt; &gt; &quot; &#39;
  throw new Error("Isi fungsi escapeHtml.");
}

export function renderNote({ author, text }) {
  // TODO 2: baris di bawah rentan. Amankan kedua nilai.
  return `<li title="${author}">${text}</li>`;
}

// origin adalah isi header Origin, atau undefined kalau tidak ada.
export function isTrustedRequest(method, origin, allowedOrigin) {
  // TODO 3: GET, HEAD, dan OPTIONS boleh lewat karena tidak mengubah data.
  // TODO 4: metode lain hanya boleh kalau origin sama persis dengan allowedOrigin.
  throw new Error("Isi fungsi isTrustedRequest.");
}
