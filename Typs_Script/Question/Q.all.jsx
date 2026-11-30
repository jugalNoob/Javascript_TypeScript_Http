Intermediate Level
1. What is TypeScript?

Answer: TypeScript is a superset of JavaScript that adds static typing, interfaces, generics, and compile-time type checking.

2. Why use TypeScript instead of JavaScript?

Answer:

Compile-time error checking
Better IDE support
Autocomplete
Easier refactoring
Better maintainability
3. Difference between any and unknown?

Answer:

any

let value: any = "Hello";

value.toUpperCase();

No type checking.

unknown

let value: unknown = "Hello";

if (typeof value === "string") {
    value.toUpperCase();
}

Requires type checking before use.

4. Difference between interface and type?

Answer

interface

Declaration merging
Better for object shapes

type

Union
Tuple
Primitive alias
Conditional types
5. What is Type Inference?
let age = 25;

TypeScript automatically infers

let age: number;
6. What is a Tuple?
let user: [string, number] = ["Jugal", 25];
7. What is never?
function error(): never {
    throw new Error();
}

Function never returns.

8. What is void?
function print(): void {
    console.log("Hello");
}
9. Difference between null and undefined?
null → intentional empty value
undefined → value not assigned
10. Difference between Optional and Readonly?
interface User {
    name?: string;

    readonly id: number;
}
Generics
11. What are Generics?
function identity<T>(value: T): T {

    return value;
}

Reusable types.

12. Why use Generics?

Avoid duplicate code.

13. Generic Constraints
function getId<T extends { id: number }>(obj: T) {

    return obj.id;
}
14. Multiple Generics
function pair<T, U>(a: T, b: U) {

    return { a, b };
}
15. Generic Interface
interface ApiResponse<T> {

    data: T;
}
Utility Types
16. What is Partial?
type User = {

name: string;

age: number;
}

Partial<User>

Everything optional.

17. Pick
Pick<User, "name">
18. Omit
Omit<User, "age">
19. Record
Record<string, number>
20. Required
Required<User>
21. Readonly
Readonly<User>
22. Exclude
Exclude<"A" | "B", "A">

Result

"B"
23. Extract
Extract<"A" | "B", "A">

Result

"A"
24. ReturnType
ReturnType<typeof test>
25. Parameters
Parameters<typeof add>
Advanced
26. What is keyof?
interface User {

name: string;

age: number;
}

type Keys = keyof User;

Result

"name" | "age"
27. What is typeof?
const user = {

name: "Jugal"
}

type User = typeof user;
28. What is infer?

Extract types.

type Return<T> =

T extends (...args: any[]) => infer R

? R

: never;
29. What are Conditional Types?
type IsString<T> =

T extends string

? true

: false;
30. What are Mapped Types?
type Optional<T> = {

[K in keyof T]?: T[K];
}
31. Template Literal Types
type Event =

`user-${"create" | "delete"}`
32. Declaration Merging

Two interfaces automatically merge.

33. Difference between Union and Intersection?

Union

string | number

Intersection

A & B
34. What are Type Guards?
function isString(value: unknown): value is string {

return typeof value === "string";
}
35. Built-in Type Guards
typeof
instanceof
in
36. Difference between extends in Generics and Classes?

Class

Inheritance

Generic

Constraint

37. What is as const?
const role = "Admin" as const;

Creates literal type.

38. What is a Literal Type?
type Role =

"Admin"

|

"User";
39. Difference between == and === in TypeScript?

Same as JavaScript.

Always use ===.

40. What is Module Augmentation?

Extending existing modules.

Backend Questions
41. How do you type Express Request?
import { Request } from "express";

(req: Request)
42. How do you type Express Response?
import { Response } from "express";

(res: Response)
43. How do you type Environment Variables?
const port: number =

Number(process.env.PORT);
44. Why use Interfaces in Express?

For Request Body.

interface UserBody {

name: string;

age: number;
}
45. How do you type API Response?
interface ApiResponse<T> {

success: boolean;

data: T;
}
46. Difference between Compile Time and Runtime?

Compile

Type checking.

Runtime

JavaScript execution.

47. Why TypeScript catches errors before execution?

Because of static type checking.

48. Does TypeScript exist at Runtime?

No.

After compilation only JavaScript remains.

49. Does TypeScript improve Performance?

No.

It improves developer productivity.

50. What happens after compilation?
TypeScript
↓

tsc

↓

JavaScript

↓

Node.js

↓
