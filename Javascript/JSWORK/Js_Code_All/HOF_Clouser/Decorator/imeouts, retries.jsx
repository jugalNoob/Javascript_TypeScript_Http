✅ Timeout
✅ Retry
✅ Exponential backoff
✅ Explained from easy → hard

Let’s go step-by-step.


🟢 LEVEL 1 — Simple Timeout Only

We force a function to fail if it takes too long.

Concept:

If API takes more than 2 seconds → throw error.

Code:
function withTimeout(fn, timeout = 2000) {
  return async function (...args) {
    return Promise.race([
      fn(...args),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Timeout exceeded")), timeout)
      )
    ]);
  };
}

How it works:

Promise.race() → whichever finishes first wins

If timeout finishes first → error thrown







🟡 LEVEL 2 — Add Basic Retry

Now:
If function fails OR times out → retry again.

function retryWithTimeout(fn, retries = 3, timeout = 2000) {
  return async function (...args) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        console.log(`Attempt ${attempt}`);

        const result = await Promise.race([
          fn(...args),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout exceeded")), timeout)
          )
        ]);

        return result;

      } catch (error) {
        console.error("Error:", error.message);

        if (attempt === retries) {
          throw error;
        }
      }
    }
  };
}


Now it:

Tries 3 times

Each attempt has its own timeout






🟠 LEVEL 3 — Add Exponential Backoff

Now we make it production-ready.

function retryWithTimeoutBackoff(fn, retries = 5, timeout = 2000, baseDelay = 500) {
  return async function (...args) {

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        console.log(`Attempt ${attempt}`);

        const result = await Promise.race([
          fn(...args),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout exceeded")), timeout)
          )
        ]);

        console.log("Success");
        return result;

      } catch (error) {
        console.error("Error:", error.message);

        if (attempt === retries) {
          throw error;
        }

        const delay = baseDelay * Math.pow(2, attempt - 1);
        console.log(`Waiting ${delay}ms before retry...`);

        await new Promise(res => setTimeout(res, delay));
      }
    }
  };
}

🔴 LEVEL 4 — Add Jitter (Real Production)

Why?
If 10,000 servers retry at same time → system crash.

So we randomize delay slightly.

const delay = baseDelay * Math.pow(2, attempt - 1);
const jitter = Math.random() * 300;
await new Promise(res => setTimeout(res, delay + jitter));




🧪 Full Example
let count = 0;

async function unstableAPI() {
  count++;

  if (count < 3) {
    await new Promise(res => setTimeout(res, 3000)); // simulate slow
    throw new Error("API Failed");
  }

  return "API Success!";
}

const wrapped = retryWithTimeoutBackoff(unstableAPI, 4, 2000, 1000);

wrapped()
  .then(console.log)
  .catch(err => console.log("Final Error:", err.message));

🧠 What This Solves