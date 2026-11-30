7. Rest Parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((a, b) => a + b, 0);
}

console.log(sum(10, 20, 30));

Output

60

...numbers collects all arguments into an array. 