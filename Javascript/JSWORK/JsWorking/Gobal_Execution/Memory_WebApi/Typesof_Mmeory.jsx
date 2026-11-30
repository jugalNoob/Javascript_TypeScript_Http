| Memory Type       | Stores                    | Managed By |
| ----------------- | ------------------------- | ---------- |
| Stack             | Primitives, call stack    | JS Engine  |
| Heap              | Objects, arrays, closures | GC         |
| Static            | Function definitions      | Engine     |
| Execution Context | Local scope               | Engine     |
| Closure           | Captured variables        | Heap       |
| Code Space        | Bytecode/JIT code         | Engine     |
| GC Memory         | Unused memory             | GC         |




🔥 Types of Memory in JavaScript
1️⃣ Stack Memory (Call Stack)
📌 What is it?

Stores primitive values

Stores function execution contexts

Uses LIFO (Last In, First Out)

🧠 Stores:

number, string, boolean, null, undefined, symbol, bigint

Function calls & local variables

✅ Example
let a = 10;
let b = a;
b = 20;

console.log(a); // 10

🧠 Why?

b gets a copy of a

2️⃣ Heap Memory
📌 What is it?

Stores objects and reference types

Dynamic memory allocation

Managed by Garbage Collector

🧠 Stores:

Objects {}, arrays []

Functions

Closures

DOM nodes

✅ Example
let obj1 = { x: 10 };
let obj2 = obj1;

obj2.x = 20;
console.log(obj1.x); // 20

🧠 Why?

Both point to same memory reference

3️⃣ Static Memory (Compile-time / Metadata)
📌 What is it?

Stores function definitions

Stores scope info

Stored once and reused

🧠 Example
function test() {
  return 10;
}


Function code is stored once

Calls only create stack frames

4️⃣ Execution Context Memory
📌 What is it?

Created when a function runs:

Variable Environment

Lexical Environment

this

🧠 Includes:

Parameters

Local variables

Inner functions

✅ Example
function outer() {
  let x = 10;
  function inner() {
    console.log(x);
  }
  inner();
}


x survives due to closure

5️⃣ Closure Memory (Preserved Heap Memory) 🔥
📌 What is it?

Variables captured by inner functions

Stored in heap even after outer function finishes

✅ Example
function counter() {
  let count = 0;
  return () => ++count;
}

const inc = counter();
inc(); // 1
inc(); // 2

🧠 Why?

count is kept alive by closure

6️⃣ Code Space / Bytecode Memory (Engine Level)
📌 What is it?

Stores compiled bytecode / JIT optimized code

Managed by V8 internally

🧠 Not directly accessible to developers
7️⃣ Garbage-Collected Memory
📌 What is it?

Memory that is no longer reachable

Cleaned automatically

🧠 GC strategies:

Mark & Sweep

Generational GC

Incremental GC

❌ Memory Leak Example
let cache = {};
function leak() {
  cache.data = new Array(1000000);
}

🧾 Summary Table (Interview Ready)