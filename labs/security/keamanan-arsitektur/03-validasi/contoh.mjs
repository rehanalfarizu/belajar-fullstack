// Aturan: jumlah pesanan harus bilangan bulat 1 sampai 10.
function parseOrder(body) {
  if (!Number.isInteger(body.amount)) return { ok: false, error: "AMOUNT_TYPE" };
  if (body.amount < 1 || body.amount > 10) return { ok: false, error: "AMOUNT_RANGE" };
  return { ok: true, value: { amount: body.amount } };
}

console.log(parseOrder({ amount: 2 }));
console.log(parseOrder({ amount: "2" }));
console.log(parseOrder({ amount: -5 }));
console.log(parseOrder({ amount: 3, price: 0 }));
