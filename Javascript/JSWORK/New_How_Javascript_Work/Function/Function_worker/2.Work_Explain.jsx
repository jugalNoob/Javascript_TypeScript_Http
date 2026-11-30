Complete ASCII Flow
GLOBAL EXECUTION CONTEXT
────────────────────────

Memory Phase

test --> <function body>


Code Phase

test()
   │
   ▼

FUNCTION EXECUTION CONTEXT
────────────────────────

Memory Phase

x --> uninitialized


Code Phase

x = 10

x --> 10


console.log(x)

Output: 10


Function Ends
   │
   ▼

Function Context Removed

So the rule is:

Global Memory Phase
    ↓
Store function body

Global Code Phase
    ↓
Function called

New Function Execution Context Created
    ↓
Function Memory Phase
    ↓
Function Code Phase
    ↓
Function Ends
    ↓
Execution Context Removed

This is one of the most important JavaScri




Yes, exactly. You're understanding the idea.

For this code:

function test() {
    let x = 10;
    console.log(x);
}

test();
1. Global Memory Phase

JavaScript first creates the Global Execution Context.

Global Memory

test --> <full function body>

It stores the entire function definition.

test --> {
           let x = 10;
           console.log(x);
         }

Notice:

x

is NOT created yet because x belongs to the function, not the global scope.

2. Global Code Phase

JavaScript executes:

test();

Function is called.

Call Stack

┌─────────┐
│ test()  │
└─────────┘

Now JavaScript creates a new Function Execution Context for test().

3. Function Memory Phase

Before running the function body, JavaScript creates memory for the function.

Function Memory (test)

x --> uninitialized

because:

let x = 10;

uses let.

4. Function Code Phase

Line executes:

let x = 10;
Function Memory

x --> 10

Next:

console.log(x);

Output:

10