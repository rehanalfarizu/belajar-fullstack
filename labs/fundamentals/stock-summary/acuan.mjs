export function summarizeStock(records) {
  let outOfStock = 0;
  let units = 0;
  const byCategory = new Map();

  for (const { category, stock } of records) {
    if (stock === 0) outOfStock += 1;
    units += stock;
    byCategory.set(category, (byCategory.get(category) ?? 0) + stock);
  }

  return { titles: records.length, outOfStock, units, byCategory: Object.fromEntries(byCategory) };
}
