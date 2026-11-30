let data=new  Array(2)
console.log(data.fill(0 , 1))

3 . Array Object 


let data=['jugal' ,'karan' , 'anku']

console.log(Object.entries(data)) // if this work fine
let result=Array.from(data.entries()) // why use Array From
console.log(result)

2


Index:  -5  -4  -3  -2  -1
Value:  10  20  30  40  50

3. Now slice(-1, -1)

It becomes:

slice(index 4, index 4)

So you're saying:

Start at index 4, and stop at index 4.

Because the end index is excluded, there is nothing between them.

Therefore:

console.log(arr.slice(-1, -1));
1.


let data=[1 , 20 , 30]
data.length=10
data[9]='jugal'
data.length=1
console.log(data)




1.
const arr = [10 , 20 , 30]
console.log(arr.fill([] , 1))


const arr = [10 , 20 , 30]
console.log(arr.fill([] , 1))
console.log(arr.flat())
fill() → replace values from a position
flat() → remove nested array level


2. 


let data=Array(3)
console.log(data.length)
console.log(data)


2.

Sure. The important thing here is all 3 
positions contain the same array.

const arr = Array(3).fill([]);


arr[0].push(1);


console.log(arr);

Output:

[[1], [1], [1]]
Easy explanation

First:

Array(3)

creates 3 empty positions:

[empty, empty, empty]

Then:

.fill([])

puts the same [] array into all 3 positions.

Think of it like:

        ┌─────┐
arr[0] ─┤ []  │
arr[1] ─┤  ↑  │
arr[2] ─┤  ↑  │
        └─────┘

They all point to the same array.

Then:

arr[0].push(1);

adds 1 to that shared array.

So all three see the change:

[[1], [1], [1]]
How to create separate arrays

Use:

const arr = Array(3).fill(null).map(() => []);


arr[0].push(1);


console.log(arr);

Output:

[[1], [], []]

Now each position has a different array.

Remember 🧠
.fill([])

❌ Same array reference

.map(() => [])

✅ New array for each position
