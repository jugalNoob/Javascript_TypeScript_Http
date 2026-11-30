4. Type Alias

Another way to define types.

type User = {

    name:string;

    age:number;
};

Union

type Status = "success" | "failed" | "loading";

Usage

let current: Status = "loading";

Intersection

type A = {

    name:string;
}

type B = {

    age:number;
}

type Person = A & B;

const p: Person = {

    name:"Jugal",

    age:25
}