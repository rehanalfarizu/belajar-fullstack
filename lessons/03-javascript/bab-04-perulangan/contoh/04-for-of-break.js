const judul = ["Laskar Pelangi", "Bumi Manusia", "Negeri 5 Menara", "Ronggeng Dukuh Paruk"];

for (const j of judul) {
  console.log(j);
}

// berhenti saat ketemu
for (const j of judul) {
  if (j.startsWith("Negeri")) {
    console.log("Ketemu:", j);
    break;
  }
  console.log("Bukan:", j);
}
