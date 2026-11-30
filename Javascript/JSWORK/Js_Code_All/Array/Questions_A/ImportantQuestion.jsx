Interview Question

What is the difference between slice() and splice()?

| Method     | Original Array Changed? | Return Value     |
| ---------- | ----------------------- | ---------------- |
| `slice()`  | ❌ No                    | New array        |
| `splice()` | ✅ Yes                   | Removed elements |


let arr = [10, 20, 30, 40];

console.log(arr.slice(1, 3)); // [20,30]
console.log(arr);             // unchanged

console.log(arr.splice(1, 2)); // [20,30]
console.log(arr);              // [10,40]#

