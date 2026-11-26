const harga = [85000, 120000, 45000, 99000];

// map: ubah SETIAP isi, hasilnya array baru dengan panjang sama
const setelahDiskon = harga.map((h) => h * 0.9);
console.log(setelahDiskon);

// filter: ambil yang memenuhi syarat
const murah = harga.filter((h) => h < 100000);
console.log(murah);

// find: ambil yang PERTAMA memenuhi syarat
console.log(harga.find((h) => h > 90000));

// array asli tidak berubah
console.log(harga);
