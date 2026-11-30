For interviews, these are the major JavaScript function types from basic to advanced.

1. Function Declaration
function test() {
    console.log("Hello");
}

test();

ASCII:

function test(){}
         │
         ▼
   Function Name

test()
   │
   ▼
 Execute
2. Function Expression

Function stored in a variable.

const test = function() {
    console.log("Hello");
};

test();

ASCII:

Function
   │
   ▼
Stored In Variable

test
 │
 ▼
function(){}
3. Named Function Expression
const test = function myFunc() {
    console.log("Hello");
};

test();
test
 │
 ▼
function myFunc(){}

Used mostly for debugging and stack traces.

4. Arrow Function
const test = () => {
    console.log("Hello");
};

Short syntax.

() => {}
 ▲
 │
Arrow Function
5. IIFE (Immediately Invoked Function Expression)
(function () {
    console.log("Hello");
})();

Runs immediately.

Create Function
      │
      ▼
 Execute Immediately
6. Callback Function

Function passed to another function.

function greet(name) {
    console.log(name);
}

function test(callback) {
    callback("Jugal");
}

test(greet);

ASCII:

test()
 │
 ▼
greet()
 │
 ▼
Execute Later
7. Higher-Order Function (HOF)

A function that takes or returns another function.

function test(callback) {
    callback();
}

OR

function test() {
    return function() {
        console.log("Hello");
    };
}

ASCII:

Function
   │
   ▼
Uses Another Function

Examples:

map()
filter()
reduce()
setTimeout()
8. Constructor Function

Creates objects using new.

function User(name) {
    this.name = name;
}

const u1 = new User("Jugal");

ASCII:

new User()
     │
     ▼
Create Object

{
 name:"Jugal"
}
9. Generator Function

Can pause and resume.

function* test() {
    yield 1;
    yield 2;
}
const gen = test();

gen.next();

ASCII:

yield 1
  │
Pause
  │
next()
  ▼
yield 2
10. Async Function

Always returns a Promise.

async function test() {
    return "Hello";
}

Output:

Promise { "Hello" }

ASCII:

Async Function
      │
      ▼
Returns Promise



11. Closure Function

Function remembers outer variables.

function outer() {
    let count = 0;

    return function inner() {
        count++;
        console.log(count);
    };
}

const test = outer();

test();
test();

Output:

1
2

ASCII:

outer()
 │
 ▼
count=0
 │
 ▼
inner()
 │
 ▼
Remembers count
12. Recursive Function

Calls itself.

function test(n) {
    if (n === 0) return;

    console.log(n);

    test(n - 1);
}

test(3);

Output:

3
2
1

ASCII:

test(3)
 │
 ▼
test(2)
 │
 ▼
test(1)
13. Anonymous Function

Function without a name.

function() {
   console.log("Hello");
}

Usually used inside:

setTimeout(function() {
   console.log("Hello");
}, 1000);
14. Method Function

Function inside an object.

const user = {
    name: "Jugal",
    greet() {
        console.log(this.name);
    }
};

user.greet();

ASCII:

Object
 │
 ▼
Function Property
15. Getter Function
const user = {
    firstName: "Jugal",

    get name() {
        return this.firstName;
    }
};

console.log(user.name);

No parentheses needed.

16. Setter Function
const user = {
    set name(value) {
        this.firstName = value;
    }
};

user.name = "Aman";

Used for controlled updates.

17. Immediately Returning Function (Factory Function)

Returns objects.

function createUser(name) {
    return {
        name
    };
}

const user = createUser("Jugal");

ASCII:

Input
 │
 ▼
Factory
 │
 ▼
Object
18. Currying Function

One argument at a time.

function add(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

console.log(add(1)(2)(3));

Output:

6
19. Function Returning Function
function test() {
    return function() {
        console.log("Hello");
    };
}

const fn = test();

fn();
20. Immediately Returned Arrow Function
const test = () => () => () => "Hello";

console.log(test()()());

Common in React and functional programming.

21. Async Generator Function

Combination of async + generator.

async function* test() {
    yield 1;
    yield 2;
}

Used in streams and large async data processing.

22. Class Method
class User {
    greet() {
        console.log("Hello");
    }
}

const u = new User();

u.greet();
23. Static Method
class User {
    static greet() {
        console.log("Hello");
    }
}

User.greet();

No object creation required.

24. Immediately Invoked Arrow Function
(() => {
    console.log("Hello");
})();
Senior Interview Categories
BASIC
├── Function Declaration
├── Function Expression
├── Arrow Function
├── Anonymous Function
├── Method Function

INTERMEDIATE
├── Callback Function
├── Higher Order Function
├── Constructor Function
├── Recursive Function
├── Closure Function
├── Factory Function

ADVANCED
├── Generator Function
├── Async Function
├── Async Generator
├── Currying Function
├── Getter
├── Setter
├── Class Method
├── Static Method
├── Function Returning Function
├── IIFE

If you master these 24 types along with hoisting, this, call/apply/bind, closures, prototypes, event loop, async/await, promises, and HOFs, you'll cover most JavaScript function questions asked from junior through senior Node.js interviews.