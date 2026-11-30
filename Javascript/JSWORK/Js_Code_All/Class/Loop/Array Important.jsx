Correct. Your comments match what the loops are doing.

let arr = [10, 20, 30, 40, 50];
1. for...in → indexes
for (let io in arr) {
    console.log(io);
}

Output:

0
1
2
3
4

Here io is the index (key).

2. for...in + arr[io] → values
for (let io in arr) {
    console.log(arr[io]);
}

Output:

10
20
30
40
50

Here io is still the index, but you're using it to access the value.

Think:

io = 0  => arr[0] => 10
io = 1  => arr[1] => 20
3. for...of → values directly
for (let io of arr) {
    console.log(io);
}

Output:

10
20
30
40
50

Here io is already the value.

Think:

io = 10
io = 20
io = 30

No indexing needed.