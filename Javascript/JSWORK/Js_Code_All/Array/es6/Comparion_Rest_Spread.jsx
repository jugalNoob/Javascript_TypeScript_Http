| Feature      | Spread                          | Rest                   |
| ------------ | ------------------------------- | ---------------------- |
| Purpose      | Expand values                   | Collect values         |
| Direction    | Array → values                  | Values → array         |
| Common place | Function calls, arrays, objects | Function parameters    |
| Example      | `fn(...arr)`                    | `function fn(...args)` |


Golden Rule
Spread (...)
OPEN the array/object

Rest (...)
COLLECT into an array

Think:

Spread  = unpack 📦
Rest    = pack 📦

That's the simplest way to remember the difference.


The confusing part is that both use ..., but they do opposite jobs.

Easy Comparison
🔥 Spread Operator
let arr = [1, 2, 3];

console.log(...arr);
What happens?
...arr

opens the array:

1, 2, 3

So JavaScript sees:

console.log(1, 2, 3);

Output:

1 2 3
Memory Trick
Spread = OPEN the box 📦
🔥 Rest Operator
function test(...args) {
  console.log(args);
}

test(1, 2, 3);
What happens?

JavaScript collects:

1
2
3

into one array:

[1, 2, 3]

Output:

[1, 2, 3]
Memory Trick
Rest = PACK into a box 📦
Side-by-Side
Spread
let arr = [1,2,3];

console.log(...arr);

Flow:

[1,2,3]
   ↓
1,2,3
Rest
function test(...args) {}

test(1,2,3);

Flow:

1,2,3
   ↓
[1,2,3]
Real Example
Spread
let a = [1,2];
let b = [3,4];

console.log([...a, ...b]);

Output:

[1,2,3,4]

Because:

[1,2,3,4]

is created from:

[
  ...a,
  ...b
]

↓

[
  1,2,
  3,4
]
Rest
function sum(...nums) {
  console.log(nums);
}

sum(1,2,3,4);

Output:

[1,2,3,4]

Because all arguments are collected into nums.

Interview Trick
function test(...args) {
  console.log(args);
}

test(...[1,2,3]);
Step 1 (Spread)
...[1,2,3]

becomes:

1,2,3

So:

test(1,2,3);
Step 2 (Rest)
...args

collects them:

[1,2,3]

Output:

[1,2,3]

This example uses spread and rest together.