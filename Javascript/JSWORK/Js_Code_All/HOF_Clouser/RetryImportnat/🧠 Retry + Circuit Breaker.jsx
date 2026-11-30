🧠 Retry + Circuit Breaker
❓ Problem

If a service is down, retrying forever is dumb 😅

Solution: Circuit Breaker

Closed → normal calls

Open → fail fast

Half-open → test request

States
CLOSED → OPEN → HALF-OPEN → CLOSED

✅ Simple Circuit Breaker
function circuitBreaker(fn, failureLimit = 3, cooldown = 3000) {
  let failures = 0;
  let state = "CLOSED";
  let nextTry = 0;

  return async function (...args) {
    if (state === "OPEN") {
      if (Date.now() > nextTry) {
        state = "HALF";
      } else {
        throw new Error("Circuit open");
      }
    }

    try {
      const result = await fn(...args);
      failures = 0;
      state = "CLOSED";
      return result;
    } catch (err) {
      failures++;

      if (failures >= failureLimit) {
        state = "OPEN";
        nextTry = Date.now() + cooldown;
      }
      throw err;
    }
  };
}


🔥 Retry + Circuit Breaker Combo
const safeApiCall = retryWithBackoff(
  circuitBreaker(apiCall),
  3
);


👉 Retry handles temporary errors
👉 Circuit breaker handles system failure