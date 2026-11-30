Promise.resolve(10)
    .then(value => {
        console.log(value);
        return Promise.resolve(value * 2);
    })
    .then(value => {
        console.log(value);
    });

    Promise.resolve(10)
    .then(value => {
        console.log(value);   // 1️⃣ runs → 10

        return Promise.resolve(value * 2);
    })
    .then(value => {
        console.log(value);   // 2️⃣ runs → 20
    });


    Promise.resolve(10)
       ↓
first .then()
       ↓
value = 10
       ↓
console.log(10)   ← runs first
       ↓
return Promise.resolve(20)
       ↓
second .then()
       ↓
value = 20
       ↓
console.log(20)

Q Important 


Promise.resolve(10)
    .then(value => {
        console.log(value);
    Promise.resolve(value * 2); //with return call out of function 
    console.log(value) // why 10 show 
    })
    .then(value => {
        console.log(value);
    });

    Promise<10>
   ↓
first .then()
   ↓
returns undefined
   ↓
second .then()
   ↓
value = undefined
Creating a Promise is not enough. 
If you want the next
 .then() to receive it, you must return it.




 Q 11 
 Promise.resolve(10)
 .then(value => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(value * 2);
        }, 2000);
    });
})
.then(value => {
    console.log(value);
});


Promise.resolve(10)
 .then(value => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(value * 2);
        }, 1000);
    });
})
.then(value => {
    console.log(value);
});
    
Promise.resolve(10)
        ↓
first .then()
        ↓
value = 10
        ↓
create new Promise
        ↓
setTimeout 1000ms
        ↓
   wait ⏳
        ↓
resolve(20)
        ↓
second .then()
        ↓
value = 20
        ↓
console.log(20)




Q12 — Missing return


Promise.resolve(10)
    .then(value => {

        console.log(value);

        Promise.resolve(20); // i am not any Permise so then so undfined

    })


    .then(value => {

        console.log(value);

    });

Output?

Why is the second value undefined?



12. Level ::::::::::::::::::::

async function test(){

    console.log('A')

 return Promise.resolve(1000) //it already fullfile but return to then catch

} 
test().then((value)=>{
    console.log(value)
}).catch((err)=>{
    console.log(err)
})

The Promise is already fulfilled, but because test() is an async function, test() itself always returns a Promise.
But the .then() callback runs as a microtask, not immediately.
console.log('OUTSIDE')




💀 Level 5 — return vs return await


Q13
async function test() {
    return Promise.resolve("OK");
}

test().then(console.log);




Q14
async function test() {
    return Promise.resolve("OK");
}

test().then(console.log); // why is work 
test().then(console.log()); //why this is not work
.then(console.log)
     ↑
     function reference → ✅

.then(console.log())
     ↑
     function execution → ❌   // ❌ run function 
     // immediately

Same idea:

setTimeout(console.log, 1000);   // pass function
setTimeout(console.log(), 1000); // run now

At the final result, do both produce "OK"?

Q15 — Advanced


async function test() {

    try {
        return await Promise.reject("ERROR"); //with await reject go in catch erro 
    } catch (error) {
        return "CAUGHT";
    }

}

test().then(console.log)
.catch(console.log)


Compare without await

This is very important:

async function test() {
    try {
        return Promise.reject("ERROR");
    } catch (error) {
        return "CAUGHT";
    }
}

Here, try...catch doesn't catch the rejection.

Why?

Because you are simply returning the rejected Promise. You aren't awaiting it.

So:

return Promise.reject("ERROR")
              ↓
test() returns rejected Promise
              ↓
outer .catch()
              ↓
ERROR

So:

// WITH await
return await Promise.reject("ERROR");

→ rejection is converted into a throw inside the try → inner catch runs.

// WITHOUT await
return Promise.reject("ERROR");

→ rejected Promise is returned → outer catch runs.

Easy rule
Promise.reject()
      ↓
await
      ↓
rejection becomes thrown error
      ↓
try/catch can catch it

Whereas:

Promise.reject()
      ↓
return directly
      ↓
rejected Promise leaves function
      ↓
outer .catch() catches it

And in your exact code, the final result is simply:

CAUGHT


async function test() {

    try {
        return await Promise.reject("ERROR");
    } catch (error) {
        return "CAUGHT";
    }

}

test().then(console.log);



