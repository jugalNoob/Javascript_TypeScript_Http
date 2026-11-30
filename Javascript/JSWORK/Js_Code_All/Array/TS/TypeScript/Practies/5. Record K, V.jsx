5. Record<K, V>

This is the most TypeScript-specific
 topic here.

Syntax:

Record<KeyType, ValueType>

Example:

type UserMap = Record<number, string>;

let users: UserMap = {
    1: "Jugal",
    2: "Rahul",
    3: "Aman"
};

Meaning:

Record<number, string>
       │       │
       │       └── value = string
       └────────── key = number

So:

users[1] // string
users[2] // string