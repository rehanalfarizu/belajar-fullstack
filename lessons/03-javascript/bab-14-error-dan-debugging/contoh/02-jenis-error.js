const percobaan = [
  () => null.judul,
  () => belumAda + 1,
  () => JSON.parse("{rusak"),
  () => [].reduce((a, b) => a + b),
];

for (const coba of percobaan) {
  try {
    coba();
  } catch (error) {
    console.log(`${error.name}: ${error.message}`);
  }
}
