// ============================================================
// SOAL 09 — CHILD PROCESS
// ============================================================
import { exec, spawn, fork } from "node:child_process";
import path from "node:path";

// ============================================================
// TODO 1: exec, menjalankan perintah shell
// ============================================================
// exec("ls -la", (error, stdout, stderr) => {
//   if (error) {
//     console.error("Error:", error.message);
//     return;
//   }
//   console.log("STDOUT:", stdout);
//   if (stderr) console.log("STDERR:", stderr);
// });


// ============================================================
// Demo: beberapa perintah
// ============================================================
console.log("=== Child Process Demo ===");

// exec: perintah sederhana
exec("echo 'Hello from shell'", (err, stdout, stderr) => {
  if (err) return console.error("Error:", err.message);
  console.log("Echo:", stdout.trim());
});

// exec: versi Node
exec("node --version", (err, stdout) => {
  if (err) return;
  console.log("Node version:", stdout.trim());
});

// exec: cek file
exec("ls -1 package.json 2>/dev/null || echo 'no file'", (err, stdout) => {
  console.log("package.json exists:", stdout.trim() !== "no file");
});


// ============================================================
// TODO 2: spawn, keluaran mengalir (streaming)
// ============================================================
// const child = spawn("node", ["--version"]);
//
// child.stdout.on("data", data => {
//   console.log("stdout:", data.toString());
// });
//
// child.stderr.on("data", data => {
//   console.error("stderr:", data.toString());
// });
//
// child.on("close", code => {
//   console.log("Exit code:", code);
// });


// ============================================================
// spawn: proses yang berjalan lama
// ============================================================
const find = spawn("find", [".", "-name", "*.mjs", "-type", "f"]);

let jsFiles = [];
find.stdout.on("data", data => {
  const files = data.toString().trim().split("\n");
  jsFiles.push(...files.filter(f => f));
});

find.stderr.on("data", data => {
  // abaikan error izin akses
});

find.on("close", code => {
  console.log(`Ditemukan ${jsFiles.length} file .mjs`);
});


// ============================================================
// TODO(human) 3: fork, worker Node.js
// ============================================================
// Buat file worker.mjs sendiri, di folder yang sama dengan salinan starter ini.
//
// worker.mjs harus:
// - mendengarkan pesan dari proses induk (process.on("message", ...))
// - kalau pesannya { task: "double", value: 21 }, balas lewat process.send
//   dengan { result: <value dikali 2> }
//
// Skrip utama (di file ini) harus:
// - fork worker.mjs, kirim { task: "double", value: 21 }
// - mencetak "Result: 42" saat balasan datang, lalu mematikan worker
//
// Petunjuk: path untuk fork() dihitung dari folder tempat kamu mengetik `node`.
// Pakai path.join(import.meta.dirname, "worker.mjs") supaya aman dari mana pun dijalankan
// (modul `path` sudah di-import di atas).
//
// Selesai kalau: pesan dari induk sampai ke worker, balasan tercetak di induk,
// dan program berhenti sendiri (tidak menggantung) karena worker dimatikan.
// Bonus: kirim 3 pesan berbeda dan pastikan semua balasannya datang.


// ============================================================
// UJI COBA
// ============================================================
console.log("\nKerjakan TODO(human) 3, lalu jalankan: node 09-child-process.mjs");
