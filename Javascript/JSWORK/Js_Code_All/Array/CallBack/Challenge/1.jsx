| Method      | Returns     | Purpose                                       |
| ----------- | ----------- | --------------------------------------------- |
| `map()`     | New array   | Transform values                              |
| `filter()`  | New array   | Keep/remove values                            |
| `forEach()` | `undefined` | Side effects (log, API call, update variable) |


const arr = [1, 2, 3, 4];

const res1 = arr.map(x => x * 2);
const res2 = arr.forEach(x => x * 2);
const res3 = arr.filter(x => x * 2);

console.log(res1);
console.log(res2);
console.log(res3);
1. map()

map() transforms every element and returns a new array.

arr.map(x => x * 2)

Step:

1 * 2 = 2
2 * 2 = 4
3 * 2 = 6
4 * 2 = 8

Output:

[2, 4, 6, 8]

So:

console.log(res1);

prints:

[2, 4, 6, 8]
2. forEach()

forEach() executes the callback but returns nothing.

arr.forEach(x => x * 2)

It computes:

1 * 2
2 * 2
3 * 2
4 * 2

but discards the results.

Therefore:

res2 === undefined

Output:

undefined


3. filter()

filter() expects the callback to return:

true  -> keep item
false -> remove item

Your code:

arr.filter(x => x * 2)

returns:

1 * 2 = 2
2 * 2 = 4
3 * 2 = 6
4 * 2 = 8

All of these values are truthy.

2 -> true
4 -> true
6 -> true
8 -> true

So every element is kept.

Output:

[1, 2, 3, 4]

Notice: filter() returns the original elements, not the callback result.

Final Output
console.log(res1); // [2, 4, 6, 8]
console.log(res2); // undefined
console.log(res3); // [1, 2, 3, 4]