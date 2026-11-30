Perfect — now let’s lock in some(), the opposite of every() 👇

🔥 Core Idea (1 line)

👉 some() checks if AT LEAST ONE element satisfies a condition

🧠 Syntax
array.some((element, index, array) => {
  return condition; // true or false
});

⚙️ How it Works Internally
for (let i = 0; i < array.length; i++) {
  if (callback(array[i])) {
    return true; // stop immediately
  }
}
return false;

🟢 Simple Example
const nums = [1, 3, 5, 8];

const hasEven = nums.some(num => num % 2 === 0);

console.log(hasEven); // true

🔁 Step-by-step


| Iteration | element | condition (even?) | result               |
| --------- | ------- | ----------------- | -------------------- |
| 1         | 1       | false             | continue             |
| 2         | 3       | false             | continue             |
| 3         | 5       | false             | continue             |
| 4         | 8       | true              | ✅ stop → return true |




❌ If none match
[1, 3, 5].some(x => x % 2 === 0); // false

🔥 Key Behavior (IMPORTANT)

👉 Stops early when condition becomes true
👉 Very efficient (no unnecessary loops)

🔥 Difference vs every()
Method	Meaning
every()	ALL must pass
some()	ANY one pass
Example:
[2, 4, 6].every(x => x % 2 === 0); // true
[2, 4, 6].some(x => x % 2 !== 0);  // false
