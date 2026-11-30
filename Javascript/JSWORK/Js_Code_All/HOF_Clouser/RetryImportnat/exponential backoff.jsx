function test1(fn, retries = 3, delay = 1000, factor = 2) {
  return async function(...args) {
    let currentDelay = delay;

    for (let i = 0; i < retries; i++) {
      try {
        console.log(`Attempt ${i + 1}`);
        const result = await fn(...args);
        return result; // success
      } catch (error) {
        console.error(`Error on attempt ${i + 1}: ${error.message}`);

        if (i < retries - 1) {
          // wait before next retry with exponential backoff
          console.log(`Retrying in ${currentDelay}ms...`);
          await new Promise(res => setTimeout(res, currentDelay));
          currentDelay *= factor; // increase delay exponentially
        } else {
          // last attempt failed, throw the error
          throw error;
        }
      }
    }
  };
}


// Example async function that may fail
async function fetchData(num) {
  if (Math.random() < 0.7) throw new Error("Network error");
  return `Fetched data: ${num}`;
}

// Wrap it with retries and exponential backoff
const fetchWithRetry = test1(fetchData, 5, 1000, 2);

fetchWithRetry(42)
  .then(result => console.log("Success:", result))
  .catch(err => console.error("Final Error:", err.message));
