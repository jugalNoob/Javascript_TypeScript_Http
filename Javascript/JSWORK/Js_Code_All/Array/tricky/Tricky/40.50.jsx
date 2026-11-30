const tab=[10 , 20 , 30 ,50 , 60]
console.log('10'.includes(tab))
console.log(10.includeds(tab))


2. Number includes() does not work

Because '10' is a string, and strings support includes().

Remember:
- String.includes() → Checks whether text exists inside a string.
- Array.includes() → Checks whether an element exists inside an array.
- Number.includes() → Not available.





1.

const arr = [1, 2, 3];

arr[10] = 11;

console.log(arr.length);
console.log(arr);
console.log(arr.map(x => x * 2));


2.

const a = [1, , 3]; //this spare and index is not allow but length is allow 

const b = [1, undefined, 3];//beacuse undefined have own length 


console.log(a.length === b.length); //this check length both then are same 
console.log(a[1] === b[1]);  
console.log(1 in a);
console.log(1 in b);

console.log(a[1]) //Undefined  why have index number
console.log(a) // driceted

0.

const arr = [1, 2, 3];
arr.length = 1;
console.log(arr);

What is the output?

11.

const arr = [1, 2, 3];
delete arr[1];
console.log(arr.length);
console.log(arr);

12.
console.log([1, 2, 3] + [4, 5, 6]);
console.log([].toString() + [])
When + sees objects/arrays and one side
 becomes a string, JavaScript performs string
  concatenation.

13.

const arr = [1, 2, 3];
const result = arr.push(4);
console.log(result);
console.log(arr);

Why does result become 4?

push() does two things:

Adds the element to the original array.
Returns the new length of the array.



14.

This is a classic JavaScript tricky question. 😄

const arr = [1, 2, 3];


const result = arr.map(parseInt);


console.log(result);

Output:

[1, NaN, NaN]

The reason is that map() passes three arguments to its callback.

1. What map() actually does

This:

arr.map(parseInt)

is roughly equivalent to:

arr.map((value, index, array) => {
    return parseInt(value, index, array);
});

So JavaScript calls:

parseInt(1, 0, arr)
parseInt(2, 1, arr)
parseInt(3, 2, arr)

The important part is that parseInt() has this form:

parseInt(string, radix)

The second argument is the radix/base.

2. First iteration
parseInt(1, 0)

Radix 0 means JavaScript determines the radix automatically.

So:

parseInt(1, 0) → 1
3. Second iteration
parseInt(2, 1)

Now radix is 1.

But base 1 is not a valid radix for parseInt().

Valid radix:

2 → binary
8 → octal
10 → decimal
16 → hexadecimal

So:

parseInt(2, 1) → NaN
4. Third iteration
parseInt(3, 2)

Now we're using base 2 (binary).

But binary only allows:

0
1

The value 3 isn't valid in binary.

Therefore:

parseInt(3, 2) → NaN

So:

console.log(result);

outputs:

[1, NaN, NaN]
Why is this dangerous?

You might expect:

[1, 2, 3].map(parseInt)

to mean:

[
  parseInt(1),
  parseInt(2),
  parseInt(3)
]

But that's not what happens.

map() gives the callback:

(value, index, array)

while parseInt() interprets:

(string, radix)

So the index accidentally becomes the radix.

Correct way

If you want to convert every value to an integer:

const arr = ["1", "2", "3"];


const result = arr.map(x => parseInt(x, 10));


console.log(result);

Output:

[1, 2, 3]

Or:

const result = arr.map(Number);


console.log(result); // [1, 2, 3]
Interview rule to remember 🧠
map() callback:
(value, index, array)


parseInt():
(string, radix)


Therefore:


map(parseInt)
     ↓
value → string
index → radix  ← PROBLEM

This is one of the most common JavaScript  
interview/trick questions.

15.

const arr = [1, 2, 3];
arr.forEach((x) => {
  if (x === 2) arr.push(4);
  console.log(x);
});

What gets printed?

16.

const a = [1, 2, 3];
const b = a;


b.push(4);


console.log(a);

17.

const arr = [1, 2, 3];


console.log(arr.slice(1, 2));
console.log(arr.splice(1, 2));
console.log(arr);

18.

console.log(
  [1, 2, 3].filter(x => x > 1).map(x => x * 2)
);

19.

const arr = [10, 2, 5, 1];
arr.sort();


console.log(arr);

20.

const arr = Array(3).fill([]);


arr[0].push(1);


console.log(arr);

let data=Array(2).fill([])
data[0].push('jugal')
console.log(data)
console.log(data.flat())


