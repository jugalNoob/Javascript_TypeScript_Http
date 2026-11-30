let a = 3;
let b = new Number(3); // Number object (wrapper)
let c = 3;

console.log(a == b);  
console.log(a === b);
console.log(b === c);

🧠 Key Concept: Primitive vs Wrapper Object

| Variable | Type                      | Value   |
| -------- | ------------------------- | ------- |
| `a`      | `number` (primitive)      | `3`     |
| `b`      | `object` (Number wrapper) | `{ 3 }` |
| `c`      | `number` (primitive)      | `3`     |


1️⃣ console.log(a == b)
Output → ✅ true
Why?

== does type coercion

JS converts b (Number object) → primitive value 3

Comparison becomes:

3 == 3  // true

2️⃣ console.log(a === b)
Output → ❌ false
Why?

=== checks value + type

a is number

b is object

number !== object

3️⃣ console.log(b === c)
Output → ❌ false
Why?

Same reason:

b → object

c → number

🔑 Interview Rule (VERY IMPORTANT)

Never use new Number(), new String(), or new Boolean()

They create objects and cause unexpected comparisons.

✅ Correct Way
let x = Number(3); // primitive

🧪 Proof
typeof a  // "number"
typeof b  // "object"
typeof c  // "number"

🎯 Interview One-Liner

“== performs type coercion, while === compares both type and value. Wrapper objects like new Number() are objects, not primitives.”


00000000000000000000000000000000000000000000000::::::::::::::::


2️⃣ var redeclaration
var num = 8;
var num = 10;
console.log(num);

✅ Output
10

🧠 Why?

var allows re-declaration

Last assignment wins

❌ let / const would throw an error.
0000000000000000000000000000000000000000000000000 ----------------->>>

const sum = eval('10*10+5');
console.log(sum);

Output
105

🧠 What does eval() mean?

eval() executes a string as JavaScript code

So this:

eval('10*10+5')


Becomes:

10 * 10 + 5


JS evaluates it using operator precedence:

* first → 10 * 10 = 100

+ next → 100 + 5 = 105

🔍 Step-by-step

String passed: '10*10+5'

JS engine parses it as code

Executes the expression

Returns the result → 105

⚠️ Why eval() is dangerous (VERY IMPORTANT)
❌ Security risk
eval(userInput); // can execute malicious code


Example:

eval("alert('Hacked!')");
eval("while(true){}"); // freezes app

❌ Performance issue

JS engine cannot optimize code inside eval

Slower execution

❌ Scope confusion
eval("var x = 10");
console.log(x); // x leaks into scope

✅ Safer alternatives (INTERVIEW READY)
✔️ Math calculation
const sum = Function('return 10*10+5')();

✔️ Simple expressions (recommended)
const sum = 10 * 10 + 5;

✔️ JSON parsing (NEVER use eval)
JSON.parse('{"a":1}');

🧠 Interview One-Liner

“eval() executes a string as JavaScript code, but it is
 unsafe, slow, and should be avoided in production.”

🔑 When is eval acceptable?

Almost never

Only in controlled environments (debug tools, sandboxes)

0000000000000000000 --------------------------->>>

// 🔥 IMPORTANT COMMENTED QUESTIONS (Interview Quick Hits)
// typeof typeof 1
// typeof 1 → "number"
// typeof "number" → "string"

console.log(typeof typeof  typeof 1)



000000000000000000000 ------------------------------>>>

7️⃣ Boolean arithmetic (VERY IMPORTANT)
var xx = true + true + true * 3;
console.log(xx);

✅ Output
5

🧠 Step-by-step
true → 1

true * 3 = 3
true + true = 2

2 + 3 = 5

Operator precedence:
* runs before +

00000000000000000000000000000000000000000 ---------------->>

3️⃣ OBJECTS: Why [] == 0 is true

This is where interviews get brutal 😈

[] == 0


[] == 0
↓
'' == 0
↓
0 == 0
↓
true

🔑 Core Rule Behind All 3 Lines

Objects → primitive → string → number (when using ==)

🔥 Extra Examples (Same Rule)
[] == ''      // true
[] == false   // true   (false → 0)
[1] == 1      // true   ('1' → 1)
[1,2] == '1,2' // true




console.log([] == true)
console.log([] == false)

console.log(0 == false)

👉 Rule: If one operand is an object, convert it to a primitive.


When one side is an object (like an array) and the other is a number, 
JavaScript first converts the object to a primitive. For arrays,
 this becomes an empty string, which is then converted to a number.
Key rule

Objects are compared by reference, not value —
but first they are converted to primitives when used with ==, +, or <.

:::::::::::::::::::::::::::::::::::::::::::::::::::
1️⃣ The + operator is special

In JS, + can mean:

String concatenation

Numeric addition

Which one it chooses depends on the type of operands.

2️⃣ Rule: Type coercion for +

If either operand is a string → + becomes string concatenation

JS converts the other operand to a string

If neither operand is a string → + becomes numeric addition

JS converts both operands to numbers

3️⃣ Example 1: true + 'true'
true + 'true'


One operand is a string ('true')

So + becomes string concatenation

Boolean true is converted to a string: "true"

Execution:

1️⃣ console.log(true + 'true')

console.log(true - 'true')
🧠 What happens

One operand is a string

+ becomes string concatenation

true is converted to a string

Conversion
true  → "true"

Execution
"true" + "true"

✅ Output
truetrue

2️⃣ console.log(true + 4)
🧠 What happens

No string involved

+ becomes numeric addition

true is converted to a number


console.log(true + 'true')
console.log(true + 4)
🔄 Boolean coercion rules
Number(true)  // 1
Number(false) // 0

String(true)  // "true"
String(false) // "false"

6️⃣ Key takeaway

The + operator decides the type of conversion:

If any operand is a string → string concatenation

Else → numeric addition

So JS decides the conversion based on the operator context,
 not always number or string.

🔥 Interview one-liner

+ triggers type coercion: if a string is present → 
other operand becomes string; else → operands become numbers.


| Conversion | `true` | `false` |
| ---------- | ------ | ------- |
| Number     | 1      | 0       |
| String     | "true" | "false" |

:::::::::::::::::::::::::::::::::::: ----------------------------?




console.log(undefined && 'jugal' || false || true)

Your expression has operator precedence + short-circuiting at play.

Code
console.log(undefined && 'jugal' false || true)


⚠️ This code is actually invalid JavaScript because 'jugal' false is missing an operator.

I’ll assume you meant this 👇 (very common interview case):

console.log(undefined && 'jugal' || false || true)

Step-by-step execution 🧠
1️⃣ Operator precedence
&&  → higher priority
||  → lower priority


So JS evaluates && first.

2️⃣ Evaluate undefined && 'jugal'
undefined && 'jugal'


Rule of &&:

Returns first falsy value

Stops immediately (short-circuit)

✅ undefined is falsy
➡️ Result = undefined

3️⃣ Expression becomes
undefined || false || true

4️⃣ Evaluate ||

Rule of ||:

Returns first truthy value

Stops immediately


| Step        | Value  | Result   |
| ----------- | ------ | -------- |
| `undefined` | falsy  | continue |
| `false`     | falsy  | continue |
| `true`      | truthy | **STOP** |



➡️ Final result = true

✅ Final Output
true

🔑 One-line interview answer

&& returns the first falsy value, || returns the first truthy value, and && runs before ||.


00000000000000000000000000000000 ------------------------->>>


// console.log('I want pizza'[0]);