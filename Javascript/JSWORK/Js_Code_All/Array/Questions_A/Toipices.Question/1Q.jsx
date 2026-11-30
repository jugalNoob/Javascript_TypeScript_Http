



nterview One-Liners

What is an array?

An array is an ordered collection of values stored
 under a single variable and accessed using indexes.

Why are arrays zero-indexed?

Arrays use memory offsets, and the first element 
is at offset 0.

Why is length not the last index?

Length is the total count of elements, while the 
last index is length - 1.

What happens when accessing a non-existing index?

JavaScript returns undefined.

Can array indexes be negative?

Not as array indexes. Negative values become object 
properties. Use arr.at(-1) for negative indexing.

Difference between index and length?

Index represents position; length represents total 
number of elements.




🔹 Array Basics Interview Questions
1. What is an Array?

An array is a special object used to store multiple values in a single variable.

let fruits = ["Apple", "Banana", "Mango"];
Memory View
Index:   0        1        2

Value: Apple   Banana   Mango

Access values using indexes:

console.log(fruits[0]); // Apple
console.log(fruits[1]); // Banana
2. Why are Arrays Zero-Indexed?

Arrays start from 0 because memory addresses are calculated using an offset from the first element.

Example
Array = [10,20,30]

Base Address = 1000

Index 0 → 1000 + (0 × size)
Index 1 → 1000 + (1 × size)
Index 2 → 1000 + (2 × size)

So the first element is at offset 0.

let arr = [10,20,30];

console.log(arr[0]); // 10

Most programming languages follow this approach.

3. Why is length Not the Last Index?

Because length means:

Total Number of Elements

while the last index means:

Position of Last Element
Example
let arr = [10,20,30];
Index:   0   1   2
Value:  10  20  30

Length = 3
Last Index = 2

Formula:

lastIndex = arr.length - 1;
console.log(arr.length);     // 3
console.log(arr.length - 1); // 2
4. What Happens If You Access an Index That Does Not Exist?

JavaScript returns:

undefined

Example:

let arr = [10,20,30];

console.log(arr[5]);

Output:

undefined

No error occurs.

Why?

Because JavaScript checks:

Is there a value at index 5?

No

→ Return undefined
5. Can Array Indexes Be Negative?
Accessing
let arr = [10,20,30];

console.log(arr[-1]);

Output:

undefined

JavaScript arrays do not support 
negative indexing like Python.

But JavaScript Objects Allow It


let arr = [10,20,30];

arr[-1] = "Hello";

console.log(arr[-1]);

Output:

Hello

Because arrays are objects internally.

{
  0:10,
  1:20,
  2:30,
  "-1":"Hello"
}

Notice:

console.log(arr.length);

Output:

3

Negative keys do not affect length.

Modern Way: at()


let arr = [10,20,30];

console.log(arr.at(-1));

Output:

30
console.log(arr.at(-2));

Output:

20
6. Difference Between Index and Length

Index	Length

Position of element
Total number of elements


Starts from 0	Starts from 1

Last index = length - 1	Length = count of items


Example

let arr = [100,200,300,400];

Index:    0    1    2    3

Value:  100  200  300  400


Length = 4

Last Index = 3

console.log(arr.length); // 4

console.log(arr[3]);     // 400