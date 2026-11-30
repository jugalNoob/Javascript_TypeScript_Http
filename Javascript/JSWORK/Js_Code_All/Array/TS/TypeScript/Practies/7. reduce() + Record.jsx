1.
type us=number

let user:us=[{age:10 } , {age:20}]
.reduce((sum,e)=>sum+e.age,0)
console.log(user) 



7. reduce() + Record

This is where all your concepts connect.

Start:

type User = {
    id: number;
    name: string;
};

let users: User[] = [
    { id: 1, name: "Jugal" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Aman" }
];

Convert it:

let userMap = users.reduce<Record<number, User>>(
    (acc, user) => {
        acc[user.id] = user;

        return acc;
    },
    {}
);

The important part is:

reduce<Record<number, User>>

This tells TypeScript:

"The final result of my reduce will be Record<number, User>."

So:

users
User[]
  │
  │ reduce()
  ↓
Record<number, User>

Result:

{
    1: { id: 1, name: "Jugal" },
    2: { id: 2, name: "Rahul" },
    3: { id: 3, name: "Aman" }
}

Then:

userMap[2]

gives:

{ id: 2, name: "Rahul" }