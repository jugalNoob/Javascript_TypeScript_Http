3. Interfaces

Describe the structure of an object.

interface User {

    name: string;

    age: number;
}

Use

const person: User = {

    name: "Jugal",

    age: 25
};

Optional property

interface User{

    name:string;

    age?:number;
}

Readonly

interface User{

    readonly id:number;

    name:string;
}