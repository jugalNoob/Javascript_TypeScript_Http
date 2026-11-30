11. Function Returning an Object
function createUser(name: string, age: number)
: { name: string; age: number } {
    return {
        name,
        age
    };
}

console.log(createUser("Jugal", 25));

Output

{ name: 'Jugal', age: 25 }