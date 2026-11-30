const one=()=>{
    let a=10
    console.log(a)
}
one()





JavaScript works like this:

GLOBAL EXECUTION CONTEXT
+-------------------------------------------+
| Memory Phase       | Code Phase           |
|--------------------|----------------------|
| one =              | const one = () => {} |
| <uninitialized>    |         ↓            |
|      TDZ           | one = function       |
|                    |         ↓            |
|                    |       one()          |
+-------------------------------------------+
                              |
                              v

When one() is called:

        one()
          |
          v
+---------------------------+
| New Function Context      |
|                           |
| Memory Phase              |
| ----------------------    |
| a = <uninitialized>       |
|       TDZ                 |
|                           |
| Code Phase                |
| ----------------------    |
| let a = 10                |
|      ↓                    |
| a = 10                    |
|      ↓                    |
| console.log(a)            |
|      ↓                    |
|     10                    |
+---------------------------+

So remember:

const one = () => {...}

Memory Phase:
one = <uninitialized>
       TDZ

Code Phase:
one = arrow function
       ↓
one()
       ↓
function executes
       ↓
10

The key difference from var is:

var one = function(){}       const one = () => {}
----------------------       ----------------------
Memory Phase                 Memory Phase

one = undefined              one = <uninitialized>
                                   TDZ

So this works:

const one = () => {};
one();                     // ✅

But this does not:

one();                     // ❌ ReferenceError

const one = () => {};

because one is still in the TDZ when the first line runs.




GLOBAL CONTEXT
│
├── Memory Phase
│     one → <uninitialized>
│
└── Code Phase
      │
      ├── const one = () => {}
      │       ↓
      │    one → function
      │
      └── one()
            ↓
      FUNCTION CONTEXT
      │
      ├── Memory Phase
      │     a → <uninitialized>
      │
      └── Code Phase
            │
            ├── let a = 10
            │      ↓
            │    a → 10
            │
            └── console.log(a)
                   ↓
                  10