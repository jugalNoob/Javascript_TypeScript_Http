✅ Promise pitfalls – Meaning (simple words)

Promise pitfalls means:

⚠️ Common mistakes, traps, or confusing behaviors when using JavaScript Promises that can cause bugs, wrong output, or unexpected execution.

📌 In very simple language:

Promise pitfalls = places where developers usually go wrong with Promises

🧠 Why they matter

Promises look simple

But small mistakes cause:

undefined values

code running too early

errors not being caught

performance issues

🔍 Example of a pitfall
fetchData()
  .then(data => {
    console.log(data)
  })
  .then(result => {
    console.log(result) // undefined ❌
  })


👉 Mistake: forgot to return data
👉 This mistake is called a Promise pitfall

🗣️ Interview-friendly definition (BEST)

Promise pitfalls are common mistakes and misunderstood 
behaviors that occur when working with JavaScript Promises, 
especially around chaining, error handling, and async flow.

🧠 One-line shortcut

Pitfall = hidden mistake

So,

Promise pitfall = hidden mistake while using Promises




Here are the most important Promise pitfalls 🔥 — exactly the ones interviewers love and developers hit in real projects (Node.js / React).

⚠️ 1. Forgetting to return a Promise in .then()
doA()
  .then(() => {
    doB()   // ❌ not returned
  })
  .then(() => {
    // runs immediately
  })

✅ Fix
.then(() => {
  return doB()
})


📌 Rule:

If you don’t return it, the chain doesn’t wait.

⚠️ 2. .then() without returning value → undefined
.then(data => {
  console.log(data)
})
.then(data => console.log(data)) // undefined


📌 Why?
.then() returns undefined by default.

⚠️ 3. Treating function as Promise
const getData = () => Promise.resolve(10)

getData.then(console.log) // ❌

✅
getData().then(console.log)

⚠️ 4. Promise executor throwing error
new Promise((res, rej) => {
  throw new Error('boom')
})


✔ Automatically becomes rejected
❌ Many devs think it crashes the app

⚠️ 5. Mixing async/await with .then()
await fetchData().then(res => res.json())


❌ Confusing, unreadable

✅ Choose ONE
const res = await fetchData()

⚠️ 6. Forgetting await inside async
async function test() {
  fetchData()
  console.log('done')
}


❌ done logs before fetch finishes

⚠️ 7. Promise.all() fails fast
Promise.all([
  Promise.resolve(1),
  Promise.reject('err'),
  Promise.resolve(3)
])


❌ Entire result fails
✔ Even if others succeed

⚠️ 8. Confusing race vs any


| Method | Pitfall                        |
| ------ | ------------------------------ |
| `race` | First **reject** can win       |
| `any`  | Rejects only if **all reject** |


⚠️ 9. Unhandled Promise rejection
doAsync() // ❌ no catch


✔ Causes warning / crash in Node.js

⚠️ 10. Creating Promise unnecessarily
return new Promise((res) => {
  res(value)
})

✅
return Promise.resolve(value)

⚠️ 11. Sequential instead of parallel execution
await a()
await b()


❌ Slow

✅ Parallel
await Promise.all([a(), b()])

⚠️ 12. Error swallowed in .catch()
.catch(err => {
  console.log(err)
})
.then(() => {
  // continues as success
})


📌 Errors don’t stop chain unless re-thrown

⚠️ 13. Assuming .finally() receives data
.finally(data => console.log(data)) // ❌ undefined


✔ .finally() gets nothing