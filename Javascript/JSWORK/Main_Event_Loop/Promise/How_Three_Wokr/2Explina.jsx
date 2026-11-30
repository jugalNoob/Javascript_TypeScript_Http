They are not exactly the same.

async function name() {
    let x = await 10;
    let b = Promise.resolve(10);
    let c = await Promise.resolve(10);
}

The main difference is whether you use await.

1) await 10
--------------------------

10 is normal value
      |
      v
await
      |
      v
PAUSE function
      |
      v
continue later
as MICROtask
      |
      v
x = 10

Even though 10 is not a Promise, await still pauses the async function.

2) Promise.resolve(10)
--------------------------

Promise.resolve(10)
      |
      v
creates/already gives
fulfilled Promise
      |
      v
b = Promise<10>
      |
      v
NO pause
      |
      v
next line runs immediately

This is the big difference:

let b = Promise.resolve(10);

b is not 10.

Conceptually:

b
|
v
Promise
|
+---- state: fulfilled
|
+---- value: 10

Now the third:

3) await Promise.resolve(10)
-------------------------------

Promise.resolve(10)
      |
      v
fulfilled Promise
      |
      v
await
      |
      v
PAUSE function
      |
      v
resume as MICROtask
      |
      v
c = 10

So compare:

+-----------------------------+-------------+------------------+
| Code                        | Result      | Pauses function? |
+-----------------------------+-------------+------------------+
| let x = await 10            | x = 10      | YES              |
| let b = Promise.resolve(10) | b = Promise | NO               |
| let c = await Promise       | c = 10      | YES              |
+-----------------------------+-------------+------------------+

For your exact function, execution is:

name()
  |
  v
let x = await 10
  |
  v
PAUSE #1
  |
  v
Microtask
  |
  v
x = 10
  |
  v
b = Promise.resolve(10)
  |
  v
b = Promise<fulfilled: 10>
  |
  |   <-- NO pause here
  v
let c = await Promise.resolve(10)
  |
  v
PAUSE #2
  |
  v
Microtask
  |
  v
c = 10
  |
  v
function finishes

So the easiest rule is:

Promise.resolve(10)
        =
give me a Promise containing 10


await Promise.resolve(10)
        =
wait for Promise and give me 10


await 10
        =
give me 10, but resume the async
function later through a microtask

Therefore, await 10 and await Promise.resolve(10) are very similar for this simple case, but Promise.resolve(10) without await is different because it does not pause the function and the variable receives a Promise.