2. Conditional Types

Works like an if...else for types.

Syntax

T extends U ? X : Y

Example

type Check<T> = T extends string ? "YES" : "NO";

Usage

type A = Check<string>;

Result

"YES"
type B = Check<number>;

Result

"NO"
Real Example
type IsArray<T> = T extends any[] ? true : false;


type A = IsArray<number[]>;

Result

true
type B = IsArray<string>;

Result

false