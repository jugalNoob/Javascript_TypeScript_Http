The callback execution context is created AFTER the timer expires AND after the callback is taken from the task/macrotask queue onto the call stack.

For example:

setTimeout(() => {
    let a = 10;
    console.log(a);
}, 1000);

Think of it like this:

setTimeout(callback, 1000)
        |
        v
+----------------------+
| Timer Runtime        |
|                      |
| waiting... 1000ms    |
+----------------------+

During this 1000ms:
❌ Callback is NOT executing
❌ Callback Execution Context is NOT created yet

        |
        | timer expires
        v

+----------------------+
| TASK / MACROTASK     |
| QUEUE                |
|                      |
| callback() waiting   |
+----------------------+

Here also:
❌ callback is NOT executing yet
❌ callback execution context is NOT created yet

        |
        | Event Loop
        | stack is free
        v

+----------------------+
| CALL STACK           |
|                      |
| callback()           |
+----------------------+
        |
        v
NOW callback starts
        |
        v
+--------------------------------+
| CALLBACK EXECUTION CONTEXT     |
|--------------------------------|
| Memory Phase   | Code Phase    |
|                |               |
| a =            | let a = 10    |
| uninitialized  |      ↓        |
| (TDZ)          | a = 10        |
|                |      ↓        |
|                | console.log(a)|
|                |      ↓        |
|                |     10        |
+--------------------------------+

So remember:

Timer running
    ↓
NO execution context

Timer expires
    ↓
Callback waits in Task Queue
    ↓
Still NO callback execution context

Event Loop selects callback
    ↓
Callback starts on Call Stack
    ↓
✅ Callback Execution Context created
    ↓
Memory/creation phase
    ↓
Code execution

So not during the timer and not while waiting in the macrotask queue.