export function validatePatron(input) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["BODY_INVALID"] };
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const { age } = input;
  const errors = [];

  if (name.length < 1 || name.length > 80) errors.push("NAME_INVALID");
  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(email)) {
    errors.push("EMAIL_INVALID");
  }
  if (!Number.isInteger(age) || age < 13 || age > 120) errors.push("AGE_INVALID");

  if (errors.length) return { ok: false, errors };
  return { ok: true, data: { name, email, age } };
}
