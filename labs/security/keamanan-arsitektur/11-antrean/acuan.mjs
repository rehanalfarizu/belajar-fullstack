export function createIngest({ capacity, handle }) {
  const waiting = [];
  const seen = new Set();
  return {
    submit(message) {
      if (seen.has(message.id)) return "duplikat";
      if (waiting.length >= capacity) return "penuh";
      seen.add(message.id);
      waiting.push(message);
      return "diterima";
    },
    async drain() {
      let done = 0;
      while (waiting.length > 0) {
        try {
          await handle(waiting[0]);
        } catch {
          break;
        }
        waiting.shift();
        done += 1;
      }
      return done;
    },
    size() {
      return waiting.length;
    },
  };
}
