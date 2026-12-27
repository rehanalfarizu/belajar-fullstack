export function parseJson(text, maxBytes) {
  if (Buffer.byteLength(text) > maxBytes) return { ok: false, errors: ["BODY_TOO_LARGE"] };
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false, errors: ["JSON_INVALID"] };
  }
}

export function parseReading(body) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, errors: ["BODY_INVALID"] };
  }
  const { room, celsius } = body;
  const errors = [];
  if (typeof room !== "string" || !/^[a-z0-9-]{1,30}$/.test(room)) errors.push("ROOM_INVALID");
  if (!Number.isFinite(celsius) || celsius < -40 || celsius > 85) errors.push("CELSIUS_INVALID");
  return errors.length > 0 ? { ok: false, errors } : { ok: true, value: { room, celsius } };
}
