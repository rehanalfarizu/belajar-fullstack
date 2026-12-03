import { formatRupiah } from "./format.mjs";

document.querySelector("#hasil").textContent = `Total: ${formatRupiah(125000)}`;
