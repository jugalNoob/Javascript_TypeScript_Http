Your code will throw an error.

let data1 = {
    name: 'jugal sharma',
    age: [10, 20, 30],
    gender: 'male'
};

for (let arr of data1) {
    console.log(data1[arr]);
}
❌ Error
TypeError: data1 is not iterable
Why?

for...of only works with iterables such as:

Arrays ✅
Strings ✅
Maps ✅
Sets ✅

Example:

let arr = [10, 20, 30];

for (let item of arr) {
    console.log(item);
}

Output:

10
20
30



2. for...of → Gives VALUES
Array
let arr = [10, 20, 30];

for (let value of arr) {
    console.log(value);
}

Output:

10
20
30

value is the actual array element.

String
let str = "ABC";

for (let ch of str) {
    console.log(ch);
}

Output:

A
B
C


Comparison
let arr = ['a', 'b', 'c'];

for (let x in arr) {
    console.log(x);
}

Output:

0
1
2
let arr = ['a', 'b', 'c'];

for (let x of arr) {
    console.log(x);
}

Output:

a
b
c