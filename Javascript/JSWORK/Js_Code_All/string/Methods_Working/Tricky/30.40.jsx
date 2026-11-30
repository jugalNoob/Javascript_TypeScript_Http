let data='jugal sharma karan'
console.log(data.split(' ')[0])
console.log(data.split(' ',1))




let str = "javascript is very powerful";

console.log(str.split(' ' , 2)) // this []
console.log(str.split('' , 5))


let data='jugal sharma karan'
console.log(data.split(' ')[0])

2 .
let str = "javascript is very powerful";

console.log(str.split('').reverse().join(''))

console.log(str.split(' ').reverse().join(''))

3.
let data='jugal'
let ui='jugal'
let map=[...data,...ui]
console.log(map)
// 0 1 2 3 4 5 6 7 8 9 ///this is index use 
// override not work

When you add another value to an array, JavaScript gives it a new index.

data → j u g a l
       ↓ ↓ ↓ ↓ ↓
       0 1 2 3 4

ui   → j u g a l
       ↓ ↓ ↓ ↓ ↓
       5 6 7 8 9

It does not check whether "j" already exists.
Array
→ position/index based
→ duplicates allowed
→ no automatic override

Object
→ key/property based
→ same key → value gets replaced