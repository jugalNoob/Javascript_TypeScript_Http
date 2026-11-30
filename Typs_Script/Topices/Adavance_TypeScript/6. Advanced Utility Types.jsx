6. Advanced Utility Types
Required

Makes every property required.

interface User{

    name?:string;

    age?:number;
}

type UserData=Required<User>;

Output

{

name:string;

age:number;
}



Readonly


type UserReadOnly=Readonly<User>;

Cannot modify

const user:UserReadOnly={

name:"Jugal",

age:25
};

user.name="Ram";

❌ Error

Exclude

Remove members from a union.

type Role="Admin"|"User"|"Guest";

type NewRole=Exclude<Role,"Guest">;

Output

"Admin"|"User"
Extract

Keep only matching members.

type Role="Admin"|"User"|"Guest";

type OnlyGuest=Extract<Role,"Guest">;

Output

"Guest"
NonNullable

Remove null and undefined.

type Data=string|null|undefined;

type Result=NonNullable<Data>;

Output

string
ReturnType

Get a function's return type.

function getUser(){

    return{

        name:"Jugal",

        age:25
    };
}
type User=ReturnType<typeof getUser>;

Output

{

name:string;

age:number;
}
Parameters

Get a function's parameter types.

function add(a:number,b:number){

    return a+b;
}
type Params=Parameters<typeof add>;

Output

[number,number]
InstanceType

Get the instance type of a class.

class User{

    name="Jugal";
}
type UserObject=InstanceType<typeof User>;

Equivalent to

User