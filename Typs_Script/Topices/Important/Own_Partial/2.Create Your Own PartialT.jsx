2. Create Your Own Partial<T>
What does Partial do?

Suppose you have

type User = {
    name: string;
    age: number;
}

Normally

const user: User = {
    name: "Jugal"
}

❌ Error

because age is missing.

We want every property optional

Instead of writing

type UpdateUser = {
    name?: string;
    age?: number;
}

TypeScript has Partial.

Create your own
type MyPartial<T> = {
    [K in keyof T]?: T[K];
}

Looks confusing?

Let's break it down.

Step 1
keyof T

Suppose

type User = {
    name: string;
    age: number;
}

Then

keyof User

becomes

"name" | "age"
Step 2
[K in keyof T]

Means

Loop through every key.

Like JavaScript

for (let key in object) {

}

TypeScript version

[K in keyof T]
Step 3
T[K]

Means

Give me the type of that property.

Example

type User = {
    name: string;
    age: number;
}
T["name"] = string

T["age"] = number
Step 4
?

Makes it optional.

Final

type MyPartial<T> = {

    [K in keyof T]?: T[K]
}

Use it

type User = {

    name: string;

    age: number;
}

type UpdateUser = MyPartial<User>;

Result

{
    name?: string;
    age?: number;
}

Now this works

const user: UpdateUser = {

    name: "Jugal"
}