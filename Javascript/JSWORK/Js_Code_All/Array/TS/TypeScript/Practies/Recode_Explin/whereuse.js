1. Dynamic user IDs → users

Very common backend example:

type User = {
    name: string;
    age: number;
};

type Users = Record<string, User>;

const users: Users = {
    user101: {
        name: "Jugal",
        age: 26
    },
    user102: {
        name: "Rahul",
        age: 25
    }
};

Here:

Record<string, User>

means:

key       → string
value     → User object

"user101" → { name, age }
"user102" → { name, age }
2. Status → count

Very useful for analytics:

type StatusCount = Record<string, number>;

const status: StatusCount = {
    pending: 10,
    success: 50,
    failed: 5
};

Here:

"pending" → 10
"success" → 50
"failed"  → 5
3. Fixed allowed keys

You can also restrict the keys:

type Status = "pending" | "success" | "failed";

type StatusCount = Record<Status, number>;

const count: StatusCount = {
    pending: 10,
    success: 50,
    failed: 5
};

Now this is not allowed:

const count: StatusCount = {
    pending: 10,
    success: 50,
    failed: 5,
    running: 20 // ❌
};

Because running isn't part of Status.

4. Permissions

This is another good backend example:

type Permission = Record<string, boolean>;

const permissions: Permission = {
    createUser: true,
    deleteUser: false,
    updateUser: true
};
Think of Record like this
Record<KeyType, ValueType>

        ↓
┌──────────────────────┐
│ key       → value    │
│                      │
│ string    → number   │
│ string    → User     │
│ status    → boolean  │
└──────────────────────┘
Record vs normal object type

Use a normal type when you know the exact properties:

type User = {
    name: string;
    age: number;
};

Use Record when you have many/dynamic keys with the same value type:

type Users = Record<string, User>;

For a MERN/Node.js developer, you'll commonly see Record for lookup tables, user maps, configuration objects, permissions, status counters, and grouped data.