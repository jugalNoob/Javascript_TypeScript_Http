console.log(Array.isArray(arguments));
console.log(Array.isArray(args));

arguments → array-like object



...rest   → real Array

Q11 — Hard
function test(a, b, ...rest) {
    console.log(a);
    console.log(b);
    console.log(rest);
}


test(10, 20, 30, 40, 50);
// first argument  → a
// second argument → b
// remaining       → rest array


function test(...rest,a, b) {
    console.log(a);
    console.log(b);
    console.log(rest);
}


test(10, 20, 30, 40, 50);

If ...rest comes first, JavaScript doesn't know:

rest → ?
a    → ?
b    → ?

Should it be:

rest = [10, 20, 30]
a = 40
b = 50

or:

rest = [10]
a = 20
b = 30


Output?

🔥 Level 5 — arguments
Q12


function test(a, b) {
    console.log(arguments);
}

test(10, 20, 30, 40);
Exactly. arguments is an array-like
 object, not a real array.

arguments[0] → 10
arguments[1] → 20
arguments[2] → 30
arguments[3] → 40


How many values are inside arguments?

Q13 — Very tricky
function test(a, b) {
    console.log(arguments[0]);
    console.log(arguments[2]);
}

test(10, 20, 30);

Output?

Q14


const test = (...args) => {
    console.log(arguments);
};

test(10, 20);

What happens?

Hint: Arrow functions don't
 have their own arguments.

 ❌ Why doesn't arguments work?

Arrow functions do not have 
their own arguments object.

const test = (...args) => {
    console.log(arguments);
};

The arguments here comes from the outside 
scope (if one exists). It does not belong to test.



🔥 Level 6 — Function expressions
Q15
sayHello();

let sayHello = function () {
    console.log("Hello");
};


sayHello();

var sayHello = function () {
    console.log("Hello");
};
sayHellop()
var sayHellop = function () {
    console.log("Hello");
};

This does not work because sayHello is a
 variable declared with var.

function declaration
→ can call before declaration ✅

function expression
→ cannot call before assignment ❌



Does this work?

Q16
sayHello();

function sayHello() {
    console.log("Hello");
}

Why is this different from Q15?

💀 Level 7 — Hoisting
Q17
console.log(a);

var a = 10;

A variable declared with var is available
 anywhere inside the function 
 where it was declared.


Output?

Q18
console.log(a);

let a = 10;

What happens?

Q19 — Hard


test();

var test = function () {
    console.log("Hello");
};


It is a function expression
 stored in a var variable.

test();

var test = function () {
    console.log("Hello");
};

var test = function() {} 
    → Function Expression ❌ before assignment


What happens?

Q20
test();

function test() {
    console.log("Hello");
}

What happens?





let test=function main(){

}


test → stores the function
main → function's own name

