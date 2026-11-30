What are Mapped Types?

A Mapped Type lets you create a new type by looping over the properties of an existing type.

Think of it like JavaScript's .map() for arrays, but instead of looping over array values, you're looping over the keys of a type.

Normal Type
type User = {
  name: string;
  age: number;
};

It has two keys:

name
age

A mapped type loops over these keys.

Basic Syntax
type NewType = {
  [K in keyof User]: User[K];
};

Let's understand each part.

Step 1
keyof User

returns

"name" | "age"
Step 2
[K in keyof User]

means

For every key in User, create the same key.

It loops like this:

K = "name"

K = "age"
Step 3
User[K]

gets the type of that property.

User["name"] → string

User["age"] → number

So TypeScript creates

type NewType = {
  name: string;
  age: number;
};

Exactly the same as User.

Example 1
type User = {
  name: string;
  age: number;
};

type CopyUser = {
  [K in keyof User]: User[K];
};

Result

type CopyUser = {
  name: string;
  age: number;
};
Why use Mapped Types?

Because you can change every property automatically.

For example,

Make everything optional.

Without mapped types

type UpdateUser = {
  name?: string;
  age?: number;
};

Imagine 50 properties!

With mapped types

type OptionalUser<T> = {
  [K in keyof T]?: T[K];
};

type UpdateUser = OptionalUser<User>;

Result

{
  name?: string;
  age?: number;
}

This is exactly how TypeScript's built-in Partial<T> works.

Make Everything Readonly
type ReadOnlyUser<T> = {
  readonly [K in keyof T]: T[K];
};

Use

type User = {
  name: string;
  age: number;
};

type Data = ReadOnlyUser<User>;

Result

{
  readonly name: string;
  readonly age: number;
}

Now

const user: Data = {
  name: "Jugal",
  age: 22,
};

user.age = 30;

❌ Error

Because it is readonly.

Remove Optional

Suppose

type User = {
  name?: string;
  age?: number;
};

Make everything required

type RequiredUser<T> = {
  [K in keyof T]-?: T[K];
};

Result

{
  name: string;
  age: number;
}

The -? removes the optional (?) modifier.

Remove Readonly
type User = {
  readonly name: string;
  readonly age: number;
};

Mapped type

type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

Result

{
  name: string;
  age: number;
}

Now you can change the properties.

Add Readonly
type Immutable<T> = {
  readonly [K in keyof T]: T[K];
};
Convert Every Property to String
type ToString<T> = {
  [K in keyof T]: string;
};

Example

type User = {
  name: string;
  age: number;
};

type Data = ToString<User>;

Result

{
  name: string;
  age: string;
}

Notice age became string.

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