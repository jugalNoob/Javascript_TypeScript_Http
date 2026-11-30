Sure. Here’s a basic-level JavaScript Event Loop quiz based on what we’ve covered. Try answering each before checking the answer.

Q1. What is the Call Stack?
console.log("Hello");

Answer: The Call Stack is where JavaScript executes synchronous code and function calls.

console.log("Hello")
        ↓
   Call Stack
        ↓
     "Hello"
Q2. Is JavaScript synchronous or asynchronous?

Answer: JavaScript execution on the main thread is fundamentally single-threaded and synchronous, but the runtime provides APIs and queues that allow asynchronous behavior.

JavaScript
    ↓
Call Stack
    ↓
one thing at a time
Q3. What is the output?
console.log("A");
console.log("B");
console.log("C");

Answer:

A
B
C

Normal synchronous code executes top to bottom.

Q4. Where does a setTimeout callback wait?
setTimeout(() => {
    console.log("A");
}, 1000);

Answer: The timer is handled by the runtime (for example, browser timer APIs). When it is eligible to run, its callback enters the task/macrotask queue.

setTimeout()
     ↓
Timer API
     ↓
Macrotask Queue
     ↓
Call Stack
Q5. What is the output?
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

Answer:

A
C
B

Because:

A → synchronous

setTimeout
   ↓
callback waits as a task

C → synchronous

Call Stack empty
   ↓
timer callback runs
   ↓
B
Q6. Does setTimeout(..., 0) run immediately?

Answer: ❌ No.

setTimeout(() => {
    console.log("Hello");
}, 0);

Its callback still has to wait until the current synchronous work finishes and the event loop can process the task.

Q7. Where do Promise .then() callbacks run?
Promise.resolve().then(() => {
    console.log("A");
});

Answer: Microtask queue.

Promise .then()
      ↓
Microtask Queue
      ↓
Call Stack
Q8. What is the output?
console.log("A");

Promise.resolve().then(() => {
    console.log("B");
});

console.log("C");

Answer:

A
C
B

Because B is in a microtask.

Q9. Which has priority: Promise or setTimeout?
setTimeout(() => {
    console.log("timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("promise");
});

Answer:

promise
timeout

After the current synchronous task finishes, microtasks are drained before the next timer/task is processed.

Call Stack empty
       ↓
Microtasks first
       ↓
Promise
       ↓
Next task
       ↓
setTimeout
Q10. What is the complete output?
console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

Promise.resolve().then(() => {
    console.log("3");
});

console.log("4");

Answer:

1
4
3
2

Think:

Synchronous
-----------
1
4

Microtask
-----------
3

Next Macrotask
-----------
2
Q11. Does the code inside new Promise() run immediately?
new Promise((resolve) => {
    console.log("A");
    resolve();
});

console.log("B");

Answer: ✅ Yes. The Promise executor runs synchronously.

Output:

A
B

But .then() callbacks are microtasks.

Q12. What is the output?
console.log("1");

new Promise((resolve) => {
    console.log("2");
    resolve();
}).then(() => {
    console.log("3");
});

console.log("4");

Answer:

1
2
4
3

Because:

1          ← synchronous
2          ← Promise executor is synchronous
4          ← synchronous
3          ← .then() microtask
Q13. What does await do?
async function test() {
    console.log("A");

    await 10;

    console.log("B");
}

Answer: await pauses that async function. The continuation after await resumes later as a microtask.

console.log("A")
       ↓
       A
       ↓
    await 10
       ↓
pause test()
       ↓
resume later
       ↓
Microtask
       ↓
console.log("B")
Q14. What is the output?
async function test() {
    console.log("A");
    await 10;
    console.log("B");
}

console.log("1");
test();
console.log("2");

Answer:

1
A
2
B
Q15. Final basic challenge

What is the output?

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

async function test() {
    console.log("C");

    await 10;

    console.log("D");
}

test();

Promise.resolve().then(() => {
    console.log("E");
});

console.log("F");

Try solving it using only this:

1. Synchronous code
        ↓
2. Microtask Queue
        ↓
3. Next Macrotask

Answer:

A
C
F
D
E
B

Why?

SYNCHRONOUS
================
A
C
F


MICROTASK QUEUE
================
D    ← continuation after await
E    ← .then callback


MACROTASK
================
B    ← setTimeout

The core rule to memorize is:

        EVENT LOOP
            |
            v
+-------------------------+
|  1. Synchronous Code    |
|     Call Stack          |
+------------+------------+
             |
             v
+-------------------------+
|  2. Microtasks          |
|                         |
|  Promise.then()         |
|  Promise.catch()        |
|  await continuation     |
+------------+------------+
             |
             v
+-------------------------+
|  3. Next Task           |
|                         |
|  setTimeout()           |
|  setInterval()          |
|  events                 |
+-------------------------+

Memory shortcut: Normal code → Microtasks → next Macrotask.