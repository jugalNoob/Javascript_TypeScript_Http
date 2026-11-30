
1.
let data=[10 , 20 , 30 ,10]
let buo=data.reduce((sum,e)=>{

    return sum+e
},[])


console.log(buo)



// reduce() → returns one final value
// map() → returns a new array

let data=[[1 , 2 , 3] , [4 , 5 , 6]]
const ui=data.reduce((sum,e)=>{

    return   sum.concat(e)

},[])
console.log(ui)

let sum = [];

let newArray = sum.concat([1, 2, 3]);

console.log(sum);      // []
console.log(newArray); // [1, 2, 3]


So:

sum.concat(e);       // ❌ new array is lost


2 .  
Tricky Interview Example
let data = ["J", "U", "G", "A", "L"];

console.log(
  data.reduce((a, b) => a + b)
);

Output:

"JUGAL"
console.log(
  data.reduceRight((a, b) => a + b)
);

Output:

"LAGUJ"

Because the order matters for strings.



1 . Return Problem 

let data=[[10 , 20 , 30] , [40 , 50 , 60]]
let ui=data.reduce((sum,e)=>{
  sum.concat(e) //this all reducer

 return sum // this call just a sum []

}) //(3) [10, 20, 30]  // with [] 
console.log(ui)


1 .. 
let data=[10 , 20 , 30]

let ui=data.reduce((sum,e)=>{

  sum+e
    return sum
})

console.log(ui)