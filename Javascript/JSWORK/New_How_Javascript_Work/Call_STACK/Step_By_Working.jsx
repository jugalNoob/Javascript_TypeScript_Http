What is Call Stack in JavaScript?

The Call Stack is a stack that keeps track of which function is currently executing.

Think of it like a stack of plates:

New function called → Push onto stack
Function finishes → Pop from stack
Example
function one() {
    two();
}

function two() {
    three();
}

function three() {
    console.log("Jugal");
}

one();
Initial State
Call Stack
-----------
Empty
one() is called
Call Stack
-----------
one()
one() calls two()
Call Stack
-----------
two()
one()
two() calls three()
Call Stack
-----------
three()
two()
one()
three() finishes
Call Stack
-----------
two()
one()
two() finishes
Call Stack
-----------
one()
one() finishes
Call Stack
-----------
Empty
Relation with Memory and Heap
function test() {
    console.log("jugal");
}

test();
Memory Phase
Global Memory
-------------
test ---> 0x100

Heap Memory
-------------
0x100 -> function test(){
            console.log("jugal");
         }

No Call Stack yet.

Code Phase

When:

test();

JavaScript pushes test() into Call Stack.

Call Stack
-------------
test()

JavaScript finds:

test ---> 0x100

Then goes to Heap Memory:

0x100 -> function code

Executes:

console.log("jugal");

Now stack becomes:

Call Stack
-------------
console.log()
test()

After logging:

Call Stack
-------------
test()

Then:

Call Stack
-------------
Empty
Interview Definition

Call Stack is a LIFO (Last In, First Out) data structure used by JavaScript to manage function execution. Whenever a function is called, it is pushed onto the stack, and when it completes, it is removed from the stack.

Easy Formula
Heap Memory = Stores function objects, arrays, objects

Memory (Variables) = Stores references and primitive values

Call Stack = Executes functions

So for:

const test = () => {
    console.log("jugal");
};

test();
Heap      -> Function code
Memory    -> test ---> 0x100
Call Stack -> test() executes the code

A common interview diagram is:

┌──────────────────┐
│   Call Stack     │  ← Executes functions
└──────────────────┘

┌──────────────────┐
│ Global Memory    │  ← Variables & references
└──────────────────┘

┌──────────────────┐
│  Heap Memory     │  ← Objects & function code