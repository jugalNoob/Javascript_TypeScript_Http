Interview Questions
Q1. Does TypeScript have different if or switch syntax?

Answer: No. The syntax is the same as JavaScript. TypeScript adds type checking.

Q2. What is type narrowing?

Answer: Type narrowing means reducing a broad type (like string | number) to a more specific type using checks such as:

typeof
instanceof
in
Custom type guards

Example:

let value: string | number = "Hello";

if (typeof value === "string") {
    // Here value is treated as a string
    console.log(value.toUpperCase());
}
Summary
Condition	Example
if	if (age > 18)
if...else	if (...) { } else { }
if...else if	Multiple conditions
Ternary	condition ? A : B
switch	switch(value)
typeof	Check primitive types
instanceof	Check class instances
in	Check if an object has a property
Custom type guard	value is Type

For TypeScript interviews, the most important condition-related topics are type narrowing using typeof, instanceof, in, and custom type guards. These are used frequently in real-world backend code.