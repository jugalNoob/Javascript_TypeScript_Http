


🚀 3️⃣ Debounce with AbortController (Modern Version)
export function debounceWithAbort(fn, delay) {
  let timer;
  let controller;

  return function (...args) {
    // Cancel previous timer
    clearTimeout(timer);

    // Abort previous request
    if (controller) {
      controller.abort();
    }

    controller = new AbortController();
    const signal = controller.signal;

    timer = setTimeout(() => {
      fn(...args, signal);
    }, delay);
  };
}

🧠 4️⃣ Usage Example (Real Fetch API)
async function searchAPI(query, signal) {
  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?q=${query}`,
      { signal }
    );

    const data = await res.json();
    console.log("Result:", data);
  } catch (err) {
    if (err.name === "AbortError") {
      console.log("Previous request aborted");
    } else {
      console.error(err);
    }
  }
}

const search = debounceWithAbort(searchAPI, 500);

// Simulate typing
search("a");
search("ab");
search("abc");  // Only this executes

🔎 What Happens Internally?

User types:

a → request scheduled
ab → previous timer cleared + previous request aborted
abc → previous timer cleared + previous request aborted


Only last request runs.