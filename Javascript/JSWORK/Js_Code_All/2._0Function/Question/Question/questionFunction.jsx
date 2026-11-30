Function Declaration

A normal function created using the function keyword.


function add(a, b) {
  return a + b;
}


Can be called before it is written because it is hoisted.


add(2, 3);

function add(a, b) {
  return a + b;
}

::-::
Function Expression

A function stored inside a variable.

const add = function(a, b) {
  return a + b;
};

Cannot be called before it is defined.



add(2, 3); // Error



const add = function(a, b) {
  return a + b;
};


::--::

Arrow Function


Shorter way to write a function.

const add = (a, b) => a + b;

Uses this from the parent scope.

:::
Commonly used in callbacks.

users.map(user => user.name);


Interview Answer

Function Declaration: Can be called before definition.

Function Expression: Function stored in a variable.

Arrow Function: Short syntax and uses parent's this.

console.log() vs return

console.log() prints a value.

console.log("Hello");

return sends a value back from a function.

function add(a, b) {
  return a + b;
}

console.log() is mainly for debugging.

return is used in actual program logic.

Interview Answer

console.log() prints data.

return sends data back and ends the function.

Declaration vs Expression

A declaration defines something.

function greet() {}

let age;

An expression produces a value.

5 + 10

"a" + "b"

true && false
Interview Answer

Declaration defines something.

Expression produces a value.

Callback Function

A function passed to another function.

function greet(name) {
  console.log(name);
}

function test(cb) {
  cb("Jugal");
}

test(greet);

:-:-:

Interview Answer

A callback is a function passed as
 an argument to another function.


Higher Order Function (HOF)

A function that takes another 
function as an argument or returns a function.

function outer() {
  return function() {
    console.log("Hello");
  };
}


function run(fn) {
  fn();
}


Interview Answer

A Higher Order Function takes a
 function or returns a function.
 

Closure

A function remembers variables from its outer scope.

function outer() {
  let count = 0;

  return function() {
    count++;
    return count;
  };
}

const fn = outer();

console.log(fn()); // 1
console.log(fn()); // 2

Even after outer() finishes, count is remembered.

Interview Answer

Closure means an inner function remembers variables from its outer function after the outer function has finished.

Easy Memory:

Closure = Memory
Scope

Global Scope:

let name = "Jugal";

Accessible everywhere.

Local Scope:

function test() {
  let age = 20;
}

Accessible only inside the function.

Block Scope:

if (true) {
  let x = 10;
}

Accessible only inside {}.

Lexical Scope:

let a = 10;

function outer() {
  function inner() {
    console.log(a);
  }
}

Inner function can access outer variables.

Interview Answer

Global Scope = Everywhere.

Local Scope = Inside function.

Block Scope = Inside {}.

Lexical Scope = Inner function can access outer variables.

Scope vs Hoisting

Scope decides where a variable can be used.

function test() {
  let age = 20;
}

console.log(age); // Error

Hoisting decides when declarations become available.

greet();

function greet() {
  console.log("Hello");
}
Interview Answer

Scope = Where variables can be accessed.

Hoisting = JavaScript moves declarations to the top before execution.

Lexical Scope vs Closure

Lexical Scope:

let a = 10;

function test() {
  console.log(a);
}

Closure:

function outer() {
  let a = 10;

  return function() {
    console.log(a);
  };
}
Interview Answer

Lexical Scope = Access variables.

Closure = Remember variables.

Easy Memory

Lexical Scope = Access

Closure = Access + Memory
Async vs Delay

Delay means wait for some time.

setTimeout(() => {
  console.log("Hello");
}, 2000);

Async means JavaScript continues other work while waiting.

async function getData() {
  const data = await fetch("/api");
}
Interview Answer

Delay = Wait for time.

Async = Do not block JavaScript while waiting.

Callback Hell

Too many nested callbacks.

getUser(function() {

  getOrders(function() {

    getPayment(function() {

      getInvoice(function() {

      });

    });

  });

});

Problems:

Hard to read
Hard to debug
Hard error handling

Solutions:

Promise
async/await
Interview Answer

Callback Hell is a situation where callbacks are nested inside callbacks, making code difficult to read, maintain, and debug. Promises and async/await solve this problem.