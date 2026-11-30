Ah! I see what you’re trying to do 😄 — there are a couple of mistakes in your code. Let’s go step by step.

Your code:
function warapp(x, ...fn){
    console.log('i am wrapping', x)
    return fn()
}

warapp(45 , (100))

Problems:

...fn collects all remaining arguments into an array, so fn is an array.

(100) is not a function, it’s just a number in parentheses.

Then you do fn(), but fn is an array, not a function → ❌ error.

✅ Correct usage of a wrapper

A wrapper expects a function as an argument:

function warapp(x, fn){
    console.log('I am wrapping', x);
    return fn();
}

// Original function
function myFunc() {
    console.log("Hello from wrapped function");
    return 100;
}

// Call wrapper
const result = warapp(45, myFunc);
console.log("Result:", result);

Output:
I am wrapping 45
Hello from wrapped function
Result: 100



Your code
function Wrapper(fn){
    console.log('first wrapping function');
    return fn();
}

function fncy(){
    console.log('jugal return wrapping');
    return 100;
}

const wrapping = Wrapper(fncy);
console.log("Result:", wrapping);

Step-by-step Execution

1️⃣ Call the wrapper

const wrapping = Wrapper(fncy);


Wrapper receives fncy as its argument fn.

2️⃣ Wrapper logs first line

console.log('first wrapping function');


✅ Output:

first wrapping function


3️⃣ Wrapper calls the function you passed

return fn(); // fn is fncy


This executes fncy()

4️⃣ fncy runs

console.log('jugal return wrapping');
return 100;


✅ Output:

jugal return wrapping


fncy() returns 100

That 100 becomes the return value of Wrapper

5️⃣ Wrapper returns the result

const wrapping = Wrapper(fncy);


wrapping = 100

6️⃣ Log the result

console.log("Result:", wrapping);


✅ Output:

Result: 100

🔹 Final Output in Order
first wrapping function
jugal return wrapping
Result: 100

🧠 Why this works

The wrapper function can run code before (console.log('first wrapping function'))

Then it calls the original function (fn())

It can also return the original function’s return value

This is exactly how wrappers add extra behavior without changing the original function

🔥 Real-life analogy

fncy = your gift 🎁

Wrapper = wrapping paper

First you wrap the gift → print “first wrapping function”

Then you open the gift inside → print “jugal return wrapping”

You finally get the gift itself → 100

::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

🔹 If you want multiple functions:
function warapp(x, ...fns){
    console.log('I am wrapping', x);
    return fns.map(fn => fn());
}

const result = warapp(45, 
    () => 10, 
    () => 20, 
    () => 30
);

console.log(result); // [10, 20, 30]

✅ Key points:

Wrapper always receives a function (fn) 



You call the function inside the wrapper (fn()), don’t pass a raw number.

...fns can be used to wrap multiple functions.