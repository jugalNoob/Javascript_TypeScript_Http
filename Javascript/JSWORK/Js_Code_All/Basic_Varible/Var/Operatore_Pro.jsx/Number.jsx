1️⃣ What is Number()?

Number() is a type conversion function

Converts a value to a numeric type

| Input       | Result                                |
| ----------- | ------------------------------------- |
| Number      | Returns same number                   |
| String      | Converts if possible, else NaN        |
| Boolean     | `true → 1`, `false → 0`               |
| `null`      | 0                                     |
| `undefined` | NaN                                   |
| Object      | Depends on `valueOf()` / `toString()` |



Number(null);       // 0
Number(true);       // 1
Number(false);      // 0
Number("123");      // 123
Number("abc");      // NaN
Number({});         // NaN
Number([]);         // 0
Number([5]);        // 5


4️⃣ Interview Tip

undefined → Number = NaN

null → Number = 0 ✅ (easy trap)

Always remember: undefined is different from null in type conversion


Code
const ui = 45 / 'opo'
console.log(isNaN(ui))
console.log(Number.isNaN(ui))

Step 1️⃣ What is ui?
45 / 'opo'


'opo' → cannot be converted to a number

So JS tries: 45 / NaN

Result:

ui === NaN


⚠️ Remember:

NaN === NaN   // false

Step 2️⃣ isNaN(ui) → true
How isNaN() works (IMPORTANT)
isNaN(value)


First converts value to Number

Then checks if result is NaN

Example logic:

isNaN('abc')
→ Number('abc') → NaN
→ true


Your case:

isNaN(ui)
→ isNaN(NaN)
→ true


✅ Output:

true

Step 3️⃣ Number.isNaN(ui) → true
How Number.isNaN() works
Number.isNaN(value)


❌ NO type conversion

✅ Returns true ONLY if value is exactly NaN

Your case:

Number.isNaN(NaN)
→ true


✅ Output:

true

🧠 So why are BOTH true here?