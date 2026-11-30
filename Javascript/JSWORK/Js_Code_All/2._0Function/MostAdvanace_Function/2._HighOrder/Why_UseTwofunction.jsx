Yes 👍 You're asking a very good question:

Why does a Higher-Order Function often have two functions?

The important thing is: Higher-Order Function does NOT require two functions. It requires that a function takes another function as an argument OR returns a function.

Your example has two functions because it does both.

Your code
function main(fn) {
    return function() {
        try {
            return fn();
        } catch (error) {
            console.log(error.message);
        }
    };
}

There are two functions:

1. main()
2. returned anonymous function
Why two functions here?

The first function:

function main(fn)

receives another function.

For example:

main(message);

So main is already a Higher-Order Function because it receives a function.

It doesn't technically need to return another function.

Example: only one function involved
function main(fn) {
    fn();
}

function message() {
    console.log("Hello");
}

main(message);

Here main is still a Higher-Order Function.

Why?

main()
 ↓
receives message function
 ↓
calls message()

That's enough.

Why your example returns another function

Your example wants this:

let io = main(message);

io();

So main() creates a new function with the error handling:

message
   ↓
main(message)
   ↓
returns new function
   ↓
io
   ↓
io()
   ↓
try/catch
   ↓
message()

This is useful because you are wrapping message with extra behavior.

Closure vs Higher-Order Function

Your understanding of closure is close, but one correction:

Closure

A closure happens because the returned inner function remembers fn:

function main(fn) {
    return function() {
        fn();
    };
}

Here:

main
 ↓
fn = message
 ↓
returns inner function
 ↓
inner function remembers fn

That's closure.

Higher-Order Function

main is higher-order because:

function main(fn)

It receives a function.

And also:

return function() {}

It returns a function.

So your code has both.

⭐ The easiest way to remember
Higher-Order Function
= takes a function OR returns a function
Closure
= inner function remembers outer variable

So:

function main(fn) {
    return function() {
        fn();
    };
}

is:

main → Higher-Order Function ✅
inner → Closure ✅

And two functions are not mandatory for Higher-Order Functions. They are used together in your example because you want to wrap one function inside another.