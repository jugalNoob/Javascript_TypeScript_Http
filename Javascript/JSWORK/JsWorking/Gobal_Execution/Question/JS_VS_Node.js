🔥 Event Loop: JavaScript (Browser) vs Node.js

JavaScript is single-threaded, but handles async operations using the Event Loop.
The Event Loop’s purpose is to coordinate synchronous and asynchronous code efficiently.

1️⃣ Core Concept of Event Loop
Call Stack

Where synchronous code runs (LIFO).

Each function call creates an execution context.

Heap

Stores objects, arrays, closures, functions.

Web APIs / Libuv

Browser: Web APIs handle timers, network requests, DOM events.

Node: libuv handles timers, I/O, networking.

Task Queues

Microtask Queue: High-priority (Promises, queueMicrotask, process.nextTick in Node).

Macrotask Queue: Lower priority (setTimeout, setInterval, I/O callbacks).

Event Loop

Continuously checks the Call Stack and task queues to execute callbacks without blocking the main thread.

2️⃣ Browser JavaScript Event Loop

Simplified Flow (Browser):

Call Stack → Microtask Queue → Macrotask Queue (Task Queue) → UI rendering

Phases:

Execute Call Stack

Runs synchronous JS code.

Drain Microtasks

Run all Promises, queueMicrotask, and async-await continuations.

Process Macrotasks

setTimeout, setInterval, I/O events, etc.

Render UI

Browser may paint updates after microtasks but before next macrotask.

Example:
console.log('start');

setTimeout(() => console.log('timeout'), 0);

Promise.resolve().then(() => console.log('promise'));

console.log('end');


Output:

start
end
promise
timeout


Why:

console.log('start') → Call Stack

setTimeout → Macrotask Queue (Web API)

Promise.then → Microtask Queue → runs before macrotask

console.log('end') → Call Stack

3️⃣ Node.js Event Loop

Node.js is not a browser, so uses libuv to handle asynchronous I/O.

Node Event Loop Phases (simplified)

Timers

Executes setTimeout and setInterval callbacks if their time expired.

Pending Callbacks

Executes I/O callbacks deferred from previous cycles.

Idle, Prepare

Internal Node phase.

Poll

Retrieves new I/O events; executes I/O callbacks.

Check

Executes setImmediate callbacks.

Close Callbacks

Executes callbacks like socket.on('close').

Microtasks

process.nextTick() has highest priority (before other phases).

Promises follow nextTick: executed after current phase completes.

ASCII Representation
Timers → I/O Callbacks → idle/prepare → Poll → Check → Close → Repeat
NextTick Queue → Microtask Queue → Call Stack

Node.js Example:
const fs = require('fs');

setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));

fs.readFile(__filename, () => {
  console.log('file read callback');
  process.nextTick(() => console.log('nextTick'));
  Promise.resolve().then(() => console.log('promise'));
});


Output (typical):

timeout
immediate
file read callback
nextTick
promise


Why:

nextTick always runs before other microtasks in Node.js

setImmediate runs in Check phase (after Poll)

setTimeout in Timers phase

4️⃣ Key Differences: Browser vs Node.js Event Loop


| Feature                    | Browser                                        | Node.js                                                              |
| -------------------------- | ---------------------------------------------- | -------------------------------------------------------------------- |
| Async APIs                 | Web APIs (DOM, Timer, fetch, Event)            | libuv (Timers, I/O, Networking)                                      |
| Microtask Queue            | Promise.then, async/await, queueMicrotask      | Promise.then, async/await, queueMicrotask, process.nextTick          |
| Macrotask Queue            | setTimeout, setInterval, I/O callbacks         | setTimeout, setInterval, setImmediate, I/O callbacks                 |
| Rendering                  | Browser may render between macrotasks          | No rendering; server-side only                                       |
| Phases                     | Simple: Stack → Microtask → Macrotask → Render | Timers → I/O → Poll → Check → Close → repeat                         |
| nextTick                   | N/A                                            | Highest priority microtask in Node                                   |
| setImmediate vs setTimeout | N/A                                            | setImmediate is always after Poll phase; setTimeout depends on timer |




5️⃣ Event Loop Priorities Summary
Browser
Synchronous code → Microtasks → Macrotasks → Render

Node.js
Synchronous code → process.nextTick → Microtasks (Promises) → Timers → Poll → Check → Close


Takeaway:

Node gives process.nextTick special priority → can starve other phases.

Browser guarantees UI rendering + event loop in between macrotasks.

6️⃣ Pitfalls & Performance

Blocking stack: CPU-heavy sync code freezes everything.

Microtask starvation: Infinite Promises prevent macrotasks from running.

Timers drift: setTimeout isn’t guaranteed; depends on stack and event loop.

Node nextTick abuse: Can block Poll/Check phases.

Async/await misuse in loops: Sequential await can slow down throughput.

7️⃣ Key Takeaways for Interviews

JS is single-threaded → Event Loop handles async.

Browser: Call Stack → Microtasks → Macrotasks → Render.

Node.js: Call Stack → nextTick → Microtasks → Timers → I/O → setImmediate.

Promises: Microtasks → high priority, do not run in Web APIs.

fetch / setTimeout: Web APIs (browser) / libuv (Node)

Starvation: Infinite microtasks can prevent macrotasks from running.

setImmediate vs setTimeout(0) in Node matters for phase ordering.

🔥 ASCII Comparison (Browser vs Node.js)
BROWSER:

Stack
 │
 │→ run sync code
 │
Microtask Queue (Promises, await)
 │
Macrotask Queue (setTimeout, I/O)
 │
Render/UI
 │
Repeat

NODE.JS:

Stack
 │
 │→ run sync code
NextTick Queue
 │
Microtask Queue (Promises)
 │
Timers Phase (setTimeout)
 │
Poll Phase (I/O callbacks)
 │
Check Phase (setImmediate)
 │
Close Phase
 │
Repeat


If you want next, I can make a 🔥 “Ultimate Event Loop Cheat Sheet Diagram” combining:

Browser + Node.js


