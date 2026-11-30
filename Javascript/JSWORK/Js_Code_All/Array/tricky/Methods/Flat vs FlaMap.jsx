flat() and flatMap() are related, but they do different things.

Method	What it does
flat()	Flattens nested arrays
flatMap()	First map(), then flat(1)
1. flat()
const arr = [1, 2, [3, 4], [5, 6]];

console.log(arr.flat());

Output:

[1, 2, 3, 4, 5, 6]

It removes one level of nesting.

2. flatMap()

Suppose you want to double every value and flatten the result:

const arr = [1, 2, 3];

const result = arr.flatMap(x => [x, x * 2]);

console.log(result);

Output:

[1, 2, 2, 4, 3, 6]
Internal working
arr.map(x => [x, x * 2]);

produces:

[
  [1, 2],
  [2, 4],
  [3, 6]
]

Then flatMap() automatically does:
let data = [1, 2, 3];

let result = data.flatMap(e => [e, e * 2]);

console.log(result);

First map-like operation creates:

[
    [1, 2],
    [2, 4],
    [3, 6]
]

Then flat() removes one level:

[1, 2, 2, 4, 3, 6]

So:

flatMap()
   =
map()
   +
flat(1)
Easy memory trick
flat()
→ remove nested array level

map()
→ transform each element

flatMap()
→ transform each element + flatten one level

Example:

[1, 2, 3]
    ↓ flatMap(e => [e, e * 2])
[1, 2, 2, 4, 3, 6]

So when you see "flat" in JavaScript, think: nested array → less nested array.



.flat()

Result:

[1, 2, 2, 4, 3, 6]
Equivalent code
const result = arr
  .map(x => [x, x * 2])
  .flat();

Same as:

const result = arr.flatMap(x => [x, x * 2]);
Real Interview Example

Split words into letters:

const words = ["hi", "ok"];

console.log(
  words.flatMap(word => word.split(""))
);

Output:

["h", "i", "o", "k"]

Without flatMap():

words.map(word => word.split(""));

Output:

[
  ["h", "i"],
  ["o", "k"]
]

Then you'd need:

words.map(word => word.split("")).flat();
Important Limitation

flatMap() only flattens one level.

const arr = [1, 2];

console.log(
  arr.flatMap(x => [[x]])
);

Output:

[[1], [2]]

Only one level is flattened.

Easy Memory Trick
flat()     = Flatten existing nested arrays

flatMap()  = map() + flat(1)

Examples:

[1,[2,3]].flat()
// [1,2,3]

[1,2,3].flatMap(x => [x,x])
// [1,1,2,2,3,3]