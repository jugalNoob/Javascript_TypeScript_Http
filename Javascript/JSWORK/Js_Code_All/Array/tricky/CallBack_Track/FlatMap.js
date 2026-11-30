The difference is simple:

flat()

flat() is used to remove nested arrays.

Example:

const data = [10, [20, 30], [40, 50]];

console.log(data.flat());

Result:

[10, 20, 30, 40, 50]

It takes an existing array and flattens it.

flatMap()

flatMap() does two operations together:

map() → create/change elements
flat() → flatten the result by 1 level

Your example:

let data = [10, 20, 30, 40, 50];

let result = data.flatMap(e => [e, e * 2]);

console.log(result);

First, map-like behavior happens:

10 → [10, 20]
20 → [20, 40]
30 → [30, 60]
40 → [40, 80]
50 → [50, 100]

Without flattening, you'd have:

[
  [10, 20],
  [20, 40],
  [30, 60],
  [40, 80],
  [50, 100]
]

flatMap() automatically flattens one level:

[
  10, 20,
  20, 40,
  30, 60,
  40, 80,
  50, 100
]
The easiest way to remember
flat()

➡️ Flatten

map()

➡️ Transform

flatMap()

➡️ Transform + flatten

For example:

const data = [1, 2, 3];

data.flatMap(x => [x, x * 10]);

gives:

[1, 10, 2, 20, 3, 30]

Whereas:

data.map(x => [x, x * 10]);

gives:

[
  [1, 10],
  [2, 20],
  [3, 30]
]

So flatMap() is especially useful when one input element needs to produce multiple output elements.