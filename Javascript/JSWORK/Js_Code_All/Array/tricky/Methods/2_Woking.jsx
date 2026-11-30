Yes. .at() is used to get one element from an array by index.
Your code:

let data = [10, 20, 30, 40, 50];
console.log(data.at(-1));
console.log(data.at(1));
console.log(data.at(1, 2));
1. at(-1)
data.at(-1)

-1 means last element.
index:    0    1    2    3    4
          ↓    ↓    ↓    ↓    ↓
data =   [10,  20,  30,  40,  50]
                                      ↑
                                     -1
Result:
50
You can also do:
data[data.length - 1]
which gives:

50
2. at(1)
data.at(1)
Index 1 is:
index:    0    1    2    3    4
               ↓
data =   [10,  20,  30,  40,  50]
Result:
20

3. at(1, 2)

This is important.

data.at(1, 2)

.at() accepts only one index argument:

array.at(index)

So the 2 is ignored.

Therefore:

data.at(1, 2)

is effectively:

data.at(1)

Result:

20

It does not mean:

start = 1
end = 2

If you want a range, use:

data.slice(1, 2)

which gives:

[20]
.at() vs .slice()
at()
 ↓
ONE element

slice()
 ↓
PART of array

2 .  ::::::::::::::::

let data = [10 , 100 , 9 , 1];
console.log(data.sort())
console.log(data.sort((a, b) => {
    return a-b;
}))

Ascending vs descending
Ascending

Small → large:

data.sort((a, b) => a - b);

Result:

[1, 9, 10, 100]
Descending

Large → small:

data.sort((a, b) => b - a);

Result:

[100, 10, 9, 1]

Easy memory:

a - b  → ascending  ↑
b - a  → descending ↓