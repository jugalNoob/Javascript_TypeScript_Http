
const messages = [
  { question: "What is Redis?" },
  { question: "What is Kafka?" }
]
.reverse()
.map((e)=>e.question)
console.log(messages)

:::::::::::::::::::::::::::::::::


let data = [10, 20]
let data1 = [30, 40]

let multi = data.map((e, index) => {
    return e * data1[index]
})

console.log(multi)



Output:

[300, 800]
Why index?

map() gives you:

data.map((value, index) => {})

So:

First:
e = 10
index = 0
data1[index] = data1[0] = 30
10 × 30 = 300

Second:
e = 20
index = 1
data1[index] = data1[1] = 40
20 × 40 = 800
Your original code
e * data1[e]

For first element:

e = 10

data1[10]

But data1 only has indexes 0 and 1, so:

data1[10] // undefined

Therefore:

10 * undefined // NaN

Remember:

map((e) => ...)
     ↑
   value

map((e, index) => ...)
        ↑
      index

When working with two arrays, the index is often what you need.





Q 4 Map 

10 * true → 10 * 1 → 10
15 * true → 15 * 1 → 15
20 * true → 20 * 1 → 20
25 * true → 25 * 1 → 25
30 * true → 30 * 1 → 30


let data = [10, 15, 20, 25, 30];

let result = data
    .map(e => e * true);
    .map(e => e * '');
     .map(e => e * null);

console.log(result);
console.log(Number(true))// 40 , 50 , 60
console.log(10 * true)  //
console.log(Number(true)) 
// in javascript automtic convert into number 


let data = [10, 15, 20, 25, 30];

let result = data
    .map(e => e * null);
    .map(e => e * false);


    




let data=['jugal' ,'karan' , 'anku']

let result=Array.from(data.entries())
let ui=Object.values(data).map((e)=>{
    return e.toUpperCase()
})
console.log(ui);

// let ui = data.map((value, key) => {
    
//     return value.toUpperCase();
// });

2. ::::::::::: 

let data=[
    {name:'jugal' , status:true , age:18},
    {name:'karan' , status:false , age:20},
    {name:'nikhile' , status:true , age:25}
]

.filter(e=>e.age > 18 && e.status === true )
.map(e=>e.name)
console.log(data)


3 .Format :::::::::::::


let data=[
    {name:'jugal' , status:true , age:18},
    {name:'karan' , status:false , age:20},
    {name:'nikhile' , status:true , age:25}
]

.map(e=>({name:e.name , formart:e.name[0]}))
console.log(data)


1. :::::::::::: 


let data=[
    {name:'jugal' , status:true , age:18},
    {name:'karan' , status:false , age:20},
    {name:'nikhile' , status:true , age:25}
]

let result = data.forEach(e => {
    console.log(e.age);
});


What does ui contain?

This is the important part:

let ui = data.forEach(...)

forEach() does not return a new array.


1.
Why not Store Map 
let data=[10 , 20 , 30 , 40]
.filter(e=>e >= 30)
.reduce((sum,e)=>sum+e,0)
.map(e=>({number:e}))
console.log(data)

But 70 is a number, not an array.

map() needs an array:

[70].map(...)



1 . ::::::::::::::::::::::::::::

1. ({ number: e }) → object
.map(e => ({ number: e }))

The parentheses tell JavaScript:

"This {} is an object that I want to return."

So:

2. { number: e } → function body
.map(e => { number: e })

Now JavaScript sees:

e => {
    number: e
}

The {} means function body, not an object.


5.

// let data=[
//     {name:'jugal' , status:true , age:18},
//     {name:'karan' , status:false , age:20},
//     {name:'nikhile' , status:true , age:25}
// ]

let data = [
    {name:'jugal', status:true, age:18},
    {name:'karan', status:false, age:20},
    {name:'nikhile', status:true, age:25}
]

.map(e => ({
    names: e.name,
    firstLetter: e.name[0]
}));

console.log(data);