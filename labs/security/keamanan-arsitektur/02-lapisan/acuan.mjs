export function createReadingService({ store, now }) {
  return {
    record(room, celsius) {
      if (celsius < -40 || celsius > 85) return { ok: false, error: "OUT_OF_RANGE" };
      store.save({ room, celsius, at: now() });
      return { ok: true, status: celsius > 30 ? "panas" : "normal" };
    },
    latest(room) {
      return store.findLatest(room) ?? null;
    },
  };
}
