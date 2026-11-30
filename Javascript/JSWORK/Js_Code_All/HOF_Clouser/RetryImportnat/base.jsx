3️⃣ Retry must wrap the function execution, not the function creation

You want:

one wrapper function

inside it → try multiple times

✅ Correct Retry Function (Sync)
function retry(fn, retries = 3) {
  return function (...args) {
    for (let i = 1; i <= retries; i++) {
      try {
        console.log(`Attempt ${i}`);
        return fn(...args);
      } catch (error) {
        console.error(error.message);

        if (i === retries) {
          throw error; // fail after last attempt
        }
      }
    }
  };
}

✅ Fixed Error Function
const checkError = () => {
  if (true) {
    throw new Error("not equal");
  }
};

🧪 Test
const check = retry(checkError, 3);

check();

Output
Attempt 1
not equal
Attempt 2
not equal
Attempt 3
not equal
Uncaught Error: not equal


🔥 Now it actually retries

🧠 How retry works (simple words)

Call function

If success → return result

If error → try again

After max retries → throw error

🚀 Async Retry (VERY important for backend)

Most real retries are async (API / DB / Redis).

function retryAsync(fn, retries = 3, delay = 500) {
  return async function (...args) {
    for (let i = 1; i <= retries; i++) {
      try {
        console.log(`Attempt ${i}`);
        return await fn(...args);
      } catch (error) {
        console.error(error.message);

        if (i === retries) throw error;

        await new Promise(res => setTimeout(res, delay));
      }
    }
  };
}

🔥 Interview-ready explanation

“Retry logic should wrap execution, not function creation. We retry inside a loop and only fail after exhausting attempts.”

⚠️ When NOT to retry

Validation errors

Auth failures

Client-side bugs