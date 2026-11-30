function tes1(...arge){

return arge
}

console.log(tes1([1 , 2 , 3 , 4] ))
console.log(tes1(1 , 2 , 3 , 4 , 5+))


Excellent. Here you're using the rest operator (...) in function parameters.

function tes1(...arge){
  return arge;
}
What does ...arge mean?

It means:

Collect all arguments into an array.

Think:

function tes1(...arge)

as:

function tes1() {
  let arge = [all arguments];
}
Case 1
console.log(
  tes1([1, 2, 3, 4])
);
What is passed?

Only one argument:

[1,2,3,4]

So rest operator collects:

arge = [
  [1,2,3,4]
]

Output:

[
  [1,2,3,4]
]

Notice:

Array inside another array

because you passed ONE argument, and that argument itself is an array.

Case 2
console.log(
  tes1(1,2,3,4,5)
);

Arguments:

1
2
3
4
5

Rest operator collects all of them:

arge = [1,2,3,4,5]

Output:

[1,2,3,4,5]
Visual
First call
tes1([1,2,3,4])
Argument #1
↓
[1,2,3,4]

Rest collects:
↓
[
  [1,2,3,4]
]
Second call
tes1(1,2,3,4,5)
Argument #1 → 1
Argument #2 → 2
Argument #3 → 3
Argument #4 → 4
Argument #5 → 5

Rest collects:
↓
[1,2,3,4,5]
Interview Trick
function test(...args) {
  console.log(args);
}

test(...[1,2,3,4]);
What happens?

First:

...[1,2,3,4]

spreads into:

1,2,3,4

So JavaScript sees:

test(1,2,3,4);

Rest collects:

[1,2,3,4]

Output:

[1,2,3,4]
Spread vs Rest

They use the same ... syntax but do opposite jobs.

Spread
...[1,2,3]
One array
↓
Many values

Example:

console.log(...[1,2,3]);

becomes:

console.log(1,2,3);
Rest
function test(...args)
Many values
↓
One array

Example:

test(1,2,3);

becomes:

args = [1,2,3];
Easy Memory Trick
Spread (...)
OPEN the box

Rest (...)
PACK into a box
// Spread
...[1,2,3]

➡️ 1,2,3

// Rest
function x(...args)

➡️ [1,2,3] collected into one array.