Type Alias with Function
type Add = (a: number, b: number) => number;

const sum: Add = (a, b) => a + b;

console.log(sum(10, 20));

Output

30