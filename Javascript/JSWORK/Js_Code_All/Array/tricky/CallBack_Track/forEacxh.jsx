Interview point ⭐

Remember this rule:

forEach() does not process elements added to the array after the iteration begins.

So:

const arr = [1, 2, 3];


arr.forEach(x => {
  if (x === 2) {
    arr.push(4);
  }
});


console.log(arr);

Result:

[1, 2, 3, 4]

But the callback executes only for:

1 → 2 → 3

Array changed, but forEach() iteration did not expand.