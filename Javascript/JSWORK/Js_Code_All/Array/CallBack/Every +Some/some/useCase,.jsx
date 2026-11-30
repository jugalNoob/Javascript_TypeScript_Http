some() is often used in tricky JavaScript interview questions.

Basic Rule
array.some(callback)

Returns:

true → if at least one element passes the condition
false → if none pass
Example 1
let data = [10, 20, 30];

console.log(
  data.some(el => el > 25)
);

Check:

10 > 25  // false
20 > 25  // false
30 > 25  // true

Output:

true

As soon as it finds one true, it stops.

Example 2 (Short-Circuit)
let data = [10, 20, 30];

data.some(el => {
  console.log(el);
  return el > 15;
});

Output:

10
20

Why not 30?

Because:

20 > 15 // true

some() stops immediately.

Tricky Example 3
console.log(
  [].some(el => el > 0)
);

Output:

false

No elements exist, so no element can satisfy the condition.

Tricky Example 4 (Array Holes)
let data = [,,,];

console.log(
  data.some(el => {
    console.log(el);
    return true;
  })
);

Output:

false

Callback never runs.

Why?

[,,,] contains empty slots (holes), not actual values.

Tricky Example 5
let data = [0, "", null, false];

console.log(
  data.some(Boolean)
);

Check:

Boolean(0)      // false
Boolean("")     // false
Boolean(null)   // false
Boolean(false)  // false

Output:

false
Tricky Example 6
let data = [0, "", null, "hello"];

console.log(
  data.some(Boolean)
);

Check:

Boolean("hello") // true

Output:

true

Useful for checking if an array contains any truthy value.

Tricky Example 7 (Objects)
let users = [
  { name: "Karan", active: false },
  { name: "Anku", active: true }
];

console.log(
  users.some(user => user.active)
);

Output:

true

Real-world use:

// Is any user active?
// Is any order pending?
// Is any product out of stock?
Tricky Example 8
let data = [1, 2, 3];

console.log(
  data.some(el => el)
);

Output:

true

Because:

1 // truthy

The first element already passes.

Difference Between some() and every()
let data = [10, 20, 30];
some
data.some(el => el > 20);

Output:

true

At least one element (30) passes.

every
data.every(el => el > 20);

Output:

false

Because 10 and 20 fail.

Interview Trick
console.log([].every(() => false));

Output:

true
console.log([].some(() => true));

Output:

false

Remember:

every() on an empty array → true
some() on an empty array → false

This is one of the most famous JavaScript interview tricks.