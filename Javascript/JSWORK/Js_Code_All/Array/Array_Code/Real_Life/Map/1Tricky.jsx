If an interviewer asks about map(), they usually want to know:

What it does.
How to transform data.
Real API response transformations.
Difference from forEach().
1. Basic map()
const nums = [1, 2, 3, 4];

const result = nums.map(num => num * 2);

console.log(result);

Output:

[2, 4, 6, 8]
Explanation
1 → 2
2 → 4
3 → 6
4 → 8

map() creates a new array.

2. API Response Transformation

Suppose API returns:

const users = [
  { id: 1, name: "Jugal" },
  { id: 2, name: "Karan" }
];

Return only names:

const names = users.map(user => user.name);

console.log(names);

Output:

["Jugal", "Karan"]
3. Rename Fields

Very common interview question.

const users = [
  { name: "Jugal", age: 25 },
  { name: "Karan", age: 30 }
];

const result = users.map(user => ({
  username: user.name,
  userAge: user.age
}));

console.log(result);

Output:

[
  { username: "Jugal", userAge: 25 },
  { username: "Karan", userAge: 30 }
]
4. Add New Property
const users = [
  { name: "Jugal", age: 25 },
  { name: "Karan", age: 30 }
];

const result = users.map(user => ({
  ...user,
  status: "active"
}));

Output:

[
  { name: "Jugal", age: 25, status: "active" },
  { name: "Karan", age: 30, status: "active" }
]
5. Extract First Two Characters
const users = [
  { name: "Jugal" },
  { name: "Karan" }
];

const result = users.map(user => ({
  shortName: user.name.slice(0, 2)
}));

console.log(result);

Output:

[
  { shortName: "Ju" },
  { shortName: "Ka" }
]
6. Conditional Mapping
const marks = [30, 60, 80];

const result = marks.map(mark =>
  mark >= 40 ? "Pass" : "Fail"
);

console.log(result);

Output:

["Fail", "Pass", "Pass"]
7. Index Usage
const users = ["Jugal", "Karan", "Anku"];

const result = users.map((user, index) => ({
  id: index + 1,
  name: user
}));

console.log(result);

Output:

[
  { id: 1, name: "Jugal" },
  { id: 2, name: "Karan" },
  { id: 3, name: "Anku" }
]
Tricky Interview Question
What is wrong?
const result = [1, 2, 3].map(num => {
  num * 2;
});

console.log(result);

Output:

[undefined, undefined, undefined]

Why?

Because:

num => {
  num * 2;
}

does not return anything.

Correct:

const result = [1, 2, 3].map(num => {
  return num * 2;
});

or

const result = [1, 2, 3].map(num => num * 2);
map() vs forEach()
map
const result = [1, 2, 3].map(x => x * 2);

Returns:

[2, 4, 6]
forEach
const result = [1, 2, 3].forEach(x => x * 2);

Returns:

undefined
Real Backend Example

API response:

[
  {
    _id: "101",
    name: "Jugal",
    email: "jugal@gmail.com"
  }
]

Frontend wants:

[
  {
    id: "101",
    username: "Jugal"
  }
]

Use:

const result = users.map(user => ({
  id: user._id,
  username: user.name
}));
Interview One-Line Answer

map() iterates through an array, transforms each element, and returns a new array of the same length without modifying the original array.