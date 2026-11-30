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

console.log(users);

Now understand this:

Record<string, User>

means:

        Record<Key, Value>
               ↓
        Record<string, User>

key                 value
 ↓                    ↓
"user1"          { name, age }
"user2"          { name, age }