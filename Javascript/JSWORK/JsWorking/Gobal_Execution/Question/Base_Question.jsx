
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



🟢 BASIC (Foundations)

1. What is the JavaScript Event Loop?
→ A mechanism that coordinates execution of 
synchronous code, async callbacks, microtasks, and macrotasks.

2. Why is JavaScript single-threaded?

→ To simplify memory access and avoid race conditions.

3. What is the Call Stack?

→ A LIFO stack that executes function calls synchronously.

4. What happens when the Call Stack is blocked?
→ Async callbacks cannot execute; the UI may freeze.

5. Synchronous vs Asynchronous code?
→ Sync blocks execution; async defers execution.

6. What is the Heap?
→ Memory space for objects, functions, closures.

7. Stack vs Heap?
→ Stack = execution, Heap = storage.

8. What is an execution context?
→ Environment containing variables, scope, and this.

9. What happens when a function is called?
→ A new execution context is pushed onto the stack.

10. What happens when a function returns?
→ Its execution context is popped from the stack.

11. Does JavaScript support multithreading?
→ No, but it supports concurrency via async + workers.

12. What problem does the Event Loop solve?
→ Enables non-blocking async execution.

13. Is Event Loop part of JS or browser?
→ Part of the JS runtime (browser or Node.js).

14. Can JS run code in parallel?
→ Only via Web Workers / Worker Threads.

15. What is non-blocking I/O?
→ I/O operations that don’t block the main thread.

