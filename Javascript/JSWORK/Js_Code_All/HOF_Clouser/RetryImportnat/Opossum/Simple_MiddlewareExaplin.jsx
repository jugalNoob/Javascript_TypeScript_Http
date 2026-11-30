Perfect 👍
Now let’s do the same thing, but production-style using opossum (real circuit breaker used in Node.js apps).

I’ll keep it simple, readable, and interview-ready.

📦 Node.js Circuit Breaker using Opossum
🧠 What is Opossum?

A circuit breaker library for Node.js

Inspired by Netflix Hystrix

Handles:

timeouts

failures

open / half-open / closed states

fallback logic

Used in microservices & high-traffic APIs.

1️⃣ Install
npm install opossum

2️⃣ External Service (simulate API)
async function externalService() {
  if (Math.random() < 0.7) {
    throw new Error("Service failed");
  }
  return "SUCCESS DATA";
}

3️⃣ Create Circuit Breaker
const CircuitBreaker = require("opossum");

const options = {
  timeout: 1000,               // ⏱ Timeout (1s)
  errorThresholdPercentage: 50, // % failures to open circuit
  resetTimeout: 5000            // cooldown before retry
};

const breaker = new CircuitBreaker(externalService, options);

4️⃣ Retry + Backoff Wrapper

Opossum does NOT retry automatically — retry is your responsibility.

async function retryWithBackoff(fn, retries = 3, baseDelay = 300) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`Attempt ${attempt}`);
      return await fn();
    } catch (err) {
      if (attempt === retries) throw err;

      const delay = baseDelay * Math.pow(2, attempt - 1);
      console.log(`Retrying in ${delay}ms`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
}

5️⃣ Combine Retry + Circuit Breaker
async function safeCall() {
  return retryWithBackoff(() => breaker.fire(), 3);
}

6️⃣ Fallback (VERY IMPORTANT)
breaker.fallback(() => {
  return "FALLBACK DATA";
});


👉 When circuit is open, fallback runs immediately.

7️⃣ Listen to Circuit Events (debugging)
breaker.on("open", () => console.log("🚨 Circuit OPEN"));
breaker.on("halfOpen", () => console.log("⚠️ Circuit HALF-OPEN"));
breaker.on("close", () => console.log("✅ Circuit CLOSED"));
breaker.on("timeout", () => console.log("⏱ Timeout"));
breaker.on("reject", () => console.log("❌ Request rejected"));
breaker.on("success", () => console.log("🎉 Success"));

8️⃣ Express Route (Middleware style)
app.get("/data", async (req, res) => {
  try {
    const result = await safeCall();
    res.json({ data: result });
  } catch (err) {
    res.status(503).json({ error: err.message });
  }
});

🔁 Request Flow (Real World)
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

🧾 Comparison: Custom vs Opossum


| Feature          | Custom | Opossum  |
| ---------------- | ------ | -------- |
| Timeout          | Manual | Built-in |
| Circuit states   | Manual | Built-in |
| Metrics          | ❌      | ✅        |
| Events           | ❌      | ✅        |
| Production ready | ⚠️     | ✅        |



🔥 Interview-Ready Explanation

“Opossum provides a production-ready circuit breaker. I combine it with retry and exponential backoff to handle transient failures while preventing cascading failures.”

🎯 Best Use Cases

Microservices

Payment APIs

Third-party integrations

Kafka consumers

High-traffic Node.js APIs


⚠️ Important Interview Tip

Retry lives OUTSIDE circuit breaker
Timeout & failure tracking live INSIDE circuit breaker