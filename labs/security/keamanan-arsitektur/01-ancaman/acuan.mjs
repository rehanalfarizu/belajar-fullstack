export function riskLevel(likelihood, impact) {
  for (const value of [likelihood, impact]) {
    if (!Number.isInteger(value) || value < 1 || value > 3) return "tidak sah";
  }
  const score = likelihood * impact;
  if (score >= 6) return "tinggi";
  if (score >= 3) return "sedang";
  return "rendah";
}

export function mustValidate(source) {
  return source !== "konstanta";
}
