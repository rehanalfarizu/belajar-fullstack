let stock = 10;
const processed = new Set();

function takeUnsafe() {
  stock -= 1;
}
function takeSafe(message) {
  if (processed.has(message.id)) return;
  processed.add(message.id);
  stock -= 1;
}

const message = { id: "pesan-1" };

takeUnsafe(message);
takeUnsafe(message);
console.log("Tanpa pemeriksaan id :", stock);

stock = 10;
takeSafe(message);
takeSafe(message);
console.log("Dengan pemeriksaan id:", stock);
