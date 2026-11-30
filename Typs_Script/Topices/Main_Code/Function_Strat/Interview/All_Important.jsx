Interview Questions
Q1. What is the difference between parameter type and return type?
function add(a: number, b: number): number {
    return a + b;
}
a: number, b: number → parameter types.
: number after ) → return type.
Q2. Is the return type required?

No. TypeScript can infer it.

function add(a: number, b: number) {
    return a + b;
}

TypeScript automatically knows the return type is number.

Q3. When should I write the return type?

It's recommended for exported functions and larger projects because it makes your code easier to read and catches mistakes if the implementation changes.

Summary
Function Type	Example
Basic	function add(a: number, b: number): number {}
String return	(): string
Boolean return	(): boolean
No return	(): void
Optional parameter	name?: string
Default parameter	name = "Guest"
Rest parameter	...numbers: number[]
Arrow function	(a: number) => number
Function type	(a: number, b: number) => number
Generic function	function identity<T>(value: T): T