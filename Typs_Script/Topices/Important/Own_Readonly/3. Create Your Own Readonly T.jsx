3. Create Your Own Readonly<T>

Suppose

type User = {

    name: string;

    age: number;
}

We don't want anyone to change values.

Create

type MyReadonly<T> = {

    readonly [K in keyof T]: T[K];
}

Use

type User = {

    name: string;

    age: number;
}

type Read = MyReadonly<User>;

Result

{
    readonly name: string;
    readonly age: number;
}

Now

const user: Read = {

    name: "Jugal",

    age: 25
}

This works

console.log(user.name);

This doesn't

user.name = "Ram";

❌ Error

because it is readonly.

Visual Explanation

Suppose

type User = {

    name: string;

    age: number;
}
keyof

Gets keys

name

age
[K in keyof T]

Loops

name

↓

age
T[K]

Gets value types

name → string

age → number
?

Makes optional

name?: string

age?: number
readonly

Makes read only

readonly name: string

readonly age: number
Interview Answer
What is keyof?

keyof extracts all property names from an object type as a union.

Example

type User = {

name:string;

age:number;
}

type Keys = keyof User;

Result

"name" | "age"
What is Partial<T>?

It makes every property optional.

What is Readonly<T>?

It makes every property read-only so it cannot be changed after creation.