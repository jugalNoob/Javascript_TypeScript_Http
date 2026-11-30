test();
function test(){
    let a=10
    console.log(a)
}

Yes — this works because of function hoisting.

test();

function test() {
    let a = 10;
    console.log(a);
}

Conceptually, JavaScript does this:

GLOBAL EXECUTION CONTEXT
+------------------------------------------------+
| Memory Phase          | Code Phase             |
|-----------------------|------------------------|
|                       |                        |
| test = entire         | test()                 |
| function definition   |    |                   |
|                       |    v                   |
|                       | Function Execution     |
|                       | Context created        |
+------------------------------------------------+

During the Global Memory Phase, a
 function declaration is stored completely:

Memory Phase
----------------------------

test = function test() {
    let a = 10;
    console.log(a);
}

So when the Code Phase starts, JavaScript reaches:

test();

test already contains the function, so JavaScript can call it even though the function declaration appears later in the source code.

Then a new execution context is created for test():

test() Execution Context
+-------------------------------------------+
| Memory Phase       | Code Phase           |
|--------------------|----------------------|
|                    |                      |
| a = <uninitialized>| let a = 10           |
|      (TDZ)         |      ↓               |
|                    | a = 10               |
|                    |      ↓               |
|                    | console.log(a)       |
|                    |      ↓               |
|                    |     10               |
+-------------------------------------------+

So the complete flow is:

1. Global Memory Phase

   test = whole function
            |
            v

2. Global Code Phase

   test()
      |
      v

3. test() Memory Phase

   a = <uninitialized>
        (TDZ)
      |
      v

4. test() Code Phase

   let a = 10
      |
      v
   a = 10
      |
      v
   console.log(a)
      |
      v
     10
Why is this called hoisting?

It looks like JavaScript moved this:

function test() { ... }

above:

test();

But JavaScript doesn't literally move your code. Instead, during the creation/memory phase, the function declaration is created and initialized with the complete function object before code execution starts.

That's why:

test();             // ✅ works

function test() {
    console.log("Hello");
}

But this is different:

test();             // ❌ ReferenceError

const test = function () {
    console.log("Hello");
};

because const test starts in the TDZ / uninitialized state, whereas a function declaration is initialized with the complete function during creation.