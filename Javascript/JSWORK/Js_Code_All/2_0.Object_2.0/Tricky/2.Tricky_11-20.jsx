Q11 — Hard
let user = {
    name: "Jugal",
    age: 26,
    city: "Jammu"
};

let result = Object.entries(user)
    .filter(([key, value]) => typeof value === "string")
    .map(([key, value]) => [key, value.toUpperCase()]);

console.log(Object.fromEntries(result));

Step 1: Object.entries(user)

This:

Object.entries(user)

produces:

[
    ["name", "Jugal"],
    ["age", 26],
    ["city", "Jammu"]
]

So the object:

user
 ├── name → "Jugal"
 ├── age  → 26
 └── city → "Jammu"

becomes an array:

[
  ["name", "Jugal"],
  ["age", 26],
  ["city", "Jammu"]
]

Each inner array has:

[key, value]
Step 2: .filter()

Now you're using an array method:

.filter(([key, value]) => ...)

For the first element:

["name", "Jugal"]



Trace every step.

🔥 Level 5 — Destructuring


Q12

console.log(user)
let user = {
    name: "Jugal",
    age: 26
};
Take the name and age properties from 

user and create variables with those names.

let name = user.name;

let age = user.age;

user=user.name //replcase the value


let { name, age } = user;

console.log(name);
console.log(age);

Simple—but now:

Q13
let user = {
    name: "Jugal"
};

let {
    name,
    age = 18
} = user;

console.log(name);
console.log(age);


Yes ✅. This is default value in object destructuring.


What is age?

Q14 — Rename
let user = {
    name: "Jugal",
    age: 26
};

let {
    name: username,
    age: userAge
} = user;

console.log(username);
console.log(userAge);
console.log(name);

What happens on the last line?

Q 15 

let user = {
    age: null
};

let { age = 18 } = user;

console.log(age);

Output:

null

Because the default value is used only
 when the value is undefined, not when it is null.


For example:

let user = {
    a: null,
    b: undefined,
    c: 0,
    d: false,
    e: ""
};

let {
    a = 10,
    b = 20,
    c = 30,
    d = true,
    e = "hello"
} = user;

console.log(a); // null
console.log(b); // 20
console.log(c); // 0
console.log(d); // false
console.log(e); // ""

So the destructuring default is basically 
an undefined check:

value === undefined
    ? defaultValue
    : value

That's the key idea.


Q 14 .. 

let user = {
    name: null,
    age:undefined

};
let {name='juhal' , age=100}=user
console.log(name)
console.log(age)



💀 Level 6 — Nested destructuring
Q15
let user = {
    name: "Jugal",
    address: {
        city: "Jammu",
        pin: 180001
    }
};

let {address: {city}} = user;

console.log(city);

Output?

Q16 — Hard

let user = {
    name: "Jugal",
    address: {
        city: "Jammu",
        pin: 180001
    }
};

let {address: {city ,pin}} = user;

console.log(city); 
console.log(pin)

What about pin?

Your object doesn't have:

user.address.pin

So its value is:

undefined

Because you provided:

pin = 180001

JavaScript uses the default:

pin → undefined → 180001

🔥 Level 7 — Object spread


Q17
let a = {
    name: "Jugal",
    age: 26
};

let b = {
    age: 30,
    city: "Jammu"
};

let result = {
    ...a,
    ...b
};

console.log(result);

...a
 ↓
name → Jugal
age  → 26

...b
 ↓
age  → 30   ← replaces 26

Final:

result
 ├── name → Jugal
 ├── age  → 30
 └── city → Jammu

That's why only one object is shown: result is one new object containing properties copied from both.
city → Jammu



Which age wins?


Q20 :::::::::::

why override not work 
let arr=[10 , 20,20]
let arr1=[30 , 40]

let adf=[...arr , ...arr1]
console.log(adf)

Why doesn't 20 get replaced?

Because arrays use indexes as their keys:

arr:

index   value
  0      10
  1      20
  2      20

arr1:

index   value
  0      30
  1      40

When you do:

[...arr, ...arr1]

JavaScript doesn't keep arr1's original
 indexes. It inserts its elements 
 after the elements of arr.

So the result becomes:

index   value
  0      10
  1      20
  2      20
  3      30
  4      40

Therefore:

[10, 20, 20, 30, 40]
Compare with objects




Q18 — Very tricky
let a = {
    x: 10
};

let b = {
    x: 20
};

let c = {
    ...a,
    ...b,
    x: 30
};

console.log(c.x);

Output?

...a
 ↓
x = 10

...b
 ↓
x = 20  ← replaces 10

x: 30
 ↓
x = 30  ← replaces 20
same key + later value
        ↓
    override
        ↓
    last value


Q19


let user = {
    name: "Jugal"
};

let ui=user // this old in new var 

let copy = { //this spread operation  and this create a new Object
    ...user
};
console.log(user === ui)
console.log(copy === user);


Why is it false?

💀 Level 8 — Object mutation + freeze
Q20
"use strict";

let user = {
    name: "Jugal"
};

Object.freeze(user);

user.name = "Rahul";

console.log(user.name);

What happens?

// "use strict"; // without use strict use desont not chnage any thin in object 
"use strict" //this provide me a error with use strict

let user = {
    name: "Jugal"
};

Object.freeze(user);

user.name = "Rahul";

console.log(user.name);


Object.freeze()
       ↓
Property cannot be changed
       ↓
────────────────────────────
Without strict mode
       ↓
Assignment silently ignored
       ↓
Jugal
────────────────────────────
With strict mode
       ↓
Assignment throws TypeError
       ↓
Program stops




Q Harding::::

