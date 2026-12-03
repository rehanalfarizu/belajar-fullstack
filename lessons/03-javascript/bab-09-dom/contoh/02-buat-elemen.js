const daftar = document.querySelector("#daftar");
const judulBaru = ["Filosofi Teras", "Atomic Habits", "<b>Judul aneh</b>"];

for (const judul of judulBaru) {
  const li = document.createElement("li");
  li.textContent = judul;       // aman: ditampilkan sebagai teks
  daftar.append(li);
}

console.log(daftar.children.length);
