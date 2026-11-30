If you mean Record in TypeScript, it is a utility type used to create an object type where you define the keys and the value type.

Simple example
type User = Record<string, string>;

let user: User = {
    name: "Jugal",
    city: "Jammu",
    role: "Developer"
};

Here:

Record<string, string>

means:

key   → string
value → string
Another example

If you want specific keys:

type User = Record<"name" | "age", string | number>;

let user: User = {
    name: "Jugal",
    age: 26
};
Very common use
type User = {
    name: string;
    age: number;
};

type Users = Record<string, User>;

const users: Users = {
    user1: {
        name: "Jugal",
        age: 26
    },
    user2: {
        name: "Rahul",
        age: 25
    }
};

Think of it as:

Record<KeyType, ValueType>

Record<string, User>
       ↓       ↓
      key    value

So Record is especially useful for dictionary/map-like objects.

One important difference from JavaScript's Map:

Record<string, User>  // normal JavaScript object
Map<string, User>     // actual JavaScript Map

If you want, I can also explain Record vs interface vs Map with a simple MERN/Node.js example.