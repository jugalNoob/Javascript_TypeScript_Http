so this is higher order function and call clousrs

16:31
Yes, exactly! You got it. Let me confirm clearly:

Your code has all 3 concepts together
js
function greet(fn) {        // ← HIGHER-ORDER FUNCTION
                            //   (receives fn as argument)
  return function() {       // ← CLOSURE
                            //   (inner function remembers fn)
    try {
      return fn()           // ← CALLBACK
                            //   (fn is called back here)
    } catch(error) {
      console.log(error)
    }
  }
}
Simple 1-line definitions
Concept	Simple meaning
Higher-Order Function	A function that takes or returns another function
Closure	Inner function that remembers variables from outer function
Callback	A function passed as argument to be called later
How they connect in your code
greet(fn)         → Higher-Order  (takes fn)
  └── returns function()  → Higher-Order  (returns a function)
        └── fn is remembered  → Closure  (fn lives inside)
              └── fn()  → Callback  (fn is called back)
All three work together — one inside the other like layers. This is a very common and powerful pattern in JavaScript, used everywhere in real projects. 💪