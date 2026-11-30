Yes, exactly. In your code, both concepts are present at the same time, but they refer to different functions.

function test(call){

    console.log('my name');

    call();
}

function test1(){
    console.log('my friend name');
}

test(test1);


Classification


test      → Higher-Order Function (HOF)
test1     → Callback Function

Why?

test is a Higher-Order Function

Because it accepts another function as an argument:

function test(call) {
    call();
}
test
 │
 ▼
Receives Function
 │
 ▼
Higher-Order Function


test1 is a Callback Function

Because it is passed into another function and executed later:

test(test1);
test1
 │
 ▼
Passed as Argument
 │
 ▼
Executed by test()
 │
 ▼
Callback Function
Full Flow
test(test1)
     │
     ▼
call = test1

test()
 │
 ▼
console.log("my name")

 │
 ▼
call()

 │
 ▼
test1()

 │
 ▼
console.log("my friend name")

Output:

my name

my friend name

Easy Interview Answer

In test(test1):

test  = Higher-Order Function
test1 = Callback Function

A Higher-Order Function uses a Callback Function.

Think of it like:

Higher-Order Function = Boss

Callback Function     = Worker

Boss receives Worker
      │
      ▼
Boss tells Worker to do the job

So your example is the classic interview example showing both HOF and Callback together.