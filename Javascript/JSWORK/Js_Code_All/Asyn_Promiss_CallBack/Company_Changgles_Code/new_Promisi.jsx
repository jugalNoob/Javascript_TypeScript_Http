const test=()=>new Promise(()=>{


    
})


✅ Correct version
const test = () => new Promise((res, rej) => {
});

🧠 Now your main question
🔥 What is new Promise?

👉 It creates a Promise object

Promise = “a value that will come in the future”

📦 Real-life meaning

Think:

“I promise I’ll give you result later”

Example:

API call
DB query
File read


🔥 Structure of Promise
new Promise((resolve, reject) => {
  // async work
});

🧠 What is res (resolve)?

👉 res = success function

res("Data received");


✔ Means:

Task completed successfully

🧠 What is rej (reject)?

👉 rej = failure function

rej("Error occurred");


✔ Means:

Task failed

🔥 Example (simple)
const test = () =>
  new Promise((res, rej) => {
    let success = true;

    if (success) {
      res("Done");
    } else {
      rej("Failed");
    }
  });

🔥 How to use it
test()
  .then(result => console.log(result))   // success
  .catch(err => console.log(err));      // failure

🧠 Output
Done

⚡ Flow diagram
new Promise
     ↓
   async work
   /       \
res()     rej()
 ↓          ↓
then()    catch()

🔥 Important concept (VERY IMPORTAN



    | State     | Meaning         |
| --------- | --------------- |
| Pending   | still running   |
| Fulfilled | success (`res`) |
| Rejected  | failure (`rej`) |





🔥 Real-world example (API simulation)
const fetchData = () =>
  new Promise((res, rej) => {
    setTimeout(() => {
      res("User data");
    }, 1000);
  });

fetchData().then(data => console.log(data));

🧠 Cleaner names (industry practice)

Instead of res and rej, use:

new Promise((resolve, reject) => {})


👉 More readable

💥 One-line understanding

👉 Promise = future result
👉 resolve = success
👉 reject = error

⚡ Bonus (modern way: async/await)
async function run() {
  try {
    const result = await test();
    console.log(result);
  } catch (err) {
    console.log(err);
  }
}

🚀 Interview tip

If asked:

👉 “What is Promise?”

Say:

“A Promise is an object representing
 the eventual completion or 
 failure of an asynchronous operation.”