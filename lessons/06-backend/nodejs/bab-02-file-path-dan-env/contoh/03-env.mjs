const port = Number(process.env.PORT ?? 3000);
const rahasia = process.env.JWT_SECRET;

console.log("Port:", port);
console.log("Rahasia terisi?", Boolean(rahasia));
