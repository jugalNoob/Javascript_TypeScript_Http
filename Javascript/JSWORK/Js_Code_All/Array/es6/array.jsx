
Absolutely! Let’s put together a mid-level ES6+ array tricks and patterns that are very common in interviews. I’ll cover destructuring, iteration, spread/rest, methods, and performance-friendly tricks.

1️⃣ Destructuring Arrays
Pick specific elements
const data = [10, 20, 30, 40];
const [first, , third] = data;
console.log(first, third); // 10 30

Swap two elements
let a = 5, b = 10;
[a, b] = [b, a];
console.log(a, b); // 10 5

Rest parameter in destructuring
const [head, ...tail] = data;
console.log(head); // 10
console.log(tail); // [20, 30, 40]

2️⃣ Spread Operator
Merge arrays
const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = [...arr1, ...arr2];
console.log(merged); // [1, 2, 3, 4]

Copy array (avoid mutation)
const copy = [...data];

Spread with function arguments

function sum(a, b, c) { return a + b + c; }
console.log(sum(...[1, 2, 3])); // 6

3️⃣ Rest Parameter
Collect variable number of arguments into an array:


function collect(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(collect(1, 2, 3, 4)); // 10

4️⃣ Array Methods (Intermediate)


map, filter, reduce
const nums = [1, 2, 3, 4, 5];

const squared = nums.map(x => x**2);   // [1, 4, 9, 16, 25]
const even = nums.filter(x => x % 2 === 0); // [2, 4]
const sum = nums.reduce((a, b) => a + b, 0); // 15

find / findIndex
nums.find(x => x > 3);     // 4
nums.findIndex(x => x > 3); // 3

some / every
nums.some(x => x > 4);  // true
nums.every(x => x > 0); // true

5️⃣ Modern Indexing
Get last element
nums.at(-1); // 5
nums.slice(-1)[0]; // 5

Last 2 elements
nums.slice(-2); // [4,5]

6️⃣ Flatten Arrays
const nested = [1, [2, 3], [4, [5]]];
console.log(nested.flat(2)); // [1, 2, 3, 4, 5]

7️⃣ Convert to Set / Remove Duplicates
const arr = [1, 2, 2, 3, 4, 4];
const unique = [...new Set(arr)];
console.log(unique); // [1, 2, 3, 4]

8️⃣ Check if Array Includes Element
nums.includes(3); // true

9️⃣ Fill and Keys / Values
Array(5).fill(0);   // [0,0,0,0,0]
Array.from({length: 5}, (_, i) => i+1); // [1,2,3,4,5]
