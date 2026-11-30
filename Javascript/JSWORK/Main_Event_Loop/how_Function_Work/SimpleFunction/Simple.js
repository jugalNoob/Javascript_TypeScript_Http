function test(){
    let a=10
    console.log(a)
}

test()



For your function:

function test() {
    let a = 10;
    console.log(a);
}

test();

JavaScript works conceptually like this:

+----------------------------+-----------------------------+
|       Memory Phase         |         Code Phase          |
|----------------------------|-----------------------------|
|                            |                             |
| test = function {...}      | test()                      |
|                            |    |                        |
|                            |    v                        |
|                            | New Function Execution      |
|                            | Context is created          |
|                            |                             |
|                            | +-------------------------+ |
|                            | | Function: test()        | |
|                            | |-------------------------| |
|                            | | Memory Phase            | |
|                            | | a = <uninitialized>     | |
|                            | |       (TDZ)             | |
|                            | |                         | |
|                            | | Code Phase              | |
|                            | | let a = 10              | |
|                            | |      ↓                  | |
|                            | | a = 10                  | |
|                            | |      ↓                  | |
|                            | | console.log(a)          | |
|                            | |      ↓                  | |
|                            | |     10                  | |
|                            | +-------------------------+ |
|                            |                             |
+----------------------------+-----------------------------+

The important part is that there are two execution contexts.

Global Execution Context
        |
        | Memory Phase
        | test = entire function
        |
        | Code Phase
        | test()
        v
Function Execution Context
        |
        | Memory Phase
        | a = <uninitialized>
        |       TDZ
        |
        | Code Phase
        | let a = 10
        |      ↓
        | a becomes 10
        |      ↓
        | console.log(a)
        |      ↓
        |     10
        v
Function finishes

So one correction to your diagram: a is not created in the global Memory Phase. Because a belongs to test(), it gets its <uninitialized> state only when test() is called and the function's own execution context is created.