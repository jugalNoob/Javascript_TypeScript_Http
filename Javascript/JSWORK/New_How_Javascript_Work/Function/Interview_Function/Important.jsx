Interview Question 1

Q: Why does this work?

test();

function test() {
  console.log("Hello");
}

A:
Because normal functions are fully hoisted.

Memory Phase:

test -> function

Code Phase:

test(); // Works

Output:

Hello
Interview Question 2

Q: Why does this fail?

test();

const test = () => {
  console.log("Hello");
};

A:
const is hoisted but initialized later.

Memory Phase:

test -> uninitialized

Code Phase:

test();

Output:

ReferenceError:
Cannot access 'test' before initialization
Interview Question 3

Q: Is const hoisted?

A: Yes.

function -> hoisted with complete function
const -> hoisted as uninitialized
let -> hoisted as uninitialized
Interview Question 4

Q: What is stored in memory for a normal function?

function test() {}

A:

Memory:

test -> complete function
Interview Question 5

Q: What is stored in memory for an arrow function?

const test = () => {};

A:

Memory:

test -> uninitialized
Interview Question 6

Q: When is a Function Execution Context created?

function test() {
  console.log("Hello");
}

test();

A:

When test() is called.

Global Execution Context
        ↓
Function Execution Context (test)

After execution:

Function Execution Context removed
Interview Question 7

Q: Does declaring a function create a new Execution Context?

function test() {}

A: No.

Only memory allocation happens.

Memory Phase:
test -> function

No Function Execution Context yet.

Interview Question 8

Q: When is a new Execution Context created?

A:

When the function is invoked.

test();

creates

Function Execution Context
Interview Question 9

Q: What is the output?

console.log(a);

var a = 10;

A:

Memory:

a -> undefined

Output:

undefined
Interview Question 10

Q: What is the output?

console.log(a);

let a = 10;

A:

Memory:

a -> uninitialized

Output:

ReferenceError
One-Line Interview Summary
Type	Memory Phase	Before Declaration
function test(){}	Complete Function	✅ Works
var a	undefined	✅ Works
let a	uninitialized	❌ Error
const a	uninitialized	❌ Error
const test=()=>{}	uninitialized	❌ Error