| Operation     | Built-in   | DSA Logic  | Time |
| ------------- | ---------- | ---------- | ---- |
| Delete Last   | `pop()`    | `length--` | O(1) |
| Delete First  | `shift()`  | Left Shift | O(n) |
| Delete Middle | `splice()` | Left Shift | O(n) |
| Replace       | `splice()` | Assignment | O(n) |



1. Delete Last Element (Easy)
Using JavaScript
let data = [10, 20, 30, 40];

data.pop();

console.log(data);

Output

[10, 20, 30]
Time Complexity
O(1)

Because the last element is simply removed.

DSA let data=[10 , 20 , 30 , 40]

let del=1
for(let i=del; i<data.length-1; i++){
    data[i]=data[i+1]
}
data.length=data.length-1

console.log(data)

//loop work
data[20] = data[30]
data[30] = data[40]

This is not what the loop does.

The loop actually performs:

data[1] = data[2];
data[2] = data[3];

because:

del = 1
i starts at 1
i < data.length - 1 means i < 3

So the iterations are:

i = 1
data[1] = data[2]

i = 2
data[2] = data[3]


//loop work    
data[20]=data[30]
data[30]=data[40]




2. Delete First Element
JavaScript
let data = [10,20,30,40];

data.shift();

console.log(data);

Output

[20,30,40]
DSA Logic

Move every element one position to the left.

let data = [10,20,30,40];

for(let i=0;i<data.length-1;i++){

    data[i]=data[i+1];

}

data.length=data.length-1;

console.log(data);

Output

[20,30,40]
Step
Before

Index

0   1   2   3
10 20 30 40


i=0

20 20 30 40

i=1

20 30 30 40

i=2

20 30 40 40

Remove last

20 30 40
3. Delete From Middle

Suppose we delete 20 (index 1).

let data=[10,20,30,40];

let del=1;

for(let i=del;i<data.length-1;i++){

    data[i]=data[i+1];

}

data.length=data.length-1;

console.log(data);

Output

[10,30,40]
Step
Before

10 20 30 40

Delete index = 1


i=1

10 30 30 40

i=2

10 30 40 40

Remove last

10 30 40
4. Delete Any Index (Function)
function deleteElement(arr,index){

    for(let i=index;i<arr.length-1;i++){

        arr[i]=arr[i+1];

    }

    arr.length=arr.length-1;

    return arr;
}

let data=[10,20,30,40];

console.log(deleteElement(data,2));

Output

[10,20,40]
5. splice() (Built-in)
let data=[10,20,30,40];

data.splice(1,1);

console.log(data);

Output

[10,30,40]

Meaning:

splice(startIndex, deleteCount)
1 → start deleting at index 1

1 → delete one element
6. Replace Using splice()
let data=[10,20,30,40];

data.splice(1,1,"jugal");

console.log(data);

Output

[10,"jugal",30,40]

Meaning

Start = 1

Delete = 1

Insert = "jugal"