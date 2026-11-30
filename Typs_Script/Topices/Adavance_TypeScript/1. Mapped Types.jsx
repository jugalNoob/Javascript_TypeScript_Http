1. Mapped Types

A mapped type creates a new type by transforming each property of another type.

Normal Interface
interface User {
  name: string;
  age: number;
}

Suppose we want every property to become optional.

Without mapped types:

interface UpdateUser {
  name?: string;
  age?: number;
}

With mapped types:

type Optional<T> = {
  [K in keyof T]?: T[K];
};

type UpdateUser = Optional<User>;

Output

{
  name?: string;
  age?: number;
}
Readonly Example
type ReadOnly<T> = {
  readonly [K in keyof T]: T[K];
};

type UserReadOnly = ReadOnly<User>;

Output

{
  readonly name: string;
  readonly age: number;
}