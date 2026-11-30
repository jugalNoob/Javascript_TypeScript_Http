1. Basic Types

TypeScript lets you specify the type of a variable.

let name: string = "Jugal";
let age: number = 25;
let isAdmin: boolean = true;


Arrays


let numbers: number[] = [1, 2, 3];
let users: string[] = ["Ram", "Shyam"];


Tuple

Fixed-length array with fixed types.

let user: [string, number] = ["Jugal", 25];
Any

Can store any value.

let data: any = "Hello";

data = 10;
data = true;

Avoid any whenever possible.

Unknown

Safer than any.

let value: unknown = "Hello";

if (typeof value === "string") {
    console.log(value.toUpperCase());

}

Void

Used when a function returns nothing.


function print(): void {
    console.log("Hello");
}
Never

Function never finishes.


function error(): never {
    throw new Error("Something went wrong");
}

Null


let x: null = null;
Undefined
let y: undefined = undefined;