2. Promise.reject("ERROR")
Promise.reject("ERROR")

creates a rejected Promise:

Promise
   ↓
❌ rejected
   ↓
"ERROR"


3. await sees the rejection
await Promise.reject("ERROR")

The await says:

"This Promise rejected, so throw that 
rejection inside my async function."

So it behaves conceptually like:

throw "ERROR";

Therefore this:

return await Promise.reject("ERROR");

does not execute the return.

Instead, control jumps directly to:

catch (error) {
    return "CAUGHT";
}


4. catch runs
catch (error) {
    return "CAUGHT";
}

So the function returns:

"CAUGHT"

Because test() is async, it becomes:

Promise
   ↓
fulfilled
   ↓
"CAUGHT"



Output?

Q16 — Compare


async function test() {

    try {
        return Promise.reject("ERROR");
    } catch (error) {
        return "CAUGHT";
    }

}

test()
    .then(console.log)
    .catch(console.log);


    Compare with your previous code
Previous:
try {
    return await Promise.reject("ERROR");
} catch (error) {
    return "CAUGHT";
}

await takes the rejected Promise and 
turns the rejection into a thrown error
 inside the async function:

Promise.reject("ERROR")
        ↓
      await
        ↓
    throw ERROR
        ↓
     catch ✅
        ↓
    "CAUGHT"

So:

CAUGHT
New code
try {
    return Promise.reject("ERROR");
} catch (error) {
    return "CAUGHT";
}

Here there is no await.

The rejected Promise is simply returned:

Promise.reject("ERROR")
        ↓
return it
        ↓
try finishes normally
        ↓
catch ❌ doesn't run
        ↓
async function returns rejected Promise
        ↓
.then() is skipped
        ↓
.catch() runs
        ↓
ERROR



Why is this different from Q15?


Side-by-side
WITHOUT await:

try
 ↓
return Promise.reject("ERROR")
 ↓
catch ❌
 ↓
test() → rejected Promise
 ↓
.catch() outside runs
WITH await:

try
 ↓
await Promise.reject("ERROR")
 ↓
rejection becomes throw
 ↓
catch ✅
 ↓
return "CAUGHT"
 ↓
test() → fulfilled Promise
 ↓
.then() runs



🔥 Level 6 — Errors
Q17
async function test() {

    throw new Error("Boom");

}

test().catch(error => {
    console.log(error.message);
});


But with:

async function test() {
    throw new Error("Boom");
}

an error thrown inside an async function automatically becomes a rejected Promise.

Conceptually:

async function test() {
    throw new Error("Boom");
}

is like:

function test() {
    return Promise.reject(new Error("Boom"));
}

So:

test()

doesn't synchronously throw to the caller. Instead:

test()
  ↓
Promise
  ↓
REJECTED
  ↓
.catch(...)

Therefore this works:

test().catch(error => {
    console.log(error.message);
});

The .catch() callback runs as a microtask.

Meanwhile:

console.log("jugal");

is normal synchronous code, so it runs first.

Execution order
test()
 ↓
throw Error("Boom")
 ↓
async converts error → rejected Promise
 ↓
.catch() scheduled as microtask
 ↓
console.log("jugal")
 ↓
microtask
 ↓
Boom

Final:

jugal
Boom
The key rule

For an async function:

async function test() {
    return 100;
}

→ returns a fulfilled Promise.

async function test() {
    throw new Error("Boom");
}

→ returns a rejected Promise.

So async means the function's result is Promise-based, including errors.

That's why you can do:

test().catch(...)

even though there is no await inside test().



Is the error synchronous or
represented by a rejected Promise?

Q18


async function test() {

    try {
        throw new Error("Boom");
    } catch (error) {
        console.log("Caught");
    }

}

test();

Output?

Q19 — Tricky
async function test() {

    try {

        await Promise.reject("ERROR");

        console.log("A");

    } catch (error) {

        console.log("B");

    }

    console.log("C");
}

test();

Exact output?

💀 Level 7 — finally
Q20
Promise.resolve("A")
    .finally(() => {
        console.log("B");
    })
    .then(value => {
        console.log(value);
    });

Output?


Q what suis 
Promise.resolve(10)

    .then(value => {
        

        throw new Error('checkio')
    }).catch((err)=>{
        console.log(err)
    })
    .finally(() => {
        console.log("B");
    })