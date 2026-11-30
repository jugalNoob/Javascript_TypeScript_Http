Correct version
let num: number = 415;
console.log(num);

let str: string = "jugal";
console.log(str);

type UserId = number;

let user: UserId = 1450;
console.log(user);

let an: any = true;
console.log(an);

let un: unknown = "i am unknown";

if (typeof un === "string") {
    console.log(true);
} else {
    console.log(false);
}
Explanation of the basic types
let num: number = 415;
number → integers, decimals, etc.
let str: string = "jugal";
string → text values.
type UserId = number;
Creates a type alias. UserId is just another name for number.
let user: UserId = 1450;
user must be a number because UserId is an alias of number.
let an: any = true;
any disables type checking.
Avoid using it unless necessary.
let un: unknown = "i am unknown";
unknown is safer than any.
You must check its type before using it.
if (typeof un === "string") {
    console.log(un.toUpperCase()); // Safe
}
Difference between any and unknown
let a: any = "hello";
a.toUpperCase(); // ✅ Allowed

let b: unknown = "hello";
b.toUpperCase(); // ❌ Error

if (typeof b === "string") {
    b.toUpperCase(); // ✅ Allowed
}

unknown forces you to perform type checking first, making your code much safer.