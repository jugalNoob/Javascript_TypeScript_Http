For this code:

one();

var one = function () {
    let a = 10;
    console.log(a);
};

you get:

TypeError: one is not a function

Here is the ASCII flow:

                 GLOBAL EXECUTION CONTEXT
+-------------------------------------------------------+
|                                                       |
|      MEMORY PHASE              CODE PHASE             |
|                                                       |
|      one = undefined           one()                  |
|                                   |                   |
|                                   v                   |
|                           What is inside "one"?        |
|                                   |                   |
|                                   v                   |
|                              undefined                |
|                                   |                   |
|                                   v                   |
|                          undefined()  ❌               |
|                                   |                   |
|                                   v                   |
|                    TypeError: one is not a function   |
|                                                       |
+-------------------------------------------------------+

Why? Because var one is hoisted, but the function assignment is not executed yet.

Your code
--------------------------------

one();                   ← runs FIRST

var one = function () {  ← assignment comes later
    let a = 10;
    console.log(a);
};

During the memory phase:

var one = function(){...}
    |
    v

one = undefined

Then code execution starts:

Step 1

one()
  |
  v
one = undefined
  |
  v
undefined()
  |
  v
❌ TypeError

Execution stops at the error, so JavaScript never reaches:

one = function () {
    let a = 10;
    console.log(a);
};

So this never happens:

one = function(){...}

and the function is never called.

The easiest rule to remember is:

Function Declaration
----------------------------

one();

function one() {}

Memory Phase:
one = whole function ✅

Therefore one() works.


Function Expression with var
----------------------------

one();

var one = function(){};

Memory Phase:
one = undefined ❌

Therefore one() fails.

So var is hoisted as undefined; the function expression itself is assigned only when JavaScript reaches that assignment line.