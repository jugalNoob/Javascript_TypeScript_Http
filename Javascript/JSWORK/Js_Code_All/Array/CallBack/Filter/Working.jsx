Alright — now let’s lock in filter() properly (this one is super important in backend APIs) 👇

🔥 Core Idea (1 line)

👉 filter() takes an array and returns only those elements that match a condition

🧠 Syntax
array.filter((element, index, array) => {
  return condition; // true or false
});

⚙️ How it Works Internally

Think like this:

let result = [];

for (let i = 0; i < array.length; i++) {
  if (callback(array[i])) {
    result.push(array[i]);
  }
}

return result;

🟢 Simple Example
const nums = [1, 2, 3, 4, 5];

const even = nums.filter((num) => {
  return num % 2 === 0;
});

console.log(even); // [2, 4]

🔁 Step-by-step

| Iteration | element | condition (num % 2 === 0) | result |
| --------- | ------- | ------------------------- | ------ |
| 1         | 1       | false                     | []     |
| 2         | 2       | true                      | [2]    |
| 3         | 3       | false                     | [2]    |
| 4         | 4       | true                      | [2, 4] |
| 5         | 5       | false                     | [2, 4] |



🔥 Key Difference vs map


| Feature     | map()             | filter()         |
| ----------- | ----------------- | ---------------- |
| Output size | Same              | Smaller or equal |
| Return      | transformed value | true/false       |
| Purpose     | Transform         | Select           |



