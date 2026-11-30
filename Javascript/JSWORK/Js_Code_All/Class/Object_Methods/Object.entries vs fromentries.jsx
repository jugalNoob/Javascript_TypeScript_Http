About Object.entries() and Object.fromEntries()
Object.entries()

Converts an object into an array of key-value pairs.

let obj = {
    name: 'jugal',
    age: 25
};

console.log(Object.entries(obj));

Output:

[
  ['name', 'jugal'],
  ['age', 25]
]

Visual:

{
  name: 'jugal',
  age: 25
}

      ↓

[
 ['name', 'jugal'],
 ['age', 25]
]
Object.fromEntries()

Does the opposite.

Converts key-value pairs back into an object.

let arr = [
    ['name', 'jugal'],
    ['age', 25]
];

console.log(Object.fromEntries(arr));

Output:

{
  name: 'jugal',
  age: 25
}

Visual:

[
 ['name', 'jugal'],
 ['age', 25]
]

      ↓

{
  name: 'jugal',
  age: 25
}
Interview Memory Trick
Object.entries()
      ↓
Object → Array

Object.fromEntries()
      ↓
Array → Object

They are reverse operations of each other.