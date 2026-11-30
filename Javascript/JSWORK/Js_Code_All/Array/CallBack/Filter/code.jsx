👉 map = change values
👉 filter = pick values

🔥 Real Backend API Example
🧩 Scenario: Get Active Users Only
export const getActiveUsers = async (req, res) => {
  try {
    const users = await User.find();

    const activeUsers = users.filter(user => user.isActive);

    res.json({
      count: activeUsers.length,
      data: activeUsers
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

🔥 Another Real Example (Search API)
const products = [
  { name: "iPhone", price: 1000 },
  { name: "Samsung", price: 800 },
  { name: "Nokia", price: 200 }
];

const filtered = products.filter(p => p.price > 500);


👉 Used in:

search filters
price filters
category filters
🔥 Using All 3 Params
const nums = [10, 20, 30];

const result = nums.filter((element, index, array) => {
  console.log(element, index, array);

  return index !== 1; // remove index 1
});

console.log(result); // [10, 30]

🔥 Advanced Backend Pattern (Filter + Map)

Very common combo:

const users = [
  { name: "A", isActive: true },
  { name: "B", isActive: false }
];

const result = users
  .filter(user => user.isActive)
  .map(user => ({
    username: user.name
  }));


👉 Flow:

filter → remove unwanted
map → transform data

🔥 Important: filter does NOT modify original array
const arr = [1,2,3];

const result = arr.filter(x => x > 1);

console.log(arr);    // [1,2,3]
console.log(result); // [2,3]

❌ Common Mistakes
1. Not returning condition
// WRONG
arr.filter(x => {
  x > 2;
});


👉 returns empty array

2. Using filter instead of map
// WRONG thinking
arr.filter(x => x * 2);


👉 This doesn't transform values

🚀 When to Use filter

Use when:

you want subset of data
remove unwanted values
apply conditions
🧠 Mental Model

👉 filter = loop + condition + keep/remove

⚡ Final Comparison (Burn This)
map    → transform
filter → select
reduce → combine


