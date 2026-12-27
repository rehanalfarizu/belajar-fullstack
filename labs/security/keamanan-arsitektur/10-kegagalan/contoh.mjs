let calls = 0;
async function readSensor() {
  calls += 1;
  if (calls < 3) throw new Error("sensor sibuk");
  return 25;
}

for (let attempt = 1; attempt <= 3; attempt += 1) {
  try {
    console.log(`Percobaan ${attempt}: ${await readSensor()} derajat`);
    break;
  } catch (error) {
    console.log(`Percobaan ${attempt}: ${error.message}`);
  }
}
