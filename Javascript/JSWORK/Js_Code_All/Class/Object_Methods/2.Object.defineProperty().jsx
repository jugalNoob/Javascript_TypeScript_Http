2. Object.defineProperty()
Meaning

Create a property with special rules.

Syntax:

Object.defineProperty(
    object,
    propertyName,
    options
);
Example 1: Create Property
let obj = {};

Object.defineProperty(obj, 'name', {
    value: 'jugal'
});

console.log(obj.name);

Output:

jugal
Example 2: Read-Only Property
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

means "cannot change value".

Example 3: Cannot Delete
let obj = {};

Object.defineProperty(obj, 'name', {
    value: 'jugal',
    configurable: false
});

delete obj.name;

console.log(obj.name);

Output:

jugal

Because:

configurable = false

means "cannot delete or reconfigure".

Example 4: Hidden Property
let obj = {};

Object.defineProperty(obj, 'name', {
    value: 'jugal',
    enumerable: false
});

console.log(Object.keys(obj));

Output:

[]

Property exists:

console.log(obj.name);

Output:

jugal

But it won't show up in loops or Object.keys().

Three Important Options


| Option         | Meaning              |
| -------------- | -------------------- |
| `writable`     | Can change value?    |
| `enumerable`   | Shows in loops/keys? |
| `configurable` | Can delete property? |



Example
Object.defineProperty(obj, 'name', {
    value: 'jugal',
    writable: false,
    enumerable: true,
    configurable: false
});

Meaning:

name = jugal

Can update?  ❌
Can delete?  ❌
Shows in loop? ✅




::::::::::::::::::::::::::::::::::::::::::::::


Relationship with freeze()

When you do:

Object.freeze(obj);

JavaScript internally makes all properties behave roughly like:

{
   writable: false,
   configurable: false
}

for every property.

So:

Object.defineProperty()
      ↓
Control one property

Object.freeze()
      ↓
Lock all properties
Interview Memory Trick
Object.freeze()
      ↓
Whole object locked

Object.defineProperty()
      ↓
Custom rules for one property
Real-World Use
const config = {};

Object.defineProperty(config, 'API_KEY', {
    value: 'abc123',
    writable: false
});

Now nobody can accidentally change:

config.API_KEY = 'xyz'; // ignored

This is one practical use of Object.defineProperty(): creating read-only configuration values.