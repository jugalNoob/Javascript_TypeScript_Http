💀 Level 12 — Arrow functions
Q31
let add = (a, b) => {
    a + b;
};

console.log(add(10, 20));

Why isn't the result 30?

Q32

let add = (a, b) => a + b;

console.log(add(10, 20));
Easy rule

If arrow function has no {}:

const add = (a, b) => a + b;

the expression is automatically returned.


Why does this work?



Q33 — Tricky
let test = () => ({
    name: "Jugal"
});

console.log(test());

() => ({ name: "Jugal" })
     ↑
     directly return this object
     

Why are the parentheses necessary?

💀 Level 13 — this
Q34
let user = {
    name: "Jugal",

    sayName() {
        console.log(this.name);
    }
};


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

Q35
let user = {
    name: "Jugal",

    sayName() {
        console.log(this.name);
    }
};

let fn = user.sayName;

fn();

Is this still user?

Q36 — Very tricky
let user = {
    name: "Jugal",

    sayName: () => {
        console.log(this.name);
    }
};

user.sayName();

Why doesn't the arrow function behave like Q34?

arrow function
      ↓
doesn't create its own this
      ↓
uses outer this

🔥 Level 14 — call, apply, bind
Q37
function greet() {
    console.log(this.name);
}

let user = {
    name: "Jugal"
};

greet.call(user);

Output?

Q38
function greet(age) {
    console.log(this.name, age);
}

let user = {
    name: "Jugal"
};

greet.call(user, 26);
greet.apply(user, [26]);

What's the difference between call() and apply()?

Q39 — Hard
function greet() {
    console.log(this.name);
}

let user = {
    name: "Jugal"
};

let fn = greet.bind(user);

fn();

What does bind() return?

💀 Level 15 — Function reference
Q40
function test() {
    return 10;
}

let a = test;
let b = test();

console.log(a);
console.log(b);
console.log(a.name)
What's stored in a and b?

function test() {
    return 10;
}

let a = test;    // ✅ store the function
let b = test();  // ✅ call function and store its return value

console.log(a);      // function
console.log(b);      // 10
console.log(a.name); // "test"