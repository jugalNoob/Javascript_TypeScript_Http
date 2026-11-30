Perfect—this is where async/await + event loop really gets tested. I’ll give you tricky interview questions with explanation + output reasoning (not just answers).

🔥 1. Promise vs setTimeout (classic)
console.log("start");

setTimeout(() => console.log("timeout"), 0);

Promise.resolve().then(() => console.log("promise"));

console.log("end");

🧠 Output
start
end
promise
timeout

❗ Why?


sync runs first → start, end


microtask (Promise) → promise


macrotask (setTimeout) → timeout



🔥 2. Multiple Promises chain
Promise.resolve()
  .then(() => {
    console.log("A");
  })
  .then(() => {
    console.log("B");
  });

console.log("C");

🧠 Output
C
A
B

👉 .then() always goes to microtask queue

🔥 3. Async/Await behavior
async function test() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}

console.log("3");
test();
console.log("4");

🧠 Output
3
1
4
2

❗ Why?


await pauses → rest goes to microtask



🔥 4. Await with non-promise
async function test() {
  console.log("1");
  await 10;
  console.log("2");
}

test();
console.log("3");

🧠 Output
1
3
2

👉 await 10 → becomes Promise.resolve(10)

🔥 5. setTimeout inside Promise
Promise.resolve().then(() => {
  console.log("A");
  setTimeout(() => console.log("B"), 0);
});

console.log("C");

🧠 Output
C
A
B

👉 Promise (microtask) runs before timeout

🔥 6. Nested async + Promise
async function test() {
  console.log("1");

  Promise.resolve().then(() => console.log("2"));

  await Promise.resolve();

  console.log("3");
}

test();
console.log("4");

🧠 Output
1
4
2
3


🔥 7. Tricky return in async
async function test() {
  return 5;
}

console.log(test());

🧠 Output
Promise { 5 }

👉 async ALWAYS returns Promise

🔥 8. Await vs return Promise
async function test() {
  return Promise.resolve(10);
}

test().then(console.log);

🧠 Output
10

👉 async unwraps automatically

🔥 9. Promise inside setTimeout
setTimeout(() => {
  console.log("timeout");

  Promise.resolve().then(() => console.log("promise"));
}, 0);

🧠 Output
timeout
promise

👉 Inside timeout:


sync first


then microtask



🔥 10. Multiple awaits
async function test() {
  console.log("1");

  await Promise.resolve();
  console.log("2");

  await Promise.resolve();
  console.log("3");
}

test();
console.log("4");

🧠 Output
1
4
2
3


🔥 11. Promise + synchronous block
Promise.resolve().then(() => {
  console.log("A");
});

for (let i = 0; i < 3; i++) {
  console.log("loop", i);
}

🧠 Output
loop 0
loop 1
loop 2
A

👉 sync blocks everything

🔥 12. Promise.all tricky
Promise.all([
  Promise.resolve(1),
  Promise.reject("error"),
  Promise.resolve(3)
])
.then(console.log)
.catch(console.log);

🧠 Output
error

👉 ONE reject → whole fails

🧠 Final Core Concepts (must remember)
🔹 Priority order
1. Call stack (sync)
2. Microtask queue (Promise, await)
3. Macrotask queue (setTimeout, setInterval)


⚡ Golden Rules
👉 Promise > setTimeout
👉 await = pause + microtask
👉 async = always Promise
👉 sync code blocks everything

💥 Interview Killer Line
If asked:
👉 “Explain event loop in one line”
Say:

“JavaScript executes synchronous code first, then microtasks like Promises, and finally macrotasks like setTimeout.”


If you want next level (this is FAANG l