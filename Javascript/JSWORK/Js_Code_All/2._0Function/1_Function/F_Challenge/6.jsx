console.log(`${(x => x)('I love')} to program`);

⭐ Interview Tip

You may be asked:

“What is the output and why?”

Correct answer:

Output is "I love to program" because the arrow function returns
 the string and template literal interpolates it.


00000000000000000000000000000000000000 ----------------------->>>


// const myFunc = ([x, y, z]) => {
//   console.log(x, y, z);
// };

// myFunc([1, 2, 3]);


// function test({a} = {}) {
//   console.log(a);
// }

const myFunc = ({ x, y, z }) => {
  console.log(x, y, z);
};

myFunc({ x: 1, y: 2, z: 3 }) 







00000000000000000000000000000000000000000000000000000000::::::
✅ Output
10

🔍 WHY it prints 10 (not 'jugal')

This is because of Scope + Shadowing.

🧠 JavaScript Scope Rule (Simple)

JavaScript always looks for a variable in the nearest scope first.

Scope order:

1️⃣ Local (function / block)
2️⃣ Outer scopes
3️⃣ Global scope

Step-by-Step Execution
1️⃣ Global scope
let x = 'jugal'


✔ Exists in global scope

2️⃣ Inside Maintest()
let x = 10


✔ Creates a new local variable
✔ This shadows the global x

3️⃣ console.log(x)

JavaScript searches:

Local scope → ✅ found x = 10

Stops searching ❌

Global x is ignored

🔥 This is called Variable Shadowing
let x = 'global'

function test() {
  let x = 'local' // shadows global x
  console.log(x)
}

❓ Why NOT use global x automatically?

Because global variables are dangerous:

Cause unexpected bugs

Can be overwritten

Hard to debug

Break modular code

So JS follows lexical scoping (safe + predictable).

🧪 Proof: Remove local x
let x = 'jugal'

function Maintest() {
    console.log(x)
}

Maintest()

✅ Output
jugal


Now JS:

Local scope ❌

Goes to global scope ✅

🧠 Rule You Should Remember (Interview 🔥)

Local scope always wins over global scope.

⚠️ Extra Trap: var behaves differently
var x = 'global'

function test() {
  var x = 'local'
  console.log(x)
}


Still shadows — but var is function-scoped, not block-scoped.