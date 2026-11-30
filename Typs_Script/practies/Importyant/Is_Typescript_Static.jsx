Yes, TypeScript is statically typed, but with an important distinction.

TypeScript is a statically typed language because types are checked at compile time.
JavaScript is a dynamically typed language because types are determined at runtime.
Example
let age: number = 25;

age = 30;      // ✅
age = "Hello"; // ❌ Compile-time error

TypeScript catches the error before your code runs.

But what happens after compilation?

TypeScript is compiled into JavaScript.

TypeScript:

let age: number = 25;

Compiles to JavaScript:

let age = 25;

Notice that the : number type annotation disappears. The JavaScript that actually runs has no type information.

Is TypeScript truly static?

Yes, it provides static type checking during development. However:

TypeScript types exist only at compile time.
The generated JavaScript still runs in JavaScript's dynamic runtime.
Comparison
Feature	TypeScript	JavaScript
Type system	✅ Static	❌ Dynamic
Type checking	Compile time	Runtime
Type annotations	✅ Yes	❌ No
Compiles to	JavaScript	Runs directly

So the short answer is:

Yes, TypeScript is a statically typed language that compiles to JavaScript, which remains dynamically typed at runtime.