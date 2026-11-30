Another example
async function demo() {
  console.log(1);

  await 10;

  console.log(2);
}

demo();

console.log(3);

Output:

1
3
2

Why?

1 → synchronous
await 10 → pause function
3 → current stack finishes
2 → microtask resumes async function



::::::::::::::::::-------------------->>>


async function f() {
  return 10;
}

async function g() {
  return await 10;
}

console.log(f())
console.log(g())

console.log('jugal sharma')


Why don't we see a difference in console.log?

Because:

console.log(f());
console.log(g());

prints the Promise objects immediately.

You're not observing when they settle.

To see the difference, observe their callbacks:

async function f() {
  return 10;
}

async function g() {
  return await 10;
}

f().then(() => console.log('f'));

g().then(() => console.log('g'));

console.log('end');

Typical output:

end
f
g

g() goes through an extra await-resume step.




Event-loop view

For f():

f()
 ↓
return 10
 ↓
Promise resolved
 ↓
.then callback queued

For g():

g()
 ↓
await 10
 ↓
Promise.resolve(10)
 ↓
pause function
 ↓
resume in microtask
 ↓
return 10
 ↓
.then callback queued

There is one extra async boundary.