Now we’re entering senior backend / system design level 🔥

You already have:

✅ Timeout

✅ Retry

✅ Exponential backoff

Now we add:

🧯 Circuit Breaker

This prevents your system from repeatedly calling a failing service.

🧠 First Understand the Problem

Without circuit breaker:

If DB is down →
1000 requests → each retries 5 times →

💥 5000 calls hit a dead service

System collapses.

🧯 What is Circuit Breaker?

It has 3 states:

🟢 CLOSED

Normal operation. Requests go through.

🔴 OPEN

Service is failing too much.
Stop calling it for some time.

🟡 HALF-OPEN

After cooldown, allow 1 test request.
If success → close circuit
If fail → open again

🔥 Architecture Flow
Request
   ↓
Circuit Check
   ↓
Retry + Timeout
   ↓
Failure Count++
   ↓
Open circuit if threshold exceeded

✅ Step-by-Step Implementation (Clean Version)
1️⃣ Circuit Breaker Class
class CircuitBreaker {
  constructor(fn, options = {}) {
    this.fn = fn;

    this.failureThreshold = options.failureThreshold || 3;
    this.cooldownTime = options.cooldownTime || 5000;
    this.timeout = options.timeout || 2000;
    this.retries = options.retries || 3;
    this.baseDelay = options.baseDelay || 500;

    this.failureCount = 0;
    this.state = "CLOSED";
    this.nextAttempt = Date.now();
  }

  async execute(...args) {

    if (this.state === "OPEN") {
      if (Date.now() > this.nextAttempt) {
        this.state = "HALF";
        console.log("Half-open: testing service...");
      } else {
        throw new Error("Circuit is OPEN");
      }
    }

    try {
      const result = await this.retryWithTimeout(...args);

      this.failureCount = 0;
      this.state = "CLOSED";
      return result;

    } catch (error) {
      this.failureCount++;

      if (this.failureCount >= this.failureThreshold) {
        this.state = "OPEN";
        this.nextAttempt = Date.now() + this.cooldownTime;
        console.log("Circuit OPENED");
      }

      throw error;
    }
  }

  async retryWithTimeout(...args) {
    for (let attempt = 1; attempt <= this.retries; attempt++) {
      try {
        console.log(`Attempt ${attempt}`);

        const result = await Promise.race([
          this.fn(...args),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout exceeded")), this.timeout)
          )
        ]);

        return result;

      } catch (error) {
        if (attempt === this.retries) throw error;

        const delay = this.baseDelay * Math.pow(2, attempt - 1);
        await new Promise(res => setTimeout(res, delay));
      }
    }
  }
}

🧪 Example Usage
let count = 0;

async function unstableService() {
  count++;
  if (count < 5) {
    throw new Error("Service Failed");
  }
  return "Success!";
}

const breaker = new CircuitBreaker(unstableService, {
  failureThreshold: 2,
  cooldownTime: 4000,
  timeout: 2000,
  retries: 2,
  baseDelay: 500
});

(async () => {
  try {
    console.log(await breaker.execute());
  } catch (err) {
    console.log("Error:", err.message);
  }
})();

🔄 How It Works
First few calls:

Retry happens

Failures counted

After threshold:

Circuit becomes OPEN

All requests immediately fail

No retry happens

After cooldown:

One test request allowed (HALF-OPEN)

If success → CLOSED

If fail → OPEN again

🎯 Real-World Example

Imagine:

Node.js API → calls Payment Gateway

If gateway fails:

Retry 3 times

After 5 failures → open circuit

Stop calling for 30 seconds

Try once

If success → resume traffic

🧠 Interview Explanation

“Circuit breaker prevents cascading failures by stopping calls to an unhealthy service after a failure threshold is reached. It transitions between closed, open, and half-open states.”