function ambilBuku(id) {
  return new Promise((berhasil, gagal) => {
    setTimeout(() => {
      if (id === 1) {
        berhasil({ id: 1, judul: "Laskar Pelangi" });
      } else {
        gagal(new Error(`Buku ${id} tidak ditemukan`));
      }
    }, 300);
  });
}

// cara 1: then / catch
ambilBuku(1)
  .then((buku) => console.log("then:", buku.judul))
  .catch((error) => console.log("catch:", error.message));

// cara 2: async / await (lebih mudah dibaca)
async function tampilkan(id) {
  try {
    const buku = await ambilBuku(id);
    console.log("await:", buku.judul);
  } catch (error) {
    console.log("await gagal:", error.message);
  }
}

tampilkan(1);
tampilkan(99);
