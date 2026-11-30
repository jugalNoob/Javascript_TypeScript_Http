Here are 🔥 5 TRICKY LOOP INTERVIEW QUESTIONS
(very common in JS / Node.js interviews, especially for freshers + mid-level)

🔥 Q1: let vs var in for loop (CLASSIC)
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

❓ Output?
3
3
3

❓ Why?

var is function-scoped

All callbacks share same i

Loop ends → i = 3

✅ Fix
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}


Output:

0
1
2

🔥 Q2: i++ vs ++i


let i = 0;
while (i++ < 3) {
  console.log(i);
}

❓ Output?
1
2
3

❓ Why?

Condition checks old value

Increment happens before body

🔥 Q3: Missing update (INFINITE LOOP)
let i = 0;
while (i < 3) {
  console.log(i);
}

❓ What happens?

❌ Infinite loop
💥 Program freezes / crash

🔥 Q4: break vs return
function test() {
  for (let i = 0; i < 5; i++) {
    if (i === 2) break;
    console.log(i);
  }
  console.log('done');
}
test();

❓ Output?
0
1
done


👉 break exits loop only

Change break to return
if (i === 2) return;


Output:

0
1

🔥 Q5: Loop + logical operators
for (let i = 0; i < 3 && i !== 1; i++) {
  console.log(i);
}

❓ Output?
0

❓ Why?

i !== 1 fails at i = 1

Loop stops early

🧠 BONUS (VERY TRICKY)
let i = 0;
for (; i < 3; ) {
  console.log(i++);
}
console.log(i);

Output:
0
1
2
3

🔑 INTERVIEW MASTER LINE

Most loop bugs come from scope, increment placement, and async callbacks.