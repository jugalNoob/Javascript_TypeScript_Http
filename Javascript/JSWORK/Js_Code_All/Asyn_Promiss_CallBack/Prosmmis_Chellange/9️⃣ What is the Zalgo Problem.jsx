9️⃣ What is the Zalgo Problem?

The Zalgo Problem happens when a function behaves inconsistently:

Sometimes it runs synchronously and sometimes asynchronously.

Example:

function getData(cache, callback) {

  if (cache) {
    callback("cached data"); // Sync
  } else {
    setTimeout(() => {
      callback("api data"); // Async
    }, 1000);
  }

}

Problem:

getData(true, data => console.log(data));

console.log("Hello");

Output:

cached data
Hello

But:

getData(false, data => console.log(data));

console.log("Hello");

Output:

Hello
api data

Same function, different timing.

This can create bugs.

Why Promises Fix It

Promises are always asynchronous.

Promise.resolve("data")
  .then(data => console.log(data));

console.log("Hello");

Output:

Hello
data

Always predictable.

Interview Answer

Zalgo is a problem where a function sometimes executes synchronously and sometimes asynchronously. Promises prevent this by always scheduling callbacks asynchronously.

🔟 Output Question
async function x() {
  console.log(1);

  await console.log(2);

  console.log(3);
}

x();

console.log(4);
Step 1

Call:

x();

Inside x():

console.log(1);

Output:

1
Step 2
await console.log(2);

First execute:

console.log(2);

Output:

2

console.log(2) returns:

undefined

So JavaScript sees:

await undefined

which becomes:

await Promise.resolve(undefined)

The function pauses here.

Remaining code:

console.log(3);

goes into the Microtask Queue.

Step 3

Global code continues:

console.log(4);

Output:

4
Step 4

Call Stack becomes empty.

Microtask Queue runs:

console.log(3);

Output:

3
Final Output
1
2
4
3
Easy Memory
await anything
      ↓
Pause function
      ↓
Move remaining code
to Microtask Queue

Even:

await 10
await "hello"
await undefined

will pause the async function and continue later as a microtask.