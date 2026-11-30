Why doesn't it throw an error?

Because var is hoisted.

JavaScript behaves roughly like:

var x;          // hoisted

console.log(x); // undefined

x = 10;

Output:

undefined
If it was let
console.log(x);

let x = 10;

Output:

ReferenceError
Cannot access 'x' before initialization

because let and const are hoisted differently (Temporal Dead Zone).

So your diagram's idea is:

Memory Phase
-------------
x = undefined

Code Phase
-------------
console.log(x)
↓
undefined

x = 10

and that explanation is correct for var x = 10. ✅




MEMORY PHASE                 CODE EXECUTION PHASE
────────────                 ────────────────────

x = undefined                console.log(x)
                                  ↓
                             prints undefined

                             x = 10
                                  ↓
                             memory updated

                             x = 10