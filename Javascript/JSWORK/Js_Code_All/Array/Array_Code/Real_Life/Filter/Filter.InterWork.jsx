array.filter((element, index, array) => {})
element → current value
index → current index
array → original array

These are the key concepts and the most common tricky questions interviewers ask about filter().



filter()
↓
Loops through array
↓
Condition returns true/false
↓
true  → keep element
false → remove element
↓
Returns NEW array
↓
Does not modify original array





What is filter()?

filter() loops through an array and keeps only elements where the condition returns true.

const result = array.filter(callback)

Think:

Element
   ↓
Condition
   ↓
true  → keep it
false → remove it
Example 1

Your code:

let data1 = [
  { name: 'jugal', shop: 'laptop', age: 10 },
  { name: 'karan', shop: 'mobile', age: 20 },
  { name: 'anku', shop: 'sextoy', age: 30 }
]
.filter(el => el.age >= 18)

console.log(data1)
Internal Working

Iteration 1:

{ name:'jugal', age:10 }

Check:

10 >= 18

Result:

false

Discard.

Iteration 2:

{ name:'karan', age:20 }

Check:

20 >= 18

Result:

true

Keep.

Iteration 3:

{ name:'anku', age:30 }

Check:

30 >= 18

Result:

true

Keep.

Output:

[
  { name: 'karan', shop: 'mobile', age: 20 },
  { name: 'anku', shop: 'sextoy', age: 30 }
]
How filter() is Implemented Internally

A simplified version:

function myFilter(arr, callback) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}

Usage:

myFilter(data1, el => el.age >= 18)
Example 2

Your code:

let data = [1, 2, 3, 4, true, false, 'jugal sharma']
.filter(el => el > 0 && typeof el === "number")
.reduce((sum, e) => sum + e, 0)

console.log(data)
Step 1: Filter

Array:

[1, 2, 3, 4, true, false, 'jugal sharma']

Checks:

1      → true
2      → true
3      → true
4      → true
true   → false (not number)
false  → false
string → false

Result:

[1, 2, 3, 4]
Step 2: Reduce
0 + 1 = 1
1 + 2 = 3
3 + 3 = 6
6 + 4 = 10

Output:

10