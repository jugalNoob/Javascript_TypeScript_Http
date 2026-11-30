CODE

function test() {
    console.log("xxxx");
}

test();


=================================================
MEMORY PHASE
=================================================

Global Execution Context

┌─────────────────────────┐
│ test : <function>       │
└─────────────────────────┘


=================================================
CODE PHASE
=================================================

1) test();

Call Stack

┌───────────────┐
│    test()     │
└───────────────┘


2) console.log("xxxx")

Call Stack

┌───────────────┐
│ console.log() │
├───────────────┤
│    test()     │
└───────────────┘

Output:
xxxx


3) Function Finished

Call Stack

(empty)