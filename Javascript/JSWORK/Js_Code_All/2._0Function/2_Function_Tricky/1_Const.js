Easy memory trick
const one = () => {}
        ↓
variable → function
        ↓
cannot reassign variable
function test() {}
        ↓
function declaration
        ↓
hoisted

And both can be called like this:

one();
test();

The biggest practical difference for your current learning is:

const arrow function = function stored in a variable.
function test() = function declaration.


2 ::::::: 

Easy way to remember
function test() {}
       ↑
function declaration
const test = function() {}
      ↑
variable storing function expression
const test = () => {}
      ↑
variable storing arrow function

One major benefit of a function declaration is hoisting:

test(); // ✅ works

function test() {
    console.log("Hello");
}

JavaScript knows about the function declaration before reaching that line during execution.



Q what  

For a normal function, this depends mainly on how the function is called.

For an arrow function, this is taken from the surrounding scope.

Q what is Functiom 

user.sayName();

What is this?

Why?

You call:

user.sayName();

JavaScript sees:

user → sayName()

So inside the normal function:

this

points to:

user

Therefore:

this.name


user.sayName()
      ↓
    this
      ↓
    user
      ↓
this.name
      ↓
user.name
      ↓
"Jugal"

Q  Const Function  Own  this?

Why doesn't the arrow function behave like Q34?

arrow function
      ↓
doesn't create its own this
      ↓
uses outer this
