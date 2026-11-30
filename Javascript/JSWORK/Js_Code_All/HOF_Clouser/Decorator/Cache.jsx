function CacheSystem(fn) {
  let cache = {};

  return function (x) {
    if (x in cache) {
      console.log("Cache hit:", x);
      return cache[x];
    }

    console.log("Calculating:", x);
    let result = fn(x);
    cache[x] = result;
    return result;
  };
}

const square = (x) => x * x;

const cachedSquare = CacheSystem(square);

cachedSquare(5);
cachedSquare(5);
cachedSquare(3);
cachedSquare(3);




2️⃣ Support multiple arguments (real-world)

Your version works only for one argument.

function memoize(fn) {
  const cache = {};

  return function (...args) {
    const key = JSON.stringify(args);

    if (key in cache) return cache[key];

    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const add = (a, b) => a + b;
const cachedAdd = memoize(add);

cachedAdd(2, 3); // calculate
cachedAdd(2, 3); // cached

🚀 Where this is used in real systems

API response caching

Expensive calculations

Recursive algorithms (Fibonacci, DP)

React useMemo

Backend service optimization