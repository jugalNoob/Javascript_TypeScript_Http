Nice 😄 this is a very important real-world pattern.
Let’s build an error-handling decorator step by step and really understand it.

✅ Basic Error-Handling Decorator (sync)
function withErrorHandling(fn) {
  return function (...args) {
    try {
      return fn(...args)
    } catch (error) {
      console.error('❌ Error caught:', error.message)
      return null
    }
  }
}

Example function
function divide(a, b) {
  if (b === 0) throw new Error('Division by zero')
  return a / b
}

Wrap it
const safeDivide = withErrorHandling(divide)

console.log(safeDivide(10, 2)) // 5
console.log(safeDivide(10, 0)) // ❌ Error caught: Division by zero



function Wrapping(fn) {
  return function (...args) {
    try {
      let result = fn(...args)
      return result
    } catch (error) {
      console.error('❌ Error caught:', error.message)
      return null
    }
  }
}

function gettest() {
  if (100 !== 99) {
    throw new Error('Condition failed')
  }
}


const mines = Wrapping(gettest)
mines()


🧠 How this works (simple)

1️⃣ withErrorHandling(divide) returns a new function
2️⃣ That function remembers divide (closure)
3️⃣ When called:

runs original function

catches any error

prevents app crash

👉 Original function stays untouched 🔥

🔥 Async Error-Handling Decorator (VERY IMPORTANT)

Most real apps use async functions.

function withAsyncErrorHandling(fn) {
  return async function (...args) {
    try {
      return await fn(...args)
    } catch (error) {
      console.error('❌ Async error:', error.message)
      return null
    }
  }
}

Example
async function fetchData() {
  throw new Error('API failed')
}

const safeFetch = withAsyncErrorHandling(fetchData)

safeFetch()

🧩 Express-Style Error Wrapper (INTERVIEW GOLD)
const asyncHandler = fn => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}


Usage:

app.get('/users', asyncHandler(async (req, res) => {
  throw new Error('DB error')
}))


🔥 This is used in production Express apps

⭐ Interview One-Liner

“An error-handling decorator wraps a function and centralizes try-catch logic without modifying the original function.”

🚀 When to Use This Pattern

Logging

Validation

Auth checks

Rate limiting

Retry logic

Performance monitoring

🧪 Bonus: Error + Logging Decorator
function withErrorAndLog(fn) {
  return function (...args) {
    console.log('Calling with:', args)
    try {
      return fn(...args)
    } catch (e) {
      console.error('Failed:', e.message)
    }
  }
}


You’re now working at middleware / framework level JS 💪
Next?

retry decorator

timeout decorator

rate-limit decorator

compose multiple decorators