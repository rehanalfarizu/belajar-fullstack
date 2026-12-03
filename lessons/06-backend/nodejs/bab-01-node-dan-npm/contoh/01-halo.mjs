console.log("Halo dari Node.js", process.version);
console.log("Argumen:", process.argv.slice(2));
console.log("Folder kerja:", process.cwd() === import.meta.dirname ? "folder contoh" : "folder lain");
