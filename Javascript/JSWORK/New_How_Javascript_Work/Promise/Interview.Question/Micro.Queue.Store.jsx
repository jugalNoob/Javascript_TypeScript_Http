Your example
test()
 .then((res)=>{
     console.log(res);
 })
 .catch((err)=>{
     console.log(err);
 });

After:

res(18)

Microtask Queue contains:

Microtask Queue

┌──────────────────────┐
│ then callback        │
│ console.log(res)     │
└──────────────────────┘

If rejected:

rej("error")

Then:

Microtask Queue

┌──────────────────────┐
│ catch callback       │
│ console.log(err)     │
└──────────────────────┘
Easy Interview Answer

Q: What is stored in the Microtask Queue?

Answer:

Microtask Queue stores callback functions
from:

• Promise.then()
• Promise.catch()
• Promise.finally()
• queueMicrotask()
• MutationObserver

It does NOT store the Promise object itself.

Think of it like:

Promise
   │
   ▼
Promise resolved
   │
   ▼
then callback
   │
   ▼
Microtask Queue

So in your diagram, inside the Microtask Queue, write:

then callback
↓
console.log(res)

instead of:

Promise

That is the technically correct representation.