Example
class Animal {
    eat() {
        console.log("Eating");
    }
}

class Dog extends Animal {
    bark() {
        console.log("Bark");
    }
}

let d = new Dog();

d.bark();
d.eat();
d.toString();

Searches:

d.bark()

d
│
▼
Dog.prototype ✅
d.eat()

d
│
▼
Dog.prototype ❌
│
▼
Animal.prototype ✅
d.toString()

d
│
▼
Dog.prototype ❌
│
▼
Animal.prototype ❌
│
▼
Object.prototype ✅