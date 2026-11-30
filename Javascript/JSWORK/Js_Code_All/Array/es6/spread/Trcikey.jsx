Tricky question spread 

console.log(...[1,2,3])
console.log([...[1,2,3]])



Case 1


console.log(...[1, 2, 3]);

Step 1


Spread operator:

...[1,2,3]

expands into:

1, 2, 3

So JavaScript sees:

console.log(1, 2, 3);

Output:

1 2 3
Case 2
console.log([...[1,2,3]]);
Step 1

Inside the array:

...[1,2,3]

becomes:

1, 2, 3

So JavaScript sees:

console.log([1, 2, 3]);

Output:

[1, 2, 3]
Visualize
First
console.log(...[1,2,3]);
[1,2,3]
   ↓ spread
1,2,3
   ↓
console.log(1,2,3)

Output:

1 2 3
Second
console.log([...[1,2,3]]);
[1,2,3]
   ↓ spread
1,2,3
   ↓
[1,2,3]
   ↓
console.log([1,2,3])

Output:

[1,2,3]
Another example
let arr = [10, 20];

console.log(...arr);

becomes:

console.log(10, 20);

Output:

10 20
console.log([ ...arr ]);

becomes:

console.log([10, 20]);

Output:

[10,20]


Easy Rule

Think:

...

means:

Open the box and take out the items.
Without a new array
console.log(...arr)

Items are passed as separate arguments.

Inside a new array
[...arr]

Items are taken out and immediately placed into a new array.