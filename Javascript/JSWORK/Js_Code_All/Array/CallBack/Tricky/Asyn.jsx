You can use async inside map(), but there is an important point:

map(async ...) returns an array of Promises, not the resolved values.

Example 1: async with map()
let data = [10, 20, 30];

let result = data.map(async (e) => {
    return e * 2;
});

console.log(result);

Output:

[
  Promise { <pending> },
  Promise { <pending> },
  Promise { <pending> }
]
Example 2: Use Promise.all() (Correct way)
let data = [10, 20, 30];

async function run() {
    let result = await Promise.all(
        data.map(async (e) => {
            return e * 2;
        })
    );

    console.log(result);
}

run();

Output:

[20, 40, 60]
Example 3: Simulate an async operation
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function run() {
    let data = [10, 20, 30];

    let result = await Promise.all(
        data.map(async (e) => {
            await delay(1000); // Wait 1 second
            return e * 2;
        })
    );

    console.log(result);
}

run();

After 1 second:

[20, 40, 60]
Common mistake
let result = data.map(async (e) => e * 2);

console.log(result); // ❌ Array of Promises

You must do:

let result = await Promise.all(
    data.map(async (e) => e * 2)
);
Rule to remember
map() + async → Array of Promises
await Promise.all(...) → Array of resolved values