export function loadConfig(env) {
  const portText = env.PORT ?? "3000";
  const port = Number(portText);
  if (!/^\d+$/.test(portText) || port < 1 || port > 65535) throw new Error("PORT tidak sah");
  const sessionSecret = env.SESSION_SECRET ?? "";
  if (sessionSecret.length < 32) throw new Error("SESSION_SECRET tidak sah");
  return { port, sessionSecret };
}

const hidden = ["password", "token", "secret", "authorization", "cookie"];

export function redact(value) {
  if (Array.isArray(value)) return value.map(redact);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [
    key,
    hidden.includes(key.toLowerCase()) ? "[disembunyikan]" : redact(item),
  ]));
}

export function toPublicError(error, requestId) {
  if (error?.expose === true) {
    return { status: error.status, body: { error: error.message, requestId } };
  }
  return { status: 500, body: { error: "Terjadi kesalahan di server.", requestId } };
}
