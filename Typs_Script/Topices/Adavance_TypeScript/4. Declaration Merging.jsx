4. Declaration Merging

TypeScript can merge declarations with the same name.

interface User {

    name:string;
}

interface User{

    age:number;
}

Automatically becomes

interface User{

    name:string;

    age:number;
}

Usage

const person:User={

    name:"Jugal",

    age:25
}

Very useful when extending libraries.

Example

declare global{

    interface Window{

        myApp:string;
    }
}

Now

window.myApp="Hello";