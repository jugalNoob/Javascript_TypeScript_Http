const three = [] && 0 && true;
console.log(0

    const three = [] && 0 && true;

🔍 Step-by-Step Evaluation
Expression
[] && 0 && true

Step 1
[]   → truthy


➡ continue

Step 2
0    → falsy


➡ STOP and return 0

true is never evaluated.


console.log(three)

)



const one = false || {} || null;
const two = null || false || '';
const three = [] || 0 || true;

console.log(one, two, three);


console.log((2 + 2) * 2  + (5 + 10))
🧮 Step-by-step Evaluation
1️⃣ Parentheses first
(2 + 2) = 4
(5 + 10) = 15


Now the expression becomes:

4 * 2 + 15

:::::::::::::::::::::::::::::::::::::::::::::::::::: ------------------------------------>>>



// let a = 3;
// let b = new Number(3);
// let c = 3;
// What are these?
// a → primitive number

// b → Number object (wrapper object)

// c → primitive number

✅ Output Explained
1️⃣ a == b
console.log(a == b); // true

Why?

== → loose equality

JS converts object → primitive using valueOf()

new Number(3) → 3


So:

3 == 3 → true

2️⃣ a === b
console.log(a === b); // false

Why?

=== → strict equality

Checks type + value

number !== object


So:

false

3️⃣ b === c
console.log(b === c); // false

Why?

Object vs primitive

No type conversion in ===

📊 Summary Table (Interview Gold)


| Expression | Result | Reason                        |
| ---------- | ------ | ----------------------------- |
| `a == b`   | true   | object → primitive conversion |
| `a === b`  | false  | number ≠ object               |
| `b === c`  | false  | object ≠ number               |


::::::::::::::::::::::::: ------------------------------->>

console.log([[]])
console.log({{}})

console.log([{ }]); // array with empty object


1️⃣ console.log([[]])
✅ Output
[ [] ]

🧠 Why?

[[]] means: an array that contains one element

That one element itself is an empty array

Structure:

[
  []   // index 0
]

Proof
const a = [[]];
console.log(a.length); // 1
console.log(a[0]);     // []


✔️ This is valid JavaScript

2️⃣ console.log({{}})
❌ ERROR
SyntaxError: Unexpected token '{'

🧠 Why is this invalid?

In JavaScript:

{} = object literal

{{}} = ❌ NOT valid syntax

JS does not allow nested object literals like this without keys

✅ Correct object syntax
✔️ Valid
console.log({});

console.log({ a: {} });

console.log({ key: { inner: {} } });

❌ Invalid
{{}}        // ❌
{ {} }      // ❌


Because objects must have key-value pairs

🔑 Comparison Table


| Code   | Valid? | Result                       |
| ------ | ------ | ---------------------------- |
| `[[]]` | ✅      | Array containing empty array |
| `[]`   | ✅      | Empty array                  |
| `{}`   | ✅      | Empty object                 |
| `{{}}` | ❌      | Syntax error                 |

🎯 Interview One-Liner

“Arrays can contain any values including other arrays,
but objects must always have key–value pairs.”

🧪 Extra (Tricky but Valid)
console.log([{ }]); // array with empty object

::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::


console.log([10,20]+[10,30])
🎯 Interview One-Liner

“When using + with arrays, JavaScript converts them to strings
 using toString() and concatenates them.”