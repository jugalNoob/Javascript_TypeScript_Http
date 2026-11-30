1. Generic array using <T>[]

function test<T>(arr: T[]): T[] {
  return arr;
}

console.log(test<number>([10, 20, 30]));
console.log(test<string>(["hi", "hello"]));



Output:
[10, 20, 30]
["hi", "hello"]


Explanation:
- <T> declares a generic type parameter.
- arr: T[] means an array of type T.
- : T[] means the function returns an array of the same type.
- test<number>(...) specifies that T is number.
- test<string>(...) specifies that T is string.
2. Generic array with a union type
You can also allow strings and numbers in the same array.

function test<T>(arr: T[]): T[] {
  return arr;
}

const result = test<string | number>(["ki", 45, "hello", 100]);

console.log(result);



Output:
["ki", 45, "hello", 100]


Here, T becomes string | number.
3. Generic type alias for an array
You can create a reusable generic type:

type One<T> = T[];

const numbers: One<number> = [10, 20, 30];

const names: One<string> = ["Jugal", "Rahul"];

const mixed: One<string | number> = ["ki", 45];

console.log(numbers);
console.log(names);
console.log(mixed);



Type	Meaning
One<number>	Number array
One<string>	String array
One<boolean>	Boolean array
One<string \| number>	Array containing strings or numbers
Remember:
- T[] means an array of type T.
- <T> declares a generic type parameter.
- One<number> passes number into the generic type alias.
You can also use Array<T>, which means the same thing as T[].