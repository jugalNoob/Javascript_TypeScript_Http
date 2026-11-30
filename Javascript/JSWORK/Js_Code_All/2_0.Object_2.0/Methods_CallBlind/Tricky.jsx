1. What is the output?
const user = {
  name: "Jugal",
  greet() {
    console.log(this.name);
  }
};

const fn = user.greet;

fn();
Output
undefined

(or the global object's name in non-strict mode)

Why?

const fn = user.greet;

removes the method from the object.

So this is no longer user.

Fix:

const fn = user.greet.bind(user);

fn(); // Jugal
2. bind() does not execute immediately
function test() {
  console.log(this.name);
}

const user = { name: "Jugal" };

const result = test.bind(user);

console.log(typeof result);
Output
function

bind() returns a new function.

It does not execute.

Need:

result();

to print:

Jugal
3. call() vs bind()
function test() {
  console.log(this.name);
}

const user = { name: "Jugal" };

test.call(user);

const fn = test.bind(user);

Question:

Which one executes immediately?

Answer
test.call(user);

executes immediately.

test.bind(user);

returns a new function.

4. What is the output?
const person = {
  name: "Jugal",

  show() {
    return function() {
      console.log(this.name);
    };
  }
};

person.show()();
Output
undefined

Why?

show() returns a normal function.

That returned function gets its own this.

Fix:

person.show().call(person);

Output:

Jugal
5. Arrow Function Trick
const user = {
  name: "Jugal",

  greet: () => {
    console.log(this.name);
  }
};

user.greet();
Output
undefined

Why?

Arrow functions don't have their own this.

They use the surrounding lexical this.

6. Can bind be overridden?
function test() {
  console.log(this.name);
}

const user1 = { name: "Jugal" };
const user2 = { name: "Aman" };

const fn = test.bind(user1);

fn.call(user2);
Output
Jugal

Why?

Once bound:

bind(user1)

cannot be changed by call() or apply().

7. apply() Trick
function sum(a, b, c) {
  return a + b + c;
}

console.log(sum.apply(null, [10, 20, 30]));

Output:

60

Because:

apply(thisArg, [args])

expects arguments as an array.

8. call() Trick
function sum(a, b, c) {
  return a + b + c;
}

console.log(sum.call(null, 10, 20, 30));

Output:

60

Because:

call(thisArg, arg1, arg2, arg3)

takes arguments individually.

9. Double bind Trick
function test() {
  console.log(this.name);
}

const user1 = { name: "Jugal" };
const user2 = { name: "Aman" };

const fn = test.bind(user1).bind(user2);

fn();
Output
Jugal

Why?

The first bind() wins.

The second bind() is ignored.

10. Borrowing Methods (Very Common)
const person1 = {
  name: "Jugal",
  greet() {
    console.log(this.name);
  }
};

const person2 = {
  name: "Aman"
};

person1.greet.call(person2);
Output
Aman

Method borrowing using call().

Interview Summary
Method	Executes Immediately?	Arguments
call()	✅ Yes	a, b, c
apply()	✅ Yes	[a, b, c]
bind()	❌ No	a, b, c (returns new function)

Most frequently asked tricky questions:

Lost this
Arrow function + this
bind() cannot be overridden
Double bind()
Method borrowing with call()
Difference between call, apply, and bind arguments
bind() returns a function, it doesn't execute immediately