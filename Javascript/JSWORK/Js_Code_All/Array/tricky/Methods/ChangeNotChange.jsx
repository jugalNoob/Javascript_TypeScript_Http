| Method         | What it does             |
| -------------- | ------------------------ |
| `push()`       | Add at end               |
| `pop()`        | Remove from end          |
| `shift()`      | Remove from beginning    |
| `unshift()`    | Add at beginning         |
| `splice()`     | Add/remove/replace       |
| `sort()`       | Sort array               |
| `reverse()`    | Reverse array            |
| `fill()`       | Replace values           |
| `copyWithin()` | Copy values within array |



🟢 Methods that DON'T change the original array
Method	What it does
map()	Transform → new array
filter()	Select → new array
slice()	Copy part → new array
concat()	Combine → new array
flat()	Flatten → new array
flatMap()	Map + flatten → new array
with()	Replace index → new array

Example:

let data = [10, 20, 30];

let result = data.with(1, 100);

console.log(result);
console.log(data);

Output:

[10, 100, 30]
[10, 20, 30]

Original unchanged.

🟡 reduce() is different

reduce() doesn't automatically change the original array.

let data = [10, 20, 30];

let result = data.reduce((sum, e) => {
    return sum + e;
}, 0);

console.log(data);
console.log(result);

Output:

[10, 20, 30]
60

But you can mutate something yourself inside the callback:

let data = [10, 20, 30];

data.reduce((sum, e) => {
    sum.push(e);
    return sum;
}, []);

Here you're changing sum, not data.

🔥 Easy way to remember
Mutating methods
push
pop
shift
unshift
splice
sort
reverse
fill
copyWithin

Think:

These directly work on the existing array.

Non-mutating methods
map
filter
slice
concat
flat
flatMap
with
reduce

Think:

These give you a result without directly modifying the original array.

⚠️ One important trap

sort():

let data = [30, 10, 20];

let result = data.sort((a, b) => a - b);

console.log(data);
console.log(result);

Both are:

[10, 20, 30]

Because sort() modifies the original.

But:

let result = [...data].sort((a, b) => a - b);

creates a copy first, so the original stays unchanged.

Memorize this table
CHANGE ORIGINAL
────────────────────────
push
pop
shift
unshift
splice
sort
reverse
fill
copyWithin

DO NOT CHANGE ORIGINAL
────────────────────────
map
filter
slice
concat
flat
flatMap
with
reduce

This distinction is very useful for JavaScript interviews, especially when questions combine splice(), slice(), sort(), and with().