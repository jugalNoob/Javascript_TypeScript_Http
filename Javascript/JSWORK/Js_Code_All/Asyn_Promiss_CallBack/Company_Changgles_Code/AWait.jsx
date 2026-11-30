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

🧠 What does async mean?

👉 When you write:

async function test() {}


It automatically means:

This function always returns a Promise

Even if you return nothing:
async function test() {}


👉 It becomes:

function test() {
  return Promise.resolve(undefined);
}

🧠 What does await mean?

👉 await waits for a Promise to resolve

🔍 Case 1
let main = await 10;


👉 10 is NOT a Promise

JS automatically converts it:

await 10 → await Promise.resolve(10)


✔ So:

main = 10

🔍 Case 2
let main1 = await Promise.resolve(20);


👉 Already a Promise

✔ So:

main1 = 20

🔥 Why nothing is returned?
async function test() {
  ...
}


👉 You didn’t write:

return something;


So:

test() → Promise.resolve(undefined)

🧪 Check it
console.log(test());


✔ Output:

Promise { <pending> }

🔥 If you want return value
async function test() {
  let main = await 10;
  let main1 = await Promise.resolve(20);
  return main + main1;
}

test().then(res => console.log(res));


✔ Output:

30

🧠 Flow Understanding
async function
     ↓
returns Promise
     ↓
await pauses execution
     ↓
gets resolved value

⚡ Important Rules
✅ 1. async always returns Promise
async function f() { return 5 }
// → Promise.resolve(5)

✅ 2. await works on anything
await 10
await Promise.resolve(10)


👉 both same

✅ 3. await only works inside async
💥 One-line understanding

👉 async = wraps return in Promise
👉 await = unwraps Promise value

🚀 Interview-level explanation

If asked:

👉 “Why async function doesn’t return value directly?”

Say:

“Because async functions always return a Promise. If no explicit return is provided, it resolves with undefined.”