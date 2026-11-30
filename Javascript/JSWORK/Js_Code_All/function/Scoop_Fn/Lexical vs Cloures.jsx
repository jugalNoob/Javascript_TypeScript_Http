
| Concept           | Meaning                                                                                            | Lifetime                                |
| ----------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------- |
| **Lexical Scope** | Where variables are accessible based on where code is written                                      | Fixed at code creation                  |
| **Closure**       | A function remembering variables from its lexical scope even after the outer function has finished | Persists as long as the function exists |




1. Lexical Scope

JavaScript determines variable access from the code structure (where functions are written).

const name = "Jugal";

function outer() {
  console.log(name);
}

outer();

Output:

Jugal

Why?

Because outer() is written inside the scope where name exists.

This is lexical scope.

Think:

Global Scope
 └── outer()
      └── can access Global variables

The scope chain is decided when the code is written, not when it runs.


2. Closure

A closure happens when a function remembers variables from its lexical scope after the outer function has completed.

function outer() {
  let count = 0;

  return function inner() {
    count++;
    return count;
  };
}

const fn = outer();

console.log(fn()); // 1
console.log(fn()); // 2
console.log(fn()); // 3

Output:

1
2
3

Normally outer() has finished executing.

Yet inner() still accesses count.

That's a closure.

Visual Difference
Lexical Scope
let a = 10;

function test() {
  console.log(a);
}
Global
 ├── a = 10
 └── test()
      └── accesses a

Only describes where variables can be found.

Closure
function test() {
  let a = 10;

  return function () {
    console.log(a);
  };
}

const fn = test();
test()
 ├── a = 10
 └── returned function
        ↓
 remembers a

The returned function keeps a alive.

Interview Definition

Lexical Scope

The rule that determines variable access based on where functions and variables are declared in the source code.

Closure

A function bundled together with references to its surrounding lexical environment, allowing it to remember variables after the outer function has finished execution.

Easy Memory Trick
Lexical Scope
= Where can I access variables?

Closure
= How can I still remember variables later?

Or:

Lexical Scope creates the relationship.
Closure preserves the relationship.