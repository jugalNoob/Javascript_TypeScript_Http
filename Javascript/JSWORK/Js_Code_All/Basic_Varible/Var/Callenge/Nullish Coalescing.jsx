Code
let x = undefined;

console.log(x || 'jugal');
console.log(x ?? 'jugal');

✅ Output
jugal
jugal


So both print the same here, but for very different reasons.

1️⃣ || (Logical OR)
Rule
A || B


➡️ Returns B if A is falsy

Falsy values in JS
false
0
-0
""        (empty string)
null
undefined
NaN

Evaluation
x || 'jugal'
undefined || 'jugal'


undefined is falsy

So JS returns the right side

✅ Result:

'jugal'

🔥 Key idea

|| does NOT check for null or undefined specifically
It checks truthiness

2️⃣ ?? (Nullish Coalescing)
Rule
A ?? B


➡️ Returns B ONLY IF A is null or undefined

Only two values trigger it
null
undefined

Evaluation
x ?? 'jugal'
undefined ?? 'jugal'


x is undefined

So fallback happens

✅ Result:

'jugal'

🧠 Why ?? was introduced

To fix bugs caused by ||

🚨 Where || BREAKS but ?? WORKS
let count = 0;

console.log(count || 10); // ❌ 10 (WRONG)
console.log(count ?? 10); // ✅ 0  (CORRECT)


Why?

0 is falsy

But 0 is a valid value

|| incorrectly replaces it

?? does NOT

📊 Difference Table (Interview Gold)

| Case | || | ?? |
|----|----|----|
| undefined | fallback | fallback |
| null | fallback | fallback |
| 0 | ❌ fallback | ✅ keeps 0 |
| "" | ❌ fallback | ✅ keeps "" |
| false | ❌ fallback | ✅ keeps false |
| Purpose | truthy check | null safety |

🏗️ Production / System Design Usage
❌ Buggy (very common)
const page = req.query.page || 1;


If user sends page=0 → ❌ becomes 1

✅ Correct
const page = req.query.page ?? 1;

✅ Config values (Node.js, Kafka, Redis, DB)
const timeout = config.timeout ?? 5000;

🧠 Mental Model (Easy to Remember)

|| → “Is this truthy?”

?? → “Is this missing?”

🏁 Final One-Line Summary

Use || for boolean logic,
Use ?? for safe default values.

If you want, I can now:

Show operator precedence bugs (|| + && + ??)

Create real API bug examples

Compare with Python / Java defaults

Give interview trick questions