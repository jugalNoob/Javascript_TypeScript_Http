1️⃣ Random Generators

1️⃣ Random Generators

Used in games, OTP generation, dice rolls, random IDs.

Random number between 1–10
let num = Math.floor(Math.random() * 10) + 1
console.log(num)


Explanation:

Math.random() → 0 to 1
*10 → 0 to 9
floor → 0 to 9
+1 → 1 to 10

Random OTP
let otp = Math.floor(1000 + Math.random() * 9000)

console.log(otp)


Output example:

4832