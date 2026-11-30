Without Generics

Suppose you want a function that returns whatever you pass in.

For numbers:

function getNumber(value: number): number {
  return value;
}

console.log(getNumber(10));

For strings:

function getString(value: string): string {
  return value;
}

console.log(getString("Jugal"));

For booleans:

function getBoolean(value: boolean): boolean {
  return value;
}

You keep writing the same function.

With Generics
function getValue<T>(value: T): T {
  return value;
}

Now it works for every type.

console.log(getValue<number>(100));

console.log(getValue<string>("Jugal"));

console.log(getValue<boolean>(true));

Output

100
Jugal
true