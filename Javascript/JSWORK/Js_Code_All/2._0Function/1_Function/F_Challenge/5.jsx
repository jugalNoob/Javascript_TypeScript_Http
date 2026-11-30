
function* generatorOne() {
  yield ['a', 'b', 'c'];
}

function* generatorTwo() {
  yield* ['a', 'b', 'c'];
}

const one = generatorOne();
const two = generatorTwo();

console.log(one.next().value);
console.log(two.next().value);



✅ Output
[ 'a', 'b', 'c' ]
'a'

🔍 WHY this happens
1️⃣ yield (generatorOne)
yield ['a', 'b', 'c'];


Yields ONE single value

That value is the entire array

So:

one.next().value
// → ['a', 'b', 'c']

2️⃣ yield* (generatorTwo)
yield* ['a', 'b', 'c'];


yield* delegates iteration

It iterates over the iterable (['a','b','c'])

Yields elements one by one

So first call:

two.next().value
// → 'a'


Next calls would be:

two.next().value // 'b'
two.next().value // 'c'


| Keyword  | Meaning                               |
| -------- | ------------------------------------- |
| `yield`  | Yield a **single value**              |
| `yield*` | Yield **each value from an iterable** |


yield → 📦 (box)

yield* → 📤 (unpack and yield)

00000000000000000000000000000000000000000000000000000::::::::::::::::::::::::::::


 function sum(num1, num2=num1 ) {
  console.log(num1 + num2);
}

sum(10);
sum(10, 5)

console.log(10 + undefined)

✅ Your Code


function sum(num1, num2 = num1) {


  console.log(num1 + num2);
}

sum(10);
sum(10, 5);

🔍 How default parameters work

A default parameter is used only when the argument is undefined.

num2 = num1   // default value

🧪 Call 1: sum(10)
Step-by-step
num1 = 10
num2 = undefined  → default applies → num2 = num1 = 10

Calculation
10 + 10 = 20

Output
20

🧪 Call 2: sum(10, 5)
Step-by-step
num1 = 10
num2 = 5   // provided → default NOT used

Calculation
10 + 5 = 15

Output
15



:::::::::::::::::::::::::::::::::::::::::::::::

Code 1️⃣
var bar = function bar() {}
console.log(bar === bar)

✅ Output
true

🧠 Why?

bar (left side) → variable name

bar (function name) → function’s internal name

Outside the function, both refer to the same function object

So this becomes:

sameFunction === sameFunction


✔ true


Code 2️⃣
var bars = function foo() {}
console.log(bars === foo)

❌ Output
ReferenceError: foo is not defined

🧠 Why does this error happen?

This is a Named Function Expression:

var bars = function foo() {}


Rules:

bars → accessible in outer scope

foo → ❗ ONLY accessible inside the function body

So outside the function:

foo ❌ (not defined)


| Code           | Result  | Reason                  |
| -------------- | ------- | ----------------------- |
| `bar === bar`  | `true`  | Same variable reference |
| `bars === foo` | ❌ Error | `foo` not in scope      |



✅ Case 2: Named function expression (INSIDE same memory)
var bar = function foo() {
  console.log(foo === bar); // true
};
bar();

Why?

Only one function object

foo is an internal alias to the same function

❌ Outside:


:::::::::::::::::::::::::::::::::::::::::::::::::

// function nums(a, b) {
//   if (a > b) console.log('a is bigger');
//   else console.log('b is bigger');
//   return
//   a + b;
// }

// console.log(nums(4, 2));
// console.log(nums(1, 2));



::::::::::::::::::::::::::::::::::::::::::::::::::::



2️⃣ What’s happening here

You created a function expression and assigned it to bar:

var bar = function foo(){};


bar → now holds a reference to the function.

foo is the name of the function only inside its own body.

foo is not available in the outer scope!

::::::::::::::::::: ------------------------>>>

// let one=10//Identifier 'one' has already been declared 

