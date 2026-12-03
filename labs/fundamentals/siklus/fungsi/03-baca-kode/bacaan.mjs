// Tunjuk parameter, argumen, nilai bawaan, dan cakupan setiap base. Uraikan urutan tiga panggilan keluaran.
const base = 8;
function addFee(base, fee = 2) {
  return base + fee;
}
console.log(addFee(3));
console.log(addFee(3, 0));
console.log(base);
