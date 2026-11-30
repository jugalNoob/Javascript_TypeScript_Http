🔥 JavaScript Event Loop – 60+ Questions
🟢 BASIC (Foundations)

What is the JavaScript Event Loop?

Why is JavaScript single-threaded?

What is the Call Stack?

What happens when the Call Stack is blocked?

What is synchronous vs asynchronous code?

What is the Heap in JavaScript?

What is the difference between Stack and Heap?

What is an execution context?

What happens when a function is called?

What happens when a function returns?

Does JavaScript support multithreading?

What problem does the Event Loop solve?

Is the Event Loop part of JavaScript or the browser?

Can JavaScript run code in parallel?

What is non-blocking I/O?

🟡 WEB APIs & ASYNC SOURCES

What are Web APIs?

Is setTimeout part of JavaScript?

Where does setTimeout actually run?

Is fetch part of Web APIs or JS engine?

Where are Promises created?

Does console.log run in Web APIs?

What async tasks go to Web APIs?

What happens internally when setTimeout is called?

What happens internally when fetch() is called?

What happens when a timer expires?

Does setTimeout(0) run immediately?

Why is setTimeout not guaranteed timing?

What happens if the stack is busy when timer expires?

What is callback registration?

What is the difference between browser Web APIs and Node.js libuv?

🟠 TASK QUEUES

What is the Task Queue?

What is a Macrotask?

What are examples of macrotasks?

What is the Microtask Queue?

What are examples of microtasks?

Why are Promises microtasks?

What is queueMicrotask()?

What is the execution priority order?

Which runs first: Promise or setTimeout?

Why do microtasks always run before macrotasks?

What happens if microtasks never finish?

What is event loop starvation?

Can macrotasks starve microtasks?

How do you intentionally yield to the event loop?

Why does await behave like .then()?

🔴 PROMISES & ASYNC / AWAIT

Is Promise resolution synchronous or asynchronous?

What does await actually do internally?

Does await block the main thread?

Where does the code after await go?

How is await implemented under the hood?

Is .then() faster than await?

Can Promise callbacks be delayed?

What happens if a Promise resolves inside a Promise?

What is Promise chaining in the event loop?

Why does infinite Promise recursion cause starvation?

Difference between Promise.resolve() and new Promise()?

🔵 NODE.JS EVENT LOOP (ADVANCED)

Is Node.js Event Loop same as browser?

What is libuv?

What are the phases of the Node.js event loop?

What happens in the timers phase?

What happens in the poll phase?

What is the check phase?

What is setImmediate()?

Difference between setImmediate and setTimeout(0)?

What is process.nextTick()?

Why does process.nextTick() have higher priority?

Can process.nextTick() cause starvation?

Difference between nextTick and Promise microtasks?

Where do fs callbacks execute?

What happens if poll phase never becomes empty?

🟣 PERFORMANCE & PITFALLS

What causes event loop blocking?

How does a long loop affect async code?

How do you detect event loop lag?

What is CPU starvation vs event loop starvation?

How do worker threads help the event loop?

Why is heavy JSON parsing dangerous?

How do timers drift under load?

What is backpressure in async systems?

How does GC affect the event loop?

How do you design a non-blocking API?

🔥 SYSTEM DESIGN / INTERVIEW GOLD

How does event loop affect scalability?

Why is Node.js good for I/O-heavy systems?

Why is Node.js bad for CPU-heavy work?

How does Kafka consumer affect event loop?

How do you avoid blocking in Express middleware?

Why can async code still be slow?

How do microtasks affect throughput?

How do you debug event loop starvation?

How do you visualize the event loop?

Explain event loop using ASCII diagram.

🎯 One-Line Interview Summary

The JavaScript event loop coordinates synchronous execution, async callbacks, microtasks, and macrotasks to ensure non-blocking execution in a single-threaded environment.