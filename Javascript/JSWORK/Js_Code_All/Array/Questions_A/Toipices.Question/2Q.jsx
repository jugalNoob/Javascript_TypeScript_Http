🔹 ES2023 Immutable Array Methods (Very Important)

Before ES2023, many array methods mutated (changed) the original array.

let arr = [3, 1, 2];

arr.sort();

console.log(arr); // [1,2,3]

Original array changed ❌

ES2023 introduced immutable versions that return a
 new array and keep the original unchanged ✅

1. What is toSorted() and why was it introduced?

toSorted() sorts an array without modifying the original array.

Example
let arr = [3, 1, 2];

let result = arr.toSorted();

console.log(result); // [1,2,3]
console.log(arr);    // [3,1,2]
Why introduced?

Developers often needed:

let sorted = [...arr].sort();

to avoid mutating the original.

ES2023 gives a cleaner solution:

let sorted = arr.toSorted();

2. Difference Between sort() and toSorted()


Method	Changes Original Array?	Returns


sort()	✅ Yes	Same array

toSorted()	❌ No	New array

sort()

let arr = [3, 1, 2];


let result = arr.sort();

console.log(arr);

Output:

[1,2,3]

Original changed.

toSorted()

let arr = [3, 1, 2];

let result = arr.toSorted();

console.log(arr);

Output:

[3,1,2]

Original preserved.

3. Difference Between reverse() and toReversed()

reverse()

Changes original array.

let arr = [1, 2, 3];

arr.reverse();

console.log(arr);

Output:

[3,2,1]
toReversed()

Returns a new reversed array.

let arr = [1, 2, 3];

let result = arr.toReversed();

console.log(result);
console.log(arr);

Output:

[3,2,1]
[1,2,3]
4. What Problem Does with() Solve?

Before ES2023, replacing one element required mutation.

Old Way
let arr = [10, 20, 30];

arr[1] = 99;

Original changed.

ES2023 Way
let arr = [10, 20, 30];

let result = arr.with(1, 99);

console.log(result);
console.log(arr);

Output:

[10,99,30]
[10,20,30]
Why Useful?

Very common in:

React State Updates
Redux
Functional Programming

where immutability is important.

5. Is toSpliced() a Replacement for splice()?

Mostly yes, but immutable.

splice()

Mutates original array.

let arr = [10,20,30,40];

arr.splice(1,2);

console.log(arr);

Output:

[10,40]

Original changed.

toSpliced()

Returns a new array.

let arr = [10,20,30,40];

let result = arr.toSpliced(1,2);

console.log(result);
console.log(arr);

Output:

[10,40]
[10,20,30,40]

Original preserved.

Insert Example
let arr = [10,20,30];

let result = arr.toSpliced(1,0,99);

console.log(result);

Output:

[10,99,20,30]
6. Why Are Immutable Methods Safer?

Because they prevent accidental side effects.

Problem with Mutable Methods
let users = ["A", "B", "C"];

function sortUsers(arr) {
  return arr.sort();
}

sortUsers(users);

console.log(users);

Output:

["A","B","C"] // changed unexpectedly

A function modified shared data.

Immutable Solution
function sortUsers(arr) {
  return arr.toSorted();
}

Now:

users

remains unchanged.

React Example

Bad:

state.users.sort();

Mutates state ❌

Good:

state.users.toSorted();

Creates new state ✅

ES2023 Immutable Methods Summary

| Mutable Method       | Immutable Version |
| -------------------- | ----------------- |
| `sort()`             | `toSorted()`      |
| `reverse()`          | `toReversed()`    |
| `splice()`           | `toSpliced()`     |
| `arr[index] = value` | `with()`          |




FAANG Interview One-Liner

Why were ES2023 immutable methods introduced?

They provide non-mutating alternatives to common array 
operations, making code safer, more predictable, and
 better suited for React, Redux, and functional
  programming patterns.


