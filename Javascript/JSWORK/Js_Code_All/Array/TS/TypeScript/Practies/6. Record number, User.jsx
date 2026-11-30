. Record<number, User>

This is more useful for backend development.

type User = {
    id: number;
    name: string;
};

let userMap: Record<number, User> = {
    1: { id: 1, name: "Jugal" },
    2: { id: 2, name: "Rahul" }
};

Now:

console.log(userMap[1]);

returns:

{
    id: 1,
    name: "Jugal"
}

The important idea:

User[]
   ↓
Record<number, User>

You go from an array to a lookup object.