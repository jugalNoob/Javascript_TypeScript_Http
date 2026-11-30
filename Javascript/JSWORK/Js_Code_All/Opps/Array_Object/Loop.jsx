Interview Comparison
for (let x of arr)

Returns:

Value

Example:

jugal
kankia
anku
for (let x in arr)

Returns:

Index / Key

Example:

0
1
2
Easy Rule
for...of
↓
OF = Object Value
Returns values

for...in
↓
IN = Index
Returns keys/indexes
Tricky Interview Question
let arr = ['a', 'b', 'c'];

for (let x in arr) {
    console.log(x);
}

for (let x of arr) {
    console.log(x);
}

Output:

for...in
0
1
2

for...of
a
b
c

For arrays, prefer for...of when you need the elements them