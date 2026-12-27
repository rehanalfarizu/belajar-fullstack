const letters = [
  { id: 1, owner: "Nina", text: "Surat Nina" },
  { id: 2, owner: "Eka", text: "Surat Eka" },
];

// Hanya memeriksa "sudah masuk", tidak memeriksa pemiliknya.
function readUnsafe(user, id) {
  if (!user) return "401";
  return letters.find((letter) => letter.id === id)?.text ?? "404";
}

function readSafe(user, id) {
  if (!user) return "401";
  const letter = letters.find((item) => item.id === id && item.owner === user);
  return letter?.text ?? "404";
}

console.log("Rentan:", readUnsafe("Nina", 2));
console.log("Aman  :", readSafe("Nina", 2));
console.log("Aman  :", readSafe("Nina", 1));
