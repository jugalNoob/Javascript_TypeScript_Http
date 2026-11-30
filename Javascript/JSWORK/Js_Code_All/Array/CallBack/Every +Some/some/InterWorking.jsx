Yes. .some() is designed to return true as soon as it finds one matching element.

Your code should be written as:

let data = [0, 1, 2, 2];

let result = data.some(e => e > 0);

console.log(result);
Output
true
Internal working

Array:

[0, 1, 2, 2]

Callback:

e => e > 0

Iteration:

Element	Check e > 0	Result
0	0 > 0	false
1	1 > 0	true ✅

At this point, .some() stops immediately and returns:

true

It never checks the remaining 2, 2.

Equivalent internal logic
function mySome(arr, cb) {
  for (let i = 0; i < arr.length; i++) {
    if (cb(arr[i])) {
      return true; // stop immediately
    }
  }
  return false;
}
Compare with .every()
let data = [0, 1, 2, 2];

console.log(data.some(e => e > 0));   // true
console.log(data.every(e => e > 0));  // false
.some() → at least one element matches.
.every() → all elements must match.
Real-world analogy

Imagine checking whether a class has at least one adult:

ages.some(age => age >= 18)

The moment you find one adult, you can answer "Yes". No need to check everyone else.

That's why .some() short-circuits and returns true on the first match.