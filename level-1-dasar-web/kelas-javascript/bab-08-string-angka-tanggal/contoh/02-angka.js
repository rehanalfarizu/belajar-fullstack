console.log(0.1 + 0.2);
console.log((0.1 + 0.2).toFixed(2));
console.log(Math.round(2.5), Math.floor(2.9), Math.ceil(2.1));
console.log(Math.max(3, 9, 4), Math.min(3, 9, 4));
console.log(Number.isNaN(Number("abc")));

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
console.log(rupiah.format(1250000));
console.log((1250000).toLocaleString("id-ID"));
