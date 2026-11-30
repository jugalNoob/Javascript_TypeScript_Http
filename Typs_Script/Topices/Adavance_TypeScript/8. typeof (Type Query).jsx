8. typeof (Type Query)

Get the type of an existing variable.

const user={

name:"Jugal",

age:25
};


type User=typeof user;


Now

const obj:User={

name:"Ram",

age:30
};