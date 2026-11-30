Object.assign() is used to copy properties from one or more objects into a target object.

Your example:

let a = { x: 1 };

let b = { x: 2 };

console.log(Object.assign(a, b));
Step 1

a

{ x: 1 }

b

{ x: 2 }
Step 2
Object.assign(a, b)

means:

"Copy all properties from b into a."

JavaScript does roughly:

a.x = b.x;

So:

a.x = 2;
Result
{ x: 2 }

Output:

{ x: 2 }

Also notice:

console.log(a);

Output:

{ x: 2 }

Because Object.assign() modifies the target object (a).

More Examples
Add new properties
let a = { name: "Jugal" };

let b = { age: 25 };

Object.assign(a, b);

console.log(a);

Output:

{
  name: "Jugal",
  age: 25
}
Duplicate keys
let a = { x: 1 };

let b = { x: 2 };

let c = { x: 3 };

console.log(Object.assign(a, b, c));

Output:

{ x: 3 }

Rule:

Later objects overwrite earlier ones.

Equivalent Code
Object.assign(a, b);

is similar to:

for (let key in b) {
    a[key] = b[key];
}
Compare with Spread Operator
let a = { x: 1 };
let b = { x: 2 };

let result = {
    ...a,
    ...b
};

console.log(result);

Output:

{ x: 2 }

Difference:

Object.assign
Object.assign(a, b);

✅ Changes a

Spread
let result = {
    ...a,
    ...b
};

✅ Creates a new object

❌ Does not change a

Interview Definition
Object.assign(target, source)

Copies enumerable properties from source objects into the target object and returns the target object.

Object.assign(a, b);

means:

Copy all properties from b into a. If the same key exists, the source value overwrites the target value.