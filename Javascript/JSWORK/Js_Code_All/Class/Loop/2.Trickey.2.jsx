let data=[{name:'jugal sharma' , age:45} , {name:'anku sharma' , age:20}]

for(let arr of data ){
    console.log(arr.name)
}

for(let arr of data ){
    console.log(arr.age)
}

for(let arr of Object.keys(data)){
    console.log(arr)
}

for(let arr of  Object.values(data)){
    console.log(arr)
}

+




Let's break each loop down simply.

let data = [
  { name: 'jugal sharma', age: 45 },
  { name: 'anku sharma', age: 20 }
];
1. Names
for(let arr of data){
    console.log(arr.name)
}

arr gets each object:

Loop 1
arr = { name:'jugal sharma', age:45 }

Output:

jugal sharma
Loop 2
arr = { name:'anku sharma', age:20 }

Output:

anku sharma

Final Output:

jugal sharma
anku sharma
2. Ages
for(let arr of data){
    console.log(arr.age)
}

Output:

45
20
3. Object.keys(data)
for(let arr of Object.keys(data)){
    console.log(arr)
}

Many beginners expect names, but data is an array.

For arrays:

Object.keys(data)

returns:

['0', '1']

because arrays have indexes.

Output:

0
1

Think:

data
│
├── 0 → {name:'jugal sharma', age:45}
└── 1 → {name:'anku sharma', age:20}

The keys are 0 and 1.

4. Object.values(data)
for(let arr of Object.values(data)){
    console.log(arr)
}

Object.values(data) returns:

[
  { name:'jugal sharma', age:45 },
  { name:'anku sharma', age:20 }
]

Output:

{ name:'jugal sharma', age:45 }
{ name:'anku sharma', age:20 }

because the values of the array are the objects themselves.

Super Easy Visualization
data = [
  { name:'jugal sharma', age:45 },
  { name:'anku sharma', age:20 }
]
Keys
Object.keys(data)

↓

['0', '1']
Values
Object.values(data)

↓

[
  { name:'jugal sharma', age:45 },
  { name:'anku sharma', age:20 }
]
Memory Trick
Object.keys(array)
      ↓
   indexes

Object.values(array)
      ↓
   elements

Example:

let arr = ['A', 'B', 'C'];

Object.keys(arr);
// ['0','1','2']

Object.values(arr);
// ['A','B','C']

Same rule applies to your data array.




// Output:

// 0
// 1
// 2

// x is the index, not the value.


// data
//  ↓
// first object
//  ↓
// { name: 'jugal sharma', age: 45 }
//  ↓
// extract name and age
