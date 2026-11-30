Here are some tricky JavaScript 
function interview questions from
 basic to advanced.

1. Function Hoisting
test();

function test() {
  console.log("Hello");
}
Output
Hello

Because function declarations are hoisted.

2. Function Expression Hoisting


test();

const test = function() {

  console.log("Hello");

};


Output

ReferenceError

const is in the Temporal Dead Zone.

3. Return vs Console

Think of it like this:

Call function
      │
      ▼
Run code inside function
      │
      ▼
return value
      │
      ▼
Caller receives the value

So in your example:

console.log("juga") → Work inside the function.
return a → Sends "ki" outside th

Output

Hello

undefined

console.log() returns undefined.


::: Arguments  ::::::::::::
test("A", "B", "C")
        │
        ▼
arguments
0 → "A"
1 → "B"
2 → "C"
length → 3

Think of arguments as a bag containing everything 
passed to the function.

Example 2: Multiple arguments

function test(a) {
    return arguments;
}

console.log(test("Hello", 10, true));


4. Arguments Object

function test(a, b) {
  console.log(arguments[0]);
}

test(10, 20);
Output
10


. Arrow Function Arguments


const test = () => {
  console.log(arguments);
};

test(10, 20);
Output
ReferenceError

Arrow functions don't have their own arguments.

6. Function Length


function test(a, b, c) {}

console.log(test.length);
Output
3

length = number of parameters.

7. Function Name


function test() {}

console.log(test.name);
Output


test


8. Duplicate Parameters


function test(a, a) {
  console.log(a);
}

test(10, 20);



const test = (a,a) => {  
Duplicate parameter name not 
allowed in this context

  console.log(a,a)
};

test(10, 20);
Output (non-strict mode)
20

Last parameter wins.



9. Closure


function outer() {

  let count = 0;



  return function() {
    return ++count;
  };
}

const fn = outer();

console.log(fn());
console.log(fn());
Output
1
2

Closure remembers count.

10. setTimeout with var

es, that's the key idea.

Using var
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 0);
}

Output:

3
3
3
Why?

var is function-scoped, not block-scoped.

The loop finishes first:

i = 0
i = 1
i = 2
i = 3  // loop ends

Then the setTimeout callbacks run.

All callbacks look at the same i variable, whose value is now 3.

Callback 1 -> i = 3
Callback 2 -> i = 3
Callback 3 -> i = 3
Using let
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i);
  }, 0);
}

Output:

0
1
2
Why?

let is block-scoped.

For each loop iteration, JavaScript creates a new binding:

Iteration 1 -> i = 0
Iteration 2 -> i = 1
Iteration 3 -> i = 2

The callbacks remember their own i.

Callback 1 -> 0
Callback 2 -> 1
Callback 3 -> 2
Easy Interview Rule
var  -> function scoped
let  -> block scoped
const -> block scoped

Example:

{
  var a = 10;
  let b = 20;
  const c = 30;
}

console.log(a); // 10
console.log(b); // ReferenceError
console.log(c); // ReferenceError

a is accessible outside because var ignores the block {}.

b and c exist only inside the block.

How to make var print 0 1 2

Use an IIFE (Immediately Invoked Function Expression):

for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => {
      console.log(j);
    }, 0);
  })(i);
}

Output:

0
1
2

The IIFE creates a new variable j for each iteration, similar to what let does automatically.