| Method                | Returns          | Time |
| --------------------- | ---------------- | ---- |
| `includes()`          | `true` / `false` | O(n) |
| `indexOf()`           | Index            | O(n) |
| Linear Search (DSA)   | `true` / `false` | O(n) |
| Linear Search (Index) | Index            | O(n) |





includes() is the simplest way to search an element in an array, but in DSA interviews, you should also know how to search manually.

1. Search Using includes()
let data = [10, 20, 30, 40];

console.log(data.includes(10));

Output

true

If the value exists, it returns true; otherwise, it returns false.

Example:

let data = [10, 20, 30, 40];

console.log(data.includes(50));

Output

false
2. Search Using indexOf()
let data = [10, 20, 30, 40];

console.log(data.indexOf(30));

Output

2

If the value is not found:

console.log(data.indexOf(100));

Output

-1
3. DSA Search (Linear Search)

Without using built-in methods.

let data = [10, 20, 30, 40];

let item = 30;
let found = false;

for (let i = 0; i < data.length; i++) {

    if (data[i] === item) {
        found = true;
        break;
    }

}

console.log(found);

Output

true
4. Find Index Using DSA
let data = [10, 20, 30, 40];

let item = 30;
let index = -1;

for (let i = 0; i < data.length; i++) {

    if (data[i] === item) {
        index = i;
        break;
    }

}

console.log(index);

Output

2
5. Without break
let data = [10, 20, 30, 40];

let item = 20;
let found = false;

for (let i = 0; i < data.length; i++) {

    if (data[i] === item) {
        found = true;
    }

}

console.log(found);
Step-by-Step Example

Searching for 30:

Array

Index : 0   1   2   3
Value :10  20  30  40

Search = 30

i=0 → 10 == 30 ❌

i=1 → 20 == 30 ❌

i=2 → 30 == 30 ✅ Found

Stop searching