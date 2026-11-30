Yes, .every() checks all elements until it finds a failure.

Your code should be:

let data = [10, 20, 30, 40];

let result = data.every(e => e > 5);

console.log(result);
Output
true
Internal working

Array:

[10, 20, 30, 40]

Condition:

e > 5

Checks:

Element	Condition	Result
10	10 > 5	true
20	20 > 5	true
30	30 > 5	true
40	40 > 5	true

Since every element satisfies the condition, .every() returns:

true
Equivalent internal logic
function myEvery(arr, cb) {
  for (let i = 0; i < arr.length; i++) {
    if (!cb(arr[i])) {
      return false; // stop immediately on failure
    }
  }
  return true;
}
Example where it returns false
let data = [10, 20, 3, 40];

console.log(data.every(e => e > 5));

Checks:

10 > 5  => true
20 > 5  => true
3 > 5   => false ❌

As soon as 3 fails, .every() stops and returns:

false

It never checks 40.

Difference between .some() and .every()
let data = [10, 20, 3, 40];

console.log(data.some(e => e > 5));   // true
console.log(data.every(e => e > 5));  // false
Method	Returns true when
.some()	At least one element matches
.every()	All elements match

Interview shortcut:

.some() → behaves like logical OR (||)
.every() → behaves like logical AND (&&)