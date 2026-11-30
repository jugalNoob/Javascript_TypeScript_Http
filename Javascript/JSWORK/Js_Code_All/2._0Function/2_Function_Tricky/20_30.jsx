🔥 Level 8 — Scope
Q21
let x = 10;

function test() {
    let x = 20;
    console.log(x);
}

test();

console.log(x);

1. Look in current scope
        ↓
2. If not found, look outside
        ↓
3. Continue toward global scope


Output?

Q22
let x = 10;

function test() {
    x = 20;
}

test();

console.log(x);

What happens?

Q23 — Tricky

let x = 10;

function test() {
    let x = 20;

    function inner() { // inner function check outer 
    // value if out not not then check 
    // out of ffunction
        console.log(x);
    }

    inner();
}

test();

Global
  x = 10
    ↓
test()
  x = 20
    ↓
inner()
  console.log(x)



  ::: 2 . 2

  What about global x = 10?

It doesn't reach the global x,
 because it already found x = 20 inside test().

If you remove the inner x:

let x = 10;

function test() {

    function inner() {
        console.log(x);
    }

    inner();
}

test();

Now:

inner → x? ❌
   ↓
test → x? ❌
   ↓
global → x? ✅
   ↓
10

Output:

10


Current function
      ↓
Parent function
      ↓
Parent's parent
      ↓
Global



Which x does inner() use?

💀 Level 9 — Closure


⭐ Simple definition

Closure = An inner function remembers 
variables from its outer function even
after the outer function has finished.


Q24
JavaScript enters:

function main() {
    let x = 0;

    return function cl() {
        return x++;
    };
}

cl needs x, so cl keeps access to x.

Think:

main()
  │
  ├── x = 0
  │
  └── cl()
       │
       └── remembers/accesses x

Then:

let a = main();

main() finishes, but:

x = 0
 ↑
 │
cl remembers/accesses x

So x stays available.

Then:

a();

runs cl():

cl()
 ↓
find x
 ↓
x = 0
 ↓
return x++
 ↓
return 0
 ↓
x becomes 1

Second:

a();
cl()
 ↓
find remembered x
 ↓
x = 1
 ↓
return 1
 ↓
x becomes 2
The simplest definition

Closure means an inner function remembers/accesses
 variables from its outer function
  even after the outer function has finished.

Output?


Q 25 

10. Another important example

You can create two different closures:

function main() {
    let x = 0;

    return function () {
        return x++;
    };
}

let a = main();
let b = main();

console.log(a());
console.log(a());

console.log(b());
console.log(b());

Output:

0
1
0
1

Why?

a has its own x:

a → x = 0

b has another x:

b → x = 0

They don't share the same x.

Think:

a
 ↓
┌─────────┐
│ x = 0   │
└─────────┘

b
 ↓
┌─────────┐
│ x = 0   │
└─────────┘

So each function gets its own private state.

Q25 — Very important

function outer() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

let a = outer();
let b = outer();

a();
a();
b();
a();
b();

Predict the output.

Key question: Do a 

and b share the same count?

🔥 Level 10 — Callback functions


Q26
function greet(name, callback) {
    callback(name);
}

greet("Jugal", function (name) {
    console.log("Hello", name);
});



::: CallBack 

🧠 Simple definition

Callback = a function passed as an
 argument to another function,
  which can then call it.

  Why is it called callback?

Because you give a function to
 another function, and the
 other function calls it later.

Your test1 is the callback function.






Which function is the callback?

Q27
function calculate(a, b, callback) {
    return callback(a, b);
}

let result = calculate(10, 20, (a, b) => a + b);
console.log(result);

console.log(
    calculate(10, 20, (a, b) => a + b)
);

calculate()
   ↓
10, 20
   ↓
callback(10, 20)
   ↓
10 + 20
   ↓
30
   ↓
console.log(30)

Output?

Q28 — Hard

function calculate(a, b, callback) {
    return callback(a, b);
}

console.log(
    calculate(10, 20, (a, b) => a * b)
);

Output?

🔥 Level 11 — Higher-order functions
Q29
function multiply(x) {
    return function (y) {
        return x * y;
    };
}

let double = multiply(2);

console.log(double(5));

How does this work?

Q30 — Hard
function create(prefix) {
    return function (name) {
        return prefix + " " + name;
    };
}

let hello = create("Hello");

console.log(hello("Jugal"));
console.log(hello("Rahul"));

What does hello remember?