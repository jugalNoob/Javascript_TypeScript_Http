function calculate(a, b, callback) {
    return callback(a, b);
}

console.log(
    calculate(10, 20, (a, b) => a * b)
);

console.log(a,b,(a,b)=>a*b)



If you mean different types of callback functions, there are several common ways to use them:

1. Callback as a normal function
function test(callback) {
    callback();
}

function hello() {
    console.log("Hello");
}

test(hello);
test()
 ↓
callback = hello
 ↓
callback()
 ↓
hello()
2. Anonymous callback

You don't give the callback a separate name:

function test(callback) {
    callback();
}

test(function () {
    console.log("Hello");
});
3. Arrow-function callback

Same idea, shorter syntax:

test(() => {
    console.log("Hello");
});
4. Callback with parameters

The parent function gives values to the callback:

function calculate(a, b, callback) {
    return callback(a, b);
}

calculate(10, 20, (a, b) => {
    return a + b;
});

Flow:

calculate
   ↓
callback(10, 20)
   ↓
a = 10, b = 20
   ↓
30
5. Synchronous callback

The callback runs immediately during the function execution:

function test(callback) {
    console.log("before");
    callback();
    console.log("after");
}

test(() => {
    console.log("callback");
});

Output:

before
callback
after
6. Asynchronous callback

The callback runs later, after some
 asynchronous operation:

setTimeout(() => {
    console.log("callback");
}, 2000);

console.log("hello");

Output:

hello
callback

After approximately 2 seconds.

Main idea
Callback
│
├── normal function
├── anonymous function
├── arrow function
├── with parameters
├── synchronous callback
└── asynchronous callback

The core concept is always the same:

Pass a function → another function receives it 
→ that function calls it.