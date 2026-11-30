| Concept                         | Meaning                                                                                     | When to Use                                       | Real-life Example                     | Code Example                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Callback**                    | A function passed to another function to run later (often async)                            | Handling async tasks, events, or controlling flow | Download file, API response           | `fs.readFile('file.txt', 'utf8', (err, data) => console.log(data))`                             |
| **Higher-Order Function (HOF)** | A function that **takes a function** or **returns a function**                              | Reusable logic, decorators, pipelines             | `map`, `filter`, `reduce`             | `arr.map(x => x*2)`                                                                             |
| **Wrapper / Decorator**         | A function that **wraps another function** to add extra behavior                            | Logging, validation, caching                      | Logging function calls                | `const wrapped = fn => (...args) => { console.log('start'); fn(...args); console.log('end'); }` |
| **Closure**                     | A function **remembers variables** from its outer scope                                     | Stateful functions, private variables             | Counter, config function              | `function counter(){ let count=0; return ()=>++count }`                                         |
| **Currying**                    | Transforming a function **that takes multiple args** into **a sequence of unary functions** | Partial application, FP pipelines                 | Multiplying numbers                   | `const multiply = a => b => a*b; multiply(2)(5)`                                                |
| **Composition (compose/pipe)**  | Combine multiple functions where **output of one becomes input of next**                    | Transform data, FP pipelines                      | Process form data, calculate discount | `const task = compose(square, double, add); task(2,3)`                                          |
| **Promise**                     | Object representing **future value** (async result)                                         | Async operations, avoid callback hell             | Fetch API, read files                 | `fetch(url).then(res => res.json())`                                                            |
| **Async/Await**                 | Syntax sugar over Promises for **sequential async code**                                    | Readable async code                               | API calls in sequence                 | `const data = await fetch(url).then(res=>res.json())`                                           |
| **Pure Function**               | Function **always returns same output** for same input, no side effects                     | Predictable logic, FP                             | Math calculations                     | `const add = (a,b) => a+b`                                                                      |
| **Side Effects**                | Function affects external state                                                             | Logging, database, UI update                      | `console.log`, writing files          | `fs.writeFile('file.txt', data)`                                                                |
| **Partial Application**         | Fix some arguments of a function                                                            | Reuse function with preset values                 | Pre-configured discount               | `const discount10 = discount(10); discount10(200)`                                              |
| **Async Callback**              | Callback executed **after async task completes**                                            | Async flow, Node.js APIs                          | File read, network requests           | `setTimeout(() => console.log('done'), 1000)`                                                   |
| **Event Callback**              | Callback for **event handling**                                                             | UI events, Node.js streams                        | Button click                          | `button.addEventListener('click', () => alert('Clicked'))`                                      |
| **Memoization**                 | Cache results of function to avoid recalculation                                            | Expensive calculations                            | Fibonacci, API responses              | `const fib = n => memo[n] ??= n<=1 ? n : fib(n-1)+fib(n-2)`                                     |
| **Pipeline**                    | Similar to composition but **left-to-right**                                                | Sequential data transformations                   | Processing user input                 | `pipe(trim, toLowerCase, removeSpecialChars)(text)`                                             |
| **Map / Filter / Reduce**       | Built-in FP array methods                                                                   | Transform/filter/aggregate data                   | Processing numbers, lists             | `[1,2,3].map(x=>x*2)`                                                                           |


🔹 Real-life Examples

Callback + Closure + HOF

function createDownloader(file){
  return function(callback){
    console.log(`Downloading ${file}...`)
    setTimeout(() => {
      console.log(`${file} downloaded`)
      callback(file)
    }, 1000)
  }
}

const downloadFile = createDownloader('file.txt')
downloadFile(file => console.log(`${file} processed`))


Closure remembers file

Callback handles async

HOF returns a reusable downloader

Currying

const multiply = a => b => a*b
const double = multiply(2)
console.log(double(5)) // 10


Partial application: create specialized functions

Composition

const add = (a,b) => a+b
const double = x => x*2
const square = x => x*x

const compose = (f,g,h) => (...args) => f(g(h(...args)))
const task = compose(square, double, add)
console.log(task(2,3)) // 100


Small functions combined into bigger ones

Promises / Async Await

function fetchData(url){
    return new Promise(resolve => {
        setTimeout(() => resolve(`Data from ${url}`), 1000)
    })
}

async function run(){
    const data = await fetchData('/api')
    console.log(data)
}

run()


Modern async code → avoids callback hell

Pure function example

const add = (a,b) => a+b
console.log(add(2,3)) // always 5, predictable


No side effects → easy to test



🔹 Quick Usage Table

| Concept               | Use Case                | Key Benefit                        |
| --------------------- | ----------------------- | ---------------------------------- |
| Callback              | Async tasks, events     | Control async flow                 |
| HOF                   | Reusable function logic | Abstraction & reusability          |
| Closure               | Maintain state          | Private variables, currying        |
| Currying              | Partial args            | Reuse functions with preset values |
| Composition / Pipe    | Function pipelines      | Combine small functions cleanly    |
| Promise / Async Await | Async code              | Flat, readable async flow          |
| Pure Function         | Predictable logic       | Easy testing & debugging           |
| Wrapper / Decorator   | Add behavior            | Logging, validation, timing        |



TL;DR:

Callback + closure + HOF → reusable async/stateful functions

Currying / Composition / Pipe → clean FP pipelines

Promise / Async Await → modern async flow

Pure functions → predictable, testable logic