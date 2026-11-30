The hole is skipped.

It does NOT do this:

Boolean(undefined)

for the hole.

That's because there isn't actually an element 
at index 1.





Yes. The key thing you need to understand is what [10, , 40] actually contains.

let data = [10, , 40];

This array has 3 positions, but the middle position is a hole.

index:    0       1       2
value:   10     hole      40

It is not the same as:

[10, undefined, 40]
1. .map()
let result = data.map(e => e * 10);


console.log(result);

Result:

[100, empty, 400]

Why?

map() runs the callback for existing elements:

10 → 100
hole → skipped
40 → 400

So the hole remains a hole.

2. .filter()
let result = data.filter(e => e);


console.log(result);

Result:

[10, 40]

filter() checks existing elements:

10 → truthy → keep
hole → skipped
40 → truthy → keep

Therefore:

[10, 40]
3. .reduce()
let result = data.reduce((sum, e) => sum + e);


console.log(result);

Result:

50

It effectively processes:

10 → 40

The hole is skipped.

So:

10 + 40 = 50
4. .forEach()
data.forEach(e => console.log(e));

Output:

10
40

It does not print anything for the hole.

5. .some()

Your code:

console.log(data.some(e => e));

Result:

true

Why?

.some() means:

"Is at least ONE element truthy?"

First element is:

10

10 is truthy.

Therefore:

some(...)

immediately returns:

true

It doesn't even need to check 40.

Example:

[0, 0, 40].some(e => e)

Result:

true

Because 40 is truthy.

6. .every() — your main question
console.log(data.every(e => e));

Result:

true

This can look confusing.

.every() means:

"Are ALL existing elements truthy?"

Your array is:

[10, , 40]

The existing elements are:

10
40

Both are truthy:

Boolean(10) // true
Boolean(40) // true

Therefore:

data.every(e => e)

returns:

true
The hole is skipped.

It does NOT do this:

Boolean(undefined)

for the hole.

That's because there isn't actually an element at index 1.

Very important: hole vs undefined

These are different:

let a = [10, , 40];


let b = [10, undefined, 40];

Check index 1:

console.log(1 in a);
false

But:

console.log(1 in b);
true

So:

[10, , 40]
     ↑
    hole

versus:

[10, undefined, 40]
     ↑
 actual element

This difference is very important for JavaScript interviews.