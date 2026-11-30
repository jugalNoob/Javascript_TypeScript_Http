🧠 What is “Chaining Decorators”?

Applying multiple decorators to the same function, one after another.

Each decorator wraps the previous one.

originalFn
   ↓
decorator1
   ↓
decorator2
   ↓
finalFn

🔹 Step 1: Base function
function sayHi(name) {
  console.log(`Hi ${name}`)
}

🔹 Step 2: Create decorators
1️⃣ Logging decorator
function withLogging(fn) {
  return function (...args) {
    console.log('🔹 Before log')
    const result = fn(...args)
    console.log('🔹 After log')
    return result
  }
}

2️⃣ Error-handling decorator
function withErrorHandling(fn) {
  return function (...args) {
    try {
      return fn(...args)
    } catch (err) {
      console.error('❌ Error:', err.message)
    }
  }
}

🔹 Step 3: Chain decorators (manual)
const decoratedSayHi =
  withErrorHandling(
    withLogging(sayHi)
  )

decoratedSayHi('Jugal')

🧪 Output (order matters!)
🔹 Before log
Hi Jugal
🔹 After log


If sayHi throws an error → withErrorHandling catches it.

🧠 Execution Order (VERY IMPORTANT)
withErrorHandling(withLogging(sayHi))

Call stack flow:

1️⃣ withLogging(sayHi) → returns wrapped function
2️⃣ withErrorHandling(wrappedFn) → returns final function
3️⃣ Calling final function executes:

withErrorHandling
  └─ withLogging
       └─ sayHi

🔥 Step 4: Cleaner chaining using compose
Compose (right → left)
const compose = (...fns) => fn =>
  fns.reduceRight((acc, f) => f(acc), fn)

const decorated = compose(
  withErrorHandling,
  withLogging
)(sayHi)

decorated('Jugal')

🔥 OR Pipe (left → right, easier to read)
const pipe = (...fns) => fn =>
  fns.reduce((acc, f) => f(acc), fn)

const decorated = pipe(
  withLogging,
  withErrorHandling
)(sayHi)

decorated('Jugal')

🧠 Why chaining is powerful

Modular logic

No code duplication

Easy to add/remove features

Used in Express, Redux, React, Axios

🏗 Real Project Example (Express-style)
const handler = pipe(
  requireAuth,
  withLogging,
  asyncHandler
)(getUserController)


🔥 This is production-level architecture.

⭐ Interview One-Liner

“Decorator chaining allows multiple behaviors to be layered on a function by wrapping decorators around each other.”

🧪 Mini Mental Rule (remember this forever)

Pipe → top to bottom reading

Compose → bottom to top execution