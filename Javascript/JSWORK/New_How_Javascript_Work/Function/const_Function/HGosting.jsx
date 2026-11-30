Your diagram is correct for const function hoisting.

Code:

test();

const test = () => {
   console.log("xxxx");
};
Memory Phase

JavaScript creates Global Execution Context.

Memory:

test -> uninitialized

Not:

test -> function

because const is hoisted but stays in the Temporal Dead Zone (TDZ).

Code Phase

Line 1 runs:

test();

JavaScript tries to access test.

Current memory:

test -> uninitialized

So immediately:

ReferenceError:
Cannot access 'test' before initialization

Execution stops here.

Function is NEVER created

Because error occurs before reaching:

const test = () => {
   console.log("xxxx");
};

So:

❌ No Function Execution Context
❌ No console.log
❌ Program stops

Correct flow:

Global Execution Context

Memory Phase
----------------
test -> uninitialized

Code Phase
----------------
test()  ← Error

ReferenceError

No new execution context is created because the function was never initialized.

This is the biggest difference:

function test() {}

Memory:

test -> complete function

✅ test() works before declaration.

vs

const test = () => {}

Memory:

test -> uninitialized

❌ test() before declaration throws an error.