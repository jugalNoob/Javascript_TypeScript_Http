1. keyof
What is keyof?

keyof means:

"Give me all the property names (keys) of an object type."

Example:

type User = {
    name: string;
    age: number;
    city: string;
}

Now use keyof:

type Keys = keyof User;

TypeScript converts it to:

type Keys = "name" | "age" | "city";

It extracts only the keys, not the values.

How to use it
type User = {
    name: string;
    age: number;
}

function getValue(user: User, key: keyof User) {
    return user[key];
}

const obj = {
    name: "Jugal",
    age: 25
};

console.log(getValue(obj, "name"));
console.log(getValue(obj, "age"));

Output

Jugal
25

This works:

getValue(obj, "name");

This does not:

getValue(obj, "salary");

❌ Error

because "salary" is not one of the keys.