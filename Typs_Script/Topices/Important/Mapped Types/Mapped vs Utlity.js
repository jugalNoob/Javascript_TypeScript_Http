Yes, many Utility Types are built using Mapped Types, but they are not exactly the same thing.

Think of it like this:

Mapped Types = the feature (the mechanism).
Utility Types = ready-made tools built using that feature (and sometimes other TypeScript features).
Relationship
Mapped Types
      │
      ├── Partial<T>
      ├── Required<T>
      ├── Readonly<T>
      ├── Pick<T, K>
      ├── Omit<T, K>
      └── ...
Example 1: Partial<T>

TypeScript provides:

type UpdateUser = Partial<User>;

But internally, it's essentially implemented like this:

type Partial<T> = {
  [K in keyof T]?: T[K];
};

This is a mapped type.

Example 2: Readonly<T>

You use:

type UserData = Readonly<User>;

Internally, it's similar to:

type Readonly<T> = {
  readonly [K in keyof T]: T[K];
};

Again, this is a mapped type.

Example 3: Required<T>
type Required<T> = {
  [K in keyof T]-?: T[K];
};

Also a mapped type.

Are all Utility Types mapped types?

No.

Some utility types use conditional types instead.

For example:

type A = Exclude<"a" | "b" | "c", "a">;

Result:

type A = "b" | "c";

Exclude is implemented using conditional types, not mapped types.

Easy comparison
Mapped Types	Utility Types
A TypeScript language feature	Built-in helper types
You create them yourself	Already provided by TypeScript
Loop over object properties	Solve common typing problems
Example: [K in keyof T]: T[K]	Example: Partial<T>, Readonly<T>
Interview answer

Mapped Types are a TypeScript feature used to transform the properties of an existing type by iterating over its keys. Utility Types are built-in generic types provided by TypeScript, and many of them—such as Partial, Readonly, and Required—are implemented using mapped types. However, not all utility types use mapped types; some, like Exclude and Extract, are based on conditional types.