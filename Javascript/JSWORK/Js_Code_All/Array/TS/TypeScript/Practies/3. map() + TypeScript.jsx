3. map() + TypeScript

You already know how map() works in JavaScript.

The TypeScript part is understanding the input and output types.

type User = {
    id: number;
    name: string;
};

let users: User[] = [
    { id: 1, name: "Jugal" },
    { id: 2, name: "Rahul" }
];

let names: string[] = users.map((user) => {
    return user.name;
});

Look at the types:

users
User[]
  ↓
 map()
  ↓
user
User
  ↓
user.name
string
  ↓
names
string[]

TypeScript automatically understands:

user.id        // number
user.name

:: 
let mai: {
    str: string,
    num: number
}[] = [
    { str: 'string', num: 45 }
].map(e => ({
    str: e.str,
    num: e.num
}));
console.log(mai);





2 . Options

let main: number[] = [
    { str: 'string', num: 45 }
].map(e => e.num);

console.log(main);

::: 
3 . Options
let main: number[] = [
    { str: 'string', num: 45 }
].map(e => e.num);

console.log(main);


2  . 

// let us:{
//     name:string,
//     num:number
// }[]=[{name:'jugal' , num:78} , {name:'karan' , num:78}]
// .map(e=>e.name)
// console.log(us)


let us: string[] = [
    { name: 'jugal', num: 78 },
    { name: 'karan', num: 78 }
].map(e=>e.name)
console.log(us)