| Keyword | Meaning                                                            |
| ------- | ------------------------------------------------------------------ |
| `let`   | Declares a **block-scoped variable** that **can be reassigned**    |
| `const` | Declares a **block-scoped constant** that **cannot be reassigned** |


2️⃣ Scope Difference

Both let and const are block-scoped:

{
  let a = 10;
  const b = 20;
}
console.log(a, b); // ❌ ReferenceError


✅ Outside the block → variable does not exist

3️⃣ Reassignment
let can be reassigned:
let x = 5;
x = 10;  // ✅ works

const cannot be reassigned:
const y = 5;
y = 10;  // ❌ TypeError

4️⃣ Initialization Requirement

let → can be declared without value

let a;
a = 5; // ✅


const → must be initialized

const b; // ❌ SyntaxError

5️⃣ Objects & Arrays with const

✅ const prevents reassignment, but mutating the object or array is allowed:

const arr = [1,2];
arr.push(3);        // ✅ works
arr[0] = 10;        // ✅ works
arr = [4,5];        // ❌ error

const obj = { a: 1 };
obj.a = 10;          // ✅ works
obj = { b: 2 };      // ❌ error


Important Interview Tip: const → constant reference, not immutable object

6️⃣ Temporal Dead Zone (TDZ)

Both let and const are not hoisted like var

Access before declaration → ReferenceError

console.log(a); // ❌ ReferenceError
let a = 10;

console.log(b); // ❌ ReferenceError
const b = 20;


Memory for the variable exists, but cannot be accessed until declaration → called Temporal Dead Zone

7️⃣ Loops & const vs let

let works in traditional loops:

for (let i = 0; i < 3; i++) {
  console.log(i); // 0 1 2
}


const fails in traditional loops:

for (const i = 0; i < 3; i++) {
  console.log(i); // ❌ TypeError
}


const works in for...of, because each iteration creates a new binding:

for (const val of [10,20,30]) {
  console.log(val); // 10 20 30
}

8️⃣ Best Practices / Interview Tips

Use const by default → safer, prevents accidental reassignment

Use let only if variable changes

Avoid var → hoisting and function-scope bugs

Use const for arrays/objects when reference doesn’t change

Remember: const doesn’t make object immutable


0000000000000000000000000:::::::::::::::::::::::::


6️⃣ continue in loop
for (let i = 1; i < 5; i++) {
  if (i === 3) continue;
  console.log(i);
}

✅ Output
1
2
4

🧠 Why?

continue skips current iteration

3 is skipped