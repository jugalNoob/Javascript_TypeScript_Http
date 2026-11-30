Good topic—this is core JavaScript foundation and also heavily asked in interviews. I’ll explain each scope in simple + clear + practical way (no confusion).

🧠 What is “Scope”?

Scope = where a variable is accessible (visible)

🔥 1. Global Scope

👉 Variable declared outside any function/block

let a = 10;

function test() {
  console.log(a); // ✅ accessible
}

test();


✔ Accessible everywhere

🔥 2. Function Scope (Local Scope)

👉 Variable declared inside a function

function test() {
  let b = 20;
  console.log(b); // ✅
}

test();
console.log(b); // ❌ Error


✔ Only inside that function

🔥 3. Block Scope

👉 Variables inside {} (with let and const)

if (true) {
  let x = 5;
  const y = 10;
}

console.log(x); // ❌
console.log(y); // ❌


✔ Only inside block

⚠️ Special Case (var is NOT block scoped)
if (true) {
  var z = 100;
}

console.log(z); // ✅ (leaks outside)


👉 var = function scoped, NOT block scoped

🔥 4. Outer Scope

👉 Parent scope of a function/block

let a = 10;

function outer() {
  let b = 20;

  function inner() {
    console.log(a); // from global (outer)
    console.log(b); // from outer
  }

  inner();
}

🔥 5. Inner Scope

👉 Scope inside another function/block

function outer() {
  let b = 20;

  function inner() {
    let c = 30; // inner scope
    console.log(c);
  }
}

🔥 6. Lexical Scope (VERY IMPORTANT)

👉 Means:

“Scope is decided by where code is written,
 NOT where it is called”

Example:
function outer() {
  let a = 10;

  function inner() {
    console.log(a);
  }

  return inner;
}

const fn = outer();
fn(); // ✅ prints 10


👉 inner remembers a
👉 This is lexical scope + closure

🔥 7. Closure (YOU MISSED THIS — VERY IMPORTANT)

👉 When inner function remembers outer variables

function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const c = counter();
c(); // 1
c(); // 2


👉 count is preserved → closure

🔥 8. Module Scope (advanced, real projects)

👉 In Node.js / ES modules

// file1.js
let secret = "hidden";


👉 Not accessible in another file unless exported

🔥 9. Script Scope (browser)

👉 Variables declared globally in <script>

var a = 10;


👉 Attached to window

🔥 10. Temporal Dead Zone (TDZ) (important)
console.log(a); // ❌ ReferenceError
let a = 5;


👉 let and const are hoisted but not initialized

📊 Summary Table