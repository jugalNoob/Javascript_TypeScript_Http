When JavaScript sees:

function test() {

}

test();

A lot of things happen internally.

JavaScript Engine Flow
┌─────────────────────────┐
│      JS File Start      │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│   Global Execution      │
│       Context           │
└────────────┬────────────┘
             │
             ▼
      Memory Phase
             │
             ▼
┌─────────────────────────┐
│ test → Function Object  │
└────────────┬────────────┘
             │
             ▼
      Execution Phase
             │
             ▼
┌─────────────────────────┐
│ Encounter: test()       │
└────────────┬────────────┘
             │
             ▼
┌─────────────────────────┐
│ Create New Execution    │
│ Context For test()      │
└────────────┬────────────┘
             │
             ▼
        Call Stack

        ┌───────┐
        │ test  │
        ├───────┤
        │Global │
        └───────┘
             │
             ▼
     Execute Function
             │
             ▼
┌─────────────────────────┐
│ Function Body Empty     │
│ Nothing To Execute      │
└────────────┬────────────┘
             │
             ▼
      Return undefined
             │
             ▼
        Pop Stack

        ┌───────┐
        │Global │
        └───────┘
             │
             ▼
      Program Ends
Memory Creation Phase

Before code runs:

function test(){

}

test();

Engine scans code.

Global Memory

┌─────────────────────┐
│ test : Function {}  │
└─────────────────────┘

Function declarations are fully stored in memory.

Execution Phase

When:

test()

runs:

Call Stack

┌───────────┐
│ test()    │
├───────────┤
│ Global    │
└───────────┘

JavaScript jumps inside function.

Function Execution Context

A new execution context is created.

test Execution Context

┌─────────────────────┐
│ Lexical Environment │
│ Variable Environment│
│ this                │
└─────────────────────┘

Since function is empty:

function test(){

}

No variables.

No code.

Nothing happens.

Return Phase

Every function returns something.

If you don't write:

return value

JavaScript automatically does:

return undefined;

Internally:

test()
   │
   ▼
return undefined
Stack Flow
1. Global Context Created

Stack

┌───────────┐
│ Global    │
└───────────┘


2. test() Called

┌───────────┐
│ test      │
├───────────┤
│ Global    │
└───────────┘


3. test Finished

┌───────────┐
│ Global    │
└───────────┘


4. Global Finished

┌───────────┐
│ Empty     │
└───────────┘



✓ Execution Context
✓ Global Execution Context
✓ Function Execution Context
✓ Memory Creation Phase
✓ Execution Phase
✓ Hoisting
✓ Call Stack
✓ Lexical Environment
✓ Variable Environment
✓ this Keyword
✓ Function Object Creation
✓ Return undefined
✓ Stack Push
✓ Stack Pop
✓ Synchronous Execution
✓ Single Threaded Nature




JS File
   │
   ▼
Parser
   │
   ▼
Global Execution Context
   │
   ▼
Memory Creation
   │
   └── test → Function Object
   │
   ▼
Execution Phase
   │
   └── test()
           │
           ▼
      Function Context
           │
           ▼
     return undefined
           │
           ▼
      Remove Context
           │
           ▼
     Program End