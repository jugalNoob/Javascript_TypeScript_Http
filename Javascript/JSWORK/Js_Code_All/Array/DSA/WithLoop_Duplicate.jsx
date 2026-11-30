1. Using Set (Best and Most Common)
let data = [10, 20, 30, 40, 50, 10, 20];

let result = [...new Set(data)];

console.log(result);

Output

[10, 20, 30, 40, 50]

Time Complexity: O(n)

2. Using Array.from()
let data = [10, 20, 30, 40, 50, 10, 20];

let result = Array.from(new Set(data));

console.log(result);

Output

[10, 20, 30, 40, 50]


3. Using filter()
let data = [10, 20, 30, 40, 50, 10, 20];

let result = data.filter((value, index) => {
    return data.indexOf(value) === index;
});

console.log(result);

Output

[10, 20, 30, 40, 50]


4. Using reduce()

let data = [10, 20, 30, 40, 50, 10, 20];

let result = data.reduce((acc, value) => {
    if (!acc.includes(value)) {
        acc.push(value);
    }
    return acc;
}, []);

console.log(result);

Output

[10, 20, 30, 40, 50]


5. Using forEach()


let data = [10, 20, 30, 40, 50, 10, 20];

let result = [];

data.forEach(value => {
    if (!result.includes(value)) {
        result.push(value);
    }
});

console.log(result);

Output

[10, 20, 30, 40, 50]
Which one is best?
Method	Time Complexity	Recommended
new Set()	O(n)	✅ Best
Array.from(new Set())	O(n)	✅ Best
filter() + indexOf()	O(n²)	⚠️ Okay for small arrays
reduce() + includes()	O(n²)	⚠️ Less efficient
forEach() + includes()	O(n²)	⚠️ Less efficient
For interviews

The expected answer is usually:

let data = [10, 20, 30, 40, 50, 10, 20];

let unique = [...new Set(data)];

console.log(unique);

This is the simplest, most readable, and most efficient built-in solution for removing duplicates from an array in modern JavaScript.