8️⃣ Palindrome Number

Example:

121 → palindrome
123 → not palindrome

function palindrome(n){

let temp=n
let rev=0

while(n>0){

rev=rev*10 + n%10
n=Math.floor(n/10)

}

return temp===rev

}

console.log(palindrome(121))
