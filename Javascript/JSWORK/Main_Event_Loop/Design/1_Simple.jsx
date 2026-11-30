                            JAVASCRIPT EVENT LOOP
================================================================================


                           +--------------------------+
                           |        MAIN CODE         |
                           |--------------------------|
                           | console.log("start")     |
                           |                          |
                           | setTimeout(...)          |
                           |                          |
                           | Promise.resolve()        |
                           |   .then(...)             |
                           |                          |
                           | console.log("end")       |
                           +------------+-------------+
                                        |
                                        v


                           +--------------------------+
                           |        CALL STACK        |
                           |--------------------------|
                           |                          |
                           | Runs synchronous code    |
                           | Runs function calls      |
                           |                          |
                           +------------+-------------+
                                        |
                    +-------------------+-------------------+
                    |                                       |
                    |                                       |
                    v                                       v


        +---------------------------+         +---------------------------+
        |      WEB API / RUNTIME    |         |       PROMISE SYSTEM      |
        |---------------------------|         |---------------------------|
        |                           |         |                           |
        | setTimeout()              |         | Promise.resolve()         |
        | setInterval()             |         | Promise rejection         |
        | DOM events                |         | async/await continuation  |
        | fetch/network handling    |         |                           |
        |                           |         |                           |
        +-------------+-------------+         +-------------+-------------+
                      |                                     |
                      |                                     |
            timer/event completes                    promise ready
                      |                                     |
                      v                                     v


        +---------------------------+         +---------------------------+
        |     MACROTASK QUEUE       |         |     MICROTASK QUEUE       |
        |      / TASK QUEUE         |         |---------------------------|
        |---------------------------|         |                           |
        |                           |         | .then(callback)           |
        | setTimeout callback       |         | .catch(callback)          |
        | setInterval callback      |         | .finally(callback)        |
        | event callback            |         | await continuation        |
        |                           |         | queueMicrotask()           |
        +-------------+-------------+         +-------------+-------------+
                      |                                     |
                      |                                     |
                      +------------------+------------------+
                                         |
                                         v

                              +----------------------+
                              |      EVENT LOOP      |
                              |----------------------|
                              |                      |
                              | Is Call Stack empty? |
                              |                      |
                              +----------+-----------+
                                         |
                                  +------+------+
                                  |             |
                                 NO            YES
                                  |             |
                                  |             v
                                  |    +-------------------+
                                  |    | Check Microtasks  |
                                  |    +---------+---------+
                                  |              |
                                  |              v
                                  |      Run ALL microtasks
                                  |              |
                                  |              v
                                  |    Microtask Queue empty
                                  |              |
                                  |              v
                                  |      Take next task
                                  |      from Macrotask Queue
                                  |              |
                                  +--------------+
                                                 |
                                                 v

                                      +----------------------+
                                      |      CALL STACK      |
                                      |----------------------|
                                      | callback() executes  |
                                      +----------------------+


================================================================================

A simple example:

console.log("start");

setTimeout(() => {
    console.log("timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("promise");
});

console.log("end");

The flow is:

MAIN CODE
-----------------

console.log("start")
        |
        v
      start


setTimeout(callback, 0)
        |
        v
Web API / Timer Runtime
        |
        v
after timer is ready
        |
        v
MACROTASK QUEUE
+---------------------+
| timeout callback    |
+---------------------+


Promise.resolve().then(callback)
        |
        v
MICROTASK QUEUE
+---------------------+
| promise callback    |
+---------------------+


console.log("end")
        |
        v
       end


Call Stack becomes empty
        |
        v
EVENT LOOP
        |
        v
Check Microtask Queue FIRST
        |
        v
promise callback
        |
        v
console.log("promise")
        |
        v
     promise


Microtask Queue empty
        |
        v
Take next Macrotask
        |
        v
timeout callback
        |
        v
console.log("timeout")
        |
        v
     timeout

So output is:

start
end
promise
timeout

The easiest full memory rule is:

Synchronous JavaScript
        |
        v
     CALL STACK
        |
        +----------------------+
        |                      |
        v                      v

   Async APIs              Promise / await
        |                      |
        v                      v

    Web API              Microtask Queue
        |                      |
        v                      |
 Macrotask Queue               |
        |                      |
        +----------+-----------+
                   |
                   v
              EVENT LOOP
                   |
                   v
          Is Call Stack empty?
                   |
                  YES
                   |
                   v
          Run Microtasks FIRST
                   |
                   v
          Then one Macrotask
                   |
                   v
              Call Stack
                   |
                   v
                repeat

One important correction to remember:

setTimeout callback
        ↓
waits in Macrotask Queue

Promise .then callback
        ↓
waits in Microtask Queue

Neither callback executes inside the queue.

They execute only after moving to the Call Stack.