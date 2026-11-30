1. Important sparaA::
let data=[,,undefined]
console.log(data)
console.log(0 in data)
console.log(2 in data)


let data=[10 , 100 , 1 , 2]
console.log(data.sort())

So JavaScript effectively compares:

10  → "10"
100 → "100"
1   → "1"
2   → "2"

Then it sorts them as strings:

"1"
"10"
"100"
"2"

That's why you get:

1, 10, 100, 2

2 . 


let data=[,,,]
data[0]='jugal'
data.length=1
console.log(data)
::::


3 .. 

let data=['jugal' , 'karan']

data.push('redis')
console.log(data.push('lop')) // return length 
console.log(data.push()) //length
console.log(data.unshift())
console.log(data)



let arr=[10 , 20 , 30 , 40]
console.log(arr.slice(-1)) //why single

slice(-1)
-1 points to 40.

arr.slice(-1)

Start at 40:

[10, 20, 30, 40]
             ↑
           start

Then take everything from there to the end.

There is nothing after 40.


::4 . 

let data=[10 , 20 , 30]
console.log(data.sort((b,a)=>b-a))
ort() does not have a fixed rule like “3 numbers = 3 comparisons.”
The JavaScript engine decides which elements to compare and how many times.
1st: 30 vs 20
2nd: 30 vs 10
3rd: 20 vs 10
Step 1: Compare 30 and 20
a = 30
b = 20

a - b
30 - 20 = 10

Result is positive (10).

👉 Positive means: put b before a

[20, 30, 10]
Step 2: Compare 30 and 10
a = 30
b = 10

30 - 10 = 20

Positive → put 10 before 30.

[20, 10, 30]
Step 3: Compare 20 and 10
a = 20
b = 10

20 - 10 = 10

Positive → put 10 before 20.

[10, 20, 30]

So final:

[10, 20, 30]


3 . :::::::::::::::::::::::::


let data=['jugal' , 'karan']
data.length=1
data.length=2
console.log(data)

Step 1

Initially:

['jugal', 'karan']

Length is:

data.length // 2
Step 2 — data.length = 1

You are telling JavaScript:

Make this array contain only 1 position.

So:

data.length = 1;

removes everything after index 0.

Now:

['jugal']

The "karan" element is deleted.

Step 3 — data.length = 2

Now you increase the length:

data.length = 2;

But JavaScript does not bring "karan" back.

It creates an empty slot:

['jugal', empty]

So:

console.log(data);