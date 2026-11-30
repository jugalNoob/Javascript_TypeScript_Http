Q41 — Tricky
function test() {
    return 10;
}

console.log(test);
console.log(test());

Why are the outputs different?

🔥 Level 16 — Recursive functions
Q42
function count(n) {

    if (n === 0) {
        return;
    }

    console.log(n);

    count(n - 1);
}

count(3);

Output?

Trace:

count(3)
 ↓
count(2)
 ↓
count(1)
 ↓
count(0)
Q43 — Hard
function factorial(n) {

    if (n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(5));

Trace every function call.

💀💀 Level 17 — Closure + loop
Q44 — Famous tricky question
for (var i = 0; i < 3; i++) {

    setTimeout(() => {
        console.log(i);
    }, 1000);

}

What gets printed?

Q45 — Compare
for (let i = 0; i < 3; i++) {

    setTimeout(() => {
        console.log(i);
    }, 1000);

}

Why is this different from Q44?

💀💀💀 Final Boss
Q46
function outer(x) {

    return function inner(y) {

        return function final(z) {

            return x + y + z;

        };
    };
}

console.log(
    outer(10)(20)(30)
);

Trace:

outer(10)
    ↓
inner(20)
    ↓
final(30)
    ↓
?
Q47 — 🔥 Extreme
function createCounter(start) {

    let count = start;

    return {
        increment() {
            count++;
            return count;
        },

        decrement() {
            count--;
            return count;
        },

        get() {
            return count;
        }
    };
}

let a = createCounter(10);
let b = createCounter(100);

console.log(a.increment());
console.log(a.increment());
console.log(b.decrement());
console.log(a.get());
console.log(b.get());

The key question:

Do a and b share count?

☠️ Final Boss 2 — Function + closure + array
function createFilter(minAge) {

    return function (users) {

        return users.filter(user => {
            return user.age >= minAge;
        });

    };
}

let filterAdults = createFilter(18);

let users = [
    { name: "A", age: 15 },
    { name: "B", age: 20 },
    { name: "C", age: 25 }
];

console.log(filterAdults(users));

Trace:

createFilter(18)
       ↓
  minAge = 18
       ↓
returns function
       ↓
filterAdults(users)
       ↓
users.filter()
       ↓
age >= 18
       ↓
result

This tests function → closure → callback → array filter() → object property access all together.