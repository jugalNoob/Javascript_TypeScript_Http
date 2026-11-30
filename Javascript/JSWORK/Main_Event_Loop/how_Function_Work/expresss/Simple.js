This is called a Function Expression because you
 create a function and assign/store it in a variable.

A good one-line definition to remember:

Function expression = a function stored/assigned as 
a value in a variable.



Your diagram is close. For this function expression:

one();
var one = function () {
    let a = 10;
    console.log(a);
};


The full working in the same ASCII style is:

                    GLOBAL EXECUTION CONTEXT
+----------------------------------------------------------------+
|                                                                |
|       MEMORY PHASE                 CODE PHASE                   |
|                                                                |
|       one = undefined              one = function(){...}        |
|                                           |                    |
|                                           v                    |
|                                         one()                  |
|                                           |                    |
|                                           v                    |
|                              CREATE FUNCTION EXECUTION CONTEXT  |
|                                           |                    |
+-------------------------------------------|--------------------+
                                            |
                                            v


                      one() EXECUTION CONTEXT
              +-----------------------------------------+
              |                                         |
              |  MEMORY PHASE        CODE PHASE         |
              |                                         |
              |  a = <uninitialized> let a = 10         |
              |       (TDZ)                |             |
              |                            v             |
              |                         a = 10           |
              |                            |             |
              |                            v             |
              |                     console.log(a)       |
              |                            |             |
              |                            v             |
              |                           10             |
              |                                         |
              +-----------------------------------------+
                              |
                              v
                       one() FINISHED
Call Stack

At the beginning:

CALL STACK
+-----------------------+
| Global Execution      |
| Context               |
+-----------------------+

When JavaScript reaches:

one();

a new function execution context is pushed:

CALL STACK
+-----------------------+
| one()                 |  ← running
+-----------------------+
| Global Execution      |
| Context               |
+-----------------------+

Inside one():

        one()
          |
          v
+-----------------------+
| Memory Phase          |
|                       |
| a = <uninitialized>   |
|        TDZ            |
+-----------------------+
          |
          v
+-----------------------+
| Code Phase            |
|                       |
| let a = 10            |
|      |                |
|      v                |
| a = 10                |
|      |                |
|      v                |
| console.log(a)        |
|      |                |
|      v                |
|     10                |
+-----------------------+

After console.log(a) prints 10, one() finishes and is popped:

CALL STACK

Before                     After
----------------           ----------------
+--------------+           +--------------+
| one()        |           | Global       |
+--------------+           +--------------+
| Global       |
+--------------+

Then Global finishes:

CALL STACK
+----------------+
|     EMPTY      |
+----------------+
Complete flow in one diagram
var one = function(){...}
          |
          v
+----------------------+
| GLOBAL MEMORY PHASE  |
|                      |
| one = undefined      |   ← because of var
+----------------------+
          |
          v
+----------------------+
| GLOBAL CODE PHASE    |
|                      |
| one = function(){...}|
+----------------------+
          |
          v
        one()
          |
          | push to Call Stack
          v
+--------------------------+
| one() MEMORY PHASE       |
|                          |
| a = <uninitialized>      |
|        TDZ               |
+--------------------------+
          |
          v
+--------------------------+
| one() CODE PHASE         |
|                          |
| let a = 10               |
|      ↓                   |
| a = 10                   |
|      ↓                   |
| console.log(a)           |
|      ↓                   |
|     10                   |
+--------------------------+
          |
          v
   one() removed
   from Call Stack
          |
          v
   Global finishes
          |
          v
    CALL STACK EMPTY