function one(){
    let x=0
    console.log(x)
}

one()

// 3️⃣ Why let one = 10 causes a DIFFERENT error
// let one = 10;
// function one() {}
// ❌ Error:
// Identifier 'one' has already been declared
// Why?
// let is block-scoped
// let cannot redeclare an existing identifier
// Function declarations create identifiers in the same scope
// 👉 JS stops immediately during parsing.

::::::::::::::::::: --------------------------------------->>> #::::::::::::

function test() {
    let x=10
    console.log(x)
}
function test() {
    let x=11
    console.log(x)
}

test()
test()

Because only one function exists in memory — the second one.

What happens?

The second function overrides the first

Only one function exists

Reference points to the latest definition

✔ Same reference
✔ Same memory
❌ First function is lost


🧠 Key Rule (MEMORIZE)

Functions are objects in JavaScript

Same name ❌ does NOT mean same memory

Same reference ✔ means same memory

| Scenario                            | Same Memory?      |
| ----------------------------------- | ----------------- |
| Two function declarations same name | ✔ (last one wins) |
| Two function expressions            | ❌                 |
| Assign same function to variables   | ✔                 |
| Arrow functions created separately  | ❌                 |



/// This is Problem ------------ 
// console.log(sum(5+5))
// 3️⃣ undefined in arithmetic
// 10 + undefined → NaN



const sum1 = function () {console.log('hello')}
const sum1 = function () {console.log('jugal')}

sum1()
sum1()


00000000000000000000000 ---------------------->>


00:::importtant ::::::::

function magic(){
    return x=1,[],{};
}

console.log(magic())

2️⃣ Apply it to your code
return x = 1, [], {};


This is evaluated like this:

| Expression | Evaluated | Returned?    |
| ---------- | --------- | ------------ |
| `x = 1`    | yes       | ❌            |
| `[]`       | yes       | ❌            |
| `{}`       | yes       | ✅ (LAST one) |


0000000000000000000000000000000000000 :::::::::::::::::


1️⃣ Function hoisting + shadowing
var foo = '00';

function showName() {
    foo = 'innerFoo';
    console.log(foo);
    return;
    function foo() {}
}

showName();
console.log(foo);

🔍 What happens?

Inside showName, there is a function declaration function foo(){}

Function declarations are hoisted to the top of their scope

So inside showName, foo becomes a local variable, shadowing the global foo

Execution inside showName:

Local foo exists (because of hoisting)

foo = 'innerFoo' assigns to local foo

console.log(foo) → "innerFoo"

return stops execution (function body below is unreachable, but hoisting already happened)

Outside:

Global foo was never changed

✅ Output
innerFoo
00

🧠 Interview rule:

Function declarations create local variables and are hoisted, even if written after return.

0000000000000000000000000000000000000 :::::::::::::::::::::::::
2️⃣ Function name reassignment
function nameChange(){};
nameChange = 'jugal sharma';
console.log(nameChange);

🔍 What happens?

Function declarations are hoisted

After that, nameChange is just a variable reference

You overwrite it with a string

✅ Output
jugal sharma



🧠 Interview rule:

Function names are variables and can be reassigned.

00000000000000000000000000000000000000000000000

3️⃣ Comma operator trap
function magic(){
    return x = 1, [], {};
}

console.log(magic());

🔍 What happens?

This uses the comma ( , ) operator

The comma operator:

Evaluates all expressions

Returns only the LAST expression

Order:

x = 1 → assigns x (leaks to global if not declared)

[] → evaluated and ignored

{} → evaluated and returned

✅ Output
{}

🧠 Interview rule:

The comma operator always returns the last expression.


000000000000000000000000000000 ::::::::::::::::
4️⃣ Logical NOT and falsy values
function isAdult(age) {
  if (!age)
    return false;
  return age > 18;
}

🔍 Behavior

!age checks falsy values

Falsy values include:

0

undefined

null

NaN

""

false