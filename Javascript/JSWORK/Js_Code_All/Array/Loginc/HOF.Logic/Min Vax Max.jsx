let data=[60 , 50 ]
let arr=data.reduce((sum,e)=>{

return sum>e ? sum:e
})

// so what is value is true why not show true like 60
like 60 > 50  : true : false like this rune




Easy Memory Trick
condition ? A : B

means:

If condition is true  → return A
If condition is false → return B

Your code:

sum > e ? sum : e

means:

If sum is larger → keep sum
Else → keep e

// condition ? TRUE_PART : FALSE_PART


console.log( 18 > 19 ? true : false)

//check 60 > 50 ? 60 : 50 //why so 50 

::::::::::::::::::::: ---->>Diuffermn Array :::::::::::::::::::::



// sum=10, e=50
// 10 > 50 ? No

// return 50

// sum=50, e=30
// 50 > 30 ? Yes
// return 50

// sum=50, e=40

// 50 > 40 ? Yes

// return 50
console.log(arr)//find max 