10. Function Using an Object
type User = {
    name: string;
    age: number;
};

function showUser(user: User): void {
    console.log(user.name);
    console.log(user.age);
}

showUser({
    name: "Jugal",
    age: 25
});

Output

Jugal
25