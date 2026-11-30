🟢 Level 1 — Function basics
Q1
function test() {
    console.log("A");
}

test();

What is the output?

Q2

function add(a, b) {
    return a + b;
}

console.log(add(10, 20));

What is returned?

Q3 — Tricky
function test() {
    return;
    console.log("Hello");
}

console.log(test());

So don't put the returned
 value on the next line after return.


.1Because there is a line break
 immediately after return,
  JavaScript automatically inserts ;.
.2So return; returns undefined.
The function stops immediately.

.3console.log('jugal') is never executed.

Therefore:



What happens?

🔥 Level 2 — Parameters vs arguments
Q4
function add(a, b) {
    console.log(a);
    console.log(b);
}

add(10, 20);

Which are parameters and which are arguments?

➡️ Show value

return

➡️ Send value outside + stop function



Q5

function add(a, b) {
    return a + b;
}

console.log(add(10));


function add(a, b) {
    return a + b;
}

console.log(add(10));
console.log(add(10 ,null));

console.log(10+ null) //null is work 
console.log(10+undefined)

console.log(Number(null)) // 0

What happens to b?

Q6 — Tricky
function add(a, b = 10) {
    return a + b;
}

console.log(add(20));
console.log(add(20, undefined));
console.log(add(20, null));

Predict all three.

💀 Level 3 — Default parameters

Q7

function test(a = 10) {
    console.log(a);
}

test();
test(undefined);
test(null);

1. test()

No value is given.
a = undefined
So JavaScript uses the default:
a = 10
Output:
10
undefined → use default value
null      → don't use default value



Why aren't all three the same?

Q8
function test(a = 10) {
    return a;
}

console.log(test(0));
console.log(test(false));//not check defult value
console.log(test("")); // not checl defult 

Does the default 10 apply?

🔥 Level 4 — Rest parameters


Q9 

function test(a,b) {
    return a + b;
}

console.log(test([] , []))

console.log([] + [])

console.log('' + '')

console.log(0+0)

console.log(Number(''))


function test(a,b) {
    return a + b;
}

console.log(test([] , []))
Important concept

Arrays are objects, but + tries to convert objects to primitive values.
console.log([] + [])
[] + []
 ↓
"" + ""
 ↓
""
console.log('' + '')




Q9
function test(...args) {
    console.log(args);
}

"Take all arguments and put 
them into one array."

So:

test(10, 20, 30);

becomes:

args = [10, 20, 30]

Then:

console.log(args);

prints:

[10, 20, 30]

test(10, 20, 30);

What is args?

Q10
function sum(...numbers) {
    return numbers.reduce((sum, e) => sum + e, 0);
}

console.log(sum(10, 20, 30));

Trace it.


11 . 

function test(a = 10 , b=10) {
return a + b
}

console.log(test()) // this a + b 
console.log(test(undefined))// this is use defualt value
console.log(test(null)) // this is not use default value

function test(a , b=200) {
return a + b
}

console.log(test(10 , 10)) // this a + b 
console.log(test(10 , undefined))// this is use defualt value
console.log(test(10 , null))// this is use defualt value

a = undefined → default 10
b = undefined → default 10

3. test(null)
console.log(test(null));

JavaScript converts null to 0
 during + numeric addition:



 11.::: 

 function test(a = 10 , b=10) {
return a + b
}

console.log(test(null)) // this is not use default value
console.log(test(null ,null)) // this is not use default value

// first 
a = null
b = undefined


//second 
a = null
b = null