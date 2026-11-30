If you're preparing for Node.js Backend interviews, these are the most common TypeScript + Node.js interview questions.

1. What is TypeScript?

Answer:

TypeScript is a superset of JavaScript that adds static typing and compiles into JavaScript.

Example

let name: string = "Jugal";
2. Why use TypeScript in Node.js?

Answer:

TypeScript helps catch errors during development, improves code readability, provides better IDE support, and makes large Node.js projects easier to maintain.

3. TypeScript vs JavaScript
JavaScript	TypeScript
Dynamically typed	Statically typed
Errors at runtime	Many errors at compile time
No interfaces	Supports interfaces
No generics	Supports generics
No compilation	Compiles to JavaScript
4. What is static typing?

Answer:

Static typing means variable types are checked before the code runs.

let age: number = 25;

// Error
age = "Hello";
5. What is transpilation?

Answer:

TypeScript code cannot run directly in Node.js. It is first converted (transpiled) into JavaScript.

TypeScript

↓

tsc

↓

JavaScript

↓

Node.js
6. What is tsconfig.json?

Answer:

tsconfig.json is the configuration file for the TypeScript compiler.

Example:

{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "strict": true,
    "outDir": "./dist"
  }
}
7. What is the any type?

Answer:

any disables type checking.

let value: any = 10;

value = "Hello";

value = true;

Avoid using any when possible.

8. What is unknown?

Answer:

unknown is safer than any. You must check the type before using it.

let value: unknown = "Hello";

if (typeof value === "string") {
    console.log(value.toUpperCase());
}
9. any vs unknown
any	unknown
No type checking	Requires type checking
Unsafe	Safer
10. What is never?

Answer:

never represents a value that never exists.

function error(message: string): never {
    throw new Error(message);
}
11. What is void?

Answer:

void means a function returns nothing.

function printName(): void {
    console.log("Jugal");
}
12. What is an Interface?

Answer:

An interface defines the structure of an object.

interface User {
    name: string;
    age: number;
}

const user: User = {
    name: "Jugal",
    age: 26
};
13. Interface vs Type
Interface	Type
Object shapes	Objects, unions, tuples, primitives
Can be extended	Can be combined with intersections
14. What is a Type Alias?
type User = {
    name: string;
    age: number;
};
15. What are Union Types?
let id: string | number;

id = 100;

id = "ABC";
16. What are Literal Types?
let status: "success" | "error";

status = "success";
17. What is an Enum?
enum Role {
    Admin,
    User
}
18. What is Optional Property?
interface User {
    name: string;
    age?: number;
}
19. What is Optional Chaining?
console.log(user?.address?.city);
20. What is Nullish Coalescing?
const name = username ?? "Guest";
21. What is a Generic?
function identity<T>(value: T): T {
    return value;
}

identity<string>("Hello");
22. Why use Generics?

Answer:

Generics let you write reusable, type-safe code.

23. What is keyof?
interface User {
    name: string;
    age: number;
}

type Keys = keyof User;

Result:

"name" | "age"
24. What is typeof?
const user = {
    name: "Jugal"
};

type UserType = typeof user;
25. What is extends in Generics?
function print<T extends { name: string }>(obj: T) {
    console.log(obj.name);
}
26. What is readonly?
interface User {
    readonly id: number;
}
27. What is Record?
type Users = Record<string, number>;
28. What is Partial?
interface User {
    name: string;
    age: number;
}

type UpdateUser = Partial<User>;
29. What is Pick?
type UserName = Pick<User, "name">;
30. What is Omit?
type UserWithoutAge = Omit<User, "age">;
31. What is Required?
type UserRequired = Required<User>;
32. What is Readonly?
type ReadonlyUser = Readonly<User>;
33. What is NonNullable?
type Value = NonNullable<string | null>;
34. What is a Tuple?
let user: [string, number] = ["Jugal", 26];
35. What is Type Assertion?
const value = input as string;
36. What is Type Narrowing?
if (typeof value === "string") {
    console.log(value.toUpperCase());
}
37. What is a Type Guard?
function isString(value: unknown): value is string {
    return typeof value === "string";
}