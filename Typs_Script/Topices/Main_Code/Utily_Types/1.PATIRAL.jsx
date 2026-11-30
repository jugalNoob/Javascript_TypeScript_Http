type User = {
    name: string;
    age: number;
}

type UpdateUser = Partial<User>;


const user: UpdateUser = {
    name: "Jugal"
}

console.log(user)



1. Partial
Imagine you have
type User = {
    name: string;
    age: number;
}

Normally

const user: User = {
    name: "Jugal"
}

❌ Error

Because age is missing.

Now use Partial

type UpdateUser = Partial<User>;

TypeScript changes it into

{
    name?: string;
    age?: number;
}

Now this works

const user: UpdateUser = {
    name: "Jugal"
}

Or

const user: UpdateUser = {
    age: 25
}

Or

const user: UpdateUser = {}

Everything is optional.

Real Example

Suppose a user updates only their name.

Database

Name : Jugal
Age  : 25

User sends

{
   "name":"Ram"
}

They don't want to update age.

That's why we use

Partial<User>