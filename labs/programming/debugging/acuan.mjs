export function averageStock(values) {
  const recorded = values.filter((value) => value >= 0);
  if (recorded.length === 0) return null;
  const total = recorded.reduce((sum, value) => sum + value, 0);
  return total / recorded.length;
}
