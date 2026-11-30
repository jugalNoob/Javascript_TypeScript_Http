Freeze Example
let user = {
  name: "jugal",
  age: 45
};

Object.freeze(user);

user.name = "anku";
user.city = "Delhi";
delete user.age;

console.log(user);

Output:

{
  name: "jugal",
  age: 45
}

Nothing changed.

Important Interview Trap (Shallow Freeze)
let user = {
  name: "jugal",
  address: {
    city: "Delhi"
  }
};

Object.freeze(user);

user.address.city = "Mumbai";

console.log(user.address.city);

Output:

Mumbai

Many expect freeze to stop this.

But:

freeze()
↓
Only freezes first level

Nested objects can still change.

Memory:

user (frozen)
│
├── name ❌
│
└── address ──► { city: "Delhi" }
                    ↑
                 still mutable
Interview One-Liner
Object.seal()
→ Can update existing properties, cannot add or delete.

Object.freeze()
→ Cannot add, delete, or update properties.

::::::::::::::::::::::::::::::::::::::::::::::::::::


1. Object Key Conversion
let obj = {};

obj[1] = "one";
obj["1"] = "two";

console.log(obj[1]);

Output:

two

Why?

Objects convert keys to strings:

1  → "1"

Final object:

{
  "1": "two"
}
2. Object as Key
let obj = {};

let a = { id: 1 };
let b = { id: 2 };

obj[a] = "first";
obj[b] = "second";

console.log(obj[a]);

Output:

second

Because:

a → "[object Object]"
b → "[object Object]"

Final:

{
  "[object Object]": "second"
}

This is why Map exists.

3. Reference Equality
let a = { name: "jugal" };
let b = { name: "jugal" };

console.log(a === b);

Output:

false

Different memory locations.

4. Shared Reference
let a = { age: 45 };
let b = a;

b.age = 100;

console.log(a.age);

Output:

100

Both point to the same object.

5. Shallow Copy Trap
let user = {
  name: "jugal",
  address: {
    city: "Delhi"
  }
};

let copy = { ...user };

copy.address.city = "Mumbai";

console.log(user.address.city);

Output:

Mumbai

Spread only copies the first level.

6. Freeze Trap
let obj = {
  user: {
    age: 45
  }
};

Object.freeze(obj);

obj.user.age = 100;

console.log(obj.user.age);

Output:

100

freeze() is shallow.

7. Delete Variable vs Delete Property
let age = 45;

delete age;

console.log(age);

Output:

45

delete works on object properties, not local variables.

8. Duplicate Keys
let obj = {
  name: "jugal",
  name: "anku"
};

console.log(obj.name);

Output:

anku

Last key wins.

9. Computed Property
let key = "name";

let obj = {
  [key]: "jugal"
};

console.log(obj.name);

Output:

jugal
10. Destructuring Rename
let obj = {
  name: "jugal"
};

let { name: userName } = obj;

console.log(userName);

Output:

jugal
11. Missing Property
let obj = {};

let { age } = obj;

console.log(age);

Output:

undefined
12. Default Value
let obj = {};

let { age = 18 } = obj;

console.log(age);

Output:

18
13. Optional Chaining
let obj = {};

console.log(obj.user?.address?.city);

Output:

undefined

Without ?.:

TypeError
14. this Trap
let obj = {
  name: "jugal",

  show() {
    return this.name;
  }
};

let fn = obj.show;

console.log(fn());

Output:

undefined

The function lost its object context.

15. bind Fix
let fn = obj.show.bind(obj);

console.log(fn());

Output:

jugal
16. Arrow Function Trap
let obj = {
  age: 45,

  show: () => {
    console.log(this.age);
  }
};

obj.show();

Output:

undefined

Arrow functions don't have their own this.

17. Object.entries()
let obj = {
  name: "jugal",
  age: 45
};

console.log(Object.entries(obj));

Output:

[
  ["name", "jugal"],
  ["age", 45]
]
18. Key Order
let obj = {};

obj[3] = "c";
obj[1] = "a";
obj[2] = "b";

console.log(Object.keys(obj));

Output:

["1", "2", "3"]

Not:

["3", "1", "2"]

Numeric keys are sorted.

19. JSON Clone Trap
let obj = {
  date: new Date()
};

let copy = JSON.parse(JSON.stringify(obj));

console.log(copy.date instanceof Date);

Output:

false

Date becomes a string.

20. Most Famous Interview Question
const obj = {
  a: 1,
  b: 2,
  a: 3
};

console.log(obj);

Output:

{
  a: 3,
  b: 2
}

Last duplicate key overwrites previous values.

Senior-Level Topics Often Asked
Shallow Copy vs Deep Copy
this behavior
call(), apply(), bind()
Arrow function vs normal function
Object.freeze() vs Object.seal()
Map vs Object
WeakMap
Prototype chain
Property descriptors (Object.defineProperty)
Enumerability
Object.create()
Reflect
Proxy