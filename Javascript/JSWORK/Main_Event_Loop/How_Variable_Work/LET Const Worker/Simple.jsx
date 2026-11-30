Yes. With a simple let, JavaScript creates 
the binding during the memory/creation
 phase, but it is not initialized
  with a usable value yet.

Conceptually:

let x = 10;
console.log(x);
Memory Phase
----------------
x = <uninitialized>
    (TDZ)

Code Phase
----------------
let x = 10
   ↓
x becomes 10
   ↓
console.log(x)
   ↓
10

So the flow is:

<uninitialized>  →  10

The <uninitialized> state exists until execution reaches the let x = 10 line. After that line runs, x stores 10. Your diagram is representing exactly that idea.