Let's make this extremely simple.

Imagine this means:

"My owner" or "The object I belong to right now."

Example 1: Object
let user = {
  name: "Jugal",

  show() {
    console.log(this.name);
  }
};

user.show();

JavaScript sees:

user.show();

and asks:

"Who called show()?"

Answer:

user

Therefore:

this = user

So:

this.name

becomes:

user.name

Output:

Jugal
Example 2: Constructor Function
function User(name) {
  this.name = name;
}

const u1 = new User("Jugal");

When JavaScript sees:

new User("Jugal")

it secretly does:

const obj = {};

this = obj;

this.name = "Jugal";

return obj;

Now:

obj

becomes:

{
  name: "Jugal"
}

and is stored in:

u1

So:

u1 = {
  name: "Jugal"
}
Why use this?

Without this:

function User(name) {
  name = name;
}

Nothing gets stored in the object.

With:

this.name = name;

you are saying:

"Put this value inside the object being created."

Example 3: Class
class User {
  constructor(name) {
    this.name = name;
  }
}

const u1 = new User("Jugal");

The class version does the same thing.

Constructor function:

function User(name) {
  this.name = name;
}

Class:

class User {
  constructor(name) {
    this.name = name;
  }
}

Almost identical.

Deep Understanding
Constructor Function
function User(name) {
  this.name = name;
}

Call:

const u1 = new User("Jugal");
const u2 = new User("Rahul");

First call:

this = u1
u1.name = "Jugal"

Second call:

this = u2
u2.name = "Rahul"

Result:

u1 = { name: "Jugal" }

u2 = { name: "Rahul" }

Same code, different objects.

That's why this is powerful.

Constructor + Method
function User(name) {
  this.name = name;

  this.show = function () {
    console.log(this.name);
  };
}

const u1 = new User("Jugal");

u1.show();

When:

u1.show();

JavaScript asks:

Who called show()?

Answer:

u1

So:

this = u1

Then:

this.name

becomes:

u1.name

Output:

Jugal
Class Example
class User {
  constructor(name) {
    this.name = name;
  }

  show() {
    console.log(this.name);
  }
}

const u1 = new User("Jugal");

u1.show();

Again:

u1.show();

means:

this = u1

Output:

Jugal
Most Important Interview Question

What happens if you forget new?

function User(name) {
  this.name = name;
}

const u1 = User("Jugal");

No new.

Then JavaScript does not create a new object.

In modern JavaScript strict mode:

this = undefined

and you'll get an error.

That's why constructor functions are called with:

new User(...)
Final Rule
Object Method
user.show();
this = user
Constructor Function
new User();
this = newly created object
Class Constructor
new User();
this = newly created object
Class Method
u1.show();
this = u1
One-line memory trick

Whenever you see this, ask:

"Which object is using this function right now?"

That object becomes this.