🔥 Event Loop Starvation — ASCII Diagram (Interview-Ready)
This shows how the event loop gets blocked and why timers never run.

🧠 What is Event Loop Starvation?

When the call stack or microtask queue never becomes empty, so macrotasks (like setTimeout) never execute.

🔥 Starvation Example Code
setTimeout(() => console.log('timeout'), 0);

Promise.resolve().then(function loop() {
  Promise.resolve().then(loop);
});

🔥 ASCII Diagram — Event Loop Starvation
┌────────────────────────────────────────────┐
│                 HEAP                       │
│                                            │
│  microtask() { Promise.then(loop) }        │
│  timeout()  { console.log("timeout") }     │
│                                            │
└────────────────────────────────────────────┘


┌────────────────────────────────────────────┐
│               CALL STACK                   │
│                                            │
│  ┌──────────────────────────────────────┐  │
│  │  microtask()                          │  │◄─┐
│  └──────────────────────────────────────┘  │  │
│                                            │  │
└────────────────────────────────────────────┘  │
                                                 │
┌────────────────────────────────────────────┐   │
│        MICROTASK QUEUE (Promises)           │◄──┘
│                                            │
│  ┌──────────────────────────────────────┐  │
│  │  loop()                               │  │
│  │  loop()                               │  │
│  │  loop()                               │  │
│  │  loop()                               │  │
│  │  loop()   ← keeps refilling itself    │  │
│  └──────────────────────────────────────┘  │
└────────────────────────────────────────────┘


┌────────────────────────────────────────────┐
│        MACROTASK QUEUE (Timers)             │
│                                            │
│  ┌──────────────────────────────────────┐  │
│  │ setTimeout(callback)  ❌ WAITING      │◄─┼─ never reached
│  └──────────────────────────────────────┘  │
└────────────────────────────────────────────┘


┌────────────────────────────────────────────┐
│               EVENT LOOP                   │
│                                            │
│  1️⃣ Execute Stack                         │
│  2️⃣ Drain Microtasks 🔁                  │
│  3️⃣ Run Macrotask ❌ (never happens)     │
│                                            │
└────────────────────────────────────────────┘

🚨 Why Starvation Happens
Event Loop Priority Rule
Call Stack
→ Microtask Queue (Promise.then)
→ Macrotask Queue (setTimeout)


Microtasks must finish completely

If they keep adding themselves → starvation

⚠️ Real-World Starvation Example (Node.js)
process.nextTick(function tick() {
  process.nextTick(tick);
});

setTimeout(() => console.log('never runs'), 0);


➡️ process.nextTick starves timers.

🧠 Interview One-Liners

“Microtasks have higher priority than macrotasks.”

“Infinite microtasks can starve timers.”

“Event loop starvation happens when queues never empty.”

🧪 How to FIX Starvation
✅ Yield back to event loop
function safeLoop() {
  setTimeout(safeLoop, 0);
}

✅ Limit recursion
let count = 0;
Promise.resolve().then(function loop() {
  if (++count < 1000) Promise.resolve().then(loop);
});

🏁 Final Interview Answer

Event loop starvation occurs when high-priority microtasks continuously refill themselves, preventing macrotasks like setTimeout from executing.