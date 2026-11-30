✅ This works


let data = [
    { name: 'jugal sharma', age: 45 },
    { name: 'anku sharma', age: 20 }
];

for (let ar of data) {
    console.log(ar.name);
}


let data=[{name:'jugal sharma' , age:45} , {name:'anku sharma' , age:20}]



let data1 = {
    name: 'jugal sharma',
    age: [10, 20, 30],
    gender: 'male'
};
for(let ar of data1 ){ //why not this work for value

    console.log(ar)
}



for(let ar of data){ // why this worker array object 
    console.log(ar.name)
}

Why?

Because data is an Array.

Arrays are iterable.

data
│
├── element 0 → {name:'jugal sharma', age:45}
│
└── element 1 → {name:'anku sharma', age:20}

for...of gets each element:

ar = data[0];
ar = data[1];

So it works.

❌ This does NOT work
let data1 = {
    name: 'jugal sharma',
    age: [10, 20, 30],
    gender: 'male'
};

for (let ar of data1) {
    console.log(ar);
}

Error:

TypeError: data1 is not iterable

Why?

Because data1 is a plain object.

{
  name: ...
  age: ...
  gender: ...
}

Objects do not have a built-in iterator.

JavaScript doesn't know:

Should I return:

name?
age?
gender?

or

jugal sharma?
[10,20,30]?
male?

So for...of is not allowed.


Method 2: Object.keys()
for (let key of Object.keys(data1)) {
    console.log(key, data1[key]);
}

Output:

name jugal sharma
age [10,20,30]
gender male
Easy Memory Trick
Array
let arr = [10, 20, 30];
Array
 ↓
Iterable
 ↓
for...of ✅
Object
let obj = {
    a: 10,
    b: 20
};
Object
 ↓
Not Iterable
 ↓
for...of ❌

Use:

for (let key in obj)

or

for (let value of Object.values(obj))




Interview One-Liner
for...of works on iterable objects (Array, String, Map, Set).

Plain JavaScript objects are not iterable, so for...of throws
"TypeError: object is not iterable".


:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::



| Code                          | Output                         |
| ----------------------------- | ------------------------------ |
| `for...of Object.keys(obj)`   | `name age gender`              |
| `for...of Object.values(obj)` | `jugal sharma [10,20,30] male` |
| `for...in Object.keys(obj)`   | `0 1 2`                        |
| `for...in Object.values(obj)` | `0 1 2`                        |




Visual Diagram
Object.keys(data1)
↓
['name', 'age', 'gender']

for...of
↓
name
age
gender

for...in
↓
0
1
2
Object.values(data1)
↓
['jugal sharma', [10,20,30], 'male']

for...of
↓
jugal sharma
[10,20,30]
male

for...in
↓
0
1
2
Memory Trick
for...of
↓
OF = Value

for...in
↓
IN = Index/Key

Example:

let arr = ['A', 'B', 'C'];
for(let x of arr)

Output:

A
B
C
for(let x in arr)

Output:

0
1
2



:::::::::::::::::::::::::::::::::::::::::::::::::::::::::


Object        ❌ not iterable
      ↓

Object.keys() ✅ returns Array
Object.values() ✅ returns Array
Object.entries() ✅ returns Array

      ↓

Arrays are iterable

      ↓

for...of works


let data1 = {
    name: 'jugal sharma',
    age: [10, 20, 30],
    gender: 'male'
};
for(let ar of Object.keys(data1) ){ //why not this work for value

    console.log(ar)
}


for(let ar of Object.values(data1) ){ //why not this work for value

    console.log(ar)
}





for(let ar in Object.keys(data1) ){ //why not this work for value

    console.log(ar)
}



for(let ar in Object.values(data1) ){ //why not this work for value

    console.log(ar)
}