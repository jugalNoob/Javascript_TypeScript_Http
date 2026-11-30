The difference is that the first function has an explicit return type, while the second lets TypeScript infer the return type.

Function 1: Explicit return type
function test(an: number, ui: number): number {
    return an + ui;
}

console.log(test(100, 100));

Here:

: number tells TypeScript:

"This function must return a number."

If you accidentally return a string:

function test(an: number, ui: number): number {
    return "200";
}

❌ Error:

Type 'string' is not assignable to type 'number'.




::: 2 :::::


Function 2: Type inference
function test1(an: number, ui: number) {
    return an + ui;
}

console.log(test1(100, 100));

You didn't specify a return type.

TypeScript looks at the return statement:

return an + ui;

Since an + ui is a number, it automatically infers:

function test1(an: number, ui: number): number

So this function is treated exactly like:

function test1(an: number, ui: number): number {
    return an + ui;
}+