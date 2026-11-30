1. Filter Objects
const users = [
  { name: "Jugal", age: 17 },
  { name: "Karan", age: 22 },
  { name: "Anku", age: 30 }
];

const adults = users.filter(user => user.age >= 18);

console.log(adults);

Output:

[
  { name: "Karan", age: 22 },
  { name: "Anku", age: 30 }
]
2. Filter + Map

Very common in APIs.

const users = [
  { name: "Jugal", age: 17 },
  { name: "Karan", age: 22 },
  { name: "Anku", age: 30 }
];

const result = users
  .filter(user => user.age >= 18)
  .map(user => user.name);

console.log(result);

Output:

["Karan", "Anku"]
3. Remove Falsy Values
const data = [
  0,
  1,
  false,
  true,
  "",
  "hello",
  null,
  undefined
];

const result = data.filter(Boolean);

console.log(result);

Output:

[1, true, "hello"]
Interview Question

What does this mean?

array.filter(Boolean)

Answer:

Removes falsy values:
false
0
""
null
undefined
NaN
4. Remove Duplicates
const data = [1,2,2,3,3,4,5];

const unique = data.filter(
  (value, index, arr) =>
    arr.indexOf(value) === index
);

console.log(unique);

Output:

[1,2,3,4,5]
Internal Logic
1 first occurrence → keep
2 first occurrence → keep
2 second occurrence → remove
3 first occurrence → keep
3 second occurrence → remove
5. Search API Data
const users = [
  { name: "Jugal" },
  { name: "Karan" },
  { name: "Ankit" }
];

const result = users.filter(
  user => user.name.toLowerCase().includes("an")
);

console.log(result);

Output:

[
  { name: "Karan" },
  { name: "Ankit" }
]

Used in:

Search bars
User search
Product search
Chat search
6. Nested Arrays
const users = [
  {
    name: "Jugal",
    skills: ["Node", "MongoDB"]
  },
  {
    name: "Karan",
    skills: ["Java"]
  }
];

const result = users.filter(
  user => user.skills.includes("Node")
);

console.log(result);

Output:

[
  {
    name: "Jugal",
    skills: ["Node", "MongoDB"]
  }
]
7. Filter Even/Odd
const data = [1,2,3,4,5,6];

const even = data.filter(n => n % 2 === 0);

console.log(even);

Output:

[2,4,6]