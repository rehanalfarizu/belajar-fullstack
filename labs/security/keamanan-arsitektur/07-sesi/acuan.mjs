import { randomBytes } from "node:crypto";

export function createSessions({ now, ttlMs }) {
  const sessions = new Map();
  return {
    create(userId) {
      const token = randomBytes(32).toString("hex");
      sessions.set(token, { userId, expiresAt: now() + ttlMs });
      return token;
    },
    read(token) {
      const session = sessions.get(token);
      if (!session) return null;
      if (now() >= session.expiresAt) {
        sessions.delete(token);
        return null;
      }
      return session.userId;
    },
    revoke(token) {
      sessions.delete(token);
    },
  };
}

export function createLoginLimiter({ now, max, windowMs }) {
  const failures = new Map();
  const current = (key) => {
    const entry = failures.get(key);
    return entry && now() < entry.startedAt + windowMs ? entry : undefined;
  };
  return {
    isBlocked(key) {
      return (current(key)?.count ?? 0) >= max;
    },
    fail(key) {
      const entry = current(key) ?? { count: 0, startedAt: now() };
      failures.set(key, { ...entry, count: entry.count + 1 });
    },
    succeed(key) {
      failures.delete(key);
    },
  };
}
