// Bedakan nilai yang dibaca dari jumlah sementara. Tentukan putaran yang tidak mengubah jumlah.
let total = 0;
for (const value of [2, 0, 3]) {
  if (value > 0) total += value;
  console.log(total);
}
