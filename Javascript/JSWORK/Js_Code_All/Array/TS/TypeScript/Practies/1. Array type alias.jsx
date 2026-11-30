1. Array type alias

JavaScript:

const names = ["Jugal", "Rahul"];

TypeScript:

type UserNames = string[];

let names: UserNames = ["Jugal", "Rahul"];

The important part is:

type UserNames = string[];

You're creating a custom name for an array type.

You can also do:

type UserIds = number[];

let ids: UserIds = [1, 2, 3];

Now TypeScript prevents:

let ids: UserIds = [1, "Jugal"]; // ❌ Error


type Main = string[];

type num=number[];
type tp=[string , number]
let users: Main = ["Jugal", "Rahul"];

console.log(users);