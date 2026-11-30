1. Callback Function ✅

Your code:

function test(call) {

    console.log('my name');
    call();
}

function test1() {
    console.log('my friend name');
}

test(test1);
Flow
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
Why is test1 a Callback?
test(test1);

You pass test1 into another function.

test1
  │
  ▼
Passed as argument
  │
  ▼
Executed later

Definition:

Callback Function
=
A function passed as an argument
to another function and executed later.