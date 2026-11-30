
2. Old Deep Copy Method

Before structuredClone() existed, people used:

let copy = JSON.parse(JSON.stringify(data));

Example:

let data = {
    name: 'xxx',
    address: {
        city: 'Srinagar'
    }
};

let copy = JSON.parse(JSON.stringify(data));

copy.address.city = 'Delhi';

console.log(data.address.city);

Output:

Srinagar

This creates a deep copy for many simple objects.

:::::::::::::::::::::::::::::::::::::::::-------------------:@:::




let data = {
    name: 'xxx',
    address: {
        city: 'Srinagar'
    }
};


let obj=structuredClone(data)

obj.address.city='jammu'
console.log(data)
console.log(obj)

Output:

Srinagar

Why?

Because structuredClone() creates completely new nested objects.

Memory view:

data
 └─ address ──► { city: 'Srinagar' }

ob
 └─ address ──► { city: 'Delhi' }

No shared references.



::::::::::::::::::::::::::


Why do we have two options?
Older way
JSON.parse(JSON.stringify(obj))

Pros:

Works in older JavaScript environments.

Cons:

Loses special types.

Example:

let obj = {
    date: new Date()
};

let copy = JSON.parse(JSON.stringify(obj));

console.log(copy.date);

Output:

"2026-06-08T..."

It's now a string, not a Date object.

Modern way
structuredClone(obj)

Pros:

Handles nested objects correctly.
Preserves many built-in types (Date, Map, Set, etc.).
Cleaner and safer.

Cons:

Not available in very old JavaScript environments.
Interview Answer

There are two common deep-copy approaches:

Older
const copy = JSON.parse(JSON.stringify(obj));
Modern (recommended)
const copy = structuredClone(obj);

For modern Node.js and browsers, prefer:

structuredClone(obj)

because it is designed specifically for deep cloning and avoids many limitations of the JSON method