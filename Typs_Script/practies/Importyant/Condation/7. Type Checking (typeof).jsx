7. Type Checking (typeof)

One feature you'll use often in TypeScript is checking a variable's type.

let value: string | number = "Jugal";

if (typeof value === "string") {
    console.log(value.toUpperCase());
} else {
    console.log(value.toFixed(2));
}

Output

JUGAL

If value were 100, the output would be:

100.00

This is called type narrowing.