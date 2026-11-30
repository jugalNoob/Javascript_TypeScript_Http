These are less common than keys() and values(), but interviewers sometimes ask them.

1. Object.preventExtensions()
Meaning
You cannot ADD new properties.

But you can still:

✅ Update existing properties
✅ Delete existing properties
Example
let obj = {
    name: 'jugal'
};

Object.preventExtensions(obj);

obj.age = 25; // ❌ Not added

console.log(obj);

Output:

{
    name: 'jugal'
}
Existing property can change
obj.name = 'anku';

console.log(obj);

Output:

{
    name: 'anku'
}
Memory Trick
preventExtensions
      ↓
Stop extending object
      ↓
No new properties
2. Object.getOwnPropertyNames()
Meaning

Returns all property names.

Example
let obj = {
    name: 'jugal',
    age: 25
};

console.log(
    Object.getOwnPropertyNames(obj)
);

Output:

['name', 'age']

Looks similar to:

Object.keys(obj)

Output:

['name', 'age']

For normal objects they often look the same.

Memory Trick
getOwnPropertyNames
        ↓
Give me all property names
3. Object.getOwnPropertyDescriptor()
Meaning

Gives information (metadata) about a property.

Think:

Tell me everything about "name"
Example
let obj = {
    name: 'jugal'
};

console.log(
    Object.getOwnPropertyDescriptor(
        obj,
        'name'
    )
);

Output:

{
  value: 'jugal',
  writable: true,
  enumerable: true,
  configurable: true
}
Easy Explanation of Output
{
  value: 'jugal',
  writable: true,
  enumerable: true,
  configurable: true
}
value
value: 'jugal'

Actual property value.

writable
writable: true

Can change value?

obj.name = 'anku';

✅ Yes

enumerable
enumerable: true

Will appear in loops?

for(let key in obj){
    console.log(key);
}

✅ Yes

configurable
configurable: true

Can delete property?

delete obj.name;

✅ Yes

Real Example

Create read-only property:

let obj = {};

Object.defineProperty(obj, 'name', {
    value: 'jugal',
    writable: false
});

obj.name = 'anku';

console.log(obj.name);

Output:

jugal

Because:

writable = false
Interview Comparison
Method	What it does
Object.preventExtensions()	Cannot add new properties
Object.getOwnPropertyNames()	Returns all property names
Object.getOwnPropertyDescriptor()	Returns details about one property
Super Easy Memory Trick
preventExtensions()
      ↓
No new keys

getOwnPropertyNames()
      ↓
Give all keys

getOwnPropertyDescriptor()
      ↓
Give details of one key

Example:

let obj = {
    name: 'jugal',
    age: 25
};
Object.getOwnPropertyNames(obj)

↓

['name', 'age']
Object.getOwnPropertyDescriptor(obj, 'name')

↓

{
  value: 'jugal',
  writable: true,
  enumerable: true,
  configurable: true
}

This is one of the favorite advanced JavaScript interview topics 
because it connects to property descriptors, Object.freeze(), and
 Object.defineProperty().