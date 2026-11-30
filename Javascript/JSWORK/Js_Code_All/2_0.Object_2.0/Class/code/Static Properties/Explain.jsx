Static Property
class User {
    static company = "Google";
}

console.log(User.company);

Output:

Google

Notice that we use the class name:

User.company

not an object.

Can an object access it?
class User {
    static company = "Google";
}

let u1 = new User();

console.log(u1.company);

Output:

undefined

Because company belongs to the class, not the object.

Difference
class User {
    static company = "Google";

    constructor(name) {
        this.name = name;
    }
}

let u1 = new User("Jugal");

console.log(u1.name);       // Instance property
console.log(User.company);  // Static property

Output:

Jugal
Google