More nested example
let data = [1, [2, 3], [4, [5, 6]]];


console.log(data.flat());
console.log(data.flat(Infinity)); // menaing flat array all
console.log(data.flat());
console.log(data.flat(2));//1 default 
console.log(data.flat(2)); // use to 
Result:

[1, 2, 3, 4, [5, 6]]

Why is [5, 6] still there?

Because by default:

.flat()

only flattens one level.


Q 2 
let data=[10 , 20 , 30 , 40]

console.log(data.slice(1,5))

index:   0   1   2   3
value:  20  16  10  10
             ↑       ↑
           start    last

Index 1 → 16 ✅
Index 2 → 10 ✅
Index 3 → 10 ✅
Index 4 → doesn't exist,
 but that's okay because the
  end is exclusive.


Q 1 

let data = [10, 20, 30, 40, 50];

// index:       0   1   2   3   4
// value:      10  20  30  40  50

slice(1, 4)
data.slice(1, 4)

start = index 1
end   = index 4 (NOT included)

index 1 → 20 ✅
index 2 → 30 ✅
index 3 → 40 ✅
index 4 → 50 ❌


index:   0    1    2    3    4
value:  10   20   30   40   50
              ↑
           start here
slice(startIndex, endIndex)
      ↑              ↑
   included       excluded

   
Q 2  why 1 start show  :::::::::

let data = [10, 20, 30, 40, 50];

console.log(data.slice(-1))

 So -1 is the START position,
  not the end position.

index:     0    1    2    3    4
value:    10   20   30   40   50
negative:  -5   -4   -3   -2   -1
                              ↑
                           start here

Therefore:
data.slice(-1)
means:
Start at the last element and take
 everything after it.

console.log(data.slice(0)) // get All 
console.log(data.slice(1))//remove 10 and then get All
//first run start 20 
//second start 10 



🔥 Level 1 — slice, splice, at

Q1

let data = [10, 20, 30, 40, 50];

let result = data.slice(1, -1);

console.log(result);
console.log(data);


How slice(1, -1) works

slice(start, end)

index:    0   1   2   3   4

value:   10  20  30  40  50

1 → start from index 1 → 20

-1 → means the last element's index → 50
slice() does NOT include the end index

So:

data.slice(1, -1)

means:

Start → index 1 → 20
Take → 20, 30, 40
Stop before → index -1 → 50

Therefore:

console.log(result);
// [20, 30, 40]

And the original array is unchanged:

console.log(data);
// [10, 20, 30, 40, 50]
Easy rule
slice(start, end)


What is the output?

Q2
let data = [10, 20, 30, 40];

let result = data.splice(1, 2);

console.log(result);
console.log(data);

data = [10, 20, 30, 40]

          ↓ splice(1, 2)

result = [20, 30]    ← deleted elements
data   = [10, 40]    ← remaining elements

splice(1, 2) means:

1 → start from index 1
2 → delete 2 elements
Deleted elements → 20, 30
result


What are both outputs?



Q3
let data = [10, 20, 30, 40];

console.log(data.at(-2));
console.log(data.at(10));
.at()
 ↓
ONE element
 ↓
30


.slice()
 ↓
ARRAY
 ↓
[20, 30]


.splice()
 ↓
DELETE from original
 ↓
returns deleted array



Q 4 Map 

10 * true → 10 * 1 → 10
15 * true → 15 * 1 → 15
20 * true → 20 * 1 → 20
25 * true → 25 * 1 → 25
30 * true → 30 * 1 → 30


let data = [10, 15, 20, 25, 30];

let result = data
    .map(e => e * true);
    .map(e => e * '');
     .map(e => e * null);

console.log(result);
console.log(Number(true))// 40 , 50 , 60
console.log(10 * true)  //
console.log(Number(true)) 
// in javascript automtic convert into number 


let data = [10, 15, 20, 25, 30];

let result = data
    .map(e => e * null);
    .map(e => e * false);




What happens?

🔥 Level 2 — filter + map
Q4
let data = [10, 15, 20, 25, 30];

let result = data
    .filter(e => e >= 20)
    .map(e => e * 2);

console.log(result);

What is the output?

Q5 — Tricky
let data = [1, 2, 3, 4];

let result = data
    .map(e => e * 2)
    .filter(e => e > 5);

console.log(result);

Output?

🔥 Level 3 — reduce
Q6

Yes ✅ Exactly. Your thinking is
 correct.

Your code:

let data = [10, 20, 30];

let result = data.reduce((sum, e) => {
    return sum + e;
}, 0);

console.log(result);
Think of sum as a box that remembers the previous result.

The 0 at the end is the initial value of sum:

}, 0);
   ↑
 initial sum

Now reduce() goes through each element.

Step 1 — 10
sum = 0
e   = 10

return sum + e
return 0 + 10
return 10


Output?

Q7 — Tricky
let data = [1, 2, 3, 4];

let result = data.reduce((sum, e) => {
    if (e % 2 === 0) {
        sum.push(e * 10);
    }

    return sum;
}, []);

console.log(result);

Output?

Q8 — Hard
let data = [10, 20, 10, 30, 20, 40];

let result = data.reduce((sum, e) => {
    if (!sum.includes(e)) {
        sum.push(e);
    }
    return sum;

}, []);

console.log(result);

What does it produce?

🔥 Level 4 — sort() traps

Q9

let data = [10, 2, 100, 20];

console.log(data.sort());

Don't calculate numerically. Remember the default behavior.

Q10
let data = [10, 2, 100, 20];

console.log(data.sort((a, b) => a - b));

Output?