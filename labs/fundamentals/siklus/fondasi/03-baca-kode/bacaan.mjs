// Tuliskan kontrak, batas, dan perubahan keadaan pada setiap putaran. Tentukan kasus yang membedakan dua operator perbandingan.
const checked = [1, 3, 4];
let matches = 0;
for (const value of checked) {
  if (value < 3) matches += 1;
}
console.log(matches);
