🔥 Mutation vs Immutability (JavaScript Interview)
1. What is Array Mutation?

Mutation means changing the original array.

Example
let arr = [10, 20, 30];

arr.push(40);

console.log(arr);

Output:

[10, 20, 30, 40]

The original array was modified.

Memory View
arr
 ↓
[10,20,30]

push(40)

 ↓

[10,20,30,40]

Same array changed.

2. What is Immutability?

Immutability means creating a new array instead of modifying the existing one.

let arr = [10, 20, 30];

let newArr = [...arr, 40];

console.log(arr);
console.log(newArr);

Output:

[10,20,30]
[10,20,30,40]

Original remains unchanged.

3. Why is Mutation Dangerous in React?

React detects state changes using references.

Wrong
users.push("Jugal");

setUsers(users);

Reference stays the same.

Before: users ──► Array A

After push:
users ──► Array A

React may not detect a change correctly.

Correct
setUsers([...users, "Jugal"]);

New reference:

Old State ──► Array A

New State ──► Array B

React sees a new object and re-renders.


4. Which Array Methods Mutate the Original Array?


Mutating Methods

| Method       | Purpose       |
| ------------ | ------------- |
| push()       | Add end       |
| pop()        | Remove end    |
| shift()      | Remove first  |
| unshift()    | Add first     |
| splice()     | Insert/Delete |
| sort()       | Sort          |
| reverse()    | Reverse       |
| fill()       | Fill values   |
| copyWithin() | Copy values   |




let arr = [3, 1, 2];

arr.sort();

console.log(arr);

Output:

[1,2,3]

Original changed.

5. Which Array Methods Are Immutable?

| Method       | Purpose           |
| ------------ | ----------------- |
| map()        | Transform         |
| filter()     | Filter            |
| reduce()     | Aggregate         |
| slice()      | Copy part         |
| concat()     | Merge             |
| flat()       | Flatten           |
| flatMap()    | Map + Flatten     |
| toSorted()   | Immutable sort    |
| toReversed() | Immutable reverse |
| toSpliced()  | Immutable splice  |
| with()       | Immutable update  |



xample:

let arr = [10,20,30];

let result = arr.map(x => x * 2);

Original unchanged.

6. Difference Between slice() and splice()
Feature	slice()	splice()
Mutates Original?	❌ No	✅ Yes
Return Type	New Array	Removed Elements
Purpose	Copy	Insert/Delete
slice()
let arr = [10,20,30,40];

let result = arr.slice(1,3);

console.log(result);
console.log(arr);

Output:

[20,30]
[10,20,30,40]
splice()
let arr = [10,20,30,40];

let result = arr.splice(1,2);

console.log(result);
console.log(arr);

Output:

[20,30]
[10,40]

Original changed.

7. How to Update an Array Immutably?
Add Element
let arr = [1,2,3];

let result = [...arr, 4];

Output:

[1,2,3,4]
Remove Element
let arr = [1,2,3,4];

let result = arr.filter(x => x !== 3);

Output:

[1,2,4]
Update Element
let arr = [10,20,30];

let result = arr.map(x =>
  x === 20 ? 99 : x
);

Output:

[10,99,30]
ES2023
let result = arr.with(1, 99);

Output:

[10,99,30]

Original unchanged.

8. What Happens If Two Variables Reference the Same Array?
let arr1 = [10,20,30];

let arr2 = arr1;

Memory:

arr1 ──┐
       ▼
   [10,20,30]
       ▲
arr2 ──┘

Both point to the same array.

Mutation
arr2.push(40);

console.log(arr1);
console.log(arr2);

Output:

[10,20,30,40]
[10,20,30,40]

Because both references point to the same array.

9. Explain Side Effects Caused by Mutable Methods

A side effect happens when a function changes data outside itself.

Bad Example
let users = ["B", "A", "C"];

function sortUsers(arr) {
  return arr.sort();
}

sortUsers(users);

console.log(users);

Output:

["A","B","C"]

The function unexpectedly changed users.

Safe Example
function sortUsers(arr) {
  return arr.toSorted();
}

or

function sortUsers(arr) {
  return [...arr].sort();
}

Now:

users

remains unchanged.

🔥 Senior Interview Question
Why does React prefer immutability?

Answer:

React compares object and array references to detect state changes. Immutable updates create new references, making change detection fast, predictable, and efficient.

Quick Revision Table

| Concept           | Mutation | Immutability |
| ----------------- | -------- | ------------ |
| Changes Original  | ✅ Yes    | ❌ No         |
| Creates New Array | ❌ No     | ✅ Yes        |
| React Friendly    | ❌ No     | ✅ Yes        |
| Side Effects      | More     | Less         |
| Predictable       | Less     | More         |
| Debugging         | Harder   | Easier       |



Rule for Interviews

If a method changes the original array, it is mutable.
If it returns a new array and keeps the original 
unchanged, it is immutable.

