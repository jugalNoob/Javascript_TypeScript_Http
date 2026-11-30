// Check elemnt :::::::
let data=[10 , 20 , 30]
.every(e=>e>=10)
console.log(data)

//check any elemnt is true
let data=[10 , 20 , 30]
.some(e=>e>10)
console.log(data)


1. check Type this true 
let data=[10 , 20 , 30]
.every(e=>typeof e === 'number')
console.log(data)




let data=[]
.every(e=>e)
console.log(data)

let dat=[]
.some(e=>e)
console.log(dat)

| Method    | Question                     | Empty `[]` |
| --------- | ---------------------------- | ---------: |
| `every()` | "Are **ALL** elements true?" |     `true` |
| `some()`  | "Is **AT LEAST ONE** true?"  |    `false` |

2. some() → false
[].some(e => e)

some() asks:

"Does at least one element satisfy my condition?"

1. every() → true
[].every(e => e)

every() asks:

"Does every element satisfy my condition?"


1.
let data = ['jugal', 45]

let ui = data.every((e) => {
    return ['string', 'number'].includes(typeof e)
})

console.log(ui)


e              typeof e
-------------------------
'jugal'        'string'
45             'number'