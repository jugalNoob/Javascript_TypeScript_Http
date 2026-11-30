Borrowing array methods for array-like objects

One common use is to use array methods on objects that look like arrays.

const obj = {
    0: "apple",
    1: "banana",
    2: "mango",
    length: 3
};

console.log(Array.prototype.join.call(obj, ", "));

Output

apple, banana, mango
Another example
const obj = {
    0: "a",
    1: "b",
    2: "c",
    length: 3
};

const result = Array.prototype.slice.call(obj);

console.log(result);

Output

['a', 'b', 'c']




Summary
Method	Syntax	Purpose
call()	fn.call(thisArg, arg1, arg2)	Invoke immediately with separate arguments
apply()	fn.apply(thisArg, [arg1, arg2])	Invoke immediately with an array of arguments
bind()	fn.bind(thisArg, arg1)	Returns a new function with this (and optionally arguments) bound
Important

You cannot do this:

const arr = [1, 2, 3];

arr.call(); // ❌ TypeError

because call, apply, and bind are methods of functions, not arrays.

Instead, use them on a function (such as an array method):

Array.prototype.map.call(arrayLikeObject, callback);
Array.prototype.filter.call(arrayLikeObject, callback);
Array.prototype.slice.call(arrayLikeObject);

This technique is called method borrowing and is a common interview topic in JavaScript.