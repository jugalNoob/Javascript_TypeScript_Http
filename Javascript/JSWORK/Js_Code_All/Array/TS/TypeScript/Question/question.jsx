Yes. Here is a simple TypeScript practice set for the topics you're learning. Start from easy questions and then move to small coding tasks.

Topic 1 — Basic Array Types
Q1

Create an array that can contain only strings.

Expected idea:

const names: string[] = [];

Now add:

Jugal
Rahul
Aman
Q2

Create an array that can contain only numbers.

const marks: number[] = [];

Add these numbers:

70, 80, 90, 95
Q3

What is wrong with this code?

const names: string[] = [
  "Jugal",
  "Rahul",
  100
];

Fix it.

Q4

Create a type alias called UserNames.

Then use it for this array:

["Jugal", "Rahul", "Aman"]

Example starting point:

type UserNames = ?

const names: UserNames = ?
Topic 2 — Array of Objects

Create this type:

type User = {
  id: number;
  name: string;
  age: number;
};

Use:

const users: User[] = [
  { id: 1, name: "Jugal", age: 25 },
  { id: 2, name: "Rahul", age: 17 },
  { id: 3, name: "Aman", age: 30 }
];
Q5

Print the complete users array.

Q6

Print only the first user.

Expected:

{
  id: 1,
  name: "Jugal",
  age: 25
}
Q7

Print only "Rahul" using array index.

Q8

Create an array of products.

Each product should have:

id
name
price

Example:

type Product = {
  // complete this
};
Topic 3 — Tuple

A tuple has a fixed position and fixed type.

Example:

const user: [number, string] = [1, "Jugal"];

Meaning:

position 0 → number
position 1 → string
Q9

Create this tuple:

101
"Jugal"
true

Types should be:

number
string
boolean

Complete:

const user: [?, ?, ?] = [101, "Jugal", true];


Q10

Is this valid or invalid?

const user: [number, string] = [
  "Jugal",
  101
];

Explain why.

Q11

Create a tuple for a product:

1
"Laptop"
50000

Types:

number
string
number
Topic 4 — map()

Use:

const numbers: number[] = [1, 2, 3, 4, 5];
Q12

Use map() to multiply every number by 2.

Expected:

[2, 4, 6, 8, 10]
Q13

Use:

const names: string[] = [
  "Jugal",
  "Rahul",
  "Aman"
];

Use map() to produce:

[
  "Hello Jugal",
  "Hello Rahul",
  "Hello Aman"
]
Q14

From:

const users: User[] = [
  { id: 1, name: "Jugal", age: 25 },
  { id: 2, name: "Rahul", age: 17 },
  { id: 3, name: "Aman", age: 30 }
];

Use map() to get:

["Jugal", "Rahul", "Aman"]
Topic 5 — filter()
Q15

From:

const numbers: number[] = [
  10, 20, 30, 40, 50
];

Get only numbers greater than 25.

Expected:

[30, 40, 50]
Q16

Get only users whose age is 18 or more.

Expected users:

Jugal
Aman
Q17

From:

const names = [
  "Jugal",
  "Ram",
  "Rahul",
  "Aman"
];

Get names whose length is greater than 4.

Topic 6 — forEach()
Q18

Print every number:

const numbers = [10, 20, 30];

Expected:

10
20
30
Q19

Print:

Hello Jugal
Hello Rahul
Hello Aman

using:

const names = ["Jugal", "Rahul", "Aman"];

and forEach().

Topic 7 — some()

Remember:

some() = is ANY ONE true?
Q20

Check whether this array contains any number greater than 50.

const numbers = [10, 20, 30, 60];

Expected:

true
Q21

Check whether any user is younger than 18.

const users: User[] = [
  { id: 1, name: "Jugal", age: 25 },
  { id: 2, name: "Rahul", age: 17 },
  { id: 3, name: "Aman", age: 30 }
];

Expected:

true
Topic 8 — every()

Remember:

every() = are ALL true?
Q22
const numbers = [10, 20, 30, 40];

Check whether every number is greater than 5.

Expected:

true
Q23

Check whether every user is 18+.

Expected:

false

Because Rahul is 17.

Topic 9 — reduce()
Q24

Find the total:

const numbers = [10, 20, 30, 40];

Expected:

100

Use:

const total = numbers.reduce((sum, num) => {
  // your code
}, 0);
Q25

Find the total price:

const products = [
  { name: "Mouse", price: 500 },
  { name: "Keyboard", price: 1000 },
  { name: "Monitor", price: 10000 }
];

Expected:

11500
Topic 10 — Record<K, V>

Remember:

Record<KeyType, ValueType>

Example:

type StudentMarks = Record<string, number>;

Means:

key   → string
value → number
Q26

Complete this type:

const marks: Record<?, ?> = {
  Jugal: 90,
  Rahul: 80,
  Aman: 95
};

What should replace ??

Q27

Create:

type UserAge = Record<string, number>;

Then create:

Jugal → 25
Rahul → 30
Aman → 28
Q28

Create a Record where:

key   = user id
value = User object

Starting code:

type User = {
  id: number;
  name: string;
};

const userMap: Record<?, ?> = {
  1: { id: 1, name: "Jugal" },
  2: { id: 2, name: "Rahul" }
};

Fill the missing types.

Topic 11 — reduce() + Record

This is an important interview/backend question.

Q29

Convert:

const users: User[] = [
  { id: 1, name: "Jugal" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Aman" }
];

Into:

{
  1: { id: 1, name: "Jugal" },
  2: { id: 2, name: "Rahul" },
  3: { id: 3, name: "Aman" }
}

Complete:

const userMap = users.reduce<Record<number, User>>(
  (acc, user) => {
    // write code

    return acc;
  },
  {}
);
Best order for your practice
string[] / number[]
        ↓
Array of objects
        ↓
Tuple
        ↓
map()
        ↓
filter()
        ↓
forEach()
        ↓
some()
        ↓
every()
        ↓
reduce()
        ↓
Record<K, V>
        ↓
reduce() + Record