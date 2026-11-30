Yes ✅ this is inheritance in JavaScript using extends and super().

Your code is correct:

class USER {
    constructor(name) {
        this.name = name;
    }

    fns() {
        console.log(this.name);
    }
}

class MAIN extends USER {
    constructor(name, age) {
        super(name);
        this.age = age;
    }
}

let link = new MAIN("xxx", 45);

console.log(link);

link.fns();

Output:

MAIN {
    name: "xxx",
    age: 45
}

xxx
How inheritance works

You have a parent class:

class USER

and a child class:

class MAIN extends USER

This:

extends USER

means:

MAIN inherits properties and methods from USER.

So MAIN gets access to:

USER
 ├── constructor()
 └── fns()
What does super(name) do?

Inside MAIN:

constructor(name, age) {
    super(name);
    this.age = age;
}

super(name) calls the parent class's constructor:

constructor(name) {
    this.name = name;
}

So:

super(name);

causes:

this.name = name;

Then the child adds its own property:

this.age = age;

So your link object becomes:

link
 │
 ├── name → "xxx"   ← from USER
 └── age  → 45      ← from MAIN
Why can link.fns() work?

You created:

let link = new MAIN("xxx", 45);

MAIN doesn't have its own fns() method.

But MAIN extends USER, so JavaScript looks up the inheritance chain:

link.fns()
   ↓
Does MAIN have fns()? ❌
   ↓
Does USER have fns()? ✅
   ↓
Run USER.fns()

Then:

console.log(this.name);

this refers to the link object:

this
 ↓
{
    name: "xxx",
    age: 45
}

Therefore:

this.name

is:

xxx
Easy picture
        USER
         │
         │ extends
         ▼
        MAIN
         │
         │ new
         ▼
       link
    ┌───────────┐
    │ name xxx  │
    │ age  45   │
    └───────────┘
         │
         └── fns() inherited from USER

So you correctly demonstrated class inheritance:

extends → creates inheritance
super() → calls the parent constructor
MAIN inherits fns() from USER
this inside fns() refers to the link object.