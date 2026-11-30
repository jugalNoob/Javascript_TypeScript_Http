➡️ Create a new wrapped function that you can run later.

So you're correct:

If I only want to run one function and handle its error, I don't need the second function.

The second function is useful when you want to wrap/reuse the behavior.



So why did we sometimes use 2 functions?

There are two different patterns.

Pattern 1 — Execute immediately
function main(fn) {
    try {
        fn();
    } catch (error) {
        console.log(error.message);
    }
}

main(message);

Meaning:

main(message)
    ↓
run message()
    ↓
catch error
    ↓
finish

You only need one wrapper function here.

:::: ----------- ::::::::::::


Pattern 2 — Create a reusable safe function

Sometimes we want:

let safeMessage = main(message);

safeMessage();
safeMessage();
safeMessage();

Then main needs to return another function:

function main(fn) {
    return function () {
        try {
            fn();
        } catch (error) {
            console.log(error.message);
        }
    };
}

Now:

message
   ↓
main(message)
   ↓
creates safe function
   ↓
safeMessage
   ↓
call whenever you want
Why is this useful?