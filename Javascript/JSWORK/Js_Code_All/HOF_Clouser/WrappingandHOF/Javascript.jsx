🧠 Use case: Logging a function call
Problem (real life)

You want to see when a function is called and what it returns,
but you don’t want to change the original function.

✅ Original function (simple)
function multiply(a, b) {
    return a * b;
}


This function works fine.
No logging. No extra behavior.

🎁 Wrapper function
function withLog(fn) {
    return function (...args) {
        console.log("Function called with:", args);
        const result = fn(...args);
        console.log("Result is:", result);
        return result;
    };
}


What the wrapper does:

runs before the function

runs after the function

keeps original logic untouched

▶️ Use the wrapper
const loggedMultiply = withLog(multiply);

loggedMultiply(2, 5);

Output
Function called with: [2, 5]
Result is: 10

🧠 Why this is useful (real-world)

Debugging

Logging

Monitoring

Performance tracking

Security checks

🎯 One-line interview answer

“A wrapper function is used to add extra behavior like logging or validation around an existing function without modifying it.”

⚠️ Beginner mistake
withLog(multiply()) ❌
withLog(multiply)   ✅


Wrap the function, not the result.

If you want next:

caching wrapper (Redis-style)

auth wrapper

timing wrapper

Express middleware wrapper


🧠 Why this is useful (real-world)

Debugging

Logging

Monitoring

Performance tracking

Security checks

🎯 One-line interview answer

“A wrapper function is used to add extra behavior like logging or validation around an existing function without modifying it.”



