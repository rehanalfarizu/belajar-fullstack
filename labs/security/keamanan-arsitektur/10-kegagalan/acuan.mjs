export async function withTimeout(operation, ms) {
  const controller = new AbortController();
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(Object.assign(new Error("Waktu tunggu habis."), { code: "TIMEOUT" }));
      controller.abort();
    }, ms);
  });
  try {
    return await Promise.race([operation(controller.signal), timeout]);
  } finally {
    clearTimeout(timer);
  }
}

export async function retry(operation, { attempts, wait, isTemporary }) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      if (attempt >= attempts || !isTemporary(error)) throw error;
      await wait(100 * 2 ** (attempt - 1));
    }
  }
}
