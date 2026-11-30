function test(a=100,b=100){

    return a  + b
}

console.log(test(10 , undefined))

console.log(test(10 , ))
console.log(test(10 , null))
console.log(10 +null) /// 10 + beacuse null is 0 


::::::::::::::::: --------------------------------------->>>




function name(){} // function named "name"
let names = name(); // assign the SAME function into another variable
let name1=name

console.log(names === name); 
console.log(names === name()); 
console.log(name1 === name)




🧠 First, understand this line
function name() {}


👉 This defines a function
👉 BUT it does not return itself

So:

name()  // calls function → returns undefined

🔍 Now step-by-step
function name() {}

let names = name();   // ❌ calling function
let name1 = name;     // ✅ referencing function

🔥 Evaluate each comparison
✅ 1.
console.log(names === name);


👉 names = name() → undefined

👉 name → function reference

So:

undefined === function → false


✔ Output:

false

✅ 2.
console.log(names === name());


👉 names = undefined
👉 name() = undefined

So:

undefined === undefined → true


✔ Output:

true

✅ 3.
console.log(name1 === name)


👉 name1 = name (same reference)

So:

function === same function → true


✔ Output:

true

💥 Final Output
false
true
true



| Expression | Meaning                                                 |
| ---------- | ------------------------------------------------------- |
| `name`     | function reference                                      |
| `name()`   | function execution (returns undefined unless specified) |




🔥 One-line rule

👉 Without () → function itself
👉 With () → function result

⚡ Visual Understanding
name        → [Function Object]
name()      → undefined
name1       → [Same Function Object]
names       → undefined






🧠 Interview Trick (next level)

If you change function:

function name() {
  return name;
}


Now:

let names = name();

console.log(names === name); // true


👉 Because now it returns itself


::::::::::::::::::: ------------------------------>>>



🧠 Part 1: Two functions with same name
function name(){ console.log('jugal') }
function name(){ console.log('karan') }

name()

👉 What happens?
In JavaScript, function declarations are hoisted
If multiple functions have the same name → last one wins

So effectively JS sees:

function name(){ console.log('karan') }


✔ Output:

karan

🔍 Next lines
console.log(name === name)


👉 Same function reference compared with itself

✔ Output:

true

console.log(name() === name())

Step-by-step:
name() → prints "karan" → returns undefined
name() → prints "karan" → returns undefined

So:

undefined === undefined → true


✔ Output:

karan
karan
true
::::::::::::::::::::::::---->>


🧠 Part 2: Different functions
function name1(){}
function name2(){}

console.log(name1 === name2)

👉 What happens?
name1 and name2 are two different function objects

Even if they look identical:

function() {}
function() {}


👉 They are stored at different memory locations

So:

name1 === name2 → false


✔ Output:

false

💥 Final Output Summary
karan
true
karan
karan
true
false

🧠 Important Concepts (VERY IMPORTANT)
✅ 1. Function redeclaration (not true “override”)
Last declaration wins
Happens due to hoisting
✅ 2. Function comparison