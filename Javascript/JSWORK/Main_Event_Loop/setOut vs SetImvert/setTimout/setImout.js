setTimeout(()=>{

    let a=10
    console.log(a)
},1000)

function test(){

}
setTimeout(test ,10000)


Yes. After the timer finishes, the setTimeout callback function goes into the task/macrotask queue.

setTimeout(callback, 1000)
        |
        v
Timer Runtime / Web API
        |
   wait 1000ms
        |
        v
timer finished
        |
        v
Macrotask Queue
+------------------+
| callback()       |
+------------------+
        |
        v
Event Loop
        |
        v
Call Stack empty?
        |
       YES
        |
        v
callback moves to Call Stack
        |
        v
callback executes

So the simple rule is:

Timer finishes
    ↓
callback waits in Macrotask Queue
    ↓
Event Loop selects it
    ↓
callback goes to Call Stack
    ↓
callback runs

The callback waits in the macrotask queue. It executes only after it reaches the call stack.