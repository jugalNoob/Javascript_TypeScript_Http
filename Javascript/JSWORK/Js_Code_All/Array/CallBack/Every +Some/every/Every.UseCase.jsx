
const data = [
  { name: "B", age: 20 },
  { name: "Aman", age: 25 }
].every(e => e.name.startsWith("A"));

console.log(data);



🔥 Real Backend Use Cases
1. ✅ Request Validation (VERY COMMON)
const requiredFields = ["name", "email", "password"];

const body = {
  name: "Jugal",
  email: "jugal@gmail.com",
  password: "123"
};

const isValid = requiredFields.every(field => body[field]);

if (!isValid) {
  return res.status(400).json({ error: "Missing fields" });
}

2. 🔐 Permission Check
const userPermissions = ["read", "write"];

const requiredPermissions = ["read", "write"];

const hasAccess = requiredPermissions.every(p =>
  userPermissions.includes(p)
);

3. 📦 Order Validation
const items = [
  { stock: 10 },
  { stock: 5 }
];

const allAvailable = items.every(item => item.stock > 0);

4. 🧾 Data Integrity Check

const users = [
  { email: "a@gmail.com" },
  { email: "b@gmail.com" }
];

const allHaveEmail = users.every(u => u.email);

🔥 Using All Params


const nums = [10, 20, 30];

const result = nums.every((element, index, array) => {
  console.log(element, index, array);

  return element > 5;
});

🔥 Difference vs some()

Method	Meaning
every()	ALL must pass
some()	ANY one pass
Example:
[1, 2, 3].every(x => x > 0); // true
[1, 2, 3].some(x => x > 2);  // true

❌ Common Mistakes
1. Thinking it returns array
// WRONG
const result = arr.every(x => x > 0);


👉 returns boolean, not array

2. Forgetting return
arr.every(x => {
  x > 0;
});


👉 returns false

🧠 Mental Model

👉 every = check ALL or fail fast

⚡ Real Backend Flow
Request → every() validation → proceed or reject

🚀 Final One-Liner

👉 every() = “Are ALL elements valid?”

If you want next level 🔥





Example 1
let data = [10, 20, 30];

console.log(
  data.some(el => el > 25)
);

Check:

10 > 25  // false
20 > 25  // false
30 > 25  // true

Output:

true

As soon as it finds one true, i