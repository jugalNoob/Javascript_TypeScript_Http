Q11 — Very tricky
let data = [10, 20, 30];

let result = data.sort((a, b) => {
    b - a;
});

sort()
  │
  ├── calls your callback
  │       │
  │       └── returns undefined ❌
  │
  └── sort() itself returns data ✅

console.log(result);

allback's return
        ↓
used internally by the method

method's return
        ↓
stored in your variable






Example:

a = 10, b = 20

b - a
20 - 10 = 10  → positive

So b comes before a:

20, 10

Another comparison:

a = 30, b = 20

b - a
20 - 30 = -10 → negative

So a comes before b:

30, 20

That's how descending order is produced.


What happens?

Hint: Look carefully at return.


Q Callback short 

let data = [30,20,10];


const test=(a, b) => {
  return a-b;
}
let result = data.sort(test);


             receives callback
                  ↓
data.sort(test)
    ↓
   sort()
    ↓
calls test(a, b)
    ↓
gets a - b
    ↓
decides the order
console.log(resul
    


🔥 Level 5 — fill() + mutation
Q12
let data = [10, 20, 30, 40, 50];

let result = data.fill(0, 1, 4);

console.log(result);
console.log(data);

array.fill(value, start, end)

means:

'x' → value to put
1   → starting index
4   → ending index (NOT included)

Your array with indexes:

Index:   0    1    2    3    4
         ↓    ↓    ↓    ↓    ↓
Data:   10   20   30   40   50

data.fill('x', 1, 4)

Step 4: Stop at index 4

⚠️ 4 is not included.

So 50 stays unchanged.

Final:

[10, 'x', 'x', 'x', 50]

means:

index 1 ✅
index 2 ✅
index 3 ✅
index 4 ❌

Result:

[10, 'x', 'x', 'x', 50]


Are they the same or different?



🔥 Level 6 — with() vs splice()
Q13
let data = [10, 20, 30];

let result = data.with(1, 100);

console.log(result);
console.log(data);

What are both outputs?


Q important 
let data = [10, 20, 30];
let result = data.splice(0 , 0 , 'jugal' , 'jugal')

// let result = data.with(1,  1, 'jugal');
console.log(result) // i am not delete
console.log(data) // unchange muy orlginal array#




Q14 — Hard
let data = [10, 20, 30];
// array.splice(start, deleteCount, item)


Step 2: Why does result show [20]?

This is the tricky part.

splice() returns the elements that it removed.

let result = data.splice(1, 1, 100);

You removed 20, so:

result
// [20]

It does not return the new array.

let result = data.splice(1, 1, 100);


Step 3: Why does data show [10, 100, 30]?

Because splice() modifies the original array.

console.log(data);

Output:

[10, 100, 30]

So you have:

BEFORE

data
 ↓
[10, 20, 30]


splice(1, 1, 100)
       ↓
   delete 20
       ↓
   insert 100


AFTER

result → [20]          ← removed element
data   → [10,100,30]   ← modified original array


console.log(result); // why this show 20 

console.log(data);



Remember: splice() returns the removed elements, not the modified array.



🔥 Level 7 — flatMap()
Q15
let data = [1, 2, 3];

let result = data.flatMap(e => [e, e * 2]);

console.log(result);

Output?

Q16 — Tricky
let data = [1, 2, 3];

let result = data
    .flatMap(e => [e, e * 2])
    .filter(e => e > 3);

console.log(result);

Output?

💀 Level 8 — Combined
Q17
let data = [10, 20, 10, 30, 20, 40];

let result = data
    .filter(e => e >= 20)
    .map(e => e * 2)
    .reduce((sum, e) => {

        if (!sum.includes(e)) {
            sum.push(e);
        }

        return sum;

    }, []);

console.log(result);

Trace it step by step.

Q18 — Very Hard
let data = [5, 2, 8, 2, 10, 5];

let result = data
    .filter(e => e > 2)
    .map(e => e * 2)
    .sort((a, b) => b - a)
    .slice(1, 4);

console.log(result);

Don't run it. Trace each operation:

Original
   ↓
filter
   ↓
map
   ↓
sort
   ↓
slice
   ↓
final

[5, 2, 8, 2, 10, 5]
        ↓ filter > 2
[5, 8, 10, 5]
        ↓ × 2
[10, 16, 20, 10]
        ↓ sort descending
[20, 16, 10, 10]
        ↓ slice(1, 4)
[16, 10, 10]

Q19 — 💀 Mutation Trap
let data = [10, 20, 30, 40];

let a = data.slice(1);

let b = data.splice(1, 2);

let c = data.with(0, 100);

console.log(data);
console.log(a);
console.log(b);
console.log(c);

You need to track which methods modify data and which don't.

Q20 — Final Boss
let data = [10, 20, 10, 30, 40, 20, 50];

let result = data
    .filter(e => e >= 20)
    .map(e => e / 10)
    .flatMap(e => [e, e * 2])
    .reduce((sum, e) => {

        if (!sum.includes(e)) {
            sum.push(e);
        }

        return sum;

    }, [])
    .sort((a, b) => b - a)
    .slice(1, 5);

console.log(result);

Trace every stage:

[10,20,10,30,40,20,50]
             ↓
          filter
             ↓
           map
             ↓
         flatMap
             ↓
          reduce
             ↓
           sort
             ↓
           slice
             ↓
          ANSWER

Best way to practice: don't just give the final answer. For each question, write the intermediate array after every method. That will make map → filter → reduce → flatMap → sort → slice much easier to understand.