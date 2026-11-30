10. Custom Type Guard

function isString(value: unknown): value is string {
    return typeof value === "string";
}

let data: unknown = "Hello";

if (isString(data)) {
    console.log(data.toUpperCase());
}

Output

HELLO