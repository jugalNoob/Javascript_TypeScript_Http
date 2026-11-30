ASCII Diagram
Code
-------------------
let x = 10;
let b = 20;

console.log(x + b);
Global Execution Context

+----------------------+
|    Memory Phase      |
+----------------------+

x = <uninitialized>
b = <uninitialized>
+----------------------+
|     Code Phase       |
+----------------------+

1) let x = 10

x = 10
b = <uninitialized>


2) let b = 20

x = 10
b = 20


3) console.log(x+b)

x ----> 10
b ----> 20

10 + 20
   |
   v
  30

Output: 30