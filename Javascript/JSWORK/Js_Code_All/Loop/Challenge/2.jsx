Here are 🔥 REAL LOOP INTERVIEW QUESTIONS asked in FAANG-level interviews
(Google, Amazon, Meta, Microsoft) — focused on JavaScript / Node.js
I’ll give question → expected thinking → answer (interview style).

🔥 Q1 (GOOGLE): for loop + async + closure
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}

❓ Output?
3
3
3

🧠 What interviewer checks

Scope (var vs let)

Closure behavior

Event loop basics

✅ Fix (BEST ANSWER)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}

🔥 Q2 (META): Loop exits early — why?
for (let i = 0; i < 5; i++) {
  if (i === 2) continue;
  console.log(i);
}

❓ Output?
0
1
3
4

🧠 Interviewer wants

Difference between continue vs break

🔥 Q3 (AMAZON): Infinite loop detection
for (let i = 0; i < 5; ) {
  console.log(i);
}

❓ What happens?

❌ Infinite loop

🧠 Why?

Missing i++

Condition always true

⭐ Interview GOLD LINE

Every loop must change its terminating condition.

🔥 Q4 (GOOGLE): i++ inside condition
let i = 0;
while (i++ < 3) {
  console.log(i);
}

❓ Output?
1
2
3

🧠 Checks

Post-increment behavior

Execution order

🔥 Q5 (META): Loop variable after loop
for (let i = 0; i < 3; i++) {}
console.log(i);

❓ Result?
ReferenceError: i is not defined

🧠 Checks

Block scope understanding

Compare with:
for (var i = 0; i < 3; i++) {}
console.log(i); // 3

🔥 Q6 (AMAZON): Loop + logical operators
for (let i = 0; i < 5 && i !== 3; i++) {
  console.log(i);
}

❓ Output?
0
1
2

🧠 Checks

Short-circuit evaluation

Condition re-evaluated every iteration

🔥 Q7 (GOOGLE): Nested loop reasoning (Time Complexity)
for (let i = 0; i < n; i++) {
  for (let j = i; j < n; j++) {
    console.log(i, j);
  }
}

❓ Time Complexity?
O(n²)

🧠 Interviewer checks

Loop dependency

Big-O analysis

🔥 Q8 (META): Loop + mutation trap
let arr = [1, 2, 3];

for (let i = 0; i < arr.length; i++) {
  arr.push(i);
}

❓ What happens?

❌ Infinite loop (or memory crash)

🧠 Why?

arr.length keeps increasing

🔥 Q9 (AMAZON): break vs return
function test() {
  for (let i = 0; i < 5; i++) {
    if (i === 2) return;
    console.log(i);
  }
}
test();

❓ Output?
0
1

🧠 Checks

Control flow knowledge

🔥 Q10 (GOOGLE): Loop + const
for (const i = 0; i < 3; i++) {
  console.log(i);
}


Your code
for (const i = 0; i < 3; i++) {
  console.log(i);
}


You’re thinking:

“for just makes a different block, so why error?”

Let’s explain exactly why.

🔑 KEY REASON (MOST IMPORTANT)
❌ const variables cannot be reassigned

But a for loop must reassign the loop variable.

Step-by-step what JS tries to do
Step 1️⃣ Initialization
const i = 0;   // ✅ OK (first assignment)

Step 2️⃣ Condition check
i < 3  // true

Step 3️⃣ Execute body
console.log(i); // 0

Step 4️⃣ Increment
i++   // ❌ ERROR here


i++ means:

i = i + 1


But const ❌ cannot be reassigned.

❌ Runtime Error
TypeError: Assignment to constant variable.

❌ It is NOT about block scope

This error happens even inside the same block.

Example:

const x = 1;
x++; // ❌ error

✅ Correct versions
✔ Using let
for (let i = 0; i < 3; i++) {
  console.log(i);
}

✔ Using var
for (var i = 0; i < 3; i++) {
  console.log(i);
}

🧠 When CAN const be used in loops?
✅ for...of
for (const item of [10, 20, 30]) {
  console.log(item);
}


Why this works?

item is new binding per iteration

No reassignment using ++

🔑 INTERVIEW GOLD LINE (MEMORIZE)

const cannot be used in a traditional for loop because the loop requires reassignment of the iterator variable.

🔑 One-line summary

for creates a block ✅

const prevents reassignment ❌

i++ = reassignment ❌

Hence error

❓ What happens?

❌ TypeError

🧠 Why?

const cannot be reassigned

🔑 FINAL FAANG INTERVIEW SUMMARY

Interviewers check loops for:

Scope (let, var, const)

Increment placement

Async behavior

Control flow (break, continue, return)

Time complexity

Mutation side effects

⭐ ONE-LINE FAANG ANSWER

Most loop bugs come from scope leakage, missing updates, or async closures.