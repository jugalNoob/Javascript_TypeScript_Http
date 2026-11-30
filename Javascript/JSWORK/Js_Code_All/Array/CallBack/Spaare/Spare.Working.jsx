Easy Memory Trick
Array Methods
(map/filter/reduce/forEach/some/every)
          ↓
     Skip Holes ❌

Traditional for Loop
          ↓
Visit Every Index ✅
Missing index → undefined


1. some()
let data = [10, , 20].some(e => e > 20);
console.log(data);
Internal working
Index 0 → 10 → 10 > 20 → false
Index 1 → HOLE → skipped
Index 2 → 20 → 20 > 20 → false

Result:

false

Because no element satisfies the condition.




2. every()
let data1 = [10, , 30].every(e => e > 20);
console.log(data1);
Internal working
Index 0 → 10 → 10 > 20 → false

As soon as every() finds one false value:

Stop immediately

Result:

false

Hole is never checked.






3. map()

let data2 = [10, , 30].map(e => e);

console.log(data2);
Internal working
Index 0 → visited

Index 1 → HOLE → skipped

Index 2 → visited

Result:

[10, <empty>, 30]

The hole is preserved.

Visualization:

Before: [10, hole, 30]
After : [10, hole, 30]



4. filter()


let data3 = [10, , 30].filter(e => e);

console.log(data3);

Internal working

Index 0 → 10 → truthy → keep

Index 1 → HOLE → skipped

Index 2 → 30 → truthy → keep

Result:

[10, 30]

Notice:

Hole disappeared

because filter creates a new dense array.






5. reduce()
let data4 = [10, , 30].reduce((sum, e) => sum + e, 0);
console.log(data4);
Internal working

Start:

sum = 0

Process:

Index 0 → 10 → sum = 10

Index 1 → HOLE → skipped

Index 2 → 30 → sum = 40

Result:

40




6. Traditional for loop
let arr = [10, , , 30];

for(let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}

Array:

Index 0 → 10
Index 1 → HOLE
Index 2 → HOLE
Index 3 → 30
Internal working

for loop does not skip indexes.

It simply goes:

i=0
i=1
i=2
i=3

Output:

10
undefined
undefined
30

Why?

When JavaScript reads:

arr[1]

and the index doesn't exist,

it returns:

undefined

Same for:

arr[2]




Normal loops don't skip holes
for(...)
Go through every index

Output:

undefined

for missing indexes.

Easy Memory Trick
Array Methods
(map/filter/reduce/forEach/some/every)
          ↓
     Skip Holes ❌

Traditional for Loop
          ↓
Visit Every Index ✅
Missing index → undefined

That's the core sparse-array interview concept: array 
methods usually skip holes, but index-based loops still 
visit those positions and read them as undefined.