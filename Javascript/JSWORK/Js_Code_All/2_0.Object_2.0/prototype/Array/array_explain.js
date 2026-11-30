Exactly. Your code is creating a custom method for every Array using Array.prototype.

Array.prototype.main = function () {
  return this[0];
};

const ty = [10, 20, 30];

console.log(ty.main());

Output:

10
1. What is prototype?

Think of it like this:

Array
  ↓
Array.prototype
  ↓
Methods available to every array

JavaScript already has:

Array.prototype.push
Array.prototype.pop
Array.prototype.map
Array.prototype.filter
Array.prototype.forEach

That's why you can do:

const arr = [10, 20, 30];

arr.push(40);
arr.pop();
arr.map(...);
2. You created your own method

You wrote:

Array.prototype.main = function () {
  return this[0];
};

This means:

Add a method called main to Array's prototype.

Now all arrays can use main().

const a = [10, 20, 30];
const b = [50, 60, 70];
const c = ['A', 'B', 'C'];

console.log(a.main());
console.log(b.main());
console.log(c.main());

Output:

10
50
A
3. What does this mean?

This is the most important part.

When you do:

ty.main();

JavaScript treats this as ty.

So:

const ty = [10, 20, 30];

ty.main();

Inside main():

this

means:

[10, 20, 30]

Therefore:

return this[0];

becomes:

return [10, 20, 30][0];

which gives:

10
Another example
const users = ['Jugal', 'Rahul', 'Amit'];

console.log(users.main());

Inside the method:

this
 ↓
['Jugal', 'Rahul', 'Amit']

this[0]
 ↓
'Jugal'

Output:

Jugal
4. You can create many prototype methods

For example, first element:

Array.prototype.first = function () {
  return this[0];
};

Last element:

Array.prototype.last = function () {
  return this[this.length - 1];
};

Sum:

Array.prototype.sum = function () {
  return this.reduce((total, value) => total + value, 0);
};

Now:

const arr = [10, 20, 30];

console.log(arr.first());
console.log(arr.last());
console.log(arr.sum());

Output:

10
30
60
5. Why does every array get the method?

Because arrays look for methods through their prototype chain:

arr
 ↓
Array.prototype
 ↓
Object.prototype
 ↓
null

So when JavaScript sees:

arr.main()

it checks:

Does arr have main?
       ↓
      No
       ↓
Does Array.prototype have main?
       ↓
      YES
       ↓
Run main()

And this is the array that called it.

Remember this rule
arr.main()

means inside main:

this === arr

So your example is correct prototype usage:

Array.prototype.main = function () {
  return this[0];
};

One practical note: in real projects, avoid adding custom methods directly to built-in prototypes like Array.prototype, because it can conflict with other code/libraries. It's excellent for learning how prototypes work.