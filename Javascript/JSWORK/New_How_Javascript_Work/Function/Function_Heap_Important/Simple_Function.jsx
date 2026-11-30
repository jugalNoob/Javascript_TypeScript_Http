es. For interviews, explain it like this:

function test() {
    console.log("jugalsharma");
}

test();
1. Code Phase (Creation Phase)

When JavaScript loads the file:

function test() {
    console.log("jugalsharma");
}

JS creates the function object.

Memory Phase

Memory is allocated.

Memory
---------------------
test  ---> 0x100

test variable stores a reference/address.

Heap Memory

Actual function code is stored in heap memory.

Heap Memory
---------------------
0x100
function test() {
    console.log("jugalsharma");
}

So:

Memory Variable     Heap Memory
test ----------->   function test(){...}
      0x100
2. Execution Phase

When:

test();

JavaScript looks up test.

test ---> 0x100

Then goes to heap memory address 0x100.

Creates an Execution Context on the Call Stack.

Call Stack
----------------
test()
----------------
Global()

Runs:

console.log("jugalsharma");

Output:

jugalsharma
3. Function Exit

After execution finishes:

function test() {
    console.log("jugalsharma");
}

The execution context is removed from the Call Stack.

Call Stack
----------------
Global()

But the function is still in memory.

Memory
----------------
test ---> 0x100

Heap
----------------
0x100
function test(){...}

Because test still references it.

Interview Answer (Short)

Code Phase

JS scans the code.
Creates function objects.

Memory Phase

Variables and function references are allocated.
Example: test -> 0x100.

Heap Memory

Actual function object is stored.
Example:
function test() {
   console.log("jugalsharma");
}

stored at address 0x100.

Execution Phase

test() creates a new execution context.
Added to Call Stack.
Function code runs.

Function Exit

Execution context is removed from Call Stack.
Function remains in Heap Memory until no reference points to it and Garbage Collector removes it.

ASCII diagram:

              MEMORY
      ---------------------
      test  ----> 0x100
      ---------------------

                |
                v

           HEAP MEMORY
      ---------------------
      0x100
      function test() {
          console.log("jugalsharma");
      }
      ---------------------

                |
             test()

                v

           CALL STACK
      ---------------------
      test()
      Global()
      ---------------------

Function finishes

           CALL STACK
      ---------------------
      Global()
      ---------------------

This is the level of explanation typically expected in a Node.js or JavaScript interview.