Tricky Question 1
const result = [1,2,3].filter(num => {
  num > 1;
});

console.log(result);

Output:

[]
Why?

No return.

Equivalent:

num => {
  return undefined;
}

Correct:

[1,2,3].filter(num => num > 1)
Tricky Question 2
const result = [1,2,3].filter(num => num);

console.log(result);

Output:

[1,2,3]

Because:

1 → true
2 → true
3 → true

Non-zero numbers are truthy.

Tricky Question 3
const result = [0,1,2,3].filter(num => num);

console.log(result);

Output:

[1,2,3]

Because:

0 → false
1 → true
2 → true
3 → true
Tricky Question 4
const result = [true,false,1,0]
  .filter(x => x);

console.log(result);

Output:

[true, 1]

Falsy values removed.

Tricky Question 5
const result = [
  { age: 10 },
  { age: 20 },
  { age: 30 }
].filter(user => user.age);

console.log(result);

Output:

[
  { age: 10 },
  { age: 20 },
  { age: 30 }
]

Because:

10 → truthy
20 → truthy
30 → truthy

All pass.

Advanced Real Backend Example
const users = [
  { name: "Jugal", active: true, age: 20 },
  { name: "Karan", active: false, age: 30 },
  { name: "Anku", active: true, age: 25 }
];

const result = users
  .filter(user => user.active)
  .filter(user => user.age >= 21)
  .map(user => user.name);

console.log(result);

Output:

["Anku"]
Interview Summary
filter()
↓
Returns NEW array
↓
Keeps elements where callback returns truthy
↓
Removes elements where callback returns falsy

Most asked interview patterns:

filter(Boolean)

filter + map

filter + reduce

remove duplicates

search with includes()

nested array filtering

API response filtering

If you master those patterns, you'll be comfortable with most filter() questions asked in JavaScript and Node.js interviews