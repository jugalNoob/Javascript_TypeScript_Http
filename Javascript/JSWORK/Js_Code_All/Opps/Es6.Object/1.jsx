For JavaScript interviews, these are the most important Object topics from Basic → Advanced.

1. Object Creation (Basic)
let user = {
  name: "jugal",
  age: 45
};

Also:

let user = new Object();

Interview questions:

Different ways to create objects
Object literal vs constructor
2. Read / Update / Delete
user.name
user["name"]

user.age = 50

delete user.age

Asked very frequently.

3. Dynamic Property
let key = "email";

let user = {
  [key]: "abc@gmail.com"
};

console.log(user.email);
4. Object Destructuring (ES6)
let user = {
  name: "jugal",
  age: 45
};

let { name, age } = user;

Advanced:

let { name: userName } = user;
5. Spread Operator
let obj1 = { name: "jugal" };

let obj2 = {
  ...obj1,
  age: 45
};

Interview:

Copy object
Merge objects
6. Rest Operator
let user = {
  name: "jugal",
  age: 45,
  city: "Delhi"
};

let { name, ...rest } = user;

console.log(rest);

Output:

{
  age:45,
  city:"Delhi"
}
7. Object.keys()
Object.keys(user);

Output:

["name", "age"]

Very common.

8. Object.values()
Object.values(user);

Output:

["jugal", 45]
9. Object.entries()
Object.entries(user);

Output:

[
  ["name","jugal"],
  ["age",45]
]
10. Loop Object
for (let key in user) {
    console.log(key);
}
for (let [key,value] of Object.entries(user)) {
    console.log(key,value);
}