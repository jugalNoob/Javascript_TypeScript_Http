7️⃣ Armstrong Number

Example:

153 = 1³ + 5³ + 3³

function armstrong(n){

let temp=n
let sum=0

while(n>0){

let digit=n%10

sum += Math.pow(digit,3)

n=Math.floor(n/10)

}

return sum===temp

}

console.log(armstrong(153))