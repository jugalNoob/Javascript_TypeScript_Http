1. Interface
interface User {
  name: string;
  age: number;
}

const user: User = {
  name: "Jugal",
  age: 25
};


2. Type


type User = {
  name: string;
  age: number;
};



const user: User = {
  name: "Jugal",
  age: 25
};

Both produce the same result.


Difference 1: Declaration Merging



Interface ✅ Supports Merging


interface User {
  name: string;
}

interface User {
  age: number;
}

const user: User = {
  name: "Jugal",
  age: 25
};

TypeScript merges them into:

interface User {
  name: string;
  age: number;
}



::--:: Type ❌ Doesn't Support Merging

type User = {
  name: string;
};

type User = {
  age: number;
};

Error:

Duplicate identifier 'User'



Difference 2: Extending


Interface
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}
Type
type Animal = {
  name: string;
};

type Dog = Animal & {
  breed: string;
};

& means intersection.



Difference 3: Union Types

Only type can directly define a union.

type Status = "success" | "error" | "loading";

interface cannot do this.

❌ Invalid:

interface Status = "success" | "error";




Difference 4: Primitive Types

type can alias primitive types.

type ID = number;

let id: ID = 100;

interface cannot.

❌ Invalid:

interface ID = number;


Difference 5: Tuples

Only type can define tuples.

type User = [string, number];

const data: User = ["Jugal", 25];

interface isn't typically used for tuple aliases.

Difference 6: Function Types
Type
type Add = (a: number, b: number) => number;

const sum: Add = (a, b) => a + b;
Interface
interface Add {
  (a: number, b: number): number;
}

const sum: Add = (a, b) => a + b;

Both work.

When should you use each?
Use interface for objects and classes
interface User {
  id: number;
  name: string;
}
Use type for unions, tuples, primitives, and advanced types
type Status = "success" | "error";

type Point = [number, number];

type ID = string | number;
Interview Summary