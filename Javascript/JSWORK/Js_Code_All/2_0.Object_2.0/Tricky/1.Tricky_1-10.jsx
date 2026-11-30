🟢 Level 1 — Object basics
Q1
let user = {
    name: "Jugal",
    age: 26
};

console.log(user.name);//user.name
user
 ↓
"name" → "Jugal"
means:

Find the property whose key is name.

2.
console.log(user["age"]); 
This does the same thing:
user.age
and:
user["age"]
Both give:
26
Because "age" is the key.

3.
console.log(user?.city);

Optional chaining:

user?.city
     ↑
don't crash if user is null/undefined

The difference becomes important here:


let user = null;

console.log(user.city);

❌ Error:

Cannot read properties of null

But:

console.log(user?.city);

✅

undefined



What are the three outputs?

Q2 — Computed property


let key='name'
let user = {
    key: "Jugal",
    age: 26
};

console.log(user.name)



let key = "name";

let user = {
    [key]: "Jugal"
};
The brackets tell JavaScript:

Evaluate the variable key and use 
ts value as the property name.



console.log(user.name);
console.log(user[key]);


2. user[key] → use variable value

console.log(user[key]);

console.log(user.key);

JavaScript does NOT evaluate
 the variable key here.




Why is the third one different?


Q 4 Question ::::::::::::::
let key = "name";

let obj1 = {
    key: "xxx"
};

let obj2 = {
    [key]: "xxx"
};

console.log(obj1); // this normal key use 
console.log(obj2); // this dymicne key use
key: value
    ↓
literal property name

[key]: value
     ↓
dynamic/computed property name



Q3 — Adding/deleting
let user = {
    name: "Jugal",
    age: 26
};

data.name='jugal sharma'
data.status=true
 delete data.gender

console.log(data)


What is the final object?

🔥 Level 2 — Reference trap
Q4
let user = {
    name: "Jugal"
};

let copy = user;

copy.name = "Rahul";

console.log(user.name);
console.log(copy.name);

Why are both changed?

Q5 — Hard
let a = {
    name: "Jugal"
};

let b = {
    name: "Jugal"
};

console.log(a === b);
console.log(a == b);

Why?

Why false?

Even though the objects look identical:

a → { name: "Jugal" }
b → { name: "Jugal" }

They are two different objects created separately.

Think of it like:

a ──────► Object #1
           { name: "Jugal" }

b ──────► Object #2
           { name: "Jugal" }

The contents are the same, but the objects are different.

So:

a === b

means roughly:

"Are a and b pointing to the same object?"

Answer: ❌ No.

Now look at this
let a = {
    name: "Jugal"
};

let b = a;

console.log(a === b);

Output:

true

Because:

       ┌──────────────┐
a ────►│              │
       │ name: Jugal  │
b ────►│              │
       └──────────────┘

Both variables point to the same object.

Therefore:


Q6


let a = {
    name: "Jugal"
};

let b = a;

console.log(a === b);

b.age = 26;

console.log(a);

Predict both outputs.

💀 Level 3 — Shallow copy
Q7
let user = {
    name: "Jugal",
    address: {
        city: "Jammu"
    }
};

let copy = {
    ...user
};

copy.name = "Rahul";
copy.address.city = "Delhi";

console.log(user);
console.log(copy);


Why?

Think about the references:

user
 │
 ├── name ───────► "Jugal"
 │
 └── address ────► Object #1
                    │
                    └── city ──► "Jammu"


copy
 │
 ├── name ───────► "Jugal"
 │
 └── address ────► Object #1

The spread:

{
    ...user
}

creates a new outer
 object, but it doesn't
  create a new address object.

user !== copy

✅ Different outer objects.

But:

user.address === copy.address

Remember this
{ ...user }
     ↓
Shallow copy
     ↓
new outer object
     +
nested objects still share references

structuredClone(user)
        ↓
Deep copy
        ↓
new outer object
+
new nested objects
+
new nested arrays


let copy = structuredClone(user);



✅ Same nested object.

Which values change in user?

Q8 — Very tricky
let user = {
    name: "Jugal",
    skills: ["JS", "Node"]
};

let copy = Object.assign({}, user);

copy.skills.push("Redis");

console.log(user.skills);
console.log(copy.skills);
Object.assign()
     ↓
SHALLOW COPY
     ↓
new outer object
but nested objects/arrays share references

Why does user.skills also change?

user ───────► Object #1
              │
              ├── name ──► "Jugal"
              │
              └── skills ──► Array #1
                              ["JS", "Node"]


copy ───────► Object #2
              │
              ├── name ──► "Jugal"
              │
              └── skills ──► Array #1


              Why does push() work 
              if copy is an object?

Because copy.skills is not 
an object containing the array—it is a 
reference to the array.

copy.skills

gives you the array:

["JS", "Node"]

And arrays have methods such as:


🔥 Level 4 — Object.keys, values, entries
Q9
let user = {
    name: "Jugal",
    age: 26,
    city: "Jammu"
};

console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));

let user = {
    name: "Jugal",
    age: 26,
    city: "Jammu"
};

let nr=Object.entries(user).map(([key,value])=>{

    return ({name:value})
})
console.log(nr)


Predict all three.

Q11 

let user = {
    name: "Jugal",
    age: 26,
    city: "Jammu"
};
console.log(Object.keys(user).length)


Q10 — Convert entries back
let data = [
    ["name", "Jugal"],
    ["age", 26]
];

let user = Object.fromEntries(data);

console.log(user);

Output?


Q 11 . 


let data = {
    name: 'jugal',
    skill: ['redis', 'mongoose']
};

console.log(data.skill.push('sql'));
console.log(data);

push() → adds item → returns new length

Why doesn't push() return the array?

Because JavaScript defines push() to return the new length of the array.

Example:

let arr = ['A', 'B'];

let result = arr.push('C');

console.log(result); // 3
console.log(arr);    // ['A', 'B', 'C']

Think:

push()
  │
  ├── changes the original array
  │
  └── returns new length
Your second console.log

After the push() has already happened: