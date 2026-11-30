

Whatever you return becomes the new array element.

x == 10   -> returns boolean

x * 2     -> returns number

x + 5     -> returns number

x > 15    -> returns boolean

So the difference is not map().


🔥 Core Idea (1 line)

👉 map() takes an array and transforms every
 element into a new array



Got it — you want to clearly understand 
all 3 parameters of map():

👉 element (currentValue)
👉 index
👉 array (original array)


Let’s break it properly 👇

🔥 Syntax with all params
array.map((element, index, array) => {
  // use all 3
});


🧠 Example (Use ALL 3)
const nums = [10, 20, 30];

const result = nums.map((element, index, array) => {
  console.log("Element:", element);
  console.log("Index:", index);
  console.log("Array:", array);

  return element + index;
});

console.log(result);


🔁 Step-by-step Output
Iteration 1
Element: 10
Index: 0
Array: [10, 20, 30]

Return → 10 + 0 = 10


Iteration 2
Element: 20
Index: 1
Array: [10, 20, 30]

Return → 20 + 1 = 21


Iteration 3
Element: 30
Index: 2
Array: [10, 20, 30]

Return → 30 + 2 = 32


✅ Final Output
[10, 21, 32]


🔥 Important Observations
1. element
👉 Current value of array

2. index
👉 Position (0, 1, 2, ...)

3. array
👉 Original array (same every time)
⚠️ This does NOT change during iteration

⚡ Real Use Cases of Each

🟢 Using element
arr.map(x => x * 2);


🟢 Using index
arr.map((x, i) => `${i}: ${x}`);

Output:
["0: 10", "1: 20", "2: 30"]


🟢 Using array (Rare but Powerful)
Example: compare with next element
const nums = [10, 20, 30];

const diff = nums.map((x, i, arr) => {
  return i === 0 ? 0 : x - arr[i - 1];
});

console.log(diff);
// [0, 10, 10]


🔥 Interview-Level Example
Create "isLast" flag
const items = ["A", "B", "C"];

const result = items.map((item, index, arr) => {
  return {
    value: item,
    isLast: index === arr.length - 1
  };
});


🧠 Mental Model
👉 Every iteration gets:
(element, index, originalArray)


⚡ Pro Insight
Most developers use only:
arr.map(x => ...)

But senior engineers use index + array for:


comparisons


boundary logic


transformations with context



🚀 Final One-Liner
👉 map = loop where each iteration knows its value, position, and full array




let result = [];

for (let i = 0; i < array.length; i++) {
  result.push(callback(array[i]));
}

return result;
