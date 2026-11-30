21. Arrow Function vs Normal Function
let user = {
    name:"jugal",

    normal() {
        console.log(this.name);
    },

    arrow: () => {
        console.log(this.name);
    }
};

Interview favorite.

22. Constructor Function
function User(name) {
    this.name = name;
}

let u = new User("jugal");
23. Prototype
User.prototype.sayHi = function() {
    console.log("Hi");
};

Very common in senior interviews.

24. Prototype Chain
obj.__proto__

Understand:

Object
 ↓
Prototype
 ↓
null
25. Class (ES6)
class User {
    constructor(name) {
        this.name = name;
    }
}
26. Inheritance
class Admin extends User {}
27. Getters & Setters
get fullName() {}

set fullName(value) {}
28. Computed Properties
let field = "name";

let user = {
    [field]: "jugal"
};
29. Map vs Object

Interview favorite.

new Map()

Know:

Key types
Iteration
Performance basics
30. WeakMap

Know:

Object keys only
Garbage collection
No iteration