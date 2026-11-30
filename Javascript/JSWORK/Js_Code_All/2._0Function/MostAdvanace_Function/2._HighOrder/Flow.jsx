Yes 👍 You're talking about the real definition of a Higher-Order Function.

But there are two cases.

Higher-Order Function

A function is a Higher-Order Function (HOF) if it:

Takes a function as an argument, OR
Returns a function
Case 1: Takes a function
function main(fn) {
    fn();
}

main(message);

Here:

main → takes a function

So main is a HOF.

Case 2: Returns a function
function main() {
    return function second() {
        console.log("Hello");
    };
}

let x = main();

x();

Here:

main()
 ↓
returns second function
 ↓
x stores second function
 ↓
x()

So main is a HOF.

Your question: "Does returning mean second function?"

Yes, when you write:

function main() {
    return function second() {
        console.log("Hello");
    };
}

there are two functions:

main()    → outer function
second()  → returned/inner function

But HOF does not require two functions. For example:

function main(fn) {
    fn();
}

main is already a HOF because it takes a function.

🧠 Remember
HOF
│
├── takes function
│      OR
│
└── returns function