Yes 👍 Your three examples are a very good way to understand Promise.resolve() vs await.

Let's compare them.

1. Promise.resolve(10) without await
async function name() {
    console.log("a");

    let a = Promise.resolve(10);

    console.log(a);
}

console.log(1);
name();
console.log(2);

Output:

1
a
Promise { 10 }
2

Why?

name()
 ↓
console.log("a")       ← synchronous
 ↓
Promise.resolve(10)    ← synchronous
 ↓
console.log(a)         ← synchronous
 ↓
name() finishes
 ↓
console.log(2)

No microtask is needed for a here.

Promise.resolve(10) creates an already-fulfilled Promise, but creating a Promise does not mean your code automatically pauses.

2. await 10
async function name() {
    console.log("a");

    let a = await 10;

    console.log(a);
}

console.log(1);
name();
console.log(2);

Output:

1
a
2
10

Why?

await 10 is conceptually like:

await Promise.resolve(10);

So:

name()
 ↓
console.log("a")
 ↓
a
 ↓
await 10
 ↓
PAUSE name()
 ↓
code after await → Microtask
 ↓
name() returns Promise
 ↓
console.log(2)
 ↓
Microtask runs
 ↓
console.log(10)
3. await Promise.resolve(10)

Your current example:

async function name() {
    console.log("a");

    let a = await Promise.resolve(10);

    console.log(a);
}

console.log(1);
name();
console.log(2);

Output:

1
a
2
10

Exactly the same observable ordering as example 2.

Why?

await 10
   ↓
await Promise.resolve(10)

For this example, both cause the function to pause and continue later through a microtask.

The most important difference

Look carefully:

Without await
let a = Promise.resolve(10);
console.log(a);
Promise.resolve(10)
       ↓
Promise created
       ↓
NEXT LINE RUNS IMMEDIATELY
With await
let a = await Promise.resolve(10);
console.log(a);
Promise.resolve(10)
       ↓
await
       ↓
FUNCTION PAUSES
       ↓
Microtask Queue
       ↓
continue
       ↓
a = 10
       ↓
console.log(a)

So remember this sentence:

Promise.resolve() creates an already-fulfilled Promise, but await is what pauses the async function and moves its continuation to the microtask queue.

Your final example is therefore correct:

1
 ↓
a
 ↓
await Promise.resolve(10)
 ↓
PAUSE
 ↓
2
 ↓
Microtask
 ↓
10

Final output:

1
a
2
10