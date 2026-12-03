// Mengubah DOM menjadi teks sederhana untuk bagian "Hasilnya" di materi.
const BLOK = new Set(["DIV", "P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "SECTION", "ARTICLE",
  "HEADER", "FOOTER", "MAIN", "NAV", "FORM", "TABLE", "TR", "FIELDSET", "LEGEND", "ASIDE", "DL", "DT", "DD",
  "FIGURE", "FIGCAPTION", "BLOCKQUOTE", "PRE", "HR"]);

export function teks(akar) {
  const baris = [];
  let kini = "";
  const putus = () => {
    const t = kini.replace(/[ \t]+/g, " ").trim();
    if (t) baris.push(t);
    kini = "";
  };
  function jalan(n) {
    if (n.nodeType === 3) {
      kini += n.textContent;
      return;
    }
    if (n.nodeType !== 1 || n.hidden) return;
    const t = n.tagName;
    if (t === "BUTTON") {
      kini += ` [${n.textContent.trim()}]${n.disabled ? "(nonaktif)" : ""} `;
      return;
    }
    if (t === "INPUT") {
      if (n.type === "checkbox" || n.type === "radio") kini += n.checked ? " [x] " : " [ ] ";
      else kini += ` [${n.value || "_____"}] `;
      return;
    }
    if (t === "TEXTAREA") {
      kini += ` [${n.value || "_____"}] `;
      return;
    }
    if (t === "SELECT") {
      kini += ` [${n.options[n.selectedIndex]?.text ?? ""} ▾] `;
      return;
    }
    if (t === "IMG") {
      kini += ` (gambar: ${n.alt}) `;
      return;
    }
    if (t === "BR") return putus();
    if (t === "HR") {
      putus();
      baris.push("----");
      return;
    }
    const blok = BLOK.has(t);
    if (blok) putus();
    if (/^H[1-6]$/.test(t)) kini += "#".repeat(Number(t[1])) + " ";
    if (t === "LI") kini += "• ";
    if (t === "A") kini += "_";
    for (const c of n.childNodes) jalan(c);
    if (t === "A") kini += "_";
    if (t === "TD" || t === "TH") kini += " | ";
    if (blok) putus();
  }
  jalan(akar);
  putus();
  return baris.join("\n");
}
