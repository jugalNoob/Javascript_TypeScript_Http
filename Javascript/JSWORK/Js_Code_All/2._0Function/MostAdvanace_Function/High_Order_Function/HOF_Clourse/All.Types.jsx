Higher-Order Function (HOF)

A Higher-Order Function is a function that:

1. Accepts another function as an argument
             OR
2. Returns another function
Type 1: Accept Function
function test(callback) {
    callback();
}

function hello() {
    console.log("Hello");
}

test(hello);
Flow
hello()
   ▲
   │
Passed into test()

test(hello)
     │
     ▼
callback = hello

callback()
     │
     ▼
hello()

     │
     ▼
Hello

Output:

Hello
Why is test a Higher-Order Function?

Because it receives a function:

function test(callback)
callback
   ▲
   │
Function received
Type 2: Return Function
function test() {

    return function() {
        console.log("Hello");
    };

}
Flow
test()
  │
  ▼
Returns Function

function() {
   console.log("Hello");
}

Using it:

const fn = test();

fn();

Output:

Hello
Real-Life Analogy

Think of a restaurant.

Restaurant
    │
    ▼
Accepts Order Function

"Make Pizza"
"Make Burger"
"Make Pasta"

Restaurant doesn't know which food.

It receives a task (function) and executes it.

Restaurant
     │
     ▼
Higher Order Function

Order
     │
     ▼
Callback Function
Array Methods are HOFs
map()
const arr = [1, 2, 3];

const result = arr.map(function(num) {
    return num * 2;
});

console.log(result);

Output:

[2, 4, 6]

Flow:

map()
 │
 ▼
Receives Function

function(num){
   return num * 2
}

Since map() accepts a function:

map() = Higher Order Function
filter()
const arr = [1,2,3,4,5];

const result = arr.filter(function(num){
    return num > 2;
});
filter()
    │
    ▼
Accepts Function

HOF.

setTimeout()
setTimeout(function() {
    console.log("Hello");
}, 1000);
setTimeout
     │
     ▼
Accepts Function

HOF.