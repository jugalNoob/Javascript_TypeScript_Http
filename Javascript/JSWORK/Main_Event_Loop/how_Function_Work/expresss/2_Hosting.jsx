Very simple:

one();

var one = function () {
    let a = 10;
    console.log(a);
};

JavaScript first does:

Memory Phase
----------------

one = undefined

Then code starts:

Code Phase
----------------

one()
  |
  v
one is undefined
  |
  v
Can undefined be called
like a function?
  |
  v
 NO ❌
  |
  v
TypeError:
one is not a function

Think of it like a box:

Memory Phase

+-------------------+
| one               |
|                   |
| value: undefined  |
+-------------------+

Then you say:

one()

JavaScript checks the box:

one
 ↓
undefined
 ↓
"Where is the function?"
 ↓
There is no function yet ❌

So the error happens before JavaScript reaches:

var one = function () { ... };

Easy rule:

var one = function(){...}

Memory Phase  → one = undefined
Code Phase    → one = function(){...}

Therefore, call one() after the function is assigned, not before.