Real Backend Example

Suppose your MongoDB document

type User = {
  name: string;
  age: number;
  email: string;
};

For updating a user, every field is optional.

Instead of

type UpdateUser = {
  name?: string;
  age?: number;
  email?: string;
};

Use

type Update<T> = {
  [K in keyof T]?: T[K];
};

type UpdateUser = Update<User>;

This automatically stays in sync if you add or remove fields from User.