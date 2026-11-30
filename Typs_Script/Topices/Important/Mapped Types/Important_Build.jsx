Built-in Mapped Types



Built-in Mapped Types

TypeScript already provides many useful mapped types:

type User = {
  name: string;
  age: number;
};
Partial
type A = Partial<User>;

Result

{
  name?: string;
  age?: number;
}
Required
type B = Required<User>;

Everything becomes required.

Readonly
type C = Readonly<User>;

Everything becomes readonly.

Pick
type D = Pick<User, "name">;

Result

{
  name: string;
}
Omit
type E = Omit<User, "age">;

Result

{
  name: string;
}
Easy way to remember

Imagine this type:

type User = {
  name: string;
  age: number;
  email: string;
};

A mapped type works like a loop:

for (every key in User) {
    create the same key
}

In TypeScript, that loop is written as:

type Copy<T> = {
  [K in keyof T]: T[K];
};
keyof T → get all property names.
K in keyof T → loop through each property name.
T[K] → get the type of that property.

This ability to transform all properties of a type at once is what makes mapped types so powerful and is the foundation for many of TypeScript's utility types such as Partial, Readonly, and Required.