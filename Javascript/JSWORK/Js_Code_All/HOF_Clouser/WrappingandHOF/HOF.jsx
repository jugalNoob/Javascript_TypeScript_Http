Ah, you’re asking about Higher-Order Functions (HOF) — this is core to Functional Programming and very important for JavaScript. Let’s explain it clearly and step by step.

🔹 Definition

A Higher-Order Function (HOF) is a function that either:

Takes one or more functions as arguments, or

Returns a function

In other words: it works with functions as values.

🔹 Examples in JavaScript
1️⃣ HOF that takes a function
function repeat(fn, times){
    for(let i = 0; i < times; i++){
        fn(i)
    }
}

repeat((i) => console.log(`Hello ${i}`), 3)


Output:

Hello 0
Hello 1
Hello 2


repeat is a higher-order function because it accepts a 
function fn as an argument.

2️⃣ HOF that returns a function
function multiplier(factor){
    return function(number){
        return number * factor
    }
}

const double = multiplier(2)
console.log(double(5)) // 10


multiplier is a higher-order function because it returns a function.

double is now a function that multiplies by 2.

3️⃣ HOF that does both
function wrap(fn){
    return function(...args){
        console.log('Before function call')
        const result = fn(...args)
        console.log('After function call')
        return result
    }
}

function sayHi(name){
    console.log(`Hi ${name}`)
}

const wrappedSayHi = wrap(sayHi)
wrappedSayHi('Jugal')


Output:

Before function call
Hi Jugal
After function call


wrap takes a function as input

Returns a new wrapped function
✅ Classic HOF example

🔹 Why HOF is useful

Code reuse — wrap functions without changing their logic

Abstraction — hide repetitive logic (like logging,
     validation, caching)


Functional programming — allows composing 
small pure functions


Event handling & callbacks — in JS, functions are 
first-class citizens

🔹 Real-life analogy

Imagine a chef helper:

You give them a task (a function)

They do something before and after that task

The helper is the higher-order function, your task is the function argument

helper(task) {
    prep()
    task()
    cleanUp()
}

🔹 Interview one-liner

“A Higher-Order Function is a function that either takes other functions as arguments or returns a new function, enabling reusable and composable logic.”

