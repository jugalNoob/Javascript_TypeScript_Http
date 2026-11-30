Good question—this is where many people get confused about async/await and return values. Let’s break it cleanly.

🧠 Your Code
async function test() {
  let main = await 10;
  let main1 = await Promise.resolve(20);
  console.log(main, main1);
}

test();

🔥 Output
10 20


Easy Interview Answer
await works with both Promises and normal values.

If the value is not a Promise,
JavaScript automatically wraps it using:

Promise.resolve(value)

Example:

await 10;

is equivalent to:

await Promise.resolve(1


    ::::::::::::::::::::::::: --------------------------::::::::::::::


    Global Code
│
├── a()
│     └── await p
│          ↓
│     Microtask Queue
│
├── b()
│     └── await p
│          ↓
│     Microtask Queue
│
├── console.log("jugal sharma")
│
└── Call Stack Empty
       ↓
Microtask Queue
       ↓
10
10




const p = Promise.resolve(10)
async function a() {
  console.log(await p)
}

async function b() {
  console.log(await p)
}

a()
b()
console.log('jugal sharma')





:::::::::::::::::::::::::: ----------------------::::::::::

async function test() {
  console.log(1);

  await Promise.resolve();

  console.log(2);
}

test();

console.log(3);


Output:

1
3
2

because await always pauses the async function.

Easy Memory
await
   ↓
Pause Function
   ↓
Put Remaining Code
Into Microtask Queue

So your code prints:

jugal sharma
10
10

because both await p statements are scheduled as microtasks, and the normal