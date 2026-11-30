11. Closure Function

Function remembers outer variables.

function outer() {
    let count = 0;

    return function inner() {
        count++;
        console.log(count);
    };
}

const test = outer();

test();
test();

Output:

1
2

ASCII:

outer()
 │
 ▼
count=0
 │
 ▼
inner()
 │
 ▼
Remembers count
12. Recursive Function

Calls itself.

function test(n) {
    if (n === 0) return;

    console.log(n);

    test(n - 1);
}

test(3);

Output:

3
2
1

ASCII:

test(3)
 │
 ▼
test(2)
 │
 ▼
test(1)
13. Anonymous Function

Function without a name.

function() {
   console.log("Hello");
}

Usually used inside:

setTimeout(function() {
   console.log("Hello");
}, 1000);
14. Method Function

Function inside an object.

const user = {
    name: "Jugal",
    greet() {
        console.log(this.name);
    }
};

user.greet();

ASCII:

Object
 │
 ▼
Function Property
15. Getter Function
const user = {
    firstName: "Jugal",

    get name() {
        return this.firstName;
    }
};

console.log(user.name);

No parentheses needed.

16. Setter Function
const user = {
    set name(value) {
        this.firstName = value;
    }
};

user.name = "Aman";

Used for controlled updates.

17. Immediately Returning Function (Factory Function)

Returns objects.

function createUser(name) {
    return {
        name
    };
}

const user = createUser("Jugal");

ASCII:

Input
 │
 ▼
Factory
 │
 ▼
Object
18. Currying Function

One argument at a time.

function add(a) {
    return function(b) {
        return function(c) {
            return a + b + c;
        };
    };
}

console.log(add(1)(2)(3));

Output:

6
19. Function Returning Function
function test() {
    return function() {
        console.log("Hello");
    };
}

const fn = test();

fn();
20. Immediately Returned Arrow Function
const test = () => () => () => "Hello";

console.log(test()()());

Common in React and functional programming.

21. Async Generator Function

Combination of async + generator.

async function* test() {
    yield 1;
    yield 2;
}

Used in streams and large async data processing.

22. Class Method
class User {
    greet() {
        console.log("Hello");
    }
}

const u = new User();

u.greet();
23. Static Method
class User {
    static greet() {
        console.log("Hello");
    }
}

User.greet();

No object creation required.

24. Immediately Invoked Arrow Function
(() => {
    console.log("Hello");
})();
Senior Interview Categories