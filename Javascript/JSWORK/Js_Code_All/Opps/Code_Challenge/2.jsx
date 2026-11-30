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