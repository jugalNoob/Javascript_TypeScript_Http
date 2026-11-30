5. What is Type Assertion?
Type assertion tells TypeScript to treat a value as a specific type.
let data: unknown = "Hello";

let result = (data as string).toUpperCase();

console.log(result);