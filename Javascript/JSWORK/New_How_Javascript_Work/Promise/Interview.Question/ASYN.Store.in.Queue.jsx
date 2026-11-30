Compare Promise vs Async/Await
Promise
Promise.resolve()
  .then(() => console.log("A"));

Microtask Queue:

then callback
↓
console.log("A")
Async/Await
await Promise.resolve();
console.log("A");

Microtask Queue:

Resume async function
↓
console.log("A")

Both use the Microtask Queue.

The difference is:

.then()      → stores then callback
await        → stores async function continuation

This is the exact explanation interviewers usually expect for "What goes into the Microtask Queue when using async/await?".