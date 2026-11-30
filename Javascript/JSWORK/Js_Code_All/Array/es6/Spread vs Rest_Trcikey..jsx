Here are some tricky JavaScript Spread (...) and Rest (...) interview questions that often confuse developers.

1️⃣ Spread String
console.log(...'JUGAL');

Output:

J U G A L

Because:

...'JUGAL'

becomes:

'J', 'U', 'G', 'A', 'L'
2️⃣ Array vs Spread
console.log([1, 2, 3]);
console.log(...[1, 2, 3]);

Output:

[1,2,3]
1 2 3
3️⃣ Rest Collects Arguments
function test(...args) {
  console.log(args);
}

test(1, 2, 3);

Output:

[1,2,3]
4️⃣ Array Passed as One Argument
function test(...args) {
  console.log(args);
}

test([1,2,3]);

Output:

[[1,2,3]]

Why?

One argument was passed.
That argument is an array.
5️⃣ Spread + Rest Together
function test(...args) {
  console.log(args);
}

test(...[1,2,3]);

Output:

[1,2,3]

Flow:

...[1,2,3]

↓

1,2,3

↓

test(1,2,3)

↓

args = [1,2,3]
6️⃣ Object Spread Override
const a = {
  name: 'Jugal',
  age: 20
};

const b = {
  age: 99
};

console.log({
  ...a,
  ...b
});

Output:

{
  name: 'Jugal',
  age: 99
}

Last value wins.

7️⃣ Reverse Override
console.log({
  ...b,
  ...a
});

Output:

{
  age: 20,
  name: 'Jugal'
}

Again:

Last spread wins.
8️⃣ Empty Rest
function test(...args) {
  console.log(args);
}

test();

Output:

[]
9️⃣ Length Trap
function test(a, b, ...args) {
  console.log(args);
}

test(1,2,3,4,5);

Output:

[3,4,5]

Because:

a = 1
b = 2
args = [3,4,5]
🔟 Array Copy Trap
const a = [1,2,3];

const b = [...a];

b.push(4);

console.log(a);
console.log(b);

Output:

[1,2,3]
[1,2,3,4]

Spread creates a new array.

1️⃣1️⃣ Nested Array Trap
const a = [[1,2]];

const b = [...a];

b[0].push(3);

console.log(a);

Output:

[[1,2,3]]

Why?

Spread is shallow copy, not deep copy.

1️⃣2️⃣ Function Parameters
function add(a,b,c){
  return a+b+c;
}

console.log(
  add(...[10,20,30])
);

Output:

60

Because:

add(10,20,30)
1️⃣3️⃣ Math.max Trick
console.log(
  Math.max(...[10,50,30])
);

Output:

50

Without spread:

Math.max([10,50,30])

Output:

NaN
1️⃣4️⃣ Rest Must Be Last
function test(...a, b) {}

❌ Syntax Error

Rest parameter must be last.

Correct:

function test(a, ...b) {}
1️⃣5️⃣ Most Asked Interview Question
const arr = [1,2,3];

console.log([...arr]);
console.log([arr]);

Output:

[1,2,3]
[[1,2,3]]

Difference:

[...arr]
→ open array and insert elements

[arr]
→ insert entire array as one element
Golden Rule
Spread (...)
ONE array/object
↓
Many values

Rest (...)
Many values
↓
ONE array

This single rule solves about 90% of spread/rest interview questions.