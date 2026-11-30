You already wrote a perfect higher-order API client 👍
You’re just missing how to consume it properly (because it’s async).

Let’s walk it in a clean, real-world way.

✅ Your function (slightly formatted)
function apiClient(baseURL) {
  return async function (endpoint) {
    const res = await fetch(baseURL + endpoint);
    return res.json();
  };
}


This does:

apiClient(baseURL) → returns a function

returned function → calls API with endpoint

always returns a Promise

1️⃣ Correct way to use it (async / await)
const githubApi = apiClient("https://api.github.com");

async function getUsers() {
  const users = await githubApi("/users");
  console.log(users);
}

getUsers();


✔️ This is the best & cleanest way.

2️⃣ Using .then() (Promise style)
const githubApi = apiClient("https://api.github.com");

githubApi("/users")
  .then(users => {
    console.log(users);
  })
  .catch(err => {
    console.error(err);
  });

❌ Why this DOESN’T work
githubApi("/users");


Because:

it returns a Promise

you’re not handling it (await or .then)

3️⃣ Real-world version with error handling (recommended)
function apiClient(baseURL) {
  return async function (endpoint) {
    try {
      const res = await fetch(baseURL + endpoint);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      return await res.json();
    } catch (err) {
      console.error('API Error:', err.message);
      throw err;
    }
  };
}


Usage:

const githubApi = apiClient("https://api.github.com");

(async () => {
  const users = await githubApi("/users");
  console.log(users);
})();

4️⃣ Why this pattern is powerful (interview gold)

This is:

✅ Closure

✅ Higher-Order Function

✅ Reusable API client

✅ Base URL abstraction

You can now do:

const userApi = apiClient("https://jsonplaceholder.typicode.com");

userApi("/users");
userApi("/posts");

5️⃣ Add headers / token (very common)
function apiClient(baseURL, headers = {}) {
  return async function (endpoint) {
    const res = await fetch(baseURL + endpoint, {
      headers
    });
    return res.json();
  };
}

const githubApi = apiClient(
  "https://api.github.com",
  { Authorization: "Bearer TOKEN" }
);

🧠 One-line explanation you can say confidently

“I’m using a higher-order function to create a reusable API client using closures, so the base URL and config are shared.”