Perfect 🔥 Now we move from custom code → production-grade library

We’ll implement Circuit Breaker using opossum (popular Node.js circuit breaker).

This is what you mention in senior backend interviews.

🧯 What is Opossum?

opossum is a Node.js circuit breaker library inspired by Netflix Hystrix.

It provides:

✅ Circuit states (Closed / Open / Half-Open)

✅ Timeout

✅ Fallback

✅ Metrics

✅ Rolling stats

✅ Event hooks

📦 Step 1 — Install
npm install opossum

🟢 Step 2 — Basic Implementation
Example: Protecting External API
const CircuitBreaker = require("opossum");

async function unstableService() {
  const random = Math.random();

  if (random < 0.7) {
    throw new Error("Service Failed");
  }

  return "Service Success";
}

🔥 Create Circuit Breaker
const options = {
  timeout: 3000,                // If function takes longer → timeout
  errorThresholdPercentage: 50, // % failures before opening
  resetTimeout: 5000            // Time before trying again (half-open)
};

const breaker = new CircuitBreaker(unstableService, options);

🟡 Step 3 — Add Fallback

Fallback runs when circuit is OPEN.

breaker.fallback(() => {
  return "Fallback response";
});

🟣 Step 4 — Execute
breaker.fire()
  .then(result => console.log("Result:", result))
  .catch(err => console.error("Error:", err.message));

🧠 What Happens Internally

Calls unstableService()

If 50% calls fail → circuit OPEN

While OPEN → fallback runs immediately

After 5 sec → HALF-OPEN

If next call succeeds → CLOSED

If fails → OPEN again

🔵 Step 5 — Listen to Events (Very Important for Interviews)
breaker.on("open", () => console.log("Circuit OPEN"));
breaker.on("halfOpen", () => console.log("Circuit HALF-OPEN"));
breaker.on("close", () => console.log("Circuit CLOSED"));
breaker.on("fallback", () => console.log("Fallback executed"));
breaker.on("timeout", () => console.log("Timeout occurred"));
breaker.on("failure", () => console.log("Failure detected"));


This is how you integrate with:

Prometheus

Datadog

Grafana

Logs

🔴 Real Node.js API Example (Production Style)

Imagine:

Node.js API → calls payment gateway

const axios = require("axios");
const CircuitBreaker = require("opossum");

async function callPaymentService(data) {
  const response = await axios.post(
    "https://payment-api.com/charge",
    data
  );
  return response.data;
}

const breaker = new CircuitBreaker(callPaymentService, {
  timeout: 2000,
  errorThresholdPercentage: 50,
  resetTimeout: 10000
});

breaker.fallback(() => {
  return { status: "Payment service unavailable. Try later." };
});

// Express route
app.post("/pay", async (req, res) => {
  try {
    const result = await breaker.fire(req.body);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Payment failed" });
  }
});

🧠 Why This Is Powerful

Without breaker:

Payment API down →
Every request waits 2 seconds →
System overload


With breaker:

Failure rate high →
Circuit OPEN →
Immediate fallback →
System stays stable

🟠 Advanced Production Setup

In real systems we combine:

Retry + Timeout + Circuit Breaker + Redis Cache


Flow:

Request
   ↓
Cache check
   ↓
Circuit breaker
   ↓
Retry + timeout
   ↓
Fallback if open

🎯 Interview Explanation

“We use opossum to implement a circuit breaker that prevents cascading failures. When failure rate crosses threshold, the circuit opens and fallback responses are served immediately. After reset timeout, it transitions to half-open to test recovery.”