What is a const function?

There is no special thing called a "const 
function" in JavaScript.

It means a function is stored in a variable 
declared with const.

const greet = function () {
    console.log("Hello");
};

greet();

Or with an arrow function:

const greet = () => {
    console.log("Hello");
};

Here:

greet is a constant variable.

The function itself is not constant.

You cannot reassign greet to something else.

const greet = () => console.log("Hi");

greet(); // ✅

greet = 10; // ❌ Error


q what is between  function vs const ? 


::::::::::::::::  vs ::::::::::::::::::::: 

Function Declaration vs const Function
1. Function Declaration
function test() {
    console.log("Hello");
}
Has its own name.
Can be called before it is written (hoisting).
test(); // ✅

function test() {
    console.log("Hello");
}
2. const Function
const test = function () {
    console.log("Hello");
};

test();

or

const test = () => {
    console.log("Hello");
};
Function is stored in a const variable.
Cannot call it before it is declared.
test(); // ❌ Error

const test = () => {
    console.log("Hello");
};
Simple Difference
