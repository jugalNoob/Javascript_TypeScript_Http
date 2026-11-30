🔹 2️⃣ Closure

A closure is when a function remembers variables from its outer scope, even after the outer function has finished executing.

✅ Example:

function counter() {
    let count = 0 // outer scope

    return function() { // inner function
        count += 1
        return count
    }
}

const increment = counter() // counter() returns a function
console.log(increment()) // 1
console.log(increment()) // 2
console.log(increment()) // 3


Step by step:

counter() runs → creates count = 0 → returns inner function

increment() calls inner function → count is remembered → incremented

Every call to increment() remembers the same count

💡 This is closure in action.

🔹 3️⃣ HOF + Closure together
function wrapLogger(fn) { // HOF: returns a function
    let count = 0 // closure variable

    return function(...args) {
        count++
        console.log(`Function called ${count} times`)
        return fn(...args)
    }
}

function sayHi(name) {
    console.log(`Hi ${name}`)
}

const wrappedHi = wrapLogger(sayHi)

wrappedHi('Jugal')
// Function called 1 times
// Hi Jugal

wrappedHi('Alice')
// Function called 2 times
// Hi Alice


wrapLogger = HOF (returns a function)

count = stored in closure

Inner function remembers count every time it’s called

🔹 Key points

HOF = function takes or returns another function

Closure = inner function “remembers” variables from outer function

Combined → create stateful functions, caching, decorators, pipelines, etc.

🔹 Real-life analogy

HOF = A robot that can accept a task or give you a new tool

Closure = The robot remembers all previous tasks

wrapLogger → robot
count → memory
sayHi → task

🔹 Interview one-liner

“A Higher-Order Function returns a new function that can capture variables from its outer scope. That memory is called a closure, allowing the returned function to maintain state across calls.”