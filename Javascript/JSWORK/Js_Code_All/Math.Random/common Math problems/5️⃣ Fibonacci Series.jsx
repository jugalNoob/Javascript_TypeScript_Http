5️⃣ Fibonacci Series

Sequence:

0 1 1 2 3 5 8 13

function fibonacci(n){

let a=0
let b=1

for(let i=0;i<n;i++){

console.log(a)

let temp=a+b
a=b
b=temp

}

}

fibonacci(7)
