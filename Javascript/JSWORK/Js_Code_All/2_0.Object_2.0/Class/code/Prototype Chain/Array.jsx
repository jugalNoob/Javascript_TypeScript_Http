Simple example
let person = {
    name: "Jugal"
};

console.log(person.name);

JavaScript looks like this:

person
│
├── name ✅ Found

Output:

Jugal

No prototype is used because name exists on the object.

If the property doesn't exist
let person = {
    name: "Jugal"
};

console.log(person.age);

JavaScript checks:

person
│
├── age ❌ Not found
│
▼
Prototype
│
├── age ❌ Not found
│
▼
null

Output:

undefined
Prototype Chain with methods
let person = {
    name: "Jugal"
};

console.log(person.toString());

You never wrote a toString() method.

So where did it come from?

JavaScript searches like this:

person
│
├── toString ❌
│
▼
Object.prototype
│
├── toString ✅

It finds toString() in Object.prototype.