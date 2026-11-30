Important correction

You wrote:

console.log(x)
print temporary dead zone

Actually, console.log(x) does not print "Temporary Dead Zone".

It throws an error:

ReferenceError
Cannot access 'x' before initialization

TDZ is the reason for the error, not the output.

Correct diagram
Global Execution Context

--------------------------------
|                              |
Memory Phase              Code Phase
|                              |
x = <uninitialized>      console.log(x)
(TDZ)                          |
                               ↓
                     ReferenceError
                     Cannot access 'x'
                     before initialization

(let x = 10 never executes)
Difference between var and let
console.log(x);
var x = 10;

Output:

undefined

because Memory Phase:

x = undefined
console.log(x);
let x = 10;

Output:

ReferenceError

because Memory Phase:

x = <uninitialized>

(TDZ)

So your understanding of TDZ is correct; just remember TDZ causes a ReferenceError—it is not something that gets printed. ✅#




::::::::::::::::::::::: 0-------------------->>
</uninitialized>
For let:

console.log(x);

let x = 10;

Memory Phase:

x = <uninitialized>

This means:

Memory exists ✅
Value does NOT exist ❌
Access not allowed ❌

So when JavaScript executes:

console.log(x);

it immediately throws:

ReferenceError:
Cannot access 'x' before initialization

Think of it like this:

var
Memory Box
┌─────┐
│undefined│
└─────┘

Access allowed ✅
let / const
Memory Box
┌─────┐
│ ??? │
└─────┘

Access blocked ❌
(TDZ)

After JavaScript reaches:

let x = 10;

the box becomes:

┌─────┐
│ 10  │
└─────┘

Access allowed ✅
Interview Answer

var is initialized with undefined during the Memory Phase, so it can be accessed before assignment. let and const are hoisted too, but they remain uninitialized in the Temporal Dead Zone (TDZ). Accessing them before initialization throws a ReferenceError.