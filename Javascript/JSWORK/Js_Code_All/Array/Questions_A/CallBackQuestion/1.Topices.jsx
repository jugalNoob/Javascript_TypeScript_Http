Q what is Map ? 

Remember: map() = Transform array + Return new array.

map() is an array method that:
1. Iterates over every element of an array.
2. Performs an operation on each element.
3. Returns a new array.
4. Does not modify the original array.


Q what is menaing foreach ? 
"forEach() is an array method used to execute a 
callback function on each element. It does not return 
a new array; it returns undefined."



Q. What is filter() in JavaScript?

filter() is an array method that checks a condition for every element.
- If the condition is true, it includes the element in a new array.
- If the condition is false, it skips that element.
- It returns a new array.
- It does not modify the original array automatically.


Q what is menaing Reducer ? 

1. What is reduce() in JavaScript?
reduce() is an array method that takes all array
 elements and reduces them into one single value.

For example:
- Add all numbers.
- Find the total price.
- Calculate the average.
- Convert an array into an object.


- sum → Accumulator (stores the previous result).
- e → Current element of the array.
- sum + e → Adds the current element to the accumulator.
Important: sum is just a variable name. You can use another name, such as total.



Q VerY Important Points?


1. Your code
const tab = [10, 20, 30, 50, 60];

const ti = tab.reduce((sum, e) => {
    return sum[e] = 'number';
}, {});

console.log(ti);


Output: 'number'
Why? Because of how JavaScript assignment works.
2. Understand sum[e] = 'number'
Suppose:
let sum = {};

let e = 10;

const result = sum[e] = 'number';

console.log(sum);
// { 10: 'number' }

console.log(result);
// 'number'


Important: An assignment expression returns the assigned value.

So:
return sum[e] = 'number';


is effectively:
return 'number';


3. How does reduce work here?
Iteration	sum before	e	Returned value
1	{}	10	'number'
2	'number'	20	Error

In the second iteration, sum is now the string 'number', not your original object.

In strict mode (used by JavaScript modules), assigning a property to a primitive string throws a TypeError.


4. Correct code
const tab = [10, 20, 30, 50, 60];

const ti = tab.reduce((sum, e) => {
    sum[e] = 'number';

    return sum;
}, {});

console.log(ti);


Output:
{
  10: 'number',
  20: 'number',
  30: 'number',
  50: 'number',
  60: 'number'
}


5. Remember this difference


Code	What it returns

return sum	Entire object

return sum[e]	Property value

return sum[e] = 'number'	Assigned value 'number'


Interview tip:

In reduce(), always return the accumulator if 
you want to continue building the same object or array.

You can also use return only when you want to return a
 different accumulator value.