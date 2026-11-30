1. What is a Polyfill?

A polyfill is code that adds a feature to old JavaScript environments that don't support it.

Example:

Modern JavaScript has:

let arr = [1, 2, 3];

arr.map(e => e * 2);

But old browsers might not support map().

A polyfill adds map() manually.

New Feature Missing
        ↓
Polyfill adds it
2. Why do we need Polyfills?

Suppose:

Chrome 2026 ✅ map()
Internet Explorer ❌ map()

Your code:

arr.map(...)

works in Chrome but crashes in IE.

Polyfill:

if (!Array.prototype.map) {
    // add map implementation
}

Now old browsers can also use map().

3. Polyfill vs Babel
Polyfill

Adds missing features.

Example:

Array.prototype.map
Promise
Array.flat

Think:

Feature does not exist
↓
Polyfill creates it
Babel

Converts new syntax into older syntax.

Example:

Modern code:

const add = (a, b) => a + b;

Babel converts to:

var add = function(a, b) {
    return a + b;
};

Think:

New Syntax
↓
Old Syntax
Easy Interview Answer
Babel	Polyfill
Converts syntax	Adds missing features
Arrow function	Promise
let/const	map()
async/await	flat()
4. Polyfill for map()

Original:

let arr = [1, 2, 3];

let result = arr.map(e => e * 2);

console.log(result);

Polyfill:

Array.prototype.myMap = function(callback) {
    let result = [];

    for (let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this));
    }

    return result;
};

Use:

let arr = [1, 2, 3];

let result = arr.myMap(e => e * 2);

console.log(result);

Output:

[2, 4, 6]
Easy Understanding

Real map():

[1,2,3]
   ↓
callback
   ↓
[2,4,6]

Polyfill does exactly the same using a loop.

5. When should polyfills be avoided?

Not every project needs them.

Avoid when:

1. All target browsers already support the feature

Example:

map()
filter()
forEach()

Modern browsers support them.

No need for a polyfill.

2. Polyfill makes bundle size larger

More code:

More polyfills
↓
Larger JS file
↓
Slower website
3. Server-side Node.js already supports the feature

Example:

Node.js 22

already supports most modern JavaScript.

Polyfills are usually unnecessary.

Easy Memory Trick
Polyfill
↓
Adds missing feature

Babel
↓
Converts new syntax to old syntax

Example:

map() missing
↓
Polyfill

Arrow function =>
↓
Babel
Interview One-Liner

A polyfill is custom JavaScript code that provides a modern feature in environments that do not support it natively.