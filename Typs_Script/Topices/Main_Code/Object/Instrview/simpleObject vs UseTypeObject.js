1. Inline Object Type
let obj: {
    name: string;
    age: number;
} = {
    name: "Jugal",
    age: 25
};

Here:

let obj → variable name
: { ... } → object type
= { ... } → actual object (value)

Think of it as:

Variable      Type           Value
   │            │              │
   ▼            ▼              ▼
let obj : { ... } = { ... }
2. Using a type Alias
type User = {
    name: string;
    age: number;
};

let user: User = {
    name: "Jugal",
    age: 25
};

Here:

type User = { ... }

creates a reusable type.

Then:

Variable      Type      Value
   │           │          │
   ▼           ▼          ▼
let user : User = { ... }
Which one should you use?
Use an inline object type when it's used only once.
let product: {
    id: number;
    name: string;
} = {
    id: 1,
    name: "Laptop"
};

If this object type is never needed again, this is fine.


:::: 2:::::::: :::::::::::::::::::::::::::::::::::::::



Use type when you'll reuse the same shape.


type User = {
    name: string;
    age: number;
};



let user1: User = {
    name: "Jugal",
    age: 25
};



let user2: User = {
    name: "Karan",
    age: 30
};


Without type, you'd have to repeat the object type every time.


What is the second {}?

Take this code:

let obj: {
    name: string;
    age: number;
} = {
    name: "Jugal",
    age: 25
};

The first {} is the type definition:

{
    name: string;
    age: number;
}