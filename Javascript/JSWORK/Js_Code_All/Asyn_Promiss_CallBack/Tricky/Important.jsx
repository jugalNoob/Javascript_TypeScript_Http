🧠 The advanced mental model

For these questions, don't think:

"await means wait."

Think:

Synchronous JavaScript
        ↓
Promise/async schedules continuation
        ↓
Current synchronous code finishes
        ↓
Node processes microtasks
        ↓
process.nextTick has special priority
        ↓
Promise reactions / async continuations
        ↓
Event-loop phases
        ↓
Timers / I/O / check

And remember these 5 rules:

Rule	Meaning


| Rule                           | Meaning                                                     |
| ------------------------------ | ----------------------------------------------------------- |
| `async` function               | Always returns a Promise                                    |
| `await`                        | Suspends that async function and schedules its continuation |
| `Promise` constructor executor | Runs synchronously                                          |
| `.then()` callback             | Runs asynchronously as a microtask                          |
| `Promise.all()`                | Waits for all, but rejects when one rejects                 |



For Node.js specifically, the most important advanced combination to master is:

process.nextTick()
       +
Promise.then()
       +
async/await
       +
setTimeout()
       +
setImmediate()
       +
I/O callbacks

That combination is where most of the genuinely tricky Node.js interview questions come from.