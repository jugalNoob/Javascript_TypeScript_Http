So use two different names, for example:

const main1 = () =>
  new Promise((res, rej) => {
    let a = 18;

    if (a > 18) {
      res(a);
    } else {
      rej("error 1");
    }
  }).catch((err) => {
    console.log(err);
  });

const main2 = () =>
  new Promise((res, rej) => {
    let a = 18;

    if (a > 18) {
      res(a);
    } else {
      rej("error 2");
    }
  }).catch((err) => {
    console.log(err);
  });

main1();
main2();

Since both promises reject immediately, this happens:

CALL STACK
------------------------

main1()
   |
   v
Promise 1 created
   |
   v
rej("error 1")
   |
   v
.catch callback added
to Microtask Queue


main2()
   |
   v
Promise 2 created
   |
   v
rej("error 2")
   |
   v
.catch callback added
to Microtask Queue

Now the microtask queue looks like:

MICROTASK QUEUE
+----------------------+
| catch from main1     |  ← first
+----------------------+
| catch from main2     |  ← second
+----------------------+

When the normal synchronous code finishes:

Call Stack becomes empty
          |
          v
      Event Loop
          |
          v
Check Microtask Queue
          |
          v
Run first microtask

So:

catch main1
     |
     v
console.log("error 1")

then

catch main2
     |
     v
console.log("error 2")

Output:

error 1
error 2

Why does main1 run first? Because you called:

main1();
main2();

So the first promise's .catch() gets queued first.

If you reverse the calls:

main2();
main1();

the queue becomes:

MICROTASK QUEUE

1. catch main2
2. catch main1

and output becomes:

error 2
error 1

So the simple rule is:

Promise callback reaches queue first
              |
              v
          runs first

This is usually called FIFO:

First In
   ↓
First Out

One important detail: this example is simple because both promises reject synchronously. If one promise depends on setTimeout, fetch, or another asynchronous operation, then whichever promise settles first can determine which callback enters the microtask queue first.