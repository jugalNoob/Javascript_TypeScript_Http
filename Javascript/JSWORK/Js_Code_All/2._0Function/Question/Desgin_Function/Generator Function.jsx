



A Generator Function is a special function that can pause and resume its execution.

Normal function:

function test() {
    console.log(1);
    console.log(2);
    console.log(3);
}

test();

Output:

1
2
3

Everything runs at once.

Generator Syntax

function* test() {
    yield 1;
    yield 2;
    yield 3;
}

Notice the *

function*
        ▲
        │
 Generator Function
What does yield mean?

Think of yield as:

Pause Here

Example:

function* test() {
    yield 1;
    yield 2;
    yield 3;
}
Start
  │
  ▼
yield 1
  │
Pause
  │
Resume
  ▼
yield 2
  │
Pause
  │
Resume
  ▼
yield 3
  │
Pause
  ▼
End
Calling a Generator
function* test() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = test();

Important:

test();

does not execute the generator body.

It returns a Generator Object.

test()
  │
  ▼
Generator Object

Memory:

gen
 │
 ▼
Generator Object
Running It

Use .next()

console.log(gen.next());

Output:

{ value: 1, done: false }

ASCII:

gen.next()
    │
    ▼
yield 1
    │
    ▼
Pause

value = 1


done = false

Second Next

console.log(gen.next());

Output:

{ value: 2, done: false }

Flow:

yield 1
   │
Paused
   │
next()
   ▼
yield 2
Third Next
console.log(gen.next());

Output:

{ value: 3, done: false }


Fourth Next


console.log(gen.next());

Output:

{ value: undefined, done: true }


All yields finished
       │
       ▼
Generator completed

done = true


Complete Flow


function* test() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = test();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
next()
 │
 ▼
1

next()
 │
 ▼
2

next()
 │
 ▼
3

next()
 │
 ▼
finished

Output:

{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
{ value: undefined, done: true }
Real Example
function* ticketCounter() {
    yield "Ticket 1";
    yield "Ticket 2";
    yield "Ticket 3";
}

const ticket = ticketCounter();

console.log(ticket.next().value);
console.log(ticket.next().value);
console.log(ticket.next().value);

Output:

Ticket 1
Ticket 2
Ticket 3

Think:

Customer 1
   │
   ▼
Ticket 1

Customer 2
   │
   ▼
Ticket 2

Customer 3
   │
   ▼
Ticket 3

Generator remembers where it stopped.

Generator vs Normal Function





| Normal Function       | Generator Function                |
| --------------------- | --------------------------------- |
| Runs completely       | Can pause                         |
| Uses `return`         | Uses `yield`                      |
| Returns one value     | Returns multiple values over time |
| No state after finish | Remembers state                   |



xample:

function add() {
    return 10;
}
Call
 │
 ▼
10
 │
 ▼
End

Generator:

function* add() {
    yield 10;
    yield 20;
}
Call
 │
 ▼
10
 │
Pause

next()
 │
 ▼
20
 │
Pause
Interview Points
function*   → Generator declaration
yield       → Pause execution and return value
next()      → Resume execution
value       → Current yielded value
done        → Generator finished or not
Internal Mental Model
Generator Function
        │
        ▼
function* test()
        │
        ▼
Generator Object
        │
        ▼
next()
        │
        ▼
yield
        │
Pause
        │
Resume with next()
        ▼
yield
        │
Pause
        ▼
Finished

A common senior-level use case is processing large datasets, pagination, streaming data, or custom iterators without loading everything into memory at once. Generators produce values one by one, only when requested via next().