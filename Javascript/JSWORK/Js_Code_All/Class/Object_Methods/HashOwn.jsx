For your code:

let obj = {
    name: 'jugal',
};

console.log(Object.hasOwn(obj));

❌ This is incorrect usage.

Object.hasOwn() needs 2 arguments:

Object.hasOwn(object, propertyName)
Correct Example
let obj = {
    name: 'jugal',
};

console.log(Object.hasOwn(obj, 'name'));

Output:

true
Property doesn't exist
console.log(Object.hasOwn(obj, 'age'));

Output:

false
Easy Memory Trick
Object.hasOwn(
    object,
    "property"
)

Ask JavaScript:

"Does this object have this property?"

Example:

Object.hasOwn(obj, 'name')

↓

Does obj have "name"?

↓

true