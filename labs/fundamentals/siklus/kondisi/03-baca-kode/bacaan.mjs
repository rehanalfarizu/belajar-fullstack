// Tandai urutan kondisi. Jelaskan cabang yang tidak akan diperiksa ketika kondisi pertama benar.
function classify(minutes) {
  if (minutes < 0) return "Data salah";
  if (minutes >= 15) return "Terlambat";
  return "Tepat waktu";
}
console.log(classify(15));
