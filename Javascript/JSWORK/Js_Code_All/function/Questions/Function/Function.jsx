Easy way to remember

Function Declaration → Function has its own 
public name.

Function Expression → Function is 
stored in a variable.

Named Function Expression → Stored in a
 variable, but also has a private internal 
 name (useful for recursion and debugging).



| Type                      | Syntax                        | Hoisted | Called By |
| ------------------------- | ----------------------------- | ------- | --------- |
| Function Declaration      | `function test(){}`           | ✅ Yes   | `test()`  |
| Function Expression       | `let ui = function(){}`       | ❌ No    | `ui()`    |
| Named Function Expression | `let ux = function test1(){}` | ❌ No    | `ux()`    |




// Differnet Types of function 

let ui=function(){
    console.log('test')
}
ui()

function test(){
    console.log('simple')
}
test()

let ux=function test1(){
console.log('type function')
}

ux()


| Type                      | Syntax                        | Hoisted | Called By |
| ------------------------- | ----------------------------- | ------- | --------- |
| Function Declaration      | `function test(){}`           | ✅ Yes   | `test()`  |
| Function Expression       | `let ui = function(){}`       | ❌ No    | `ui()`    |
| Named Function Expression | `let ux = function test1(){}` | ❌ No    | `ux()`    |
