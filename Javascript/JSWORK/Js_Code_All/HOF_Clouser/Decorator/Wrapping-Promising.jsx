1️⃣ Your base wrapper function

You already have this:

const sanFn = () => {
  return function () {
    // wrapped logic
  };
};





Now we’ll wrap a function and return a Promise.

2️⃣ Promise wrapper (sync → promise)
✅ Basic promise wrapper
const sanFn = (fn) => {
  return function (...args) {
    return new Promise((resolve, reject) => {
      try {
        const result = fn(...args);
        resolve(result);
      } catch (err) {
        reject(err);
      }
    });
  };
};

Usage 👇
function add(a, b) {
  return a + b;
}

const addAsync = sanFn(add);

addAsync(2, 3)
  .then(res => console.log(res))   // 5
  .catch(err => console.error(err));




3️⃣ Wrapping an async function (VERY important)
const sanFn = (fn) => {
  return async function (...args) {
    try {
      return await fn(...args);
    } catch (err) {
      throw err;
    }
  };
};

Usage
async function fetchData() {
  throw new Error('API failed');
}

const safeFetch = sanFn(fetchData);

safeFetch()
  .then(data => console.log(data))
  .catch(err => console.error('❌', err.message));




  const Scnfn = fn => async (...args) => {
  try {
    return await fn(...args);
  } catch (e) {
    console.error(e.message);
    throw e;
  }
};


function Greatfn() {
  console.log('1️⃣ juga sharma');
}

const checkasync = Scnfn(Greatfn);

console.log('0️⃣ before call');
checkasync();
console.log('2️⃣ after call');


console.log('first')








4️⃣ Promise wrapper with default fallback (real-world Node.js)
const sanFn = (fn, fallback = null) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (err) {
      console.error('❌ Error:', err.message);
      return fallback;
    }
  };
};

Usage
const parseJSON = sanFn(JSON.parse, {});

parseJSON('{bad json}'); // {}






🧠 What interviewers want to hear

“This is a higher-order function that wraps a function inside a Promise to handle async behavior, centralized error handling, and reusability.”

5️⃣ Your original shape (minimal change)
const sanFn = () => {
  return function () {
    return new Promise((resolve) => {
      resolve('done');
    });
  };
};

sanFn()().then(console.log); // done
