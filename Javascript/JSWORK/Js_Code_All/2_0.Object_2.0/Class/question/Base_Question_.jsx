Sure. Here is the simple meaning of each:
1.
class
A class is a blueprint for creating objects.
class Car {
}

Think of it like a design/template.


2.

constructor
A constructor is a special method that runs automatically when you create an object.
class Car {
  constructor(name) {
    this.name = name;
  }
}


const car = new Car("BMW");

When new Car("BMW") runs, the constructor runs.

3.
this
this refers to the current object.


class Car {
  constructor(name) {
    this.name = name;
  }
}

Here:

this.name

means:

the name property of this current object.


4.
extends
extends is used to inherit properties 
and methods from another class.
class Animal {
  sound() {
    console.log("Sound");
  }
}


class Dog extends Animal {
}

Now Dog can use sound() from Animal.

5.


super()
super() calls the parent class constructor.
class Animal {
  constructor(name) {
    this.name = name;
  }
}


class Dog extends Animal {
  constructor(name) {
    super(name);
  }
}

Here:

super(name);

calls the Animal constructor.

Easy memory:

class       = blueprint
constructor = initializes object
this        = current object
extends     = inherit from parent class
super()     = call parent constructor

Example together:

class Animal {
  constructor(name) {
    this.name = name;
  }
}


class Dog extends Animal {
  constructor(name) {
    super(name);
  }
}


const dog = new Dog("Tommy");


console.log(dog.name);

Output:

Tommy