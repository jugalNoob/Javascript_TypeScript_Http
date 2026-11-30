Q21 — Hard
"use strict";

let user = {
    name: "Jugal",
    address: {
        city: "Jammu"
    }
};

Object.freeze(user);

user.address.city = "Delhi";

console.log(user.address.city);

Does freeze() protect the nested object?


Q what is Nested Addres?

let user = {
    name: "Jugal",
    address: {
        city: "Jammu"
    }
};

Object.freeze(user.address);

user.address.city = "Delhi";

console.log(user.address.city);


2. Why doesn't Object.freeze(user) freeze address.city?

Because address is a nested object:

user
 ├── name
 └── address
      └── city

When you do:

Object.freeze(user);

JavaScript freezes:

user
 ├── name       🔒
 └── address    🔒 reference

But the object that address points to is still mutable:

address
 └── city       ✏️

So without this:

Object.freeze(user.address);

you could still do:

user.address.city = "Delhi";
3. Why use Object.freeze(user.address)?

This:

Object.freeze(user.address);

freezes the nested address object itself:

user 🔒
 ├── name 🔒
 └── address 🔒
       └── city 🔒

Now:

user.address.city = "Delhi";



🔥 Level 9 — seal()
Q22
"use strict";

let user = {
    name: "Jugal"
};

Object.seal(user);

user.name = "Rahul";
user.age = 26;
delete user.name;

console.log(user);

Which operations work?

💀 Level 10 — this
Q23
let user = {
    name: "Jugal",

    sayName() {
        console.log(this.name);
    }
};

user.sayName();

Output?

Q24 — Tricky
let user = {
    name: "Jugal",

    sayName: function () {
        console.log(this.name);
    }
};

let fn = user.sayName;

fn();

Is this still user?

Q25 — Very tricky
let user = {
    name: "Jugal",

    sayName: () => {
        console.log(this.name);
    }
};

user.sayName();

Why is this different from Q23?

🔥 Level 11 — Object property names
Q26
let obj = {};

obj[1] = "one";
obj["1"] = "ONE";

console.log(obj);

How many properties exist?

Q27 — Hard
let obj = {};

obj[true] = "yes";
obj["true"] = "YES";

console.log(obj);

What happens?

Q28
let obj = {
    1: "A",
    "1": "B"
};

console.log(obj);
You said:

"one use inside all property same key override and second so var is same use different object"
Can an object have two separate properties here?

💀 Level 12 — Object.hasOwn
Q29
let user = {
    name: "Jugal"
};

console.log(Object.hasOwn(user, "name"));
console.log(Object.hasOwn(user, "age"));

Output?

Q30 — Tricky
let user = {
    name: undefined
};

| Check                         | What it checks                       | Result  |
| ----------------------------- | ------------------------------------ | ------- |
| `"name" in user`              | Property exists, including prototype | `true`  |
| `user.name !== undefined`     | Value is not `undefined`             | `false` |
| `user.name === undefined`     | Value is `undefined`                 | `true`  |
| `Object.hasOwn(user, "name")` | Property exists directly on object   | `true`  |

Why are the results different?


let user = {
    name: "Jugal",
   lion: undefined

};

user
├── name → "Jugal"
├── lion → undefined
└── age  → DOES NOT EXIST

console.log(Object.hasOwn(user, "name"));
console.log(Object.hasOwn(user, "age")); // qhy false
console.log(Object.hasOwn(user, "lion"));//why it true

"Does this property exist on this object?"

So:

console.log(Object.hasOwn(user, "lion")); // true
console.log(user.lion);                   // undefined

Both are correct because the property exists, 
but its value is undefined.