3. What does new do?

When you write:

const user1 = new User("Jugal");

JavaScript roughly does:

1. Create a new object

2. Connect object to User.prototype

3. Run constructor

4. Return the object

So:

user1
  ↓
User.prototype
  ↓
sayHello()

That's why this works:

user1.sayHello();

JavaScript first looks inside user1.

It doesn't find sayHello.

Then it looks at:

User.prototype

and finds it there.