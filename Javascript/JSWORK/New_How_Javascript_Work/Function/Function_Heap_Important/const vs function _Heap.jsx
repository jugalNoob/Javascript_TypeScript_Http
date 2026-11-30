You are confused because both function declaration and const function eventually end up as function objects in memory, but the timing is different.

1. Function Declaration
function test() {
  console.log("jugal");
}

test();
Memory Phase

JavaScript creates the function object immediately.

Heap Memory
------------
0x100 -> function test(){...}

Global Memory
------------
test ---> 0x100

So you can call it even before its line appears:

test(); // Works

function test() {
  console.log("jugal");
}

This is called hoisting.

2. Const Function Expression
const test = () => {
  console.log("jugal");
};

test();
Memory Phase
Global Memory
------------
test ---> <uninitialized> (TDZ)

Heap Memory
------------
empty

JavaScript knows test exists, but it is not initialized yet.

Code Phase

When execution reaches:

const test = () => {
  console.log("jugal");
};

JavaScript:

Step 1: Creates function object

Heap Memory
------------
0x100 -> () => {
  console.log("jugal");
}

Step 2: Assigns reference

Global Memory
------------
test ---> 0x100

Now:

test(); // Works
Interview Shortcut
Function Declaration
function test(){}

Memory Phase:

Heap
0x100 -> function

Memory
test ---> 0x100

Already ready to use.

Const Function
const test = () => {}

Memory Phase:

test ---> TDZ

Code Phase:

Heap
0x100 -> function

Memory
test ---> 0x100
Why are you confused?

Because after execution finishes, both look almost the same:

Heap
0x100 -> function code

Memory
test ---> 0x100

The difference is when the reference is created:

Type	Memory Phase	Code Phase
function test(){}	test -> 0x100	Execute body when called
const test = () => {}	test -> TDZ	Create function object and assign test -> 0x100