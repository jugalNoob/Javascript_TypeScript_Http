🔥 Q1 — this + method reference
class User {
    constructor(name) {
        this.name = name;
    }

    show() {
        console.log(this.name);
    }
}

const user = new User("Jugal");

user.show();

const fn = user.show;
fn();

Question: What happens on the second call? Why?

🔥 Q2 — Constructor inheritance


class User {
    constructor(name) {
        this.name = name;
    }
}

class Admin extends User {
    constructor(name, role) {
        super(name);
        this.role = role;
    }
}

const admin = new Admin("Jugal", "Admin");

console.log(admin);
console.log(admin.name);
console.log(admin.role);

Explain exactly what super(name) does.


⭐ Important interview point

There are three different concepts here:

Keyword	Meaning
extends	Creates inheritance between child and parent class
super()	Calls the parent constructor
this	Refers to the current object

One very important rule:

class Admin extends User {
    constructor(name, role) {
        super(name); // must happen before using this
        this.role = role;
    }
}

You cannot use this before super() in a
 derived (extends) class constructor.

So this is wrong:

constructor(name, role) {
    this.role = role; // ❌
    super(name);
}

because the child object must first be 
initialized through the parent constructor





🔥 Q3 — super + overridden method


class User {
    show() {
        console.log("User");
    }
}

class Admin extends User {
    show() {
        console.log("Admin");
        super.show();
    }
}

const obj = new Admin();

obj.show();


Why can both have the same function name?

Because they are not the same method.

They are methods belonging to different classes:

User.prototype.show
Admin.prototype.show

The child Admin method overrides the parent User method.




Q 5 

class Animal {
    speak() {
        console.log("Animal");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Dog");
    }
        speak() {
        console.log("cat");
    }
}

const animal = new Animal();
const dog = new Dog();

animal.speak();
dog.speak();


What is the output order?

🔥 Q4 — Static vs instance 🔥



class User {
    static count = 0;

    constructor() {
        User.count++;
    }

    static showCount() {
        console.log(User.count);
    }

    show() {
        console.log("instance");
    }
}

const a = new User();
const b = new User();

User.showCount();

a.show();

a.showCount();

Which line causes an error?

🔥 Q5 — Static inheritance
class User {
    static x = 10;
}

class Admin extends User {}

console.log(Admin.x);

Admin.x = 20;

console.log(User.x);
console.log(Admin.x);

Does changing Admin.x change User.x?

🔥 Q6 — Prototype method sharing



class User {
    constructor(name) {
        this.name = name;
    }

    show() {
        console.log(this.name);
    }
}

const a = new User("A");
const b = new User("B");

console.log(a.show === b.show);

Why is the answer what it is?

🔥 Q7 — Method overriding
class Animal {
    speak() {
        console.log("Animal");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Dog");
    }
}

const animal = new Animal();
const dog = new Dog();

animal.speak();
dog.speak();

What OOP concept is being demonstrated?

🔥 Q8 — Polymorphism 🔥
class Animal {
    speak() {
        console.log("Animal sound");
    }
}

class Dog extends Animal {
    speak() {
        console.log("Bark");
    }
}

class Cat extends Animal {
    speak() {
        console.log("Meow");
    }
}

function makeSound(animal) {
    animal.speak();
}

makeSound(new Dog());
makeSound(new Cat());
makeSound(new Animal());

Why can the same function work
 with three different objects?

🔥 Q9 — Private field
class User {
    #password = "12345";

    showPassword() {
        console.log(this.#password);
    }
}

const user = new User();

user.showPassword();

console.log(user.#password);

Which line causes the error?

Why is #password different from:

this.password
🔥 Q10 — Getter vs method



class User {
    constructor(name) {
        this.name = name;
    }

    get username() {
        return this.name.toUpperCase();
    }

    showName() {
        return this.name.toUpperCase();
    }
}

const user = new User("jugal");

console.log(user.username);
console.log(user.showName());
console.log(user.username());


⭐ Easy rule

get → access like a property, without ()

Normal method → call like a function, with ()

get username()  → user.username
showName()      → user.showName()

One useful point: a getter is still implemented using a function internally, but JavaScript exposes it with property syntax rather than function-call syntax.



🔥 Q11 — Setter
class User {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        this._name = value.toUpperCase();
    }
}

const user = new User("jugal");

user.name = "rahul";

console.log(user.name);

What is printed?

🔥 Q12 — Constructor + inheritance 🔥
class A {
    constructor() {
        console.log("A");
    }
}

class B extends A {
    constructor() {
        console.log("B");
        super();
    }
}

class C extends B {
    constructor() {
        console.log("C");
        super();
    }
}

new C();

Predict the exact output order.

🔥 Q13 — super and this
class Parent {
    constructor() {
        this.x = 10;
    }
}

class Child extends Parent {
    constructor() {
        this.y = 20;
        super();
    }
}

const obj = new Child();

console.log(obj);

🔥 Does this work?

Why must super() normally come before using this in a derived constructor?

🔥 Q14 — Private field inheritance 🔥


class Parent {
    #x = 10;

    show() {
        console.log(this.#x);
    }
}

class Child extends Parent {
    test() {
        console.log(this.#x);
    }
}

const obj = new Child();

obj.show();
obj.test();

Why does one method work while the other doesn't?

🔥 Q15 — Hardest: static + inheritance + instance
class User {
    static count = 0;

    constructor() {
        User.count++;
    }

    static show() {
        console.log(this.count);
    }
}

class Admin extends User {
    static count = 100;

    constructor() {
        super();
    }
}

new Admin();
new Admin();

console.log(User.count);
console.log(Admin.count);

User.show();
Admin.show();

🔥 Predict all four outputs.

This combines:

static
inheritance
super()
constructor execution
this inside static methods
separate static properties on parent/child classes