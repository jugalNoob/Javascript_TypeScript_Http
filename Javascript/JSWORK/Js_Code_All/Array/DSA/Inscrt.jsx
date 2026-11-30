let data = [10, 20, 30, 40, 50];
let ind = 1;
let add = 'jugal sharma';

function instering(data, ind, add) {

    debugger;
  // 1️⃣ Save the value currently at index before inserting
//   let pushedValue = data[ind];

  // 2️⃣ Shift elements from end → index
  for (let i = data.length - 1; i >= ind; i--) {
    data[i + 1] = data[i];
  }

  // 3️⃣ Insert new value at index
  data[ind] = add;

  // 4️⃣ Show results
//   console.log("Pushed value:", pushedValue);
  console.log("New array:", data);
}

instering(data, ind, add);



Step 1: i = 4

👉 4 >= 1 ✅ true
👉 data[5] = data[4] → move 50 to index 5

[10, 20, 30, 40, 50, 50]

Step 2: i = 3

👉 3 >= 1 ✅ true
👉 data[4] = data[3] → move 40 to index 4

[10, 20, 30, 40, 40, 50]

Step 3: i = 2

👉 2 >= 1 ✅ true
👉 data[3] = data[2] → move 30 to index 3

[10, 20, 30, 30, 40, 50]

Step 4: i = 1

👉 1 >= 1 ✅ true
👉 data[2] = data[1] → move 20 to index 2

[10, 20, 20, 30, 40, 50]


👉 Loop ends here. All elements from index 1 onward have been shifted one step to the right.

📝 Final Insert

After the loop:

data[ind] = add;   // data[1] = 'jugal sharma'


Result:

[10, 'jugal sharma', 20, 30, 40, 50]






| Step                  | Action                   | Array                                  |
| --------------------- | ------------------------ | -------------------------------------- |
| Start                 | Original array           | `[10, 20, 30, 40, 50]`                 |
| Shift 50 → position 5 | i=4                      | `[10, 20, 30, 40, 50, 50]`             |
| Shift 40 → position 4 | i=3                      | `[10, 20, 30, 40, 40, 50]`             |
| Shift 30 → position 3 | i=2                      | `[10, 20, 30, 30, 40, 50]`             |
| Shift 20 → position 2 | i=1                      | `[10, 20, 20, 30, 40, 50]`             |
| Shift 10 → position 1 | i=0                      | `[10, 10, 20, 30, 40, 50]`             |
| Insert new value      | data[0] = "jugal sharma" | `['jugal sharma', 10, 20, 30, 40, 50]` |


//loop work 
// data[3] = data[2];
// data[2] = data[1];
// data[1] = data[0];



data[3] = data[2]

↓
data[3] gets the value of data[2]
Example

Before:

Index : 0   1   2
Value :10  20  30

Execute:

data[3] = data[2];

Now:

Index : 0   1   2   3
Value :10  20  30  30

The value 30 is copied from index 2 to index 3.



Before

Index : 0   1   2
Value :10  20  30

↓

data[3] = data[2]

10  20  30  30

↓

data[2] = data[1]

10  20  20  30

↓

data[1] = data[0]

10  10  20  30




// data.splice(1 ,2 , 'annu')

// console.log(data)

