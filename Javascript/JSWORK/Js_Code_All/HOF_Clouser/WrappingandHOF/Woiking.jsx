🔹 Your code
function wrapping(fn){
    return function(...args){
        console.log('Before function call')
        const result = fn(...args)
        console.log('After function call')
        return result
    }
}

function test1(){
    console.log('return function wrapping')
}

const result = wrapping(test1)
result()

Step 1️⃣ wrapping(test1)
const result = wrapping(test1)


wrapping receives test1 as fn

Inside wrapping, it returns a new function:

function(...args){
    console.log('Before function call')
    const result = fn(...args)
    console.log('After function call')
    return result
}


So now, result is this new wrapper function.

Step 2️⃣ Call the wrapper function
result()


This triggers the function returned by wrapping

At this point:

fn = test1

args = [] (because you didn’t pass any arguments)

Step 3️⃣ Inside the wrapper
console.log('Before function call')


Prints:

Before function call

Step 4️⃣ Call the original function
const result = fn(...args)


fn = test1

args = []

So effectively: test1()

Inside test1:

console.log('return function wrapping')


Prints:

return function wrapping


test1 does not return anything, so result = undefined

Step 5️⃣ After function call
console.log('After function call')


Prints:

After function call

Step 6️⃣ Return the result
return result


result = undefined

The wrapper function returns undefined

But the main point is: we wrapped the call with pre/post logging

✅ Final Output
Before function call
return function wrapping
After function call

🔹 Key Concepts

Higher-order function

wrapping takes a function as input (fn) and returns a new function.

Wrapper function

The returned function can do extra work before or after calling the original function.

Arguments

(...args) ensures your wrapper can handle any number of arguments.

Reusable decorator

You can wrap any function without changing it:

function hello(name){
    console.log(`Hello ${name}`)
}

const wrappedHello = wrapping(hello)
wrappedHello('Jugal')


Output:

Before function call
Hello Jugal
After function call



🧠 What is happening here (simple way)

Think of a wrapper function like a security guard outside a room.

The room = your original function (multiply)

The guard = withLog

People go through the guard before entering the room

🔍 Step-by-step (human language)
const loggedMultiply = withLog(multiply);


👉 You are saying:
“Hey wrapper, watch over this multiply function.”

loggedMultiply(2, 5);


Now this happens 👇

1️⃣ Before original function runs
console.log("Function called with:", args);


📢 “Someone is calling the function with 2 and 5”

2️⃣ Original function runs (unchanged)
const result = fn(...args);


✔ multiply(2,5)
✔ Result = 10
✔ Original logic stays exactly the same

3️⃣ After original function runs
console.log("Result is:", result);


📢 “The function returned 10”

🧠 Why this is useful (real life sense)
🐞 1. Debugging

You can see inputs and outputs without touching the function.

📊 2. Logging

You can track who called what and when.

🔐 3. Security / validation

Check user input before allowing function to run.

⏱ 4. Performance

Measure how long a function takes.

🔁 5. Reuse

Same wrapper works for any function.

🎯 One-line easy meaning

“A wrapper function adds extra work before and after a function, without changing what the function actually does.”

🧠 Think of it like this
Wrapper
   ↓
Original Function
   ↓
Wrapper again


If you want, I can: