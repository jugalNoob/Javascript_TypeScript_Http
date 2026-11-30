Interview Example
type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
};

const product: Product = {
  id: 101,
  name: "Laptop",
  price: 50000,
  inStock: true
};

console.log(product.name);
console.log(product.price);

Output:

Laptop
50000
Summary
Syntax	Example
Basic object	{ name: string; age: number }
Optional property	age?: number
Readonly property	readonly id: number
Nested object	address: { city: string }
Object with array	skills: string[]
Array of objects	{ name: string }[]
Object with function	greet: () => void
Reusable object type	type User = { ... }
Reusable interface	interface User { ... }
Best Practice
Use type or interface for reusable object definitions.
Use inline object types ({ name: string; age: number }) only for small, one-time declarations.