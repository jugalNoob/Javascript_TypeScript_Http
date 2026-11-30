
Your Example
function test(call){

    console.log('my name');

    call();
}

function test1(){
    console.log('my friend name');
}

test(test1);
Classification
test
 │
 ▼
Higher Order Function

test1
 │
 ▼
Callback Function

Flow:

test(test1)

    │
    ▼

my name

    │
    ▼

call()

    │
    ▼

test1()

    │
    ▼

my friend name

Output:

my name
my friend name
Interview Definition
Callback Function
=
A function passed as an argument.

Higher-Order Function
=
A function that accepts another function
or returns another function.
Easy Memory Trick
Function inside Function?