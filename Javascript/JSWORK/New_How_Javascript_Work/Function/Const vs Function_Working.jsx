Memory PhaseCode Phasefunction

 test(){}test → function(){...} ✅skips declarationconst 

test = ()=>{}test → <uninitialized> ❌assigns function body





Correct. There is an important difference between Function Declaration and Arrow Function assigned to const.

1. Function Declaration
function test() {
    console.log("xxxx");
}

test();
Memory Phase

JavaScript stores the entire function body.

Global Execution Context

Memory Phase
------------------------
test  ---> function() {
             console.log("xxxx");
          }
Code Phase
1. function test(){...}
   -> Already stored in memory
   -> Skip

2. test()
   -> Create Function Execution Context
   -> Run console.log("xxxx")

Output:
xxxx
2. Const Arrow Function
const test = () => {
    console.log("xxxx");
}

test();
Memory Phase

const behaves like variable declarations.

Global Execution Context

Memory Phase
------------------------
test ---> <uninitialized>

The function body is NOT assigned yet.

Code Phase

Line 1:

const test = () => {
    console.log("xxxx");
}

Now the function object is created and assigned.

test ---> () => {
            console.log("xxxx");
         }

Line 2:

test();

Creates a new Function Execution Context.

Function Execution Context

Code Phase
------------------------
console.log("xxxx")

Output:
xxxx
ASCII Diagram
const test = () => {
    console.log("xxxx");
}

test();
Memory Phase
Global Execution Context
--------------------------------

test  ---> uninitialized
Code Phase
Line 1

test  ---> () => {
             console.log("xxxx");
          }
Line 2

test()
  |
  v

Function Execution Context
--------------------------------

console.log("xxxx")

Output:
xxxx
Easy Rule for Interviews
function test() {}

✅ Memory Phase stores full function.

test ---> function(){...}
const test = () => {}

❌ Memory Phase does NOT store function body.

test ---> uninitialized

✅ Code Phase creates and assigns the function.

test ---> () => {...}

This is why a function declaration can be called before it appears in the code (hoisting), but a const arrow function cannot.