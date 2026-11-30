2. Array of objects

This is very important in backend TypeScript.

type User = {
    id: number;
    name: string;
};

let users: User[] = [
    { id: 1, name: "Jugal" },
    { id: 2, name: "Rahul" }
];

Here:

User

describes one object.

User[]

means array containing User objects.

Think:

User
 ↓
{ id: number, name: string }

User[]
 ↓
[
   User,
   User,
   User
]


let obj:{
    nam:string,
    num:number
}={
    nam:'string',
    num:45
}
console.log(obj)

let obj: {
    nam: string,
    num: number
}[] = [
    {
        nam: 'Jugal',
        num: 45
    },
    {
        nam: 'Rahul',
        num: 30
    },
    {
        nam: 'Karan',
        num: 25
    }
];

console.log(obj);