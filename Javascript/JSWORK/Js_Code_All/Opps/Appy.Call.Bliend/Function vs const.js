const fn = () => console.log(this);


Interview One-Liner
function test() {}

✅ call(), apply(), bind() can change this

const test = () => {}

❌ call(), apply(), bind() cannot change this
 because arrow functions use lexical this.


Easy Rule  ------------------------------------>>>>
 
Regular Function
    ↓
Own this
    ↓
call/apply/bind work

Arrow Function
    ↓
No own this
    ↓
Uses parent this
    ↓
call/apply/bind ignored




Yes, and this is exactly because test is an arrow function.

Your code:

let obj = {
    name: 'jugal',
    age: 45
};

const test = () => {
    return this.age;
};

console.log(test.apply(obj));

Output:

undefined
Why?

Arrow functions do not have their own this.

const test = () => {
    return this.age;
};

When JavaScript creates test, it captures this from the surrounding scope.

Conceptually:

Global Scope
    ↓
this = global object (or undefined in modules)

So inside test:

this.age

is actually looking at the surrounding/global this, not at obj.

What apply() Tries To Do
test.apply(obj);

apply() says:

"Use obj as this"

But arrow function says:

"No, I already captured my this when I was created."

So obj is ignored.

Use Regular Function
let obj = {
    name: 'jugal',
    age: 45
};

function test() {
    return this.age;
}

console.log(test.apply(obj));

Output:

45

Now apply() works because regular functions have a dynamic this.

Another Example
const test = () => {
    console.log(this);
};

test.apply({ age: 45 });

Output:

global object

(or undefined depending on environment)

Not:

{ age: 45 }

because arrow functions ignore apply()'s this.


