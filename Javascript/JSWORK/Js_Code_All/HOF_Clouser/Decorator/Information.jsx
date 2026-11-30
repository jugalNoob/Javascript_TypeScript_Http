🧠 Decorator Pattern — Simple Meaning

Decorator Pattern = Add extra behavior to an object or function without changing its original code.

You wrap something and give it new powers.

🧩 Real-Life Example

🎁 Gift wrap

Gift = original function/object

Wrapping paper = decorator

Gift inside stays the same

Behavior outside changes

🔹 In JavaScript (Function Decorator)
Original function (unchanged)
function Test1(fn){
    console.log('before Tes')
    return function(...args){
 const result=fn(...args) //this is my test2 function return 
 console.log('after')
   return result
    }
}

function test2(){
    console.log('after return')
}

const main=Test1(test2)
main()


🧠 Final Mental Model (remember this)
Test1(test2)  → runs immediately
   ├─ logs "before Tes"
   └─ returns wrapper function

main          → holds the wrapper

main()        → executes wrapper
   ├─ calls test2()
   │    └─ logs "after return"
   └─ logs "after"

⭐ Interview One-Liner (VERY IMPORTANT)

“Calling a higher-order function returns a new function; the wrapped
 function only executes when the returned function is invoked.”

Output
Before
Hi Jugal
After


➡️ sayHi code was never modified

🔑 Why this is called a “Pattern”

Because this same structure is used again and again:

Logging

Error handling

Auth checks

Rate limiting

Caching

Validation

🧠 Key Rules of Decorator Pattern
| Rule                  | Meaning                                |
| --------------------- | -------------------------------------- |
| Don’t modify original | Original stays clean                   |
| Wrap instead          | Add behavior outside                   |
| Same interface        | Wrapped function behaves like original |



🔥 Decorator Pattern vs Normal Function
❌ Normal approach
function sayHi(name) {
  console.log('Before')
  console.log(`Hi ${name}`)
  console.log('After')
}


➡️ Bad: logic mixed

✅ Decorator approach
sayHi → withLogging(sayHi)


➡️ Clean, reusable, scalable

⭐ Interview One-Liner (Use this!)

“Decorator Pattern allows behavior to be added dynamically to a function or object without altering its original implementation.”

🏗 Where You’ve Already Seen It

Express middleware

React HOCs

Redux middleware

Axios interceptors

Your withErrorHandling example 😉

🧪 One More Tiny Example (Auth Decorator)
function requireAuth(fn) {
  return function (...args) {
    if (!isLoggedIn) throw new Error('Unauthorized')
    return fn(...args)
  }
}


If you want next:

decorator vs middleware

decorator vs HOC

class-based decorator

real project example