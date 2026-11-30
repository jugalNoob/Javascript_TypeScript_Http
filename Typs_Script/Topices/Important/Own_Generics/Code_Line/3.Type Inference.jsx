Type Inference

You usually don't need to write <number>.

TypeScript figures it out.

function getValue<T>(value: T): T {
  return value;
}

console.log(getValue(10));

console.log(getValue("Hello"));

console.log(getValue(true));

TypeScript automatically infers:

T = number
T = string
T = boolean