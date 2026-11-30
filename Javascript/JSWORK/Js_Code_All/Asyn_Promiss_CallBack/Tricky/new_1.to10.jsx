async function test() {
    
    console.log(10)
    let x=Promise.resolve(100)
return x
}
console.log('inside')
test()
.then((x)=>console.log(x))
.catch(()=>console.log(x))
console.log('outside')

async function starts immediately
        ↓
normal console.log() runs immediately
        ↓
return Promise
        ↓
.then() waits in microtask queue
        ↓
remaining synchronous code runs
        ↓
microtask runs


2 . 

Why?

Calling an async function does not mean its entire body goes to the microtask queue.

When you call:

test();

the function body starts executing immediately, synchronously.

So these run immediately:

console.log(10);


let x = Promise.resolve(100);


console.log(x);

Only the Promise continuation
(.then(), await continuation, etc.)
 goes to the microtask queue.