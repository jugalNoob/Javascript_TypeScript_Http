12. Generic Function
function identity<T>(value: T): T {
    return value;
}

console.log(identity<string>("Jugal"));
console.log(identity<number>(100));

Output

Jugal
100
Function Syntax


function functionName(
    parameter: Type
): ReturnType {
    // code
}

Example

function add(a: number, b: number): number {
    return a + b;
}