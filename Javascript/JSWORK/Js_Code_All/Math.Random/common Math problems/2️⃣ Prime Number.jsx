2️⃣ Prime Number

A prime number is divisible only by 1 and itself.

Example:
2, 3, 5, 7, 11

function prime(n){

for(let i=2;i<n;i++){
    if(n % i === 0){
        return "Not Prime"
    }
}

return "Prime"

}

console.log(prime(7))
