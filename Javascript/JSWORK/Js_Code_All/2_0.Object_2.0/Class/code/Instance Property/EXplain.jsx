Instance Property → Each object 
gets its own copy.

Instance Property
class User {
    constructor(name) {
        this.name = name;
    }
}

let u1 = new User("Jugal");
let u2 = new User("Rahul");

console.log(u1.name);
console.log(u2.name);

Output:

Jugal
Rahul

Each object has its own name.