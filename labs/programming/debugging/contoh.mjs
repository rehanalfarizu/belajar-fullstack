import { pathToFileURL } from "node:url";

export function averageStock(values) {
  const recorded = values.filter((value) => value >= 0);
  if (recorded.length === 0) return null;
  const total = recorded.reduce((sum, value) => sum + value, 0);
  return total / values.length;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  console.log("Rata-rata stok:", averageStock([3, -1, 5]));
}
