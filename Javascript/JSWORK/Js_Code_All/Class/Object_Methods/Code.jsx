1. Object.keys()
let obj = {
    name: 'jugal',
    age: 25
};

console.log(Object.keys(obj));

Output:

['name', 'age']

Use: Loop over keys.

2. Object.values()
console.log(Object.values(obj));

Output:

['jugal', 25]

Use: Get all values.

3. Object.entries()
console.log(Object.entries(obj));

Output:

[
  ['name', 'jugal'],
  ['age', 25]
]

Useful for loops:

for (let [key, value] of Object.entries(obj)) {
    console.log(key, value);
}
4. Object.fromEntries()

Reverse of entries.

let arr = [
    ['name', 'jugal'],
    ['age', 25]
];

console.log(Object.fromEntries(arr));

Output:

{
  name: 'jugal',
  age: 25
}
5. Object.assign()

Copy or merge objects.

let a = { name: 'jugal' };
let b = { age: 25 };

let result = Object.assign({}, a, b);

console.log(result);

Output:

{
  name: 'jugal',
  age: 25
}
6. Object.freeze()

Cannot add, delete, or update.

let obj = {
    name: 'jugal'
};

Object.freeze(obj);

obj.name = 'anku';

console.log(obj.name);

Output:

jugal
7. Object.seal()

Can update existing properties.

Cannot add or delete.

let obj = {
    name: 'jugal'
};

Object.seal(obj);

obj.name = 'anku';

console.log(obj.name);

Output:

anku
Freeze vs Seal
Operation	Freeze	Seal
Update	❌	✅
Add	❌	❌
Delete	❌	❌
8. Object.hasOwn()
let obj = {
    name: 'jugal'
};

console.log(
    Object.hasOwn(obj, 'name')
);

Output:

true
9. Object.create()
let person = {
    greet() {
        console.log('Hello');
    }
};

let user = Object.create(person);

user.greet();

Output:

Hello
10. Object.is()

Like strict equality with a few edge-case improvements.

console.log(
    Object.is(NaN, NaN)
);

Output:

true

Normally:

NaN === NaN

Output:

false
11. Object.preventExtensions()

Cannot add new properties.

let obj = {
    name: 'jugal'
};

Object.preventExtensions(obj);

obj.age = 25;

console.log(obj);

Output:

{
  name: 'jugal'
}