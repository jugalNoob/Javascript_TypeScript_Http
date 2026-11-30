let a = await 10;

console.log('b');
console.log(a);

then the output after resume will be:

b
10

So simple rule: after await, code
 still runs line by line from top to bottom.



Yes — your idea is basically correct.
 The key is: await pauses only the test()
  function, not the whole JavaScript program.

For your code:

async function test(resolve) {
    console.log('a');

    let a = await 10;

    console.log(a);
    console.log('b');
}

console.log(1);
test();
console.log(2);

Output:

1
a
2
10
b

ASCII flow:

GLOBAL CODE
-------------------------

console.log(1)
     |
     v
     1

test()
     |
     v

   test() starts
     |
     v
console.log('a')
     |
     v
     a

     |
     v
 await 10
     |
     v
PAUSE test()
     |
     |  remaining code waits:
     |  console.log(a)
     |  console.log('b')
     |
     v
return to GLOBAL CODE

console.log(2)
     |
     v
     2

Call Stack empty
     |
     v
Microtask runs
     |
     v
test() continues
     |
     v
a = 10
     |
     v
console.log(a)
     |
     v
    10
     |
     v
console.log('b')
     |
     v
     b

Why does 'b' show?

Because await does not stop the function 
forever. It only pauses here:

let a = await 10;

Then later, the async function continues
 from the next line:

console.log(a);   // 10
console.log('b'); // b

So think of await like this:

Before await
-----------
runs now

      ↓

await
-----------
pause function

      ↓

outside/global code runs

      ↓

microtask

      ↓

After await
-----------
resume function

One small correction: await 10 does not
 need a Promise written explicitly. 
 JavaScript treats the value like an 
 already-resolved value, but it still 
 resumes the rest of the async function
  later as a microtask.

async function → always returns a Promise.
Code before await → synchronous.
Code after await → continuation runs as a microtask.
The returned Promise can use .then() / .catch().