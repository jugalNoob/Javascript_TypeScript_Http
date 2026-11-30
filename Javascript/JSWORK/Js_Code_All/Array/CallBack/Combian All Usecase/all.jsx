Perfect — this is exactly the level where interviewers start testing real understanding, not syntax 👇
I’ll give you tricky problems + thinking approach, not just answers.

🔥 Problem 1: Check if ALL users are active (but array may be empty)
const users = [];

❓ Question:
Will this return true or false?
users.every(user => user.isActive);


✅ Answer: true
🧠 Why?
👉 every() returns true for empty arrays
Because:

“No element violates the condition”


🔥 Interview Trap
Most people say false ❌

🔥 Problem 2: Check if ANY user is admin
const users = [
  { role: "user" },
  { role: "user" }
];

const isAdmin = users.some(u => u.role === "admin");

✅ Output:
false


🧠 Trick Insight
👉 some() stops early if found
👉 every() stops early if failed

🔥 Problem 3: Filter + Map Combo
const users = [
  { name: "A", active: true },
  { name: "B", active: false },
  { name: "C", active: true }
];

❓ Output only active user names

✅ Solution
const result = users
  .filter(u => u.active)
  .map(u => u.name);

console.log(result); // ["A", "C"]


🧠 Interview Follow-up
👉 Can you do this in one reduce? (they may ask)

🔥 Answer:
const result = users.reduce((acc, u) => {
  if (u.active) acc.push(u.name);
  return acc;
}, []);


🔥 Problem 4: Find if ALL numbers are positive BUT ignore null
const nums = [1, 2, null, 3];


❌ Wrong Approach
nums.every(n => n > 0); // false


✅ Correct
const result = nums
  .filter(n => n !== null)
  .every(n => n > 0);


🧠 Insight
👉 Combine filter + every

🔥 Problem 5: Check if array has duplicate values
const arr = [1, 2, 3, 2];


✅ Solution using some()
const hasDuplicate = arr.some((val, i, array) => {
  return array.indexOf(val) !== i;
});


🧠 Why this works
👉 First occurrence index ≠ current index → duplicate

🔥 Problem 6: Complex Validation (Backend Level)
const users = [
  { name: "A", email: "a@gmail.com" },
  { name: "B", email: "" }
];


❓ Check:


All users must have email


AND at least one Gmail user



✅ Solution
const allHaveEmail = users.every(u => u.email);

const hasGmail = users.some(u => u.email.includes("@gmail.com"));

const isValid = allHaveEmail && hasGmail;


🔥 Problem 7: Transform + Filter Edge Case
const nums = [1, 2, 3, 4];


❓ Double only EVEN numbers

❌ Wrong
nums.map(n => n % 2 === 0 ? n * 2 : null);

👉 [null, 4, null, 8] ❌

✅ Correct
nums
  .filter(n => n % 2 === 0)
  .map(n => n * 2);

👉 [4, 8]

🔥 Problem 8: Short-Circuit Behavior
const nums = [1, 2, 3, 4];

nums.some(n => {
  console.log(n);
  return n > 2;
});


❓ Output?
✅ Answer:
1
2
3

👉 Stops at 3

🔥 Problem 9: Empty Array Trap
[].some(x => x > 0);   // ?
[].every(x => x > 0);  // ?


✅ Answer
false  // some
true   // every


🔥 Problem 10: Real Backend Optimization
const users = await User.find();


❓ Check if ANY user is banned (efficiently)

❌ Bad (loops all)
users.filter(u => u.isBanned).length > 0;


✅ Good
users.some(u => u.isBanned);

👉 Stops early → faster

🚀 Final Interview Insight (VERY IMPORTANT)
👉 Use this logic:
Problem TypeMethodTransform datamapRemove unwantedfilterCheck ALLeveryCheck ANYsomeCombine / aggregatereduce

🧠 Ultimate Combo Pattern
data
  .filter(...)
  .map(...)
  .some(...) // or every()


⚡ Senior-Level Tip
Interviewers LOVE this question:
👉 “Can you do everything with reduce?”
Answer:

Yes — but readability matters. Use map/filter/some/every for clarity.


If you want next level 🔥
I can give:


10 FAANG-level real backend problems


OR build mini API using all methods


OR performance deep dive (very important for system design)