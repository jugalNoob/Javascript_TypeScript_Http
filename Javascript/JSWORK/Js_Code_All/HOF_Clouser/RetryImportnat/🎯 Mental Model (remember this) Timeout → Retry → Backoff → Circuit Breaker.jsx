🔁 Retry with Exponential Backoff
❓ Why backoff?

If you retry immediately, you:

overload the server

make failures worse

So we wait longer after each failure.

Formula
delay = baseDelay * 2^(attempt - 1)

✅ Code (Async Retry + Backoff)
function retryWithBackoff(fn, retries = 3, baseDelay = 300) {
  return async function (...args) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        console.log(`Attempt ${attempt}`);
        return await fn(...args);
      } catch (err) {
        console.error(err.message);

        if (attempt === retries) throw err;

        const delay = baseDelay * Math.pow(2, attempt - 1);
        console.log(`Waiting ${delay}ms...`);
        await new Promise(res => setTimeout(res, delay));
      }
    }
  };
}

🧠 Where used

API calls

Kafka consumers

DB reconnects