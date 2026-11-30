nterview Question

Q: What is the difference between a normal function and a const arrow function in JavaScript?

function test() {
    console.log("Hello");
}

vs

const test = () => {
    console.log("Hello");
};
Simple Answer
Function Declaration	Const Arrow Function
Memory Phase stores the whole function	Memory Phase stores uninitialized
Can call before declaration	Cannot call before declaration
Hoisted completely	Variable is hoisted, value is not assigned
Function available in Memory Phase	Function created in Code Phase
Function Declaration
test();

function test() {
    console.log("Hello");
}
Memory Phase
test ---> function() {
            console.log("Hello");
         }
Output
Hello

Works because the entire function is stored during Memory Phase.

Const Arrow Function
test();

const test = () => {
    console.log("Hello");
};
Memory Phase
test ---> uninitialized
Output
ReferenceError:
Cannot access 'test' before initialization

Fails because the function is assigned only during Code Phase.

One-Line Interview Answer
Function declarations are fully hoisted and stored in Memory Phase,
while const arrow functions are hoisted as variables and remain
uninitialized until Code Phase.