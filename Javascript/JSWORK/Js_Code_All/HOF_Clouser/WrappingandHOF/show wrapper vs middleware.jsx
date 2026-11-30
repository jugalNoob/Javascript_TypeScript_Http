


| Feature | Wrapper Function                                | Express Middleware                                  |
| ------- | ----------------------------------------------- | --------------------------------------------------- |
| Purpose | Add extra behavior **around a single function** | Add extra behavior **to request/response pipeline** |
| Scope   | One function at a time                          | Can affect all routes or specific routes            |
| Usage   | Manual wrapping                                 | Built-in Express pipeline (`app.use`, `next()`)     |
| Example | Logging, timing, caching                        | Auth, logging, validation, error handling           |





🍔 Analogy (real-life)

Wrapper = gift box around a single gift 🎁

Middleware = assembly line conveyor belt 🏭 — every item (request) passes through multiple workers (middlewares)

✅ Example 1: Wrapper Function
function multiply(a, b) {
    return a * b;
}

function withLog(fn) {
    return function (...args) {
        console.log("Function called with:", args);
        const result = fn(...args);
        console.log("Result:", result);
        return result;
    };
}

const loggedMultiply = withLog(multiply);

loggedMultiply(2, 5); 
// Output:
// Function called with: [2,5]
// Result: 10


✔ Only affects multiply
✔ You wrap a single function

✅ Example 2: Express Middleware
const express = require("express");
const app = express();

// Middleware 1: log every request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next(); // pass to next middleware or route
});

// Middleware 2: simple auth check
app.use((req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(401).send("Unauthorized");
    }
    next();
});

// Route
app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(3000, () => console.log("Server running"));


✔ Every request passes through all middlewares
✔ You don’t manually wrap each route
✔ next() is like saying “pass to the next wrapper”

🧠 Key Difference in Plain Words

Wrapper = “I want to watch one function carefully”

Middleware = “I want to watch all requests passing through my app”

🎯 Interview One-liner

“A wrapper function wraps a single function to add extra behavior, while middleware wraps the request/response pipeline in Express to apply behavior across routes.”