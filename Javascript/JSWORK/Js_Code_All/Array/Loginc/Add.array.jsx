nterview Manual Insert at Index

Insert 25 at index 2 without splice():

let data = [10, 20, 30, 40];
let pos = 2;
let value = 25;

for (let i = data.length; i > pos; i--) {
    data[i] = data[i - 1];
}

data[pos] = value;

console.log(data);

Output:

[10, 20, 25, 30, 40]

This manual shifting logic is a common array interview question because it shows how insertion works internally.



Yes. Besides push(), unshift(), and splice(), there are several ways to add elements to an array.

1. push() — Add at End
let data = [10, 20, 30, 40];

data.push(50);

console.log(data);

Output:

[10, 20, 30, 40, 50]
2. unshift() — Add at Beginning
let data = [10, 20, 30, 40];

data.unshift(100);

console.log(data);

Output:

[100, 10, 20, 30, 40]
3. splice() — Insert at Any Index

Add at index 2:

let data = [10, 20, 30, 40];

data.splice(2, 0, 25);

console.log(data);

Output:

[10, 20, 25, 30, 40]

Meaning:

splice(index, deleteCount, value)

splice(2, 0, 25)

Index 2
Delete 0
Insert 25
4. Insert Multiple Values
let data = [10, 20, 30, 40];

data.splice(2, 0, 25, 26, 27);

console.log(data);

Output:

[10, 20, 25, 26, 27, 30, 40]
5. Replace Value

Your example:

let data1 = [10, 20, 30, 40, 50];

data1.splice(0, 1, "chatgptwatch Adult moves");

console.log(data1);

Output:

["chatgptwatch Adult moves", 20, 30, 40, 50]

Meaning:

Delete 1 item at index 0
Insert new value
6. Add Using Index
let data = [10, 20, 30];

data[3] = 40;

console.log(data);

Output:

[10, 20, 30, 40]
7. Add Manually (Interview Logic)

Add 50 at end without push():

let data = [10, 20, 30, 40];

data[data.length] = 50;

console.log(data);

Output:

[10, 20, 30, 40, 50]

Because:

data.length // 4

so:

data[4] = 50;
8. Add Using Spread Operator
let data = [10, 20, 30];

let result = [...data, 40];

console.log(result);

Output:

[10, 20, 30, 40]
9. Merge Arrays
let a = [10, 20];
let b = [30, 40];

let result = [...a, ...b];

console.log(result);

Output:

[10, 20, 30, 40]