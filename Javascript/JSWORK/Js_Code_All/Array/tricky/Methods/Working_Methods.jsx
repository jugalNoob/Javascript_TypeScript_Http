More nested example
let data = [1, [2, 3], [4, [5, 6]]];

console.log(data.flat());

Result:

[1, 2, 3, 4, [5, 6]]

Why is [5, 6] still there?

Because by default:

.flat()

only flattens one level.


2.Fill 

fill() is used to replace elements
 in an array with a value.


let data = [10, 20, 30];

console.log(data.fill(1, 2));
array.fill(value, start, end)

[10, 20, 1] value 1 and start index 2  


let data = [10, 20, 30, 40, 50];
console.log(data.fill(0, 1, 4));
index:    0    1    2    3    4
          ↓    ↓    ↓    ↓    ↓
data =   [10,  20,  30,  40,  50]
               ↑---------↑
               start     end

               fill(value, start, end)

        value
          ↓
fill(     1,    2,    3)
              ↑      ↑
            start   end


 3 .With :::::::::::::

            let data = [10, 20, 30, 40];

let result = data.with(0, "jugal");
data.with(0, "jugal");

➡️ creates a new array

Before:

index:   0       1      2      3
         ↓       ↓      ↓      ↓
       [10,     20,    30,    40]

After:

index:   0        1      2      3
         ↓        ↓      ↓      ↓
     ["jugal",   20,    30,    40]

console.log(result);
console.log(data);


3 . splice :::::::::::::::::::::
splice() can do 3 things
1. Remove
let data = [10, 20, 30, 40];

data.splice(1, 2);

console.log(data);
20 → remove
30 → remove

[10, 40]
2. Add
let data = [10, 20, 30];

data.splice(1, 0, "xxx");

console.log(data);

Result:

[10, "xxx", 20, 30]

0 means remove nothing.

3. Replace


let data = [10, 20, 30, 40];

data.splice(1, 2, "xxx", "yyy");

console.log(data);

Remove:

20, 30

Add:

xxx, yyy

Result:

[10, "xxx", "yyy", 40]
Remember
splice(start, deleteCount, add...)
         ↓        ↓          ↓
       where    remove     insert
       start    how many   values

And importantly, splice() changes the original array.


5 . slice 


1. slice(1)
data.slice(1)

Syntax:

slice(start)

Start at index 1 and go until the end.

index:   0   1   2   3   4
         ↓   ↓   ↓   ↓   ↓
data =  [10, 20, 30, 40, 50]
             ↑
           start

Result:

[20, 30, 40, 50]
2. slice(1, 2)
data.slice(1, 2)

Syntax:

slice(start, end)

Important:

start is included, end is excluded.

index:   0   1   2   3   4
             ↑   ↑
           start end

Index 1 → included → 20

Index 2 → excluded

Result:

[20]
3. slice(2, -1)
data.slice(2, -1)

This is the interesting one.

-1 means:

Start counting from the end.

Array:

index:    0    1    2    3    4
          ↓    ↓    ↓    ↓    ↓
data =   [10,  20,  30,  40,  50]
                          ↑
                         -2
                               ↑
                              -1

So:

-1 → 50
-2 → 40
-3 → 30

Therefore:

data.slice(2, -1)

means:

start at index 2
stop before the last element

Result:

[30, 40]

           included       excluded
              ↓              ↓
data.slice(  start,         end )

