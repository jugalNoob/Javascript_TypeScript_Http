| Concept                    | Dense Array | Sparse Array |
| -------------------------- | ----------- | ------------ |
| Values at every index      | ✅           | ❌            |
| Contains holes             | ❌           | ✅            |
| Fast                       | ✅           | ❌            |
| Optimized by JS engines    | ✅           | ❌            |
| map()/forEach() skip holes | N/A         | ✅            |


Hole vs Undefined


| Hole               | Undefined         |
| ------------------ | ----------------- |
| Index missing      | Index exists      |
| `1 in arr` → false | `1 in arr` → true |
| Callback skipped   | Callback runs     |




1. What is a Sparse Array?

A sparse array is an array that 

has empty slots  (holes) between indexes.

Example
let arr = [10, , 30];

console.log(arr);

Output:

[10, empty, 30]

Index 1 does not exist.

Memory View
Index:   0      1      2
Value:  10    Hole    30

There is a missing element at index 1.

2. What is a Dense Array?

A dense array has values at every index.

Example
let arr = [10, 20, 30];
Index:   0    1    2
Value:  10   20   30

No holes.

Sparse vs Dense

Dense Array	Sparse Array

Every index has a value	Some indexes are missing

Faster access	Slower access

Preferred by JS engines	Less optimized


Predictable iteration	Iteration may skip holes


3. What are "Holes" in Arrays?

A hole is an index that doesn't exist.

Example
let arr = [10, , 30];

Check:

console.log(1 in arr);

Output:

false

Because index 1 was never created.

Another example:

let arr = new Array(5);

Output:

[empty × 5]

All 5 positions are holes.

4. Is an Empty Slot the Same as undefined?

❌ No.

This is a famous interview question.

Hole
let arr = [10, , 30];


console.log(1 in arr);

Output:

false
Undefined
let arr = [10, undefined, 30];
console.log(1 in arr);

Output:

true

Index exists.

Comparison
let a = [10, , 30];
let b = [10, undefined, 30];

console.log(a[1]);
console.log(b[1]);

Both output:

undefined

But internally:

Hole      → Index missing
Undefined → Index exists with value undefined


5. How Does Length Behave in Sparse Arrays?

Length is based on the highest
 index + 1, not actual elements.

Example
let arr = [];

arr[100] = "Hello";

console.log(arr.length);

Output:

101

Memory:

Index 0-99  → holes
Index 100   → Hello

Length becomes:

100 + 1 = 101

Another example:

let arr = [10, , , 40];

console.log(arr.length);

Output:

4

Even though only 2 values exist.

6. Do map() and forEach() Run on Empty Slots?

No.

They skip holes.

forEach()
let arr = [10, , 30];

arr.forEach(x => console.log(x));

Output:

10
30

Hole skipped.

map()


let arr = [10, , 30];

let result = arr.map(x => x * 2);

console.log(result);

Output:

[20, empty, 60]

Notice:

Callback skipped hole



Hole remains hole
Filter
let arr = [10, , 30];

console.log(arr.filter(Boolean));

Output:

[10, 30]

Hole removed.

7. Why Are Sparse Arrays Slower?

JavaScript engines optimize dense arrays heavily.

Dense array:

[10][20][30][40]

Stored efficiently.

Sparse array:

[10][hole][hole][hole][40]

Engine must track:

Which indexes exist?
Which indexes are missing?

Extra bookkeeping = slower.

Dense Array
[1,2,3,4,5]

Engine can optimize memory layout.

Sparse Array
let arr = [];
arr[1000000] = 1;

Engine switches to a more complex internal representation.

Access and iteration become slower.

Common Ways to Create Sparse Arrays
Method 1
let arr = [1, , 3];
Method 2
let arr = new Array(5);

Output:

[empty × 5]
Method 3
let arr = [];

arr[100] = "A";

Creates 100 holes.

Interview Tricky Questions
Q1
let arr = [,,];

console.log(arr.length);

Output:

2

Why?

Two holes exist.

Q2
let arr = new Array(3);

arr.forEach(x => console.log(x));

Output:

(no output)

Because holes are skipped.

Q3
let arr = new Array(3);

console.log(arr.map(x => 1));

Output:

[empty × 3]

Callback never runs.