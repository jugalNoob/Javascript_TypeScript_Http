Q21 — Hard
Promise.resolve("A")
    .finally(() => {
        return "B";
    })
    .then(value => {
        console.log(value);
    });

Does B replace A?

Why?

The original Promise is:

Promise.resolve("A")

So:

Promise → fulfilled → "A"

Then finally() runs:

.finally(() => {
    console.log("outside");
    return "B";
})

It prints:
outside
But normally, the value returned
 by finally() is ignored.

So "B" does not replace "A".

The original value continues:

"A"
 ↓
finally()
 ↓
"A"
 ↓
then()
 ↓
console.log("A")

Therefore:
outside
A




Q22 — Very tricky
Promise.resolve("A")
    .finally(() => {
        return Promise.reject("ERROR");
    })
    .then(value => {
        console.log(value);
    })
    .catch(error => {
        console.log(error);
    });


    Promise.resolve("A")
        ↓
   fulfilled "A"
        ↓
     finally()
        ↓
Promise.reject("ERROR")
        ↓
   rejected "ERROR"
        ↓
      .then() ❌
        ↓
     .catch() ✅
        ↓
      "ERROR"


      Step 1 — Promise.resolve("A")

The first Promise is fulfilled:

Promise → fulfilled
value   → "A"

So normally "A" would go to .finally().

Step 2 — finally() runs
.finally(() => {
    return Promise.reject("ERROR");
})

finally() executes.

But look carefully:

return Promise.reject("ERROR");

This is a rejected Promise.

So finally() says:

"I have a new rejection, ERROR, so the chain should now be rejected."

The original "A" is no longer passed forward.

Step 3 — .then() is skipped

Now the chain is:

REJECTED
   ↓
"ERROR"

Therefore:

.then(value => {
    console.log(value);
})

does not execute.

Why?

Because .then() without a rejection handler handles only fulfillment.



    Because a rejected Promise from finally() overrides the previous result.



What happens?

🔥 Level 8 — Parallel vs sequential await
Q23
async function test() {

    const a = await Promise.resolve("A");
    const b = await Promise.resolve("B");

    console.log(a, b);
}

test();

Why is it called sequential?

Because the order is:

START
  ↓
await A
  ↓
A completed
  ↓
await B
  ↓
B completed
  ↓
console.log(A, B)

So B waits for A.

Compare with parallel await

If both operations are independent,

 you can start them together:

async function test() {
    const promiseA = Promise.resolve("A");
    const promiseB = Promise.resolve("B");

    const a = await promiseA;
    const b = await promiseB;

    console.log(a, b);
}



Here both Promises are created before 
waiting, so they can run concurrently.

Are the two awaits sequential?


1. test() starts
test();

The function starts running.

2. Create promiseA
const promiseA = Promise.resolve("A");

Immediately creates an already-fulfilled Promise:

promiseA → Promise fulfilled → "A"


:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::


async function test() {
    const promiseA = Promise.resolve("A");
    const promiseB = Promise.resolve("B");

    const a = await promiseA;
    const b = await promiseB;

    console.log(a, b);
}

test()


3. Create promiseB
const promiseB = Promise.resolve("B");

This also happens before any await:

promiseA → "A" ✅
promiseB → "B" ✅

So now we have:

        test()
          |
     ┌────┴────┐
     ↓         ↓
promiseA    promiseB
   "A"         "B"

Both Promises already exist.

4. First await
const a = await promiseA;

Even though promiseA is already resolved, 
await pauses the rest of the async function.

Conceptually:

a = await promiseA
       ↓
     "A"
       ↓
resume later (microtask)

At this point, the function temporarily pauses.

5. Function resumes

The continuation after the first await runs as a microtask.

Now:

a

contains:

"A"

Then it reaches:

const b = await promiseB;

promiseB is already resolved, because we created it earlier.

So b becomes:

"B"

The continuation after this await is also handled asynchronously.

fetch user   ──────────→
fetch posts  ──────────→

both start together

Q24 — Real-world trick
async function test() {

    const a = fetch("/a");
    const b = fetch("/b");

    const resultA = await a;
    const resultB = await b;

}

Are /a and /b started sequentially or concurrently?

Q25 — Compare
async function test() {

    const a = await fetch("/a");
    const b = await fetch("/b");

}

versus:

async function test() {

    const a = fetch("/a");
    const b = fetch("/b");

    await a;
    await b;

}

Which one can be faster and why?

💀 Level 9 — Promise.all
Q26
const result = await Promise.all([
    Promise.resolve(10),
    Promise.resolve(20),
    Promise.resolve(30)
]);

console.log(result);

Output?

Q27 — Ordering trap
const result = await Promise.all([
    new Promise(resolve =>
        setTimeout(() => resolve("A"), 3000)
    ),

    new Promise(resolve =>
        setTimeout(() => resolve("B"), 1000)
    ),

    new Promise(resolve =>
        setTimeout(() => resolve("C"), 2000)
    )
]);

console.log(result);

Does the result become:

B C A

because they finish in that order?

Or something else?

Q28 — Failure
try {

    const result = await Promise.all([
        Promise.resolve("A"),
        Promise.reject("ERROR"),
        Promise.resolve("C")
    ]);

    console.log(result);

} catch (error) {

    console.log(error);

}

What happens to "A" and "C"?

🔥 Level 10 — Promise.allSettled
Q29
const result = await Promise.allSettled([
    Promise.resolve("A"),
    Promise.reject("B"),
    Promise.resolve("C")
]);

console.log(result);

How is this different from Promise.all()?

💀 Level 11 — Promise.race
Q30
const result = await Promise.race([

    new Promise(resolve =>
        setTimeout(() => resolve("A"), 3000)
    ),

    new Promise(resolve =>
        setTimeout(() => resolve("B"), 1000)
    )

]);

console.log(result);

Output?