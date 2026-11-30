function greet(){
    console.log("Hello");
}

setTimeout(greet, 1000);   // pass function reference

setTimeout(greet(), 1000); // execute immediately



::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::




This is a famous JavaScript gotcha 
#involving IIFE (Immediately Invoked 
    Function Expression).


Your code:

let data = 10

(()=>{
    console.log('jugal')
})()

❌ This may throw an error like:


TypeError: 10 is not a function


because JavaScript can interpret it as:


let data = 10(() => {
    console.log('jugal')
})()

It thinks you're trying to call 10 as a function.

Fix 1: Add a semicolon


let data = 10;

(()=>{
    console.log('jugal')
})()

✅ Output:

jugal
Fix 2: Put a semicolon before the IIFE

Many developers write:

let data = 10

;(()=>{
    console.log('jugal')
})()

This protects the IIFE even if the previous line forgot a semicolon.

Why does this happen?

JavaScript has Automatic Semicolon Insertion (ASI).

Most of the time JavaScript inserts semicolons automatically:

let a = 10
let b = 20

becomes:

let a = 10;
let b = 20;

But before expressions starting with:

(
[
+
-
/

ASI can be tricky.

Example:

let x = 10
(function(){
    console.log('hi')
})()

JavaScript tries to join the lines:

10(function(){})()

which is invalid.





:::::::::::::::::::::::::::::::::::::


function test(a=100,b=100){ //this is a default check

    return a +b
}

console.log(test(undefined, 20))  // only worker in undefined 
console.log(test()) // empty
console.log(test(null , 10))

console.log(test(undefined +5 , 5))

console.log(undefined+5)

console.log(Number(undefined))

| Value Passed     | Default Used? | Example               |
| ---------------- | ------------- | --------------------- |
| `undefined`      | ✅ Yes         | `test(undefined, 10)` |
| Missing argument | ✅ Yes         | `test()`              |
| `null`           | ❌ No          | `test(null, 10)`      |
| `0`              | ❌ No          | `test(0, 10)`         |
| `false`          | ❌ No          | `test(false, 10)`     |
| `''`             | ❌ No          | `test('', 10)`        |
| `NaN`            | ❌ No          | `test(NaN, 10)`       |



::::::::::::::::::::::::::::::::::



var io='jugalx'
let x=100
function test(){
     console.log(x)
     console.log(io)
var io='jugaly'
    console.log(io)
   
}

test()




let io='jugalx'
let x=100
function test(){
     console.log(x)
     console.log(io)
    let io='jugaly'
    console.log(io)
   
}

test()


::::::::::::::::::::::::::::::::::



var x='jugalx' // gloab scop

function outer(){

    let x='jugaly' //outer scope

    inner()

    function inner(){

        console.log(x) // innerscop
    }

}


outer()

console.log(x)



JavaScript looks for x using the Lexical Scope Chain:

Check inner scope → no x
Check outer scope → found x = 'jugaly'
Stop searching

Output:

jugaly
After outer() finishes
console.log(x)

Now we're back in global scope.

JavaScript finds:

var x = 'jugalx'

Output:

jugalx
Scope Chain Visualiz



Global Scope
│
├── x = 'jugalx'
│
└── outer()
     │
     ├── x = 'jugaly'
     │
     └── inner()
           │
           └── console.log(x)
                  ↑
                  finds x in outer scope

                  