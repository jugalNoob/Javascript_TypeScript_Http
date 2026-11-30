1. What is a prototype?

A prototype is another object that JavaScript can look at when your object doesn't have a property/method.

For example:

let user = {
    name: "Jugal"
};

console.log(user.toString());

You never wrote toString() inside user.

So how does it work?

JavaScript looks at user first:

user
├── name: "Jugal"
└── toString ❌

Then JavaScript checks its prototype:

user
   ↓
Object.prototype
├── toString() ✅
├── hasOwnProperty() ✅
├── valueOf() ✅
└── ...

It finds toString() there.

That's what a prototype is: an object from which another object can inherit properties/methods.

2. What is prototype chain?

The prototype chain is the path JavaScript follows when searching for a property.

Example:

let user = {
    name: "Jugal"
};

Conceptually:

user
  ↓
Object.prototype
  ↓
null

When you do:

user.toString()

JavaScript searches:

1️⃣ user
   ↓
   Does user have toString?
   ❌ No

2️⃣ Object.prototype
   ↓
   Does Object.prototype have toString?
   ✅ Yes

3️⃣ Execute it

This searching path is the prototype chain.

3. Why does every normal object have this?

When you create:

let user = {
    name: "Jugal"
};

JavaScript automatically gives it a prototype.

You can see it with:

console.log(Object.getPrototypeOf(user));

It will be:

Object.prototype

So:

user
  ↓
Object.prototype
  ↓
null
4. Why toString works

Remember your previous example:

let user = {
    name: "Jugal"
};

console.log("toString" in user);

Result:

true

Because in searches the whole prototype chain:

user
 ├── name
 │
 ↓
Object.prototype
 ├── toString ✅
 ├── hasOwnProperty ✅
 └── valueOf ✅

But:

Object.hasOwn(user, "toString")

is:

false

because toString isn't directly inside user.

5. Very important: prototype is NOT copying

Suppose:

let user = {
    name: "Jugal"
};

console.log(user.toString);

JavaScript does not copy toString() into user.

Instead:

user
  │
  │ "I don't have toString"
  ↓
Object.prototype
  │
  │ "I have toString"
  ↓
return it

So the method remains on Object.prototype.

6. Simple real example

You can create your own prototype:

let personMethods = {
    sayHello() {
        console.log("Hello");
    }
};

let user = Object.create(personMethods);

user.name = "Jugal";

user.sayHello();

Output:

Hello

Why?

user
├── name: "Jugal"
└── sayHello ❌
       ↓
personMethods
└── sayHello() ✅

JavaScript searches the prototype.

7. Prototype chain can have multiple levels

This is where the word chain comes from.

For example:

let animal = {
    eat() {
        console.log("eating");
    }
};

let dog = Object.create(animal);

dog.bark = function () {
    console.log("barking");
};

let puppy = Object.create(dog);

Now:

puppy
  ↓
dog
  ↓
animal
  ↓
Object.prototype
  ↓
null

If you do:

puppy.eat();

JavaScript searches:

puppy
 ↓
❌ eat

dog
 ↓
❌ eat

animal
 ↓
✅ eat

Then it executes animal.eat().

That's a prototype chain.

8. The easiest definition to remember
Prototype

An object that another object can inherit properties and methods from.

Prototype chain

The chain of objects JavaScript searches when a property isn't found on the current object.

Remember this picture:

                 prototype chain
                       ↓

   user
    │
    │ property not found?
    ↓
Object.prototype
    │
    │ property not found?
    ↓
   null

And this connects directly to your previous question:

"toString" in user

➡️ searches the prototype chain → true

Object.hasOwn(user, "toString")

➡️ checks only user itself → false