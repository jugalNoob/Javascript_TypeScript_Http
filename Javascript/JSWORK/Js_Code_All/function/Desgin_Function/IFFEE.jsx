You are looking at an IIFE (Immediately Invoked Function Expression).

Correct syntax:

(function () {
    console.log('jugal');
})();

or Arrow Function IIFE:

(() => {
    console.log('jugal');
})();
Break it Piece by Piece
(function () {
    console.log('jugal');
})();
( function () { } ) ();
  └──────┬──────┘    │
         │           │
    Function      Call Immediately
Step 1: Function Creation
function () {
    console.log('jugal');
}

Normally this is invalid:

function () {}

Because a function declaration needs a name:

function test() {}
Step 2: Wrap in Parentheses
(function () {
    console.log('jugal');
})

The () tells JavaScript:

Treat this as a function expression, not a function declaration.

function declaration
        │
        ▼
(function(){})
        │
        ▼
function expression
Step 3: Immediate Execution
(function () {
    console.log('jugal');
})();

The last () means:

Create Function
      │
      ▼
(function(){})
      │
      ▼
()
      │
      ▼
Run Immediately
Full Flow
(function () {
    console.log('jugal');
})();
JS Engine
    │
    ▼
Create Function
    │
    ▼
(function(){})
    │
    ▼
Execute Immediately
    │
    ▼
console.log("jugal")
    │
    ▼
Output

jugal
Why Use IIFE?

Before let and const, developers used IIFEs to create a private scope.

Example:

(function () {
    var age = 25;
    console.log(age);
})();

console.log(age);

Output:

25
ReferenceError

Because:

IIFE Scope
 ┌─────────┐
 │ age=25  │
 └─────────┘

Outside
 ┌─────────┐
 │ no age  │
 └─────────┘
IIFE With Parameters
(function(name) {
    console.log(name);
})("Jugal");
Argument
   │
   ▼
"Jugal"

   │
   ▼

Parameter
   │
   ▼
name

Output:

Jugal
Arrow Function IIFE
(() => {
    console.log("jugal");
})();

Breakdown:

()
 │
 ▼
Parameters

=> 
 │
 ▼
Arrow Function

{}
 │
 ▼
Body

()
 │
 ▼
Execute Immediately
Interview Definition
IIFE = Immediately Invoked Function Expression

Immediately  → runs instantly
Invoked      → called/executed
Function     → function
Expression   → function treated as a value
ASCII Diagram
(function(){
   console.log("jugal");
})();
        │
        ▼
┌─────────────────┐
│ Create Function │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Function Object │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Call Immediately│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Print "jugal"   │
└─────────────────┘

This is commonly asked alongside:

Function Declaration
Function Expression
Arrow Function
IIFE
Callback Function
Higher-Order Function
Constructor Function
Generator Function
Async Function
Closure-based Functions

These are the major JavaScript function types interviewers often cover from basic to advanced levels.




//Iffee function(()=>{
console.log('jugal')
})()

