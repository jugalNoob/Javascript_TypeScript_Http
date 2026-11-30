JavaScript Functional & Async Interview Q&A
1️⃣ Callback

Q1: What is a callback in JavaScript?
A: A callback is a function passed as an argument to another function and executed later, usually after some operation completes.

function greet(name, callback){
    console.log('Hello ' + name)
    callback()
}
greet('Jugal', () => console.log('Callback executed!'))


Output:

Hello Jugal
Callback executed!


Use case: Async tasks, event handlers, Node.js I/O.

Q2: What is callback hell?
A: Nested callbacks that make code hard to read and maintain, often in async workflows.

download(() => {
    process(() => {
        compress(() => {
            upload(() => {
                notify()
            })
        })
    })
})


Solution: Promises or async/await.

2️⃣ Higher-Order Function (HOF)

Q1: What is a higher-order function?
A: A function that accepts a function as argument or returns a function.

const arr = [1,2,3]
arr.map(x => x*2) // map is HOF


Use case: Reusable logic, decorators, FP pipelines.

3️⃣ Closure

Q1: What is a closure?
A: A function that remembers variables from its outer scope, even after the outer function has executed.

function counter(){
    let count = 0
    return function(){
        count++
        return count
    }
}
const increment = counter()
console.log(increment()) // 1
console.log(increment()) // 2


Use case: Stateful functions, private variables, currying.

4️⃣ Currying

Q1: What is currying?
A: Transforming a function with multiple arguments into a series of functions that each take one argument.

const multiply = a => b => a*b
const double = multiply(2)
console.log(double(5)) // 10


Use case: Partial application, FP pipelines.

5️⃣ Composition / Pipe

Q1: What is function composition?
A: Combining multiple functions where output of one is input of next.

const add = (a,b)=> a+b
const double = x => x*2
const square = x => x*x

const compose = (f,g,h) => (...args) => f(g(h(...args)))
console.log(compose(square, double, add)(2,3)) // 100


Use case: FP pipelines, clean data transformations.

6️⃣ Promise

Q1: What is a Promise?
A: An object representing a future value from an async operation.

const fetchData = url => new Promise(resolve => {
    setTimeout(()=>resolve(`Data from ${url}`),1000)
})
fetchData('/api').then(data => console.log(data))


Use case: Async I/O, avoids callback hell.

7️⃣ Async / Await

Q1: How is async/await different from promises?
A: Async/await is syntactic sugar over promises, making async code look synchronous.

async function run(){
    const data = await fetchData('/api')
    console.log(data)
}
run()


Use case: Readable, sequential async code.

8️⃣ Pure Function

Q1: What is a pure function?
A: Function that always returns same output for same input and has no side effects.

const add = (a,b) => a+b
console.log(add(2,3)) // always 5


Use case: Predictable logic, easy testing.

9️⃣ Wrapper / Decorator Function

Q1: What is a wrapper function?
A: A function that wraps another function to extend behavior (logging, validation, caching).

const wrap = fn => (...args) => {
    console.log('Before call')
    const result = fn(...args)
    console.log('After call')
    return result
}

function sayHi(name){ console.log('Hi '+name) }
const wrappedHi = wrap(sayHi)
wrappedHi('Jugal')


Output:

Before call
Hi Jugal
After call

10️⃣ Event Callback

Q1: How are callbacks used in events?
A: Functions passed to handle user actions or system events.

document.getElementById('btn').addEventListener('click', () => {
    console.log('Button clicked')
})


Use case: UI interactions, Node.js streams, server events.

11️⃣ Memoization

Q1: What is memoization?
A: Caching function results to avoid recomputation.

const memo = {}
const fib = n => memo[n] ??= n<=1 ? n : fib(n-1)+fib(n-2)
console.log(fib(10)) // 55


Use case: Performance optimization, recursive functions.

12️⃣ Practical Node.js Example Combining Many Concepts
const fs = require('fs')

// HOF + Closure + Callback
function createFileReader(fileName){
    return function(callback){
        fs.readFile(fileName, 'utf8', (err, data)=>{
            if(err) throw err
            callback(data)
        })
    }
}

const readConfig = createFileReader('config.json') // closure remembers fileName
readConfig(data => console.log('Config:', data))

✅ Summary Table for Interview



| Concept           | Key Point                          | Use Case            | Example                           |
| ----------------- | ---------------------------------- | ------------------- | --------------------------------- |
| Callback          | Function passed as arg             | Async, events       | `fs.readFile('file.txt', cb)`     |
| HOF               | Takes/returns function             | Reusable logic      | `map, filter, reduce`             |
| Closure           | Function remembers outer variables | Stateful function   | Counter, preconfigured downloader |
| Currying          | Transform multi-arg function       | Partial application | `const double = multiply(2)`      |
| Composition       | Chain functions                    | Data pipelines      | `compose(f,g,h)`                  |
| Promise           | Future async value                 | Async code          | `fetch('/api').then(...)`         |
| Async/Await       | Syntactic sugar over promises      | Sequential async    | `await fetch('/api')`             |
| Pure Function     | No side effects                    | Predictable logic   | `const add = (a,b)=>a+b`          |
| Wrapper/Decorator | Adds behavior                      | Logging, validation | `wrap(fn)`                        |
| Memoization       | Cache results                      | Performance         | `fib(n)`                          |
