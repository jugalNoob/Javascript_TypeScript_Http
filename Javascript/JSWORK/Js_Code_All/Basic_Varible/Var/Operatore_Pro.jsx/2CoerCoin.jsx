🔹 What is Type Coercion?

Type coercion = JavaScript automatically converts types when using loose equality ==.

'5' == 5   // true

🔹 GOLDEN RULE of == (VERY IMPORTANT)

When using ==:

✅ If types are DIFFERENT

JavaScript tries to convert both values to the SAME TYPE
➡️ Mostly converts to NUMBER

🔹 Conversion Rules (in order)
1️⃣ String vs Number
'10' == 10


👉 String → Number

Number('10') == 10
10 == 10   // true

2️⃣ Boolean involved
true == 1
false == 0


👉 Boolean → Number

Number(true)  // 1
Number(false) // 0

3️⃣ null vs undefined (SPECIAL CASE)
null == undefined  // true


❌ No conversion to number here
❌ They are only equal to each other

4️⃣ Object vs Primitive
[1] == 1


👉 Object → Primitive → Number

[1].toString() → '1'
Number('1') → 1
1 == 1 // true

🔹 When does STRING conversion happen?

👉 Only when BOTH are strings

'5' == '05'   // false (string comparison)


❌ No number conversion here

🔹 Examples (VERY IMPORTANT)
✅ Number conversion
'5' == 5        // true
true == '1'     // true
false == '0'    // true
'' == 0         // true
' ' == 0        // true

❌ No conversion
NaN == NaN          // false
null == 0           // false
undefined == 0      // false

🔹 ASCII Flow (Interview Ready)
a == b
│
├─ Same type? ──► YES → compare directly
│
└─ Different type
     │
     ├─ Boolean? → convert to Number
     │
     ├─ String & Number? → String → Number
     │
     ├─ Object? → toPrimitive → Number
     │
     └─ null & undefined? → true only with each other

🔑 FINAL GOLDEN INTERVIEW LINE

== tries to convert operands to numbers (except null/undefined),
while === compares without any conversion.

✅ Best Practice
Always use === 
Use == only when you KNOW the coercion rules


If you want, I can:

🔥 Give 20 tricky == interview questions

🔥 Show real bugs caused by coercion

🔥 Compare == vs === in depth