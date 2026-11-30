9. Utility Types
Partial

Everything becomes optional.

interface User{

    name:string;

    age:number;
}

type UpdateUser=Partial<User>;

Output

{

name?:string;

age?:number;
}
Pick

Choose properties.

type UserName=Pick<User,"name">;

Output

{

name:string;
}
Omit

Remove properties.

type UserData=Omit<User,"age">;

Output

{

name:string;
}
Record

Create object.

type UserAge=Record<string,number>;


const ages:UserAge={

Jugal:25,

Rahul:30
}