console.time('start')

let data=[10 , 20 , 30 , 40 , 50 , 60]

let start=0

let end=data.length-1 

let mid = Math.floor((start + end) / 2);

console.log(data[mid]); // why show 30 center 

console.log(data[Math.floor(data.length/2)]) //why show 40 center value


Exactly — the difference is because array indexes start at 0, while data.length / 2 is calculating based on the number of elements.

Your array:

let data = [10, 20, 30, 40, 50, 60];

Think of it like this:

Value:   10   20   30   40   50   60
Index:    0    1    2    3    4    5
          ↑              ↑
        index 0        index 3
1. Your first calculation
let start = 0;
let end = data.length - 1;

let mid = Math.floor((start + end) / 2);

console.log(data[mid]);

Calculate:

data.length = 6

end = 6 - 1
    = 5

mid = floor((0 + 5) / 2)
    = floor(2.5)
    = 2

Then:

data[2]

is:

10 → 20 → 30
          ↑
       index 2

So output:

30
2. Your second calculation
console.log(data[Math.floor(data.length / 2)]);

Calculate:

data.length = 6

6 / 2 = 3

Math.floor(3) = 3

So you're doing:

data[3]

And:

Index:   0    1    2    3    4    5
Value:  10   20   30   40   50   60
                       ↑
                    index 3

Therefore:

40
Why are they different?

Because with 6 elements, there is no single center element.

There are two middle values:

10   20   [30   40]   50   60
          ↑    ↑
30 → index 2
40 → index 3

Your binary-search formula:

Math.floor((start + end) / 2)

chooses the left middle → 30.

While:

Math.floor(data.length / 2)

chooses the right middle → 40.

Very important for binary search

Use:

let start = 0;
let end = data.length - 1;

let mid = Math.floor((start + end) / 2);

Because binary search works with indexes/ranges, not simply the array length.

For an odd-length array:

[10, 20, 30, 40, 50]

both formulas give the same center:

index:  0   1   2   3   4
value: 10  20  30  40  50
              ↑
             30

The difference becomes visible with an even number of elements.
