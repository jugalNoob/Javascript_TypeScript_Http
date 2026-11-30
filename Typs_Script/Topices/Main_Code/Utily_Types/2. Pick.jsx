type User = {
    name: string;
    age: number;
}

type UserName = Pick<User, "name">;


const user: UserName = {
    name: "Jugal"
}

console.log(user)


2. Pick
Pick means

Take only the properties you need.

Suppose

type User = {

    name: string;

    age: number;

    city: string;
}

Now

type UserName = Pick<User, "name">;

TypeScript creates

{
    name: string;
}

Only name.

Another example

type Info = Pick<User, "name" | "city">;

Result

{
    name: string;

    city: string;
}

Age is removed.

Real Example

Database

Name
Age
Password
Email

Client only needs

Name
Email

Use

Pick<User, "name" | "email">