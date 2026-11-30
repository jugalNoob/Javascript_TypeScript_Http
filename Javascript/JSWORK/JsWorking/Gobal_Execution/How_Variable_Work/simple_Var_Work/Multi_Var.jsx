| Keyword | Memory Phase            |
| ------- | ----------------------- |
| `var`   | `undefined`             |
| `let`   | `<uninitialized>` (TDZ) |
| `const` | `<uninitialized>` (TDZ) |



Memory Phase

For let, JavaScript does not store:

x = undefined ❌
b = undefined ❌

Instead:

x = <uninitialized>
b = <uninitialized>

Both are in the Temporal Dead Zone (TDZ) until their declarations execute.

Code Phase
Line 1
let x = 10;

Now:

x = 10
b = <uninitialized>
Line 2
let b = 20;

Now:

x = 10
b = 20
Line 3
console.log(x);

Output:

10
Line 4
console.log(b);

Output:

20
Correct Diagram
Global Execution Context

Memory Phase
-----------------
x = <uninitialized>
b = <uninitialized>

Code Phase
-----------------
let x = 10
↓
x = 10

let b = 20
↓
b = 20

console.log(x)
↓
10

console.log(b)
↓
20
If it were var
var x = 10;
var b = 20;

Then Memory Phase would be:

x = undefined
b = undefined