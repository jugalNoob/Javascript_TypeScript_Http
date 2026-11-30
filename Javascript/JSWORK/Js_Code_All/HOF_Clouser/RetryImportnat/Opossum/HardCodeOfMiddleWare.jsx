🧠 Node.js Middleware (Simple & Clear)
🎯 Scenario

Your API calls an external service
You want to:

not wait forever

retry on failure

wait smarter

stop if service is down

1️⃣ Timeout helper
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), ms)
    )
  ]);
}


👉 Stops hanging requests.

2️⃣ Retry + Backoff helper
async function retryWithBackoff(fn, retries = 3, baseDelay = 300) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`Attempt ${attempt}`);
      return await fn();
    } catch (err) {
      console.error(err.message);

      if (attempt === retries) throw err;

      const delay = baseDelay * Math.pow(2, attempt - 1);
      await new Promise(res => setTimeout(res, delay));
    }
  }
}


👉 Handles temporary failures safely.

3️⃣ Circuit Breaker (basic)
let failureCount = 0;
let circuitOpen = false;
let nextTryTime = 0;

function circuitBreaker(fn, failureLimit = 3, cooldown = 5000) {
  return async function () {
    if (circuitOpen) {
      if (Date.now() > nextTryTime) {
        circuitOpen = false; // half-open
      } else {
        throw new Error("Circuit is open");
      }
    }

    try {
      const result = await fn();
      failureCount = 0;
      return result;
    } catch (err) {
      failureCount++;

      if (failureCount >= failureLimit) {
        circuitOpen = true;
        nextTryTime = Date.now() + cooldown;
      }
      throw err;
    }
  };
}


👉 Protects system from meltdown.

4️⃣ Combine everything (service layer)
async function externalService() {
  // simulate random failure
  if (Math.random() < 0.7) {
    throw new Error("Service failed");
  }
  return "SUCCESS DATA";
}

const safeService = circuitBreaker(
  () => retryWithBackoff(
    () => withTimeout(externalService(), 1000),
    3
  )
);

5️⃣ Express Middleware
app.get("/data", async (req, res) => {
  try {
    const result = await safeService();
    res.json({ data: result });
  } catch (err) {
    res.status(503).json({ error: err.message });
  }
});

🔁 Request Flow (visual)

Request
  ↓
Timeout (1s)
  ↓
Retry (3 times)
  ↓
Backoff (300 → 600 → 1200ms)
  ↓
Circuit Breaker (stop if failing)

🧠 Why this is middleware-friendly

Centralized error handling

Reusable logic

Clean controller code

Production-ready pattern

🔥 Interview one-liner

“In Node.js middleware, I wrap external calls with timeout, retry with exponential backoff, and circuit breaker to prevent cascading failures.”

🟢 When to use this middleware

External APIs

Payment services

Microservices

Kafka consumers



// Custom 
🔁 Request Flow (visual)

Request
  ↓
Timeout (1s)
  ↓
Retry (3 times)
  ↓
Backoff (300 → 600 → 1200ms)

VS

// with  Opossum 
Request
  ↓
Opossum Timeout (1s)
  ↓
Retry (3 attempts)
  ↓
Exponential Backoff
  ↓
Circuit Opens (if failing)
  ↓
Fallback Response
