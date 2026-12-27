const threats = [
  { name: "Orang lain membaca suhu kamar", likelihood: 2, impact: 1 },
  { name: "Orang lain mengirim suhu palsu", likelihood: 2, impact: 3 },
  { name: "Raspberry Pi mati listrik", likelihood: 3, impact: 2 },
  { name: "Kata sandi Wi-Fi bocor dari repo", likelihood: 3, impact: 3 },
];

const ordered = threats
  .map((threat) => ({ ...threat, score: threat.likelihood * threat.impact }))
  .sort((a, b) => b.score - a.score);

for (const { score, name } of ordered) {
  console.log(`${score} | ${name}`);
}
