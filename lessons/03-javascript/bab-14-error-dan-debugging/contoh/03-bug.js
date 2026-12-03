// Ada bug: rata-rata nilai seharusnya 80
function rataRata(nilai) {
  let total = 0;
  for (let i = 1; i < nilai.length; i++) {
    total += nilai[i];
  }
  return total / nilai.length;
}

const nilai = [70, 80, 90];
console.log("rata-rata:", rataRata(nilai));
