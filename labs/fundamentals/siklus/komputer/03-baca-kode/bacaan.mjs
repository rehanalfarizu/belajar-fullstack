// Tandai argumen yang dibaca. Jelaskan nilai title dan room jika hanya satu argumen diberikan.
const [command, file, title, room] = process.argv;
console.log(title ?? "Tanpa judul");
console.log(room ?? "Ruang umum");
