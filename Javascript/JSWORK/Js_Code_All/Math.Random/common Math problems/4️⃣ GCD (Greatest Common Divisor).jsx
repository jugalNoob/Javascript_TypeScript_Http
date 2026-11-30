4️⃣ GCD (Greatest Common Divisor)

Largest number that divides both numbers.

Example:

GCD(12,18) = 6

function gcd(a,b){

while(b !== 0){

let temp = b
b = a % b
a = temp

}

return a

}

console.log(gcd(12,18))