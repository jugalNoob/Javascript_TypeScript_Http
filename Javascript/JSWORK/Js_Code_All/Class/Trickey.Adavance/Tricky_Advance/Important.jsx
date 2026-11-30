let data=[{name:'jugal sharma' , age:45} , {name:'anku sharma' , age:20}]

let [{ name: firstName, age }, { name: secondName , age:ages}] = data;

console.log(firstName);  // jugal sharma
console.log(age);        // 45
console.log(secondName); // anku sharma
console.log(ages)

data
│
├── data[0]
│   ├── name = "jugal sharma"
│   └── age  = 45
│
└── data[1]
    ├── name = "anku sharma"
    └── age  = 20


    name → property in object
userName → variable you create


// data
//  ↓
// first object
//  ↓
// { name: 'jugal sharma', age: 45 }
//  ↓
// extract name and age



::::::::::::::::::::::::::::::::::::


Actually it's the opposite:

console.log(Object.is(NaN, NaN));
console.log(NaN === NaN);

Output:

true
false
Why is NaN === NaN false?

NaN means:

Not a Number

JavaScript has a special rule:

NaN is never equal to anything,
including itself.

Example:

console.log(NaN === NaN);

Output:

false
Why does Object.is(NaN, NaN) return true?

Object.is() was designed to fix some weird JavaScript comparison cases.

It says:

If both values are NaN,
consider them the same.
console.log(Object.is(NaN, NaN));

Output:

true
Interview Trick Question
console.log(NaN == NaN);
console.log(NaN === NaN);
console.log(Object.is(NaN, NaN));

Output:

false
false
true
Easy Memory Trick
=== Comparison

NaN === NaN
     ↓
   false ❌
Object.is()

Object.is(NaN, NaN)
          ↓
        true ✅
Another Tricky Interview Question
let x = Number("abc");

console.log(x);

Output:

NaN

Now:

console.log(x === NaN);

Output:

false

Many developers expect true.

Correct way:

console.log(Number.isNaN(x));

Output:

true
Senior Interview Answer