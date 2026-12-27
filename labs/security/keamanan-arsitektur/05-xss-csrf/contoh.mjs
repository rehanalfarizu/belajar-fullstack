const comment = "<b>halo</b>";

console.log("Mentah :", `<p>${comment}</p>`);

const safe = comment.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
console.log("Diubah :", `<p>${safe}</p>`);
