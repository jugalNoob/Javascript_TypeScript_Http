| Comparison | `===`   | `Object.is()` |
| ---------- | ------- | ------------- |
| `10,10`    | ✅ true  | ✅ true        |
| `10,20`    | ❌ false | ❌ false       |
| `NaN,NaN`  | ❌ false | ✅ true        |
| `+0,-0`    | ✅ true  | ❌ false       |

#
console.log(NaN === NaN + 1 + 0 + 1)



What is Object.is()?

Object.is() compares two values and returns:

true

or

false

Syntax:

Object.is(value1, value2)
Basic Example
console.log(Object.is(10, 10));

Output:

true
console.log(Object.is(10, 20));

Output:

false
Why not just use ===?

Most of the time:

Object.is(a, b)

and

a === b

give the same result.

But there are 2 special cases.

1. NaN Comparison

Normally:

console.log(NaN === NaN);

Output:

false

This surprises many people.

With Object.is():

console.log(Object.is(NaN, NaN));

Output:

true
2. +0 and -0

With ===:

console.log(+0 === -0);

Output:

true

With Object.is():

console.log(Object.is(+0, -0));

Output:

false

Because Object.is() treats them as different values.



===  → Normal comparison

Object.is()
       ↓
More accurate comparison
       ↓
Handles:
1. NaN === NaN ✅
2. +0 and -0 are different ✅