🚀 Retry + Timeout
❓ Why timeout?

If a request hangs forever → retry never happens.

✅ Timeout Wrapper
function withTimeout(fn, timeout = 1000) {
  return async function (...args) {
    return Promise.race([
      fn(...args),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Timeout")), timeout)
      )
    ]);
  };
}

🔥 Full Production Wrapper
const apiSafe = retryWithBackoff(
  withTimeout(apiCall, 1000),
  3
);
