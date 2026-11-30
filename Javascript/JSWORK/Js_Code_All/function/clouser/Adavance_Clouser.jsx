
Notice the difference:

++x → increment first, then return.
x++ → return first, then increment.
--x → decrement first, then return.
x-- → return first, then decrement.




Your code works because both pules (probably meant to be plus) and min are closures that share the same x.

Code
function outer() {
    let x = 0;

    return {
        pules: function () {
            return ++x;
        },

        min: function () {
            return x--;
        }
    };
}

let io = outer();

console.log(io.pules());
console.log(io.pules());
console.log(io.pules());

console.log(io.min());
console.log(io.min());
console.log(io.min());
Step-by-step execution

Initially:

x = 0
io.pules()
return ++x;

++x is pre-increment.

x = 1
return 1

Output:

1
io.pules()
x = 2
return 2

Output:

2
io.pules()
x = 3
return 3

Output:

3

Now:

x = 3
io.min()
return x--;

x-- is post-decrement.

It returns the current value first, then decreases it.

return 3
x becomes 2

Output:

3
io.min()
return 2
x becomes 1

Output:

2
io.min()
return 1
x becomes 0

Output:

1
Final Output
1
2
3
3
2
1
Memory Diagram
outer()
│
├── x = 0
│
├── pules() ───────┐
│                  │
└── min() ─────────┘
        │
        ▼
     Shared x

pules() → x = 1
pules() → x = 2
pules() → x = 3

min()   → return 3, x = 2
min()   → return 2, x = 1
min()   → return 1, x = 0

Both methods access the same x, because they were created inside the same call to outer(). This is a classic example of a closure providing a private variable.

Small improvement

You likely intended pules to be plus:

function outer() {
    let x = 0;

    return {
        plus() {
            return ++x;
        },

        minus() {
            return --x; // or return x-- depending on the behavior you want
        }
    };
}

Notice the difference:

++x → increment first, then return.
x++ → return first, then increment.
--x → decrement first, then return.
x-- → return first, then decrement